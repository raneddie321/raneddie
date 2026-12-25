/**
 * Server-only: the Postgres database behind the Studio (content versions, images, contact messages).
 *
 * DATABASE_URL is added by Vercel when a Neon database is connected to the project; any Postgres works.
 * Tables are created automatically the first time they are needed.
 */
import { Pool, type QueryResultRow } from 'pg';

const url = () => process.env.DATABASE_URL || process.env.POSTGRES_URL || '';
export const hasDatabase = () => Boolean(url());

const SCHEMA = `
  create table if not exists site_versions (
    id bigserial primary key,
    saved_at timestamptz not null default now(),
    content jsonb not null
  );
  create table if not exists site_images (
    id text primary key,
    name text not null,
    type text not null,
    size integer not null,
    data bytea not null,
    uploaded_at timestamptz not null default now()
  );
  create table if not exists site_messages (
    id text primary key,
    sent_at timestamptz not null default now(),
    name text not null,
    email text not null,
    topic text not null,
    message text not null
  );
`;

// Kept on globalThis so hot reloads and warm server instances share one pool.
const g = globalThis as unknown as { __rePool?: Pool; __reReady?: Promise<unknown> };

function pool() {
  if (!url()) throw new Error('The database is not connected yet.');
  return (g.__rePool ??= new Pool({ connectionString: url(), max: 3, idleTimeoutMillis: 5000, connectionTimeoutMillis: 10_000 }).on('error', (e) => console.error('[db]', e.message)));
}

function ready() {
  // The lock stops two servers from creating the same tables at the same moment.
  g.__reReady ??= pool()
    .query(`begin; select pg_advisory_xact_lock(727001); ${SCHEMA} commit;`)
    .catch((e) => {
      g.__reReady = undefined;
      throw e;
    });
  return g.__reReady;
}

export async function sql<T extends QueryResultRow>(text: string, values: unknown[] = []): Promise<T[]> {
  await ready();
  return (await pool().query<T>(text, values)).rows;
}
