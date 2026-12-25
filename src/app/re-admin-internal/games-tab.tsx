'use client';

import { useState } from 'react';
import { ExternalLink, Plus } from 'lucide-react';
import { normalizeHref, slugify, type SiteContent } from '@/lib/content';
import { newGame, type Game } from '@/lib/games';
import { Area, Field, ImageField, ItemTools, Panel, Text, move } from './fields';

/* eslint-disable @next/next/no-img-element */

type SetContent = (fn: (c: SiteContent) => SiteContent) => void;

/** RanEddie Games Studio: every game on raneddie.com/games. */
export function GamesTab({ c, set }: { c: SiteContent; set: SetContent }) {
  const [sel, setSel] = useState(0);
  const g = c.games[sel];
  const update = (patch: Partial<Game>) => set((c) => ({ ...c, games: c.games.map((x, k) => (k === sel ? { ...x, ...patch } : x)) }));
  const taken = g && c.games.some((x, k) => k !== sel && x.slug === g.slug);
  const lines = (v: string) => v.split('\n');
  const video = g?.video ?? { src: '', poster: '', label: 'Trailer' };

  return (
    <div className="adm-split">
      <aside className="adm-list">
        {c.games.map((x, i) => (
          <button key={i} className={i === sel ? 'active' : ''} onClick={() => setSel(i)}>
            {x.cap ? <img src={x.cap} alt="" /> : <i>{x.name.slice(0, 1) || '?'}</i>}
            <span>
              <b>{x.name || 'Untitled'}</b>
              <small>{x.status === 'released' ? 'Out now' : 'Coming soon'}</small>
            </span>
          </button>
        ))}
        <button
          className="adm-list-add"
          onClick={() => {
            set((c) => ({ ...c, games: [...c.games, newGame(c.games.length + 1)] }));
            setSel(c.games.length);
          }}
        >
          <Plus size={15} /> Add game
        </button>
      </aside>
      {g ? (
        <Panel
          title={g.name || 'Untitled game'}
          subtitle={`raneddie.com/games/${g.slug}`}
          action={
            <div className="adm-actions">
              <a className="adm-btn small" href={`https://raneddie.com/games/${g.slug}`} target="_blank" rel="noreferrer"><ExternalLink size={14} /> Open</a>
              <ItemTools
                index={sel}
                count={c.games.length}
                onMove={(to) => {
                  set((c) => ({ ...c, games: move(c.games, sel, to) }));
                  setSel(Math.max(0, Math.min(c.games.length - 1, to)));
                }}
                onRemove={() => {
                  if (!confirm(`Delete “${g.name}”? Its page will stop working.`)) return;
                  set((c) => ({ ...c, games: c.games.filter((_, k) => k !== sel) }));
                  setSel(0);
                }}
              />
            </div>
          }
        >
          <div className="adm-card">
            <div className="adm-row">
              <Text label="Name" value={g.name} onChange={(v) => update({ name: v })} />
              <Text label="Page address" value={g.slug} hint={taken ? <span className="adm-error-text">Another game uses this address.</span> : `raneddie.com/games/${g.slug || '…'}`} onChange={(v) => update({ slug: slugify(v) })} />
            </div>
            <div className="adm-row">
              <Field label="Status">
                <select value={g.status} onChange={(e) => update({ status: e.target.value as Game['status'] })}>
                  <option value="released">Out now</option>
                  <option value="coming-soon">Coming soon</option>
                </select>
              </Field>
              <Field label="Colour" hint="Used for the glow, buttons and tags.">
                <input type="color" value={g.accent} onChange={(e) => update({ accent: e.target.value })} />
              </Field>
            </div>
            <Text label="Tagline" value={g.tagline} onChange={(v) => update({ tagline: v })} />
            <Area label="Summary" value={g.summary} onChange={(v) => update({ summary: v })} />
            <div className="adm-row">
              <Text label="Genre" value={g.genre} onChange={(v) => update({ genre: v })} />
              <Text label="Platform" value={g.platform} placeholder="Android, Windows 10 / 11…" onChange={(v) => update({ platform: v })} />
            </div>
            <div className="adm-row">
              <Text label="Version (optional)" value={g.version ?? ''} onChange={(v) => update({ version: v })} />
              <Area label="Tags (one per line)" rows={3} value={g.tags.join('\n')} onChange={(v) => update({ tags: lines(v) })} />
            </div>
          </div>
          <div className="adm-card">
            <div className="adm-card-head"><b>Download or store button</b></div>
            <div className="adm-row">
              <Text label="Button text" value={g.store?.label ?? ''} placeholder="Get it on Google Play" onChange={(v) => update({ store: { href: g.store?.href ?? '', label: v } })} />
              <Text label="Button link" value={g.store?.href ?? ''} placeholder="https://play.google.com/…" hint={g.store?.href && normalizeHref(g.store.href) !== g.store.href.trim() ? `Opens: ${normalizeHref(g.store.href) || 'nothing (link not allowed)'}` : undefined} onChange={(v) => update({ store: { label: g.store?.label || 'Download', href: v } })} />
            </div>
            <Text label="Text shown while there is no link" value={g.storeNote ?? ''} onChange={(v) => update({ storeNote: v })} />
          </div>
          <div className="adm-card">
            <div className="adm-card-head"><b>Pictures and video</b></div>
            <ImageField label="Wide picture (16:9)" value={g.hero} onChange={(v) => update({ hero: v })} hint="Top of the page and the big carousel." />
            <ImageField label="Box art (3:4, tall)" value={g.cap} onChange={(v) => update({ cap: v })} hint="The card in the rows of games." />
            <Text label="Video link (.mp4, optional)" value={video.src} hint="A direct link to an .mp4 file. YouTube links do not work here." onChange={(v) => update({ video: v.trim() ? { ...video, src: v.trim(), poster: video.poster || g.hero } : undefined })} />
            {g.video && (
              <>
                <Text label="Video name" value={video.label} onChange={(v) => update({ video: { ...video, label: v } })} />
                <ImageField label="Video cover" value={video.poster} onChange={(v) => update({ video: { ...video, poster: v } })} />
              </>
            )}
          </div>
          <div className="adm-card">
            <div className="adm-card-head">
              <b>Screenshots</b>
              <button className="adm-btn small" onClick={() => update({ shots: [...g.shots, { src: '', alt: '' }] })}><Plus size={14} /> Add</button>
            </div>
            {g.shots.map((s, i) => {
              const patch = (p: Partial<typeof s>) => update({ shots: g.shots.map((x, k) => (k === i ? { ...x, ...p } : x)) });
              return (
                <div key={i} className="adm-subitem">
                  <div className="adm-stack">
                    <ImageField label={`Screenshot ${i + 1}`} value={s.src} onChange={(v) => patch({ src: v })} />
                    <Text label="What is in the picture" value={s.alt} onChange={(v) => patch({ alt: v })} />
                    <label className="adm-check"><input type="checkbox" checked={Boolean(s.portrait)} onChange={(e) => patch({ portrait: e.target.checked })} /> Tall phone screenshot</label>
                  </div>
                  <ItemTools index={i} count={g.shots.length} onMove={(to) => update({ shots: move(g.shots, i, to) })} onRemove={() => update({ shots: g.shots.filter((_, k) => k !== i) })} />
                </div>
              );
            })}
          </div>
          <div className="adm-card">
            <Area label="About this game" rows={7} hint="Every line is a paragraph." value={g.about.join('\n')} onChange={(v) => update({ about: lines(v) })} />
            <Area label="Content warning (optional)" rows={2} value={g.warning ?? ''} onChange={(v) => update({ warning: v })} />
            <Text label="Note about the pictures (optional)" value={g.mediaNote ?? ''} onChange={(v) => update({ mediaNote: v })} />
          </div>
          <PairList title="Features" a="Title" b="Text" items={g.features.map((f) => [f.title, f.text])} onChange={(v) => update({ features: v.map(([title, text]) => ({ title, text })) })} />
          <PairList title="Extra facts" a="Name" b="Value" items={g.facts.map((f) => [f.label, f.value])} onChange={(v) => update({ facts: v.map(([label, value]) => ({ label, value })) })} />
        </Panel>
      ) : (
        <Panel title="No games">Add a game to get started.</Panel>
      )}
    </div>
  );
}

function PairList({ title, a, b, items, onChange }: { title: string; a: string; b: string; items: [string, string][]; onChange: (v: [string, string][]) => void }) {
  return (
    <div className="adm-card">
      <div className="adm-card-head">
        <b>{title}</b>
        <button className="adm-btn small" onClick={() => onChange([...items, ['', '']])}><Plus size={14} /> Add</button>
      </div>
      {items.map(([x, y], i) => (
        <div key={i} className="adm-subitem">
          <div className="adm-row">
            <Text label={a} value={x} onChange={(v) => onChange(items.map((it, k) => (k === i ? [v, it[1]] : it)))} />
            <Text label={b} value={y} onChange={(v) => onChange(items.map((it, k) => (k === i ? [it[0], v] : it)))} />
          </div>
          <ItemTools index={i} count={items.length} onMove={(to) => onChange(move(items, i, to))} onRemove={() => onChange(items.filter((_, k) => k !== i))} />
        </div>
      ))}
    </div>
  );
}
