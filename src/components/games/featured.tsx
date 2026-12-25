'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Game } from '@/lib/games';

/* eslint-disable @next/next/no-img-element */

/** Large featured carousel: key art on the left, details and screenshots on the right. */
export function Featured({ games }: { games: Game[] }) {
  const [i, setI] = useState(0);
  const [shot, setShot] = useState<string | null>(null);
  const hold = useRef(false);
  const go = (n: number) => {
    setShot(null);
    setI((n + games.length) % games.length);
  };
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => {
      if (hold.current || document.hidden) return;
      setShot(null);
      setI((n) => (n + 1) % games.length);
    }, 7000);
    return () => clearInterval(t);
  }, [games.length, i]);

  return (
    <section
      className="gs-feat"
      aria-roledescription="carousel"
      aria-label="Featured games"
      style={{ '--g': games[i].accent } as React.CSSProperties}
      onMouseEnter={() => (hold.current = true)}
      onMouseLeave={() => (hold.current = false)}
      onFocus={() => (hold.current = true)}
      onBlur={() => (hold.current = false)}
    >
      <div className="gs-feat-bg" aria-hidden>
        {games.map((g, n) => g.hero && <img key={g.slug} src={g.hero} alt="" className={n === i ? 'on' : ''} />)}
      </div>
      <div className="gs-wrap">
        <div className="gs-stage">
          {games.map((g, n) => (
            <div key={g.slug} className={n === i ? 'gs-slide on' : 'gs-slide'} aria-hidden={n !== i} inert={n !== i}>
              <a href={`/games/${g.slug}`} className="gs-slide-art" tabIndex={-1} aria-hidden>
                {g.hero && <img src={g.hero} alt="" fetchPriority={n === 0 ? 'high' : 'low'} />}
                {n === i && shot && <img key={shot} src={shot} alt="" className="gs-peek" />}
              </a>
              <div className="gs-slide-info">
                <h2><a href={`/games/${g.slug}`}>{g.name}</a></h2>
                <p>{g.tagline}</p>
                <div className="gs-minis">
                  {g.shots.slice(0, 4).map((s) => (
                    <button key={s.src} type="button" aria-label={`Preview: ${s.alt}`} onMouseEnter={() => setShot(s.src)} onMouseLeave={() => setShot(null)} onFocus={() => setShot(s.src)} onBlur={() => setShot(null)}>
                      <img src={s.src} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
                <div className="gs-slide-foot">
                  <span>{g.platform}</span>
                  <a href={`/games/${g.slug}`} className="gs-btn">View game</a>
                </div>
              </div>
            </div>
          ))}
          <button type="button" className="gs-arrow l" onClick={() => go(i - 1)} aria-label="Previous game"><ChevronLeft /></button>
          <button type="button" className="gs-arrow r" onClick={() => go(i + 1)} aria-label="Next game"><ChevronRight /></button>
        </div>
        <div className="gs-dots">
          {games.map((g, n) => <button key={g.slug} type="button" className={n === i ? 'on' : ''} onClick={() => go(n)} aria-label={`Show ${g.name}`} aria-current={n === i} />)}
        </div>
      </div>
    </section>
  );
}
