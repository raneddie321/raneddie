import { Featured } from '@/components/games/featured';
import { GameCard } from '@/components/games/game-card';
import { COMING_SOON, GAMES, RELEASED } from '@/lib/games';
import { JsonLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'RanEddie Games Studio',
  description: 'Games by RanEddie Games Studio: BIDIBE, Snake Brawl and LOCKRING are out now, with Stick Man Life, Backzone, Moonpost and Stormwick on the way.',
  path: '/games',
  image: '/games/og.jpg',
});

export default function GamesPage() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'RanEddie Games', itemListElement: GAMES.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.name, url: `https://raneddie.com/games/${g.slug}` })) }} />
      <h1 className="gs-sr">RanEddie Games Studio</h1>
      <Featured games={RELEASED} />

      <section id="released" className="gs-wrap gs-sec">
        <h2>Out now</h2>
        <div className="gs-row three">{['snake-brawl', 'lockring', 'bidibe'].map((s) => <GameCard key={s} game={RELEASED.find((g) => g.slug === s)!} />)}</div>
      </section>

      <section id="videos" className="gs-wrap gs-sec">
        <h2>Watch</h2>
        <div className="gs-videos">
          {RELEASED.filter((g) => g.video).map((g) => (
            <figure key={g.slug}>
              <video src={g.video!.src} poster={g.video!.poster} controls playsInline preload="none" aria-label={`${g.name} ${g.video!.label}`} />
              <figcaption><a href={`/games/${g.slug}`}>{g.name}</a><span>{g.video!.label}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="coming-soon" className="gs-wrap gs-sec">
        <h2>Coming soon</h2>
        <p className="gs-sub">Ideas we are working on. The art is concept art, and things will change.</p>
        <div className="gs-row four">{COMING_SOON.map((g) => <GameCard key={g.slug} game={g} />)}</div>
      </section>
    </>
  );
}
