'use client';

import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  BookOpen,
  Clock,
  ExternalLink,
  FlaskConical,
  Gamepad2,
  Home,
  LayoutDashboard,
  Mail,
  Megaphone,
  ImageIcon,
  LogOut,
  Package,
  Plus,
  Save,
  Settings,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  DEFAULT_CONTENT,
  RESERVED_SLUGS,
  slugify,
  type DocPage,
  type CampaignProduct,
  type LabItem,
  type Product,
  type SiteContent,
  type Slide,
} from '@/lib/content';
import { Area, CtaField, Field, ImageField, ItemTools, Markdown, Panel, Text, VisualField, fetchImages, move, uploadFile, type LibraryImage } from './fields';
import { GamesTab } from './games-tab';
import { OverviewTab } from './overview-tab';

/* eslint-disable @next/next/no-img-element */

export type Tab = 'overview' | 'home' | 'products' | 'games' | 'lab' | 'campaign' | 'docs' | 'site' | 'images' | 'messages' | 'history';
const TABS: { id: Tab; label: string; icon: ReactNode; group?: string }[] = [
  { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={17} /> },
  { id: 'home', label: 'Homepage', icon: <Home size={17} />, group: 'Pages' },
  { id: 'products', label: 'Products', icon: <Package size={17} /> },
  { id: 'games', label: 'Games', icon: <Gamepad2 size={17} /> },
  { id: 'docs', label: 'Docs', icon: <BookOpen size={17} /> },
  { id: 'lab', label: 'About section', icon: <FlaskConical size={17} /> },
  { id: 'campaign', label: 'Campaign', icon: <Megaphone size={17} /> },
  { id: 'images', label: 'Images', icon: <ImageIcon size={17} />, group: 'Manage' },
  { id: 'messages', label: 'Messages', icon: <Mail size={17} /> },
  { id: 'history', label: 'History', icon: <Clock size={17} /> },
  { id: 'site', label: 'Site settings', icon: <Settings size={17} /> },
];

const uid = () => Math.random().toString(36).slice(2, 9);

// ------------------------------------------------------------------ sections

function HomeTab({ c, set }: { c: SiteContent; set: (fn: (c: SiteContent) => SiteContent) => void }) {
  const update = (i: number, patch: Partial<Slide>) =>
    set((c) => ({ ...c, slides: c.slides.map((s, k) => (k === i ? { ...s, ...patch } : s)) }));
  return (
    <>
      <Panel
        title="Hero slides"
        subtitle="The big headlines at the top of the homepage. They rotate every 8 seconds."
        action={
          <button
            className="adm-btn"
            onClick={() =>
              set((c) => ({
                ...c,
                slides: [...c.slides, { ...DEFAULT_CONTENT.slides[1], id: uid(), label: 'NEW', titleLine1: 'New headline.', titleLine2: 'Second line.', visual: 'image', image: '', badge: '' }],
              }))
            }
          >
            <Plus size={15} /> Add slide
          </button>
        }
      >
        {c.slides.map((s, i) => (
          <div key={s.id || i} className="adm-card">
            <div className="adm-card-head">
              <b>Slide {i + 1}: {s.titleLine1 || 'Untitled'}</b>
              <ItemTools
                index={i}
                count={c.slides.length}
                onMove={(to) => set((c) => ({ ...c, slides: move(c.slides, i, to) }))}
                onRemove={() => c.slides.length > 1 && confirm('Delete this slide?') && set((c) => ({ ...c, slides: c.slides.filter((_, k) => k !== i) }))}
              />
            </div>
            <Text label="Small label above the title" value={s.label} onChange={(v) => update(i, { label: v })} />
            <div className="adm-row">
              <Text label="Title — line 1" value={s.titleLine1} onChange={(v) => update(i, { titleLine1: v })} />
              <Text label="Title — line 2 (bold)" value={s.titleLine2} onChange={(v) => update(i, { titleLine2: v })} />
            </div>
            <Area label="Description" value={s.description} onChange={(v) => update(i, { description: v })} />
            <CtaField label="Button" value={s.cta} onChange={(v) => update(i, { cta: v })} />
            <div className="adm-row">
              <VisualField value={s.visual} onChange={(v) => update(i, { visual: v })} />
              <Text label="Badge on the image (optional)" value={s.badge} onChange={(v) => update(i, { badge: v })} />
            </div>
            {s.visual !== 'fizz' && <ImageField label="Image" value={s.image} onChange={(v) => update(i, { image: v })} />}
          </div>
        ))}
      </Panel>
      <Panel title="Products section" subtitle="The heading above the product cards.">
        <div className="adm-card">
          <Text label="Small label" value={c.productsSection.eyebrow} onChange={(v) => set((c) => ({ ...c, productsSection: { ...c.productsSection, eyebrow: v } }))} />
          <Text label="Title" value={c.productsSection.title} onChange={(v) => set((c) => ({ ...c, productsSection: { ...c.productsSection, title: v } }))} />
          <Text label="Subtitle" value={c.productsSection.subtitle} onChange={(v) => set((c) => ({ ...c, productsSection: { ...c.productsSection, subtitle: v } }))} />
        </div>
      </Panel>
    </>
  );
}

