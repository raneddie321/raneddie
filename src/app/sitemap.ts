import type { MetadataRoute } from 'next';
import { getContent } from '@/lib/content-store';
import { absolute } from '@/lib/links';
import { allDocs, sections } from '@/lib/docs';

const BASE = 'https://raneddie.com';
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await getContent();
  const docs = allDocs(content);
  const now = new Date();
  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/docs`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/support`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/press`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${BASE}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/docs/gimbly/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/games`, lastModified: now, changeFrequency: 'weekly', priority: 0.9, images: [`${BASE}/games/og.jpg`] },
    ...content.games.map((g) => ({ url: `${BASE}/games/${g.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8, ...(g.hero ? { images: [absolute(g.hero)] } : {}) })),
    ...content.products.map((p) => ({ url: `${BASE}/${p.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.9, images: [p.image && /^https?:/.test(p.image) ? p.image : `${BASE}/${p.slug}/opengraph-image`] })),
    ...sections(docs).map((s) => ({ url: `${BASE}/docs/topics/${s.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.6 })),
    ...docs.map((d) => ({ url: `${BASE}/docs/${d.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.5 })),
  ];
}
