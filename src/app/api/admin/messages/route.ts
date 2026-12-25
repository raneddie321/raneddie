import { requestIsAdmin } from '@/lib/admin-auth';
import { deleteMessage, listMessages } from '@/lib/content-store';

export const dynamic = 'force-dynamic';
const deny = () => Response.json({ error: 'Not signed in.' }, { status: 401 });
const down = () => Response.json({ error: 'The database is not responding.' }, { status: 503 });

export async function GET() {
  if (!(await requestIsAdmin())) return deny();
  try {
    return Response.json({ messages: await listMessages() }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return down();
  }
}

export async function DELETE(req: Request) {
  if (!(await requestIsAdmin())) return deny();
  const { id } = (await req.json().catch(() => ({}))) as { id?: string };
  if (!id) return Response.json({ error: 'Missing message.' }, { status: 400 });
  try {
    await deleteMessage(id);
    return Response.json({ ok: true });
  } catch {
    return down();
  }
}
