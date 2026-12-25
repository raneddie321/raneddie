'use client';

import { useMemo, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, Eye, ImageIcon, Trash2, Upload } from 'lucide-react';
import { normalizeHref, type Cta, type Visual } from '@/lib/content';
import { renderMarkdown } from '@/lib/markdown';

/* eslint-disable @next/next/no-img-element */

export function Field({ label, hint, children }: { label: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <label className="adm-field">
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}

export function Text({ label, value, onChange, hint, placeholder }: { label: string; value: string; onChange: (v: string) => void; hint?: ReactNode; placeholder?: string }) {
  return (
    <Field label={label} hint={hint}>
      <input value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </Field>
  );
}

export function Area({ label, value, onChange, rows = 3, hint }: { label: string; value: string; onChange: (v: string) => void; rows?: number; hint?: ReactNode }) {
  return (
    <Field label={label} hint={hint}>
      <textarea rows={rows} value={value} onChange={(e) => onChange(e.target.value)} />
    </Field>
  );
}

export function CtaField({ label, value, onChange }: { label: string; value: Cta; onChange: (v: Cta) => void }) {
  return (
    <div className="adm-row">
      <Text label={`${label} — text`} value={value.label} onChange={(v) => onChange({ ...value, label: v })} />
      <div>
        <Text label={`${label} — link`} value={value.href} placeholder="pandband.raneddie.com, https://… or /docs/…" onChange={(v) => onChange({ ...value, href: v })} />
        {value.href.trim() && normalizeHref(value.href) !== value.href.trim() && (
          <small className="adm-link-hint">Opens: {normalizeHref(value.href) || 'nothing (link not allowed)'}</small>
        )}
      </div>
    </div>
  );
}

export function VisualField({ value, onChange }: { value: Visual; onChange: (v: Visual) => void }) {
  return (
    <Field label="Visual">
      <select value={value} onChange={(e) => onChange(e.target.value as Visual)}>
        <option value="fizz">Fizz browser illustration</option>
        <option value="snake">Snake Brawl artwork</option>
        <option value="image">Custom image</option>
      </select>
    </Field>
  );
}

/**
 * Makes big photos small before uploading (max 2400 px, WebP), so phone pictures always fit and pages stay fast.
 * GIF, SVG and images that are already small are sent as they are.
 */
async function shrink(file: File): Promise<Blob> {
  if (!/^image\/(png|jpeg|webp|avif)$/.test(file.type)) return file;
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return file;
  const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && file.size < 400_000) return file;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/webp', 0.86));
  return blob && blob.type === 'image/webp' && blob.size < file.size ? blob : file;
}

export async function uploadFile(file: File): Promise<string> {
  const form = new FormData();
  form.append('file', await shrink(file), file.name);
  const res = await fetch('/api/admin/upload', { method: 'POST', body: form });
  const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
  if (!res.ok || !data.url) throw new Error(data.error ?? (res.status === 413 ? 'This image is too large (4 MB maximum).' : 'Upload failed.'));
  return data.url;
}

export type LibraryImage = { url: string; name: string; size: number };
export async function fetchImages(): Promise<LibraryImage[]> {
  const res = await fetch('/api/admin/images', { cache: 'no-store' });
  const data = (await res.json().catch(() => ({}))) as { images?: LibraryImage[]; error?: string };
  if (!res.ok || !data.images) throw new Error(data.error ?? 'Could not load the images.');
  return data.images;
}

export function ImageField({ label, value, onChange, hint }: { label: string; value: string; onChange: (v: string) => void; hint?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [library, setLibrary] = useState<LibraryImage[] | null>(null);
  const run = async (job: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await job();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="adm-field">
      <span>{label}</span>
      <div className="adm-image">
        <div className="adm-image-preview">{value ? <img src={value} alt="" /> : <ImageIcon size={22} />}</div>
        <div className="adm-image-actions">
          <input value={value} aria-label={`${label} link`} placeholder="Image link, or use the buttons" onChange={(e) => onChange(e.target.value)} />
          <div>
            <button type="button" className="adm-btn" disabled={busy} onClick={() => input.current?.click()}>
              <Upload size={15} /> {busy ? 'Working…' : 'Upload'}
            </button>
            <button type="button" className="adm-btn" disabled={busy} onClick={() => (library ? setLibrary(null) : run(async () => setLibrary(await fetchImages())))}>
              <ImageIcon size={15} /> {library ? 'Close library' : 'Library'}
            </button>
            {value && (
              <button type="button" className="adm-btn ghost" onClick={() => onChange('')}>
                Remove
              </button>
            )}
          </div>
          {error ? <small className="adm-error-text">{error}</small> : hint && <small>{hint}</small>}
        </div>
        <input
          ref={input}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = '';
            if (file) run(async () => onChange(await uploadFile(file)));
          }}
        />
      </div>
      {library && (
        <div className="adm-picker">
          {library.length === 0 && <small>No images uploaded yet.</small>}
          {library.map((im) => (
            <button key={im.url} type="button" title={im.name} aria-label={`Use ${im.name}`} onClick={() => { onChange(im.url); setLibrary(null); }}>
              <img src={im.url} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Markdown({ label, value, onChange, rows = 14 }: { label: string; value: string; onChange: (v: string) => void; rows?: number }) {
  const [preview, setPreview] = useState(false);
  const html = useMemo(() => (preview ? renderMarkdown(value).html : ''), [preview, value]);
  return (
    <div className="adm-field">
      <span className="adm-md-head">
        {label}
        <button type="button" className="adm-link" onClick={() => setPreview(!preview)}>
          <Eye size={14} /> {preview ? 'Edit' : 'Preview'}
        </button>
      </span>
      {preview ? (
        <div className="adm-md-preview prose" dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <textarea className="mono" rows={rows} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
      <small>
        Markdown: <code>## Heading</code>, <code>**bold**</code>, <code>[link](https://…)</code>, <code>- list</code>, <code>![alt](image-url)</code>
      </small>
    </div>
  );
}

/** Up / down / delete buttons for a list item. */
export function ItemTools({ index, count, onMove, onRemove }: { index: number; count: number; onMove: (to: number) => void; onRemove: () => void }) {
  return (
    <div className="adm-item-tools">
      <button type="button" onClick={() => onMove(index - 1)} disabled={index === 0} aria-label="Move up"><ArrowUp size={15} /></button>
      <button type="button" onClick={() => onMove(index + 1)} disabled={index === count - 1} aria-label="Move down"><ArrowDown size={15} /></button>
      <button type="button" className="danger" onClick={onRemove} aria-label="Delete"><Trash2 size={15} /></button>
    </div>
  );
}

export function move<T>(list: T[], from: number, to: number) {
  if (to < 0 || to >= list.length) return list;
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export function Panel({ title, subtitle, action, children }: { title: string; subtitle?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="adm-panel">
      <header>
        <div>
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}
