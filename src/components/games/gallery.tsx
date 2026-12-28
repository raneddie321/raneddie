'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';
import type { Game } from '@/lib/games';

/* eslint-disable @next/next/no-img-element */

/** Video and screenshots with a thumbnail strip. */
export function Gallery({ game }: { game: Game }) {
  const [i, setI] = useState(0);
  const items = [...(game.video ? [{ video: true as const, src: game.video.poster, alt: `${game.name} ${game.video.label}`, portrait: false }] : []), ...game.shots.map((s) => ({ video: false as const, ...s }))];
  const cur = items[i];
  if (!cur) return game.hero ? <div className="gs-screen"><img src={game.hero} alt={game.name} /></div> : <div className="gs-screen" />;
  return (
    <div className="gs-gallery">
      <div className="gs-screen">
        {cur.video ? (
          <video key="v" src={game.video!.src} poster={game.video!.poster} controls playsInline preload="metadata" aria-label={cur.alt} />
        ) : (
          <>
            {cur.portrait && <img src={cur.src} alt="" className="gs-screen-blur" aria-hidden />}
            <img key={cur.src} src={cur.src} alt={cur.alt} className={cur.portrait ? 'portrait' : ''} />
          </>
        )}
      </div>
      {items.length > 1 && (
        <div className="gs-strip">
          {items.map((it, n) => (
            <button key={n} type="button" className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={it.video ? `Play ${game.video!.label}` : it.alt} aria-current={n === i}>
              <img src={it.src} alt={it.alt} loading="lazy" />
              {it.video && <Play size={22} fill="currentColor" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