function ProductsTab({ c, set }: { c: SiteContent; set: (fn: (c: SiteContent) => SiteContent) => void }) {
  const [sel, setSel] = useState(0);
  const p = c.products[sel];
  const update = (patch: Partial<Product>) =>
    set((c) => ({ ...c, products: c.products.map((x, k) => (k === sel ? { ...x, ...patch } : x)) }));
  const slugProblem = p && (RESERVED_SLUGS.has(p.slug) ? 'This address is used by the site.' : c.products.some((x, k) => k !== sel && x.slug === p.slug) ? 'Another product uses this address.' : null);

  return (
    <div className="adm-split">
      <aside className="adm-list">
        {c.products.map((x, i) => (
          <button key={i} className={i === sel ? 'active' : ''} onClick={() => setSel(i)}>
            {x.image ? <img src={x.image} alt="" /> : <i>{x.name.slice(0, 1) || '?'}</i>}
            <span>
              <b>{x.name || 'Untitled'}</b>
              <small>/{x.slug}</small>
            </span>
          </button>
        ))}
        <button
          className="adm-list-add"
          onClick={() => {
            const n = c.products.length + 1;
            set((c) => ({
              ...c,
              products: [
                ...c.products,
                { ...DEFAULT_CONTENT.products[1], slug: `new-product-${n}`, name: 'New product', category: 'APP', tagline: 'A short tagline.', summary: '', body: '', visual: 'image', image: '', features: [], platforms: [], status: 'coming-soon', showOnHome: false, primaryCta: { label: '', href: '' }, secondaryCta: { label: '', href: '' } },
              ],
            }));
            setSel(c.products.length);
          }}
        >
          <Plus size={15} /> Add product
        </button>
      </aside>
      {p ? (
        <Panel
          title={p.name || 'Untitled product'}
          subtitle={`raneddie.com/${p.slug}`}
          action={
            <div className="adm-actions">
              <ItemTools
                index={sel}
                count={c.products.length}
                onMove={(to) => {
                  set((c) => ({ ...c, products: move(c.products, sel, to) }));
                  setSel(Math.max(0, Math.min(c.products.length - 1, to)));
                }}
                onRemove={() => {
                  if (!confirm(`Delete “${p.name}”? Its page will stop working.`)) return;
                  set((c) => ({ ...c, products: c.products.filter((_, k) => k !== sel) }));
                  setSel(0);
                }}
              />
            </div>
          }
        >
          <div className="adm-card">
            <div className="adm-row">
              <Text label="Name" value={p.name} onChange={(v) => update({ name: v })} />
              <Text
                label="Page address"
                value={p.slug}
                hint={slugProblem ? <span className="adm-error-text">{slugProblem}</span> : `raneddie.com/${p.slug || '…'}`}
                onChange={(v) => update({ slug: slugify(v) })}
              />
            </div>
            <div className="adm-row">
              <Text label="Category" value={p.category} placeholder="BROWSER, GAME, APP…" onChange={(v) => update({ category: v.toUpperCase() })} />
              <Text label="Tagline" value={p.tagline} onChange={(v) => update({ tagline: v })} />
            </div>
            <Area label="Summary" value={p.summary} onChange={(v) => update({ summary: v })} hint="One or two sentences. Used on the page intro and in search results." />
            <div className="adm-row">
              <Field label="Status">
                <select value={p.status} onChange={(e) => update({ status: e.target.value as Product['status'] })}>
                  <option value="available">Available</option>
                  <option value="coming-soon">Coming soon</option>
                </select>
              </Field>
              <Field label="Homepage">
                <select value={p.showOnHome ? 'yes' : 'no'} onChange={(e) => update({ showOnHome: e.target.value === 'yes' })}>
                  <option value="yes">Show a card on the homepage</option>
                  <option value="no">Don't show on the homepage</option>
                </select>
              </Field>
            </div>
          </div>
          <div className="adm-card">
            <div className="adm-card-head"><b>Look</b></div>
            <VisualField value={p.visual} onChange={(v) => update({ visual: v })} />
            {p.visual !== 'fizz' && <ImageField label="Product image" value={p.image} onChange={(v) => update({ image: v })} />}
          </div>
          <div className="adm-card">
            <div className="adm-card-head"><b>Buttons</b></div>
            <CtaField label="Main button" value={p.primaryCta} onChange={(v) => update({ primaryCta: v })} />
            <CtaField label="Second button" value={p.secondaryCta} onChange={(v) => update({ secondaryCta: v })} />
            <Text label="Platforms" value={p.platforms.join(', ')} hint="Comma separated, e.g. Android, iOS, Web" onChange={(v) => update({ platforms: v.split(',').map((s) => s.trim()).filter(Boolean) })} />
          </div>
          <div className="adm-card">
            <div className="adm-card-head">
              <b>Features</b>
              <button className="adm-btn small" onClick={() => update({ features: [...p.features, { title: 'New feature', text: '' }] })}>
                <Plus size={14} /> Add
              </button>
            </div>
            {p.features.map((f, i) => (
              <div key={i} className="adm-subitem">
                <div className="adm-row">
                  <Text label="Title" value={f.title} onChange={(v) => update({ features: p.features.map((x, k) => (k === i ? { ...x, title: v } : x)) })} />
                  <Text label="Text" value={f.text} onChange={(v) => update({ features: p.features.map((x, k) => (k === i ? { ...x, text: v } : x)) })} />
                </div>
                <ItemTools index={i} count={p.features.length} onMove={(to) => update({ features: move(p.features, i, to) })} onRemove={() => update({ features: p.features.filter((_, k) => k !== i) })} />
              </div>
            ))}
          </div>
          <div className="adm-card">
            <Markdown label="About (product page)" value={p.body} onChange={(v) => update({ body: v })} />
          </div>
        </Panel>
      ) : (
        <Panel title="No products">Add a product to get started.</Panel>
      )}
    </div>
  );
}

