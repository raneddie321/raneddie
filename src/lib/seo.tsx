/**
 * Structured data (schema.org JSON-LD) for search engines. Invisible on the page.
 * Add official profile URLs (Crunchbase, LinkedIn, X, GitHub…) to SAME_AS.
 */
import type { Metadata } from 'next';
import type { Product, DocPage } from './content';
import type { Game } from './games';
import { absolute } from './links';
import { TRAILERS, type Faq } from './seo-copy';

export const SITE = 'https://raneddie.com';
export const SAME_AS: string[] = [
  'https://www.crunchbase.com/organization/raneddie',
  'https://www.facebook.com/people/RanEddie/61596527725996/?rdid=P8ilncoQVyLpvyMx&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1QuezS6Zfu%2F',
  'https://x.com/RanEddiegk',
  'https://www.instagram.com/raneddie_/',
  'https://www.threads.com/@raneddie_',
  'https://www.youtube.com/@raneddie_inc',
  'https://github.com/RanEddie',
  // 'https://www.linkedin.com/company/…',
];

export function JsonLd({ data }: { data: object }) {
  // Escape "<" so content can never close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export function organizationLd(contactEmail: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE}/#organization`,
        name: 'RanEddie',
        alternateName: ['RanEddie Studio', 'רנאדי'],
        url: SITE,
        logo: { '@type': 'ImageObject', '@id': `${SITE}/#logo`, url: `${SITE}/images/raneddie-logo-square.png`, contentUrl: `${SITE}/images/raneddie-logo-square.png`, width: 512, height: 512, caption: 'RanEddie' },
        image: { '@id': `${SITE}/#logo` },
        description,
        email: contactEmail,
        foundingDate: '2024',
        foundingLocation: { '@type': 'Place', name: 'Israel', address: { '@type': 'PostalAddress', addressCountry: 'IL' } },
        founder: [
          { '@type': 'Person', '@id': `${SITE}/#eddie-katsir`, name: 'Eddie Katsir', jobTitle: 'Co-founder', worksFor: { '@id': `${SITE}/#organization` } },
          { '@type': 'Person', '@id': `${SITE}/#ran-nachshon`, name: 'Ran Nachshon', jobTitle: 'Co-founder', worksFor: { '@id': `${SITE}/#organization` } },
        ],
        member: [{ '@type': 'OrganizationRole', roleName: 'Partner', member: { '@type': 'Person', name: 'Tomer Katsir' } }],
        knowsAbout: ['Artificial intelligence', 'Software development', 'Video games', 'Clothing', 'Digital identity'],
        brand: [
          { '@type': 'Brand', name: 'Fizz', url: 'https://fizz.raneddie.com' },
          { '@type': 'Brand', '@id': 'https://pandband.raneddie.com/#brand', name: 'PandBand', url: 'https://pandband.raneddie.com' },
          { '@type': 'Brand', name: 'RanEddie ID', url: 'https://id.raneddie.com' },
          { '@type': 'Brand', name: 'Floppy', url: `${SITE}/floppy` },
          { '@type': 'Brand', name: 'Snake Brawl', url: `${SITE}/snake-brawl` },
          { '@type': 'Brand', name: 'BIDIBE', url: `${SITE}/games/bidibe` },
        ],
        subOrganization: { '@id': 'https://pandband.raneddie.com/#brand' },
        slogan: 'One Company. Multiple Industries. Unlimited Possibilities.',
        address: { '@type': 'PostalAddress', addressCountry: 'IL' },
        contactPoint: [
          { '@type': 'ContactPoint', contactType: 'customer support', email: contactEmail, url: `${SITE}/contact`, availableLanguage: ['English', 'Hebrew'] },
          { '@type': 'ContactPoint', contactType: 'press', email: 'support@raneddie.com', url: `${SITE}/press` },
        ],
        ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        name: 'RanEddie',
        alternateName: 'רנאדי',
        url: SITE,
        publisher: { '@id': `${SITE}/#organization` },
        inLanguage: 'en',
      },
    ],
  };
}

