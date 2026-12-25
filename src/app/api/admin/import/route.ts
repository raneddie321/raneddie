import { requestIsAdmin } from '@/lib/admin-auth';
import { canImport, importFromBlob } from '@/lib/blob-import';
import { getContentFresh } from '@/lib/content-store';
import { forStudio } from '@/lib/docs';

export const maxDuration = 60;

export async function POST() {
  if (!(await requestIsAdmin())) return Response.json({ error: 'Not signed in.' }, { status: 401 });
  if (!canImport()) return Response.json({ error: 'The old storage is no longer connected.' }, { status: 400 });
  try {
    const result = await importFromBlob();
    const { content, version } = await getContentFresh();
    return Response.json({ ok: true, result, content: forStudio(content), version });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : 'Import failed.' }, { status: 502 });
  }
}
