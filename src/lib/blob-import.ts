/**
 * Server-only: one-time copy of the old Vercel Blob store (last published content, images, messages) into the
 * database. The Blob store is only read, never changed. Safe to run again: images are copied once.
 */
import { list } from '@vercel/blob';
import { withDefaults } from './content';
import { sql } from './db';
import { saveContent } from './content-store';

export const canImport = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

const TYPES: Record<string, string> = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif', svg: 'image/svg+xml', avif: 'image/avif' };

async function read(url: string) {
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(res.status === 403 || res.status === 402 ? 'The old storage is still locked by Vercel. Try again after its limit resets.' : `Could not read the old storage (${res.status}).`);
  return Buffer.from(await res.arrayBuffer());
}

export async function importFromBlob() {
  let blobs;
  try {
    blobs = (await list({ limit: 1000 })).blobs;
  } catch {
    throw new Error('The old storage is still locked by Vercel. Try again after its limit resets.');
  }
  const versions = blobs.filter((b) => /^content\/site-\d+\.json$/.test(b.pathname)).sort((a, b) => Number(b.pathname.match(/\d+/)![0]) - Number(a.pathname.match(/\d+/)![0]));
  let content = versions[0] ? (await read(versions[0].url)).toString('utf8') : null;

  let images = 0;
  for (const b of blobs.filter((b) => b.pathname.startsWith('uploads/'))) {
    const id = b.pathname.slice('uploads/'.length).toLowerCase().replace(/[^a-z0-9.-]+/g, '-');
    const type = TYPES[id.split('.').pop() ?? ''];
    if (!type) continue;
    const [have] = await sql('select 1 as x from site_images where id = $1', [id]);
    if (!have) {
      const data = await read(b.url);
      await sql('insert into site_images (id, name, type, size, data, uploaded_at) values ($1, $2, $3, $4, $5, $6) on conflict do nothing', [id, id, type, data.length, data, b.uploadedAt]);
      images++;
    }
    content = content?.replaceAll(b.url, `/media/${id}`) ?? null;
  }

  let messages = 0;
  for (const b of blobs.filter((b) => b.pathname.startsWith('messages/'))) {
    const m = JSON.parse((await read(b.url)).toString('utf8'));
    const rows = await sql(
      'insert into site_messages (id, sent_at, name, email, topic, message) values ($1, $2, $3, $4, $5, $6) on conflict do nothing returning id',
      [m.id, new Date(m.at), m.name, m.email, m.topic, m.message],
    );
    messages += rows.length;
  }
  if (content) await saveContent(withDefaults(JSON.parse(content)));
  return { content: Boolean(content), images, messages };
}