const APP_CATEGORY: Record<string, string> = {
  AI: 'BusinessApplication', GAME: 'GameApplication', GAMES: 'GameApplication', PRODUCTIVITY: 'BusinessApplication',
  VIDEO: 'MultimediaApplication', CLOUD: 'UtilitiesApplication', EMAIL: 'CommunicationApplication', DEVELOPERS: 'DeveloperApplication',
  SECURITY: 'SecurityApplication', FINANCE: 'FinanceApplication',
};

export function productLd(p: Product) {
  const url = `${SITE}/${p.slug}`;
  const image = p.image ? (p.image.startsWith('http') ? p.image : `${SITE}${p.image}`) : undefined;
  const crumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE}/#products` },
      { '@type': 'ListItem', position: 3, name: p.name, item: url },
    ],
  };
  const category = APP_CATEGORY[p.category];
  const main = category
    ? { '@type': p.category.startsWith('GAME') ? ['SoftwareApplication', 'VideoGame'] : 'SoftwareApplication', applicationCategory: category, operatingSystem: p.platforms.join(', ') || undefined }
    : { '@type': 'Brand' };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { ...main, '@id': `${url}#product`, name: p.name, url, description: p.summary, slogan: p.tagline, image, publisher: { '@id': `${SITE}/#organization` }, ...(category ? {} : { logo: image }) },
      crumbs,
    ],
  };
}

export function docLd(d: DocPage, sectionSlug: string) {
  const url = `${SITE}/docs/${d.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'TechArticle', headline: d.title, description: d.description, url, articleSection: d.section, inLanguage: 'en', publisher: { '@id': `${SITE}/#organization` }, isPartOf: { '@id': `${SITE}/#website` } },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Docs', item: `${SITE}/docs` },
          { '@type': 'ListItem', position: 2, name: d.section, item: `${SITE}/docs/topics/${sectionSlug}` },
          { '@type': 'ListItem', position: 3, name: d.title, item: url },
        ],
      },
    ],
  };
}

// ---------------------------------------------------------------- page metadata

const TWITTER = '@RanEddiegk';

/** Shortens text to what search results show, cutting at a sentence or word. */
export function clip(text: string, max = 160) {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sentence = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
  if (sentence >= 90) return cut.slice(0, sentence + 1);
  return `${t.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[\s,;:–—-]+$/, '')}…`;
}

/** Markdown as one line of plain text, without headings. */
const plain = (md: string) =>
  md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^#{1,6} .*$/gm, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^\s*(?:[-*]|\d+\.)\s+(.*?)\s*$/gm, (_, item: string) => (/[.!?:]$/.test(item) ? item : `${item}.`))
    .replace(/[*_`>|]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/** A docs page's own description, filled up with the start of its text when it is too short to say much. */
export function docDescription(d: DocPage) {
  let own = d.description.trim();
  // The overview shares its first sentence with the product page: say that this one is the help page.
  if (d.slug.endsWith('-overview')) own = `${d.section} help and guides. ${own}`;
  if (own.length >= 110) return clip(own);
  const body = plain(d.body);
  // "In Lu: do this." is usually followed by "With Lu you can do this." Say it once.
  const action = own.match(/^In [^:]+: (.+?)\.?$/)?.[1];
  if (action && body.slice(0, 200).includes(action)) own = '';
  const rest = own && body.startsWith(own) ? body.slice(own.length).trim() : body;
  return clip([own && !/[.!?…]$/.test(own) ? `${own}.` : own, rest].filter(Boolean).join(' ')) || `${d.title}: help from RanEddie Docs.`;
}

/** Title, description, canonical URL, Open Graph and Twitter card for one page. */
export function pageMeta({ title, description, path, type = 'website', absoluteTitle = false, image = '/opengraph-image' }: { title: string; description: string; path: string; type?: 'website' | 'article'; absoluteTitle?: boolean; image?: string }): Metadata {
  description = clip(description);
  // Don't repeat the brand when the title already has it.
  absoluteTitle ||= /raneddie/i.test(title);
  const img = { url: absolute(image), width: 1200, height: 630, alt: title };
  const fullTitle = absoluteTitle ? title : `${title} | RanEddie`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: `${SITE}${path}`, siteName: 'RanEddie', type, locale: 'en_US', images: [img] },
    twitter: { card: 'summary_large_image', title: fullTitle, description, site: TWITTER, creator: TWITTER, images: [img] },
  };
}

/** Docs pages named "<product> FAQ" / "Frequently asked questions" are written as "## Question\nAnswer". */
export function faqLd(d: DocPage) {
  const qa = [...d.body.matchAll(/^## (.+\?)\s*\n([\s\S]*?)(?=\n## |\s*$)/gm)]
    .map(([, q, a]) => ({ q: q.trim(), a: a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`]/g, '').trim() }))
    .filter((x) => x.a);
  if (qa.length < 2) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: qa.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
}

