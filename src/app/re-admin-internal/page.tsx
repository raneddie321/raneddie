import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { adminConfigured, isAdmin, isAdminHost } from '@/lib/admin-auth';
import { getContentFresh } from '@/lib/content-store';
import { hasDatabase } from '@/lib/db';
import { forStudio } from '@/lib/docs';
import AdminApp from './admin-app';
import AdminLogin from './admin-login';
import './admin.css';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Studio', robots: { index: false, follow: false } };

/** Reached only through the secret path (middleware rewrite); direct visits are a 404. */
export default async function AdminPage() {
  const h = await headers();
  if (!adminConfigured() || !isAdminHost(h.get('x-forwarded-host') ?? h.get('host'))) notFound();
  if (!(await isAdmin())) return <AdminLogin />;
  let latest;
  try {
    latest = await getContentFresh();
  } catch (error) {
    // Never open the editor on default content: publishing it would replace the real site.
    console.error('[studio]', error);
    return (
      <div className="adm-login">
        <div className="adm-login-card">
          <h1>The database is not responding</h1>
          <p>The live site keeps working. Wait a minute and try again.</p>
          <a className="adm-btn primary wide" href="">Try again</a>
        </div>
      </div>
    );
  }
  return <AdminApp initial={forStudio(latest.content)} initialVersion={latest.version} storageReady={hasDatabase()} />;
}
