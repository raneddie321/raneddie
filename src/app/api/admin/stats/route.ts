import { requestIsAdmin } from '@/lib/admin-auth';
import { canImport } from '@/lib/blob-import';
import { getStats } from '@/lib/content-store';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await requestIsAdmin())) return Response.json({ error: 'Not signed in.' }, { status: 401 });
  try {
    return Response.json({ stats: await getStats(), canImport: canImport() }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ error: 'The database is not responding.' }, { status: 503 });
  }
}
