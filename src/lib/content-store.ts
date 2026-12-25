/**
 * Server-only: reads and saves the site content, uploaded images and contact messages (Postgres, see db.ts).
 *
 * Visitors never touch the database: content is cached until someone publishes, and images are cached
 * by the CDN for a year. Publishing and visiting as much as you like stays far inside the free limits.
 */
import { randomBytes } from 'node:crypto';
import { unstable_cache, revalidatePath, revalidateTag } from 'next/cache';
import { CONTENT_SCHEMA, DEFAULT_CONTENT, withDefaults, type SiteContent } from './content';
import { hasDatabase, sql } from './db';

const KEEP_VERSIONS = 200;

export type Version = { id: string; savedAt: number; size: number };
export class ConflictError extends Error {}

async function readLatest(): Promise<{ id: string; content: SiteContent } | null> {
  const [row] = await sql<{ id: string; content: Partial<SiteContent> }>('select id, content from site_versions order by id desc limit 1');
  return row ? { id: row.id, content: withDefaults(row.content) } : null;
}

// Keyed per deployment so new defaults (products, docs) show up right after a deploy.
const CACHE_KEY = ['site-content-db', String(CONTENT_SCHEMA), process.env.VERCEL_DEPLOYMENT_ID ?? process.env.VERCEL_GIT_COMMIT_SHA ?? 'local'];
// No time limit: publishing clears it. A failed read throws, so an outage is never cached.
const cached = unstable_cache(async () => (await readLatest())?.content ?? null, CACHE_KEY, { tags: ['site-content'], revalidate: false });

/** What visitors see: the latest published content, or the built-in defaults. */
export async function getContent(): Promise<SiteContent> {
  if (!hasDatabase()) return DEFAULT_CONTENT;
  try {
    return (await cached()) ?? DEFAULT_CONTENT;
  } catch (error) {
    console.error('[content] falling back to defaults:', error);
    return DEFAULT_CONTENT;
  }
}

/** Uncached read for the Studio. Throws when the database can't be read, so nobody edits the wrong content. */
export async function getContentFresh(): Promise<{ content: SiteContent; version: string }> {
  if (!hasDatabase()) return { content: DEFAULT_CONTENT, version: '0' };
  const latest = await readLatest();
  return { content: latest?.content ?? DEFAULT_CONTENT, version: latest?.id ?? '0' };
}

export async function getHistory(): Promise<Version[]> {
  if (!hasDatabase()) return [];
  const rows = await sql<{ id: string; saved_at: Date; size: number }>('select id, saved_at, pg_column_size(content) as size from site_versions order by id desc');
  return rows.map((r) => ({ id: r.id, savedAt: r.saved_at.getTime(), size: r.size }));
}

/** Saves a new version. `base` is the version being edited: if someone else published since, nothing is overwritten. */
export async function saveContent(content: SiteContent, base?: string): Promise<string> {
  const [row] = await sql<{ id: string }>(
    `insert into site_versions (content)
     select $1::jsonb where $2::bigint is null or $2::bigint = coalesce((select max(id) from site_versions), 0)
     returning id`,
    [JSON.stringify(content), base ?? null],
  );
  if (!row) throw new ConflictError('Someone else published while you were editing. Reload to get the latest version, then make your change again.');
  await sql('delete from site_versions where id not in (select id from site_versions order by id desc limit $1)', [KEEP_VERSIONS]);
  publish();
  return row.id;
}

export async function restoreVersion(id: string) {
  const [row] = /^\d+$/.test(id) ? await sql<{ content: Partial<SiteContent> }>('select content from site_versions where id = $1', [id]) : [];
  if (!row) throw new Error('That version no longer exists.');
  return saveContent(withDefaults(row.content));
}

/** Refresh every page that shows content. */
export function publish() {
  revalidateTag('site-content');
  revalidatePath('/', 'layout');
}

// ---------------------------------------------------------------- images
const EXT: Record<string, string> = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif', 'image/svg+xml': 'svg', 'image/avif': 'avif' };

export async function saveImage(name: string, type: string, data: Buffer) {
  const base = name.toLowerCase().replace(/\.[a-z0-9]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50) || 'image';
  const id = `${base}-${randomBytes(6).toString('hex')}.${EXT[type] ?? 'bin'}`;
  await sql('insert into site_images (id, name, type, size, data) values ($1, $2, $3, $4, $5)', [id, name.slice(0, 200), type, data.length, data]);
  return `/media/${id}`;
}

export async function readImage(id: string) {
  if (!hasDatabase()) return null;
  const [row] = await sql<{ type: string; data: Buffer }>('select type, data from site_images where id = $1', [id]);
  return row ?? null;
}

export async function listImages() {
  if (!hasDatabase()) return [];
  const rows = await sql<{ id: string; name: string; size: number; uploaded_at: Date }>('select id, name, size, uploaded_at from site_images order by uploaded_at desc, id');
  return rows.map((r) => ({ url: `/media/${r.id}`, name: r.name, size: r.size, uploadedAt: r.uploaded_at.getTime() }));
}

export async function deleteImage(url: string) {
  await sql('delete from site_images where id = $1', [url.replace(/^\/media\//, '')]);
}

// ---------------------------------------------------------------- contact messages
export type ContactMessage = { id: string; at: number; name: string; email: string; topic: string; message: string };

export async function saveMessage(m: Omit<ContactMessage, 'id' | 'at'>) {
  const id = randomBytes(9).toString('hex');
  await sql('insert into site_messages (id, name, email, topic, message) values ($1, $2, $3, $4, $5)', [id, m.name, m.email, m.topic, m.message]);
  return id;
}

export async function listMessages(): Promise<ContactMessage[]> {
  if (!hasDatabase()) return [];
  const rows = await sql<Omit<ContactMessage, 'at'> & { sent_at: Date }>('select * from site_messages order by sent_at desc limit 1000');
  return rows.map(({ sent_at, ...m }) => ({ ...m, at: sent_at.getTime() }));
}

export async function deleteMessage(id: string) {
  await sql('delete from site_messages where id = $1', [id]);
}

// ---------------------------------------------------------------- overview
export async function getStats() {
  if (!hasDatabase()) return null;
  const [r] = await sql<{ bytes: string; images: string; messages: string; versions: string; last: Date | null }>(
    `select pg_database_size(current_database()) as bytes, (select count(*) from site_images) as images,
            (select count(*) from site_messages) as messages, (select count(*) from site_versions) as versions,
            (select max(saved_at) from site_versions) as last`,
  );
  return { bytes: Number(r.bytes), images: Number(r.images), messages: Number(r.messages), versions: Number(r.versions), lastPublished: r.last?.getTime() ?? null };
}