function LabTab({ c, set }: { c: SiteContent; set: (fn: (c: SiteContent) => SiteContent) => void }) {
  const update = (i: number, patch: Partial<LabItem>) => set((c) => ({ ...c, lab: c.lab.map((x, k) => (k === i ? { ...x, ...patch } : x)) }));
  return (
    <>
      <Panel title="About section" subtitle="About RanEddie, near the bottom of the homepage.">
        <div className="adm-card">
          <div className="adm-row">
            <Text label="Small label" value={c.studio.eyebrow} onChange={(v) => set((c) => ({ ...c, studio: { ...c.studio, eyebrow: v } }))} />
            <Text label="Title" value={c.studio.title} onChange={(v) => set((c) => ({ ...c, studio: { ...c.studio, title: v } }))} />
          </div>
          <Area label="Text" rows={4} value={c.studio.text} onChange={(v) => set((c) => ({ ...c, studio: { ...c.studio, text: v } }))} />
        </div>
      </Panel>
    </>
  );
}

function CampaignTab({ c, set }: { c: SiteContent; set: (fn: (c: SiteContent) => SiteContent) => void }) {
  const k = c.campaign;
  const up = (patch: Partial<SiteContent['campaign']>) => set((c) => ({ ...c, campaign: { ...c.campaign, ...patch } }));
  const upProduct = (i: number, patch: Partial<CampaignProduct>) => up({ products: k.products.map((p, n) => (n === i ? { ...p, ...patch } : p)) });
  return (
    <>
      <Panel title="Campaign" subtitle="The crowdfunding banner on every page and the /support page.">
        <div className="adm-card">
          <div className="adm-card-head"><b>Campaign</b></div>
          <Field label="Show the campaign" hint="Off hides the banner and the campaign buttons on /support.">
            <select value={k.enabled ? 'yes' : 'no'} onChange={(e) => up({ enabled: e.target.value === 'yes' })}>
              <option value="yes">On</option>
              <option value="no">Off</option>
            </select>
          </Field>
          <div className="adm-row">
            <Text label="Campaign link (Headstart)" value={k.url} onChange={(v) => up({ url: v })} />
            <Text label="Last day (YYYY-MM-DD)" value={k.endsAt} placeholder="2027-02-11" hint="The banner hides itself after this day." onChange={(v) => up({ endsAt: v })} />
          </div>
        </div>
        <div className="adm-card">
          <div className="adm-card-head"><b>Banner at the top of every page</b></div>
          <div className="adm-row">
            <Text label="Text" value={k.bannerText} onChange={(v) => up({ bannerText: v })} />
            <Text label="Bold part" value={k.bannerBold} onChange={(v) => up({ bannerBold: v })} />
          </div>
          <Text label="Button" value={k.bannerCta} onChange={(v) => up({ bannerCta: v })} />
        </div>
        <div className="adm-card">
          <div className="adm-card-head"><b>/support page</b></div>
          <div className="adm-row">
            <Text label="Small label" value={k.kicker} onChange={(v) => up({ kicker: v })} />
            <Text label="Title" value={k.title} onChange={(v) => up({ title: v })} />
          </div>
          <Area label="Intro" rows={4} value={k.lead} onChange={(v) => up({ lead: v })} />
          <div className="adm-row">
            <Text label="Main button" value={k.ctaLabel} onChange={(v) => up({ ctaLabel: v })} />
            <Text label="Bottom button" value={k.bottomCtaLabel} onChange={(v) => up({ bottomCtaLabel: v })} />
          </div>
          <Area label="Note under the button" rows={2} value={k.note} onChange={(v) => up({ note: v })} />
        </div>
      </Panel>
      <Panel
        title="Products on the page"
        action={
          <button type="button" className="adm-btn" onClick={() => up({ products: [...k.products, { name: 'New product', text: '', href: '', inDevelopment: true }] })}>
            <Plus size={15} /> Add product
          </button>
        }
      >
        <div className="adm-card">
          <Text label="Section title" value={k.productsTitle} onChange={(v) => up({ productsTitle: v })} />
        </div>
        {k.products.map((p, i) => (
          <div key={i} className="adm-card">
            <div className="adm-card-head">
              <b>{p.name || 'Untitled'}</b>
              <ItemTools
                index={i}
                count={k.products.length}
                onMove={(to) => up({ products: move(k.products, i, to) })}
                onRemove={() => confirm('Remove this product from the page?') && up({ products: k.products.filter((_, n) => n !== i) })}
              />
            </div>
            <div className="adm-row">
              <Text label="Name" value={p.name} onChange={(v) => upProduct(i, { name: v })} />
              <Text label="Link (optional)" value={p.href} placeholder="fizz.raneddie.com" onChange={(v) => upProduct(i, { href: v })} />
            </div>
            <Area label="Description" rows={2} value={p.text} onChange={(v) => upProduct(i, { text: v })} />
            <Field label="Status">
              <select value={p.inDevelopment ? 'dev' : 'live'} onChange={(e) => upProduct(i, { inDevelopment: e.target.value === 'dev' })}>
                <option value="live">Available</option>
                <option value="dev">In development (shows a badge)</option>
              </select>
            </Field>
          </div>
        ))}
      </Panel>
      <Panel title="Where the money goes and sharing">
        <div className="adm-card">
          <Text label="Section title" value={k.moneyTitle} onChange={(v) => up({ moneyTitle: v })} />
          <Area label="Items (one per line)" rows={8} value={k.money.join('\n')} onChange={(v) => up({ money: v.split('\n') })} />
        </div>
        <div className="adm-card">
          <Text label="Sharing title" value={k.shareTitle} onChange={(v) => up({ shareTitle: v })} />
          <Area label="Sharing text" rows={2} value={k.shareText} onChange={(v) => up({ shareText: v })} />
          <Area label="Message people send when they share" rows={2} value={k.shareMessage} hint="Used for WhatsApp and X. The link to raneddie.com/support is added automatically." onChange={(v) => up({ shareMessage: v })} />
        </div>
      </Panel>
    </>
  );
}