/** Game page: the game, its trailer, breadcrumbs and questions. */
export function gameLd(g: Game, description: string, faq: Faq[] = []) {
  const url = `${SITE}/games/${g.slug}`;
  const org = { '@id': `${SITE}/#organization` };
  const images = [...new Set([g.hero, g.cap, ...g.shots.map((s) => s.src)].filter(Boolean))].map(absolute);
  const facts = g.video && TRAILERS[g.video.src];
  const video = g.video && facts
    ? { '@type': 'VideoObject', '@id': `${url}#trailer`, name: `${g.name} – ${g.video.label}`, description, thumbnailUrl: [absolute(g.video.poster)], contentUrl: absolute(g.video.src), uploadDate: facts.uploaded, duration: `PT${facts.seconds}S`, publisher: org }
    : null;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'VideoGame',
        '@id': `${url}#game`,
        name: g.name,
        url,
        description: g.summary,
        ...(images.length ? { image: images } : {}),
        genre: g.genre,
        keywords: g.tags.join(', '),
        inLanguage: 'en',
        ...(g.status === 'released' ? { gamePlatform: g.platform, operatingSystem: g.platform, applicationCategory: 'GameApplication' } : { creativeWorkStatus: 'In development' }),
        ...(g.version ? { softwareVersion: g.version } : {}),
        ...(g.tags.includes('Single-player') ? { playMode: 'https://schema.org/SinglePlayer' } : {}),
        ...(g.store ? { sameAs: g.store.href } : {}),
        ...(video ? { trailer: { '@id': video['@id'] } } : {}),
        author: org,
        publisher: org,
      },
      ...(video ? [video] : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Games', item: `${SITE}/games` },
          { '@type': 'ListItem', position: 3, name: g.name, item: url },
        ],
      },
      ...(faq.length ? [{ '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : []),
    ],
  };
}

export function productListLd(products: Product[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'RanEddie products',
    itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/${p.slug}`, name: p.name })),
  };
}

export function collectionLd({ name, description, path, items, crumbs }: { name: string; description: string; path: string; items: { title: string; slug: string }[]; crumbs: { name: string; path: string }[] }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name,
        description,
        url: `${SITE}${path}`,
        isPartOf: { '@id': `${SITE}/#website` },
        mainEntity: { '@type': 'ItemList', numberOfItems: items.length, itemListElement: items.slice(0, 100).map((d, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/docs/${d.slug}`, name: d.title })) },
      },
      { '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${SITE}${c.path}` })) },
    ],
  };
}

export function webPageLd({ type = 'WebPage', name, description, path }: { type?: 'WebPage' | 'ContactPage' | 'AboutPage'; name: string; description: string; path: string }) {
  return { '@context': 'https://schema.org', '@type': type, name, description, url: `${SITE}${path}`, isPartOf: { '@id': `${SITE}/#website` }, publisher: { '@id': `${SITE}/#organization` } };
}
