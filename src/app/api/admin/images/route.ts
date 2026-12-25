import { requestIsAdmin } from '@/lib/admin-auth';
import { deleteImage, getContentFresh, listImages } from '@/lib/content-store';

export const dynamic = 'force-dynamic';
const deny = () => Response.json({ error: 'Not signed in.' }, { status: 401 });

export async function GET() {
  if (!(await requestIsAdmin())) return deny();
  try {
    return Response.json({ images: await listImages() }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ error: 'The database is not responding.' }, { status: 503 });
  }
}

export async function DELETE(req: Request) {
  if (!(await requestIsAdmin())) return deny();
  const { url } = (await req.json().catch(() => ({}))) as { url?: string };
  if (!url?.startsWith('/media/')) return Response.json({ error: 'Missing image.' }, { status: 400 });
  try {
    if (JSON.stringify((await getContentFresh()).content).includes(url)) return Response.json({ error: 'This image is used on the live site. Replace it there and publish first.' }, { status: 409 });
    await deleteImage(url);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: 'The database is not responding.' }, { status: 503 });
  }
}