function DocsTab({ c, set }: { c: SiteContent; set: (fn: (c: SiteContent) => SiteContent) => void }) {
  const [sel, setSel] = useState(0);
  const [filter, setFilter] = useState('');
  const d = c.docs[sel];
  const sections = useMemo(() => [...new Set(c.docs.map((x) => x.section))], [c.docs]);
  const [openSection, setOpenSection] = useState<string | null>(d?.section ?? null);
  const update = (patch: Partial<DocPage>) => set((c) => ({ ...c, docs: c.docs.map((x, k) => (k === sel ? { ...x, ...patch } : x)) }));
  const q = filter.trim().toLowerCase();
  const matches = (x: DocPage) => !q || `${x.title} ${x.slug} ${x.section}`.toLowerCase().includes(q);

  return (
    <div className="adm-split">
      <aside className="adm-list">
        <div className="adm-card compact">
          <Text label="Docs title" value={c.docsHome.title} onChange={(v) => set((c) => ({ ...c, docsHome: { ...c.docsHome, title: v } }))} />
          <Text label="Docs subtitle" value={c.docsHome.subtitle} onChange={(v) => set((c) => ({ ...c, docsHome: { ...c.docsHome, subtitle: v } }))} />
        </div>
        <input className="adm-list-search" placeholder={`Search ${c.docs.length} pages`} value={filter} onChange={(e) => setFilter(e.target.value)} />
        {sections.map((s) => {
          const items = c.docs.map((x, i) => [x, i] as const).filter(([x]) => x.section === s && matches(x));
          if (!items.length) return null;
          const open = !!q || openSection === s;
          return (
            <div key={s} className="adm-list-group">
              <button className="adm-list-section" onClick={() => setOpenSection(open && !q ? null : s)} aria-expanded={open}>
                <span>{s}</span>
                <small>{items.length}</small>
              </button>
              {open &&
                items.map(([x, i]) => (
                  <button key={x.slug + i} className={i === sel ? 'active' : ''} onClick={() => setSel(i)}>
                    <span>
                      <b>{x.title || 'Untitled'}</b>
                      <small>/docs/{x.slug}</small>
                    </span>
                  </button>
                ))}
            </div>
          );
        })}
        <button
          className="adm-list-add"
          onClick={() => {
            const section = d?.section ?? 'Get started';
            set((c) => ({ ...c, docs: [...c.docs, { slug: `new-page-${Date.now().toString(36)}`, section, title: 'New page', description: '', body: '## First heading\nWrite here.' }] }));
            setSel(c.docs.length);
            setOpenSection(section);
          }}
        >
          <Plus size={15} /> Add page
        </button>
      </aside>
      {d ? (
        <Panel
          title={d.title || 'Untitled page'}
          subtitle={`raneddie.com/docs/${d.slug}`}
          action={
            <div className="adm-actions">
              <a className="adm-btn small" href={`/docs/${d.slug}`} target="_blank" rel="noreferrer">
                <ExternalLink size={14} /> Open
              </a>
              <button
                className="adm-btn small"
                onClick={() => {
                  if (!confirm(`Delete “${d.title}”?`)) return;
                  set((c) => ({ ...c, docs: c.docs.filter((_, k) => k !== sel) }));
                  setSel(0);
                }}
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          }
        >
          <div className="adm-card">
            <div className="adm-row">
              <Text label="Title" value={d.title} onChange={(v) => update({ title: v })} />
              <Text label="Address" value={d.slug} hint={`raneddie.com/docs/${d.slug}`} onChange={(v) => update({ slug: slugify(v) })} />
            </div>
            <div className="adm-row">
              <Field label="Section" hint="Pick one, or type a new section name.">
                <input list="adm-sections" value={d.section} onChange={(e) => update({ section: e.target.value })} />
                <datalist id="adm-sections">{sections.map((s) => <option key={s} value={s} />)}</datalist>
              </Field>
              <Text label="Short description" value={d.description} onChange={(v) => update({ description: v })} />
            </div>
            <Markdown label="Page content" rows={22} value={d.body} onChange={(v) => update({ body: v })} />
          </div>
        </Panel>
      ) : (
        <Panel title="No pages">Add a docs page to get started.</Panel>
      )}
    </div>
  );
}

