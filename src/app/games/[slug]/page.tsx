import { notFound } from 'next/navigation';
import { ArrowUpRight, TriangleAlert } from 'lucide-react';
import { GameCard } from '@/components/games/game-card';
import { Gallery } from '@/components/games/gallery';
import { getContent } from '@/lib/content-store';
import { GAMES_DEVELOPER } from '@/lib/games';
import { absolute } from '@/lib/links';
import { JsonLd, pageMeta } from '@/lib/seo';

/* eslint-disable @next/next/no-img-element */

export const revalidate = 600;
export const generateStaticParams = async () => (await getContent()).games.map((g) => ({ slug: g.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const g = (await getContent()).games.find((x) => x.slug === slug);
  if (!g) return {};
  return pageMeta({ title: `${g.name} | RanEddie Games`, description: g.summary, path: `/games/${g.slug}`, // Built-in games have a ready-made share picture next to their hero image.
    image: g.hero.replace(/^(\/games\/[^/]+)\/hero\.jpg$/, '$1/og.jpg') || '/games/og.jpg' });
}

export default async function GamePage({ params }: Props) {
  const { slug } = await params;
  const { games } = await getContent();
  const g = games.find((x) => x.slug === slug);
  if (!g) notFound();
  const out = g.status === 'released';
  const more = games.filter((x) => x.slug !== g.slug).slice(0, 4);
  const facts = [
    { label: 'Genre', value: g.genre },
    { label: 'Platform', value: g.platform },
    ...(g.version ? [{ label: 'Version', value: g.version }] : []),
    ...g.facts,
    { label: 'Developer', value: GAMES_DEVELOPER },
  ];
  const url = `https://raneddie.com/games/${g.slug}`;
  return (
    <div className="gs-page" style={{ '--g': g.accent } as React.CSSProperties}>
      {out && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'VideoGame',
            name: g.name,
            url,
            description: g.summary,
            image: absolute(g.hero),
            genre: g.genre,
            gamePlatform: g.platform,
            operatingSystem: g.platform,
            applicationCategory: 'GameApplication',
            ...(g.version ? { softwareVersion: g.version } : {}),
            author: { '@type': 'Organization', name: 'RanEddie', url: 'https://raneddie.com' },
          }}
        />
      )}
      {g.hero && <div className="gs-page-bg" aria-hidden><img src={g.hero} alt="" /></div>}
      <div className="gs-wrap">
        <header className="gs-title">
          <h1>{g.name}</h1>
          <p>{g.tagline}</p>
        </header>
        <div className="gs-top">
          <Gallery game={g} />
          <aside className="gs-side">
            <p>{g.summary}</p>
            <dl>{facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
            <ul className="gs-tags">{g.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </aside>
        </div>

        <div className="gs-buy">
          <div>
            <h2>{out ? `Play ${g.name}` : `${g.name} is in development`}</h2>
            <span>{out ? g.platform : 'No release date yet. Follow RanEddie for news.'}</span>
          </div>
          {g.store ? (
            <a className="gs-btn big" href={g.store.href} target="_blank" rel="noopener noreferrer">{g.store.label} <ArrowUpRight size={19} /></a>
          ) : out ? (
            g.storeNote && <span className="gs-soon">{g.storeNote}</span>
          ) : (
            <a className="gs-btn big" href="https://www.youtube.com/@raneddie_inc" target="_blank" rel="noopener noreferrer">Follow on YouTube <ArrowUpRight size={19} /></a>
          )}
        </div>
        {g.warning && <p className="gs-warn"><TriangleAlert size={19} /> {g.warning}</p>}

        <section className="gs-about">
          <div>
            <h2>About this game</h2>
            {g.about.map((p) => <p key={p}>{p}</p>)}
            <p className="gs-note">{out ? g.mediaNote : 'The image on this page is concept art.'}</p>
          </div>
          <dl>{g.features.map((f) => <div key={f.title}><dt>{f.title}</dt><dd>{f.text}</dd></div>)}</dl>
        </section>

        <section className="gs-sec">
          <h2>More games</h2>
          <div className="gs-row four">{more.map((x) => <GameCard key={x.slug} game={x} />)}</div>
        </section>
      </div>
    </div>
  );
}
