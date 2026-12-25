import { DEFAULT_LOGO } from '@/lib/content';

/* eslint-disable @next/next/no-img-element */

/** The Games Studio's own menu, under the regular RanEddie header. */
export function GamesNav() {
  return (
    <div className="gs-nav">
      <div className="gs-wrap gs-nav-in">
        <a href="/games" className="gs-logo" aria-label="RanEddie Games home">
          <img src={DEFAULT_LOGO} alt="" width={41} height={32} />
          <span>
            RanEddie
            <b>Games</b>
          </span>
        </a>
        <nav aria-label="RanEddie Games Studio">
          <a href="/games">Home</a>
          <a href="/games#released">Out now</a>
          <a href="/games#videos">Videos</a>
          <a href="/games#coming-soon">Coming soon</a>
        </nav>
      </div>
    </div>
  );
}