function SiteTab({ c, set }: { c: SiteContent; set: (fn: (c: SiteContent) => SiteContent) => void }) {
  const site = (patch: Partial<SiteContent['site']>) => set((c) => ({ ...c, site: { ...c.site, ...patch } }));
  return (
    <Panel title="Site settings" subtitle="Logo, search-engine text, the top-right button and the footer.">
      <div className="adm-card">
        <ImageField label="Logo" value={c.site.logo} onChange={(v) => site({ logo: v })} />
        <Text label="Browser tab title" value={c.site.title} onChange={(v) => site({ title: v })} />
        <Area label="Search-engine description" value={c.site.description} onChange={(v) => site({ description: v })} />
        <CtaField label="Top-right button" value={c.site.navCta} onChange={(v) => site({ navCta: v })} />
        <div className="adm-row">
          <Text label="Contact email" value={c.site.contactEmail} onChange={(v) => site({ contactEmail: v })} />
          <Text label="Footer text" value={c.site.footerText} onChange={(v) => site({ footerText: v })} />
        </div>
      </div>
    </Panel>
  );
}

function ImagesTab() {
  const [images, setImages] = useState<LibraryImage[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const load = useCallback(() => {
    fetchImages()
      .then(setImages)
      .catch((e: Error) => setMsg(e.message));
  }, []);
  useEffect(load, [load]);
  return (
    <Panel
      title="Images"
      subtitle="Everything you uploaded. Big photos are made smaller automatically. Copy a link to use an image anywhere, including in docs."
      action={
        <>
          <button className="adm-btn" disabled={busy} onClick={() => input.current?.click()}>
            <Upload size={15} /> {busy ? 'Uploading…' : 'Upload image'}
          </button>
          <input
            ref={input}
            type="file"
            accept="image/*"
            hidden
            multiple
            onChange={async (e) => {
              const files = [...(e.target.files ?? [])];
              e.target.value = '';
              setBusy(true);
              setMsg(null);
              try {
                for (const f of files) await uploadFile(f);
                load();
              } catch (err) {
                setMsg(err instanceof Error ? err.message : 'Upload failed.');
              } finally {
                setBusy(false);
              }
            }}
          />
        </>
      }
    >
      {msg && <div className="adm-alert error">{msg}</div>}
      {images === null ? (
        !msg && <p className="adm-muted">Loading…</p>
      ) : images.length === 0 ? (
        <p className="adm-muted">No images uploaded yet.</p>
      ) : (
        <div className="adm-gallery">
          {images.map((im) => (
            <figure key={im.url}>
              <img src={im.url} alt={im.name} loading="lazy" />
              <figcaption>
                <button
                  className="adm-link"
                  onClick={() => {
                    navigator.clipboard.writeText(im.url);
                    setMsg(null);
                  }}
                >
                  Copy link
                </button>
                <small>{Math.round(im.size / 1024)} KB</small>
                <button
                  className="adm-link danger"
                  aria-label={`Delete ${im.name}`}
                  onClick={async () => {
                    if (!confirm('Delete this image for good?')) return;
                    const res = await fetch('/api/admin/images', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: im.url }) });
                    setMsg(res.ok ? null : (((await res.json().catch(() => ({}))) as { error?: string }).error ?? 'Could not delete the image.'));
                    load();
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </Panel>
  );
}

type Msg = { id: string; at: number; name: string; email: string; topic: string; message: string };

function MessagesTab() {
  const [msgs, setMsgs] = useState<Msg[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(() => {
    fetch('/api/admin/messages', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d: { messages?: Msg[]; error?: string }) => {
        setError(d.messages ? null : (d.error ?? 'Could not load the messages.'));
        if (d.messages) setMsgs(d.messages);
      })
      .catch(() => setError('Could not load the messages.'));
  }, []);
  useEffect(load, [load]);
  return (
    <Panel title="Messages" subtitle="Sent from the contact form at raneddie.com/contact." action={<button className="adm-btn" onClick={load}>Refresh</button>}>
      {error && <div className="adm-alert error">{error}</div>}
      {msgs === null ? (
        !error && <p className="adm-muted">Loading…</p>
      ) : msgs.length === 0 ? (
        <p className="adm-muted">No messages yet.</p>
      ) : (
        msgs.map((m) => (
          <div key={m.id} className="adm-card">
            <div className="adm-card-head">
              <b>{m.name} · <a href={`mailto:${m.email}?subject=${encodeURIComponent('Re: ' + m.topic)}`}>{m.email}</a></b>
              <span className="adm-muted" style={{ fontSize: 12 }}>{m.topic} · {new Date(m.at).toLocaleString()}</span>
            </div>
            <p style={{ margin: 0, whiteSpace: 'pre-wrap', fontSize: 14, lineHeight: 1.6 }}>{m.message}</p>
            <div className="adm-actions">
              <a className="adm-btn small" href={`mailto:${m.email}?subject=${encodeURIComponent('Re: ' + m.topic)}`}>Reply by email</a>
              <button
                className="adm-btn small"
                onClick={async () => {
                  if (!confirm('Delete this message?')) return;
                  await fetch('/api/admin/messages', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: m.id }) });
                  load();
                }}
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>
        ))
      )}
    </Panel>
  );
}

function HistoryTab({ onRestored }: { onRestored: (c: SiteContent, version: string) => void }) {
  const [versions, setVersions] = useState<{ id: string; savedAt: number }[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(() => {
    fetch('/api/admin/history', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d: { versions?: { id: string; savedAt: number }[]; error?: string }) => {
        setError(d.versions ? null : (d.error ?? 'Could not load the history.'));
        if (d.versions) setVersions(d.versions);
      })
      .catch(() => setError('Could not load the history.'));
  }, []);
  useEffect(load, [load]);
  return (
    <Panel title="History" subtitle="Every time you publish, a copy is kept (the last 200). Restoring publishes that version again.">
      {error && <div className="adm-alert error">{error}</div>}
      {versions === null ? (
        !error && <p className="adm-muted">Loading…</p>
      ) : versions.length === 0 ? (
        <p className="adm-muted">Nothing published from the Studio yet — the site shows its original content.</p>
      ) : (
        <div className="adm-history">
          {versions.map((v, i) => (
            <div key={v.id}>
              <span>
                <b>{new Date(v.savedAt).toLocaleString()}</b>
                {i === 0 && <em>Live</em>}
              </span>
              {i > 0 && (
                <button
                  className="adm-btn small"
                  disabled={!!busy}
                  onClick={async () => {
                    if (!confirm('Publish this older version? Your current content stays in History.')) return;
                    setBusy(v.id);
                    const res = await fetch('/api/admin/restore', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: v.id }) });
                    const data = (await res.json().catch(() => ({}))) as { content?: SiteContent; version?: string; error?: string };
                    setBusy(null);
                    if (data.content && data.version) {
                      onRestored(data.content, data.version);
                      load();
                    } else alert(data.error ?? 'Restore failed.');
                  }}
                >
                  {busy === v.id ? 'Restoring…' : 'Restore'}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </Panel>
  );
}

// ------------------------------------------------------------------ app shell

/** Unpublished work is kept in this browser, so closing the tab never loses it. */
const DRAFT_KEY = 're-studio-draft';
type Draft = { at: number; version: string; content: SiteContent };
function storeDraft(version: string, content: SiteContent) {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ at: Date.now(), version, content } satisfies Draft));
  } catch {
    // Browser storage is full or blocked: publishing still works.
  }
}

export default function AdminApp({ initial, initialVersion, storageReady }: { initial: SiteContent; initialVersion: string; storageReady: boolean }) {
  const [tab, setTab] = useState<Tab>('overview');
  const [version, setVersion] = useState(initialVersion);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [content, setContent] = useState(initial);
  const [saved, setSaved] = useState(JSON.stringify(initial));
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ tone: 'ok' | 'error'; text: string } | null>(null);
  const dirty = JSON.stringify(content) !== saved;

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (!dirty) return;
      if (!draft) storeDraft(version, content);
      e.preventDefault();
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty, draft, version, content]);

  useEffect(() => {
    try {
      const d = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? 'null') as Draft | null;
      if (d?.content && JSON.stringify(d.content) !== JSON.stringify(initial)) setDraft(d);
    } catch {}
  }, [initial]);
  useEffect(() => {
    // While an older draft is waiting for an answer, leave it alone.
    if (draft) return;
    const t = setTimeout(() => {
      if (dirty) storeDraft(version, content);
      else localStorage.removeItem(DRAFT_KEY);
    }, 800);
    return () => clearTimeout(t);
  }, [content, dirty, version, draft]);

  const adopt = (c: SiteContent, v: string, text: string) => {
    setContent(c);
    setSaved(JSON.stringify(c));
    setVersion(v);
    setDraft(null);
    setNotice({ tone: 'ok', text });
  };

  const save = useRef(() => {});
  save.current = () => {
    if (dirty && !busy && storageReady) publish();
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        save.current();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  async function publish() {
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch('/api/admin/content', { method: 'PUT', headers: { 'Content-Type': 'application/json', 'X-Base-Version': version }, body: JSON.stringify(content) });
      const data = (await res.json().catch(() => ({}))) as { content?: SiteContent; version?: string; error?: string };
      if (res.status === 401) return window.location.reload();
      if (!res.ok || !data.content || !data.version) throw new Error(data.error ?? 'Save failed.');
      adopt(data.content, data.version, 'Published. The live site updates within a few seconds.');
    } catch (err) {
      setNotice({ tone: 'error', text: err instanceof Error ? err.message : 'Save failed.' });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="adm">
      <aside className="adm-nav">
        <div className="adm-brand">
          <img src="/images/raneddie-mark.png" alt="" width={40} height={31} />
          <div>
            <b>RanEddie Studio</b>
            <small>Website editor</small>
          </div>
        </div>
        <nav>
          {TABS.map((t) => (
            <Fragment key={t.id}>
              {t.group && <span className="adm-nav-group">{t.group}</span>}
              <button className={t.id === tab ? 'active' : ''} aria-current={t.id === tab ? 'page' : undefined} onClick={() => setTab(t.id)}>
                {t.icon} {t.label}
              </button>
            </Fragment>
          ))}
        </nav>
        <div className="adm-nav-foot">
          <a href="https://raneddie.com" target="_blank" rel="noreferrer">
            <ExternalLink size={15} /> View live site
          </a>
          <button
            onClick={async () => {
              if (dirty && !confirm('You have unpublished changes. Sign out anyway?')) return;
              await fetch('/api/admin/logout', { method: 'POST' });
              window.location.reload();
            }}
          >
            <LogOut size={15} /> Sign out
          </button>
        </div>
      </aside>

      <div className="adm-main">
        <header className="adm-top">
          <h1>{TABS.find((t) => t.id === tab)?.label}</h1>
          <div className="adm-top-actions">
            {dirty ? <span className="adm-dirty">Unpublished changes</span> : <span className="adm-clean">All changes published</span>}
            {dirty && (
              <button className="adm-btn ghost" onClick={() => confirm('Discard all unpublished changes?') && setContent(JSON.parse(saved))}>
                Discard
              </button>
            )}
            <button className="adm-btn primary" onClick={publish} disabled={busy || !dirty || !storageReady} title="Ctrl + S">
              <Save size={15} /> {busy ? 'Publishing…' : 'Publish'}
            </button>
          </div>
        </header>
        {!storageReady && (
          <div className="adm-alert error">The database isn&apos;t connected yet. In Vercel open this project → Storage → Create Database → Neon, connect it, then redeploy. Until then you can look around, but publishing and uploading are off.</div>
        )}
        {draft && (
          <div className="adm-alert info">
            <span>You have unpublished work from {new Date(draft.at).toLocaleString()}.{draft.version !== version && ' The site was published again since then; restoring this will replace those newer changes when you publish.'}</span>
            <button className="adm-btn small" onClick={() => { setContent(draft.content); setDraft(null); }}>Restore it</button>
            <button className="adm-btn small ghost" onClick={() => { localStorage.removeItem(DRAFT_KEY); setDraft(null); }}>Delete it</button>
          </div>
        )}
        {notice && <div className={`adm-alert ${notice.tone === 'ok' ? 'ok' : 'error'}`}>{notice.text}</div>}

        {tab === 'overview' && <OverviewTab c={content} dirty={dirty} open={setTab} onImported={(c, v) => adopt(c, v, 'The old content was copied and published.')} />}
        {tab === 'games' && <GamesTab c={content} set={setContent} />}
        {tab === 'home' && <HomeTab c={content} set={setContent} />}
        {tab === 'products' && <ProductsTab c={content} set={setContent} />}
        {tab === 'lab' && <LabTab c={content} set={setContent} />}
        {tab === 'campaign' && <CampaignTab c={content} set={setContent} />}
        {tab === 'docs' && <DocsTab c={content} set={setContent} />}
        {tab === 'site' && <SiteTab c={content} set={setContent} />}
        {tab === 'images' && <ImagesTab />}
        {tab === 'messages' && <MessagesTab />}
        {tab === 'history' && (
          <HistoryTab
            onRestored={(c, v) => adopt(c, v, 'Older version restored and published.')}
          />
        )}
      </div>
    </div>
  );
}
