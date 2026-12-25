'use client';

import { useCallback, useEffect, useState } from 'react';
import type { SiteContent } from '@/lib/content';
import type { Tab } from './admin-app';
import { Panel } from './fields';

type Stats = { bytes: number; images: number; messages: number; versions: number; lastPublished: number | null };
/** Free plan of the Neon database. */
const LIMIT = 512 * 1024 * 1024;
const mb = (n: number) => (n / 1024 / 1024).toFixed(n < 10 * 1024 * 1024 ? 1 : 0);

export function OverviewTab({ c, dirty, open, onImported }: { c: SiteContent; dirty: boolean; open: (t: Tab) => void; onImported: (c: SiteContent, version: string) => void }) {
  const [data, setData] = useState<{ stats: Stats | null; canImport: boolean } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const load = useCallback(() => {
    fetch('/api/admin/stats', { cache: 'no-store' })
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok) throw new Error(d.error);
        setData(d);
      })
      .catch((e: Error) => setError(e.message || 'Could not load the overview.'));
  }, []);
  useEffect(load, [load]);
  const s = data?.stats;

  async function runImport() {
    if (dirty && !confirm('You have unpublished changes. They will be replaced by the old content. Continue?')) return;
    if (!confirm('Copy the last published content, images and messages from the old storage, and publish them? Your current version stays in History.')) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/import', { method: 'POST' });
      const d = (await res.json().catch(() => ({}))) as { content?: SiteContent; version?: string; error?: string };
      if (!res.ok || !d.content || !d.version) throw new Error(d.error ?? 'The import failed. Try again.');
      onImported(d.content, d.version);
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'The import failed.');
    } finally {
      setBusy(false);
    }
  }

  const cards: [Tab, string, string | number][] = [
    ['products', 'Products', c.products.length],
    ['games', 'Games', c.games.length],
    ['docs', 'Docs pages', c.docs.length],
    ['images', 'Images', s ? s.images : '–'],
    ['messages', 'Messages', s ? s.messages : '–'],
    ['history', 'Saved versions', s ? s.versions : '–'],
  ];

  return (
    <>
      {error && <div className="adm-alert error">{error}</div>}
      <div className="adm-stats">
        {cards.map(([tab, label, n]) => (
          <button key={tab} onClick={() => open(tab)}>
            <b>{n}</b>
            <span>{label}</span>
          </button>
        ))}
      </div>
      {s && (
        <Panel title="Storage" subtitle="Visitors and publishing don't use it up. Only new images and content add to it.">
          <div className="adm-card">
            <div className="adm-meter" role="progressbar" aria-label="Storage used" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round((s.bytes / LIMIT) * 100)}>
              <i style={{ width: `${Math.max(1, Math.min(100, (s.bytes / LIMIT) * 100))}%` }} />
            </div>
            <span className="adm-muted">{mb(s.bytes)} MB of {mb(LIMIT)} MB used{s.lastPublished ? ` · Last published ${new Date(s.lastPublished).toLocaleString()}` : ' · Nothing published yet'}</span>
          </div>
        </Panel>
      )}
      {s && data?.canImport && (
        <Panel title="Bring back the old content" subtitle="Copies everything from the old Vercel Blob storage. It works only after Vercel unlocks that storage.">
          <div className="adm-card">
            <div><button className="adm-btn" disabled={busy} onClick={runImport}>{busy ? 'Copying…' : 'Copy from the old storage'}</button></div>
          </div>
        </Panel>
      )}
    </>
  );
}
