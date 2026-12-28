import type { MetadataRoute } from 'next';
import { getContent } from '@/lib/content-store';
import { absolute } from '@/lib/links';
import { allDocs, sections } from '@/lib/docs';
import { GAME_SEO, TRAILERS } from '@/lib/seo-copy';

const BASE = 'https://raneddie.com';
/** Next.js writes image and video fields into the XML as they are. */
const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// No lastModified: we don't track when a page really changed, and search engines ignore dates that are always "now".
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await getContent();
  const docs = allDocs(content);
  return [
    { url: `${BASE}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/docs`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/support`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/press`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/contact`, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${BASE}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/terms`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/docs/gimbly/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/games`, changeFrequency: 'weekly', priority: 0.9, images: [`${BASE}/games/og.jpg`] },
    ...content.games.map((g) => ({ url: `${BASE}/games/${g.slug}`, changeFrequency: 'monthly' as const, priority: 0.8, ...(g.hero ? { images: [...new Set([g.hero, ...g.shots.map((x) => x.src)])].map((x) => xml(absolute(x))) } : {}), ...(g.video ? { videos: [{ title: xml(`${g.name} – ${g.video.label}`), description: xml(GAME_SEO[g.slug]?.description ?? g.summary), thumbnail_loc: xml(absolute(g.video.poster)), content_loc: xml(absolute(g.video.src)), ...(TRAILERS[g.video.src] ? { duration: TRAILERS[g.video.src].seconds, publication_date: TRAILERS[g.video.src].uploaded } : {}) }] } : {}) })),
    ...content.products.map((p) => ({ url: `${BASE}/${p.slug}`, changeFrequency: 'monthly' as const, priority: 0.9, images: [p.image && /^https?:/.test(p.image) ? p.image : `${BASE}/${p.slug}/opengraph-image`] })),
    ...sections(docs).map((s) => ({ url: `${BASE}/docs/topics/${s.slug}`, changeFrequency: 'monthly' as const, priority: 0.6 })),
    ...docs.map((d) => ({ url: `${BASE}/docs/${d.slug}`, changeFrequency: 'monthly' as const, priority: 0.5 })),
  ];
}
