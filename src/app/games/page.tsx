import { Featured } from '@/components/games/featured';
import { GameCard } from '@/components/games/game-card';
import { getContent } from '@/lib/content-store';
import { JsonLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'RanEddie Games: Horror, Arcade and Action Games',
  description: 'Play the horror game BIDIBE on Windows, and Snake Brawl and LOCKRING on Android. See trailers, screenshots and upcoming games from RanEddie Games Studio.',
  path: '/games',
  image: '/games/og.jpg',
});

export const revalidate = 600;

export default async function GamesPage() {
  const { games } = await getContent();
  const released = games.filter((g) => g.status === 'released');
  const comingSoon = games.filter((g) => g.status === 'coming-soon');
  const videos = released.filter((g) => g.video);
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'RanEddie Games', itemListElement: games.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.name, url: `https://raneddie.com/games/${g.slug}` })) }} />
      <h1 className="gs-sr">RanEddie Games Studio</h1>
      {released.length > 0 && <Featured games={released} />}

 {released.length > 0 && <section id="released" className="gs-wrap gs-sec">
        <h2>Out now</h2>
        <div className="gs-row three">{released.map((g) => <GameCard key={g.slug} game={g} />)}</div>
      </section>}

      {videos.length > 0 && <section id="videos" className="gs-wrap gs-sec">
        <h2>Watch</h2>
        <div className="gs-videos">
          {videos.map((g) => (
            <figure key={g.slug}>
              <video src={g.video!.src} poster={g.video!.poster} controls playsInline preload="none" aria-label={`${g.name} ${g.video!.label}`} />
              <figcaption><a href={`/games/${g.slug}`}>{g.name}</a><span>{g.video!.label}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>}

      {comingSoon.length > 0 && <section id="coming-soon" className="gs-wrap gs-sec">
        <h2>Coming soon</h2>
        <p className="gs-sub">Ideas we are working on. The art is concept art, and things will change.</p>
        <div className="gs-row four">{comingSoon.map((g) => <GameCard key={g.slug} game={g} />)}</div>
      </section>}
    </>
  );
}
