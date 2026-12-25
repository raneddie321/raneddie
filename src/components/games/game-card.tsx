'use client';

import { useRef } from 'react';
import type { Game } from '@/lib/games';

/* eslint-disable @next/next/no-img-element */

/** Box-art card. Released games play a silent preview while hovered. */
export function GameCard({ game }: { game: Game }) {
  const v = useRef<HTMLVideoElement>(null);
  const play = () => {
    const el = v.current;
    if (!el || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    if (!el.src) el.src = game.video!.src;
    el.currentTime = 2;
    el.play().catch(() => {});
  };
  return (
    <a href={`/games/${game.slug}`} className="gs-card" style={{ '--g': game.accent } as React.CSSProperties} onMouseEnter={play} onMouseLeave={() => v.current?.pause()}>
      <span className="gs-card-art">
        {(game.cap || game.hero) && <img src={game.cap || game.hero} alt={`${game.name} box art`} loading="lazy" width={600} height={800} />}
        {game.video && <video ref={v} muted loop playsInline preload="none" aria-hidden />}
      </span>
      <span className="gs-card-body">
        <b>{game.name}</b>
        <small>{game.genre}</small>
        <em className={game.status}>{game.status === 'released' ? game.platform : 'In development'}</em>
      </span>
    </a>
  );
}
