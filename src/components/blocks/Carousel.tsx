'use client';

import { useEffect, useRef, useState } from 'react';
import { Art } from './Art';

const GAP = 20;

export function Carousel({ items }: { items: { title: string; sub: string; art: string }[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [size, setSize] = useState({ step: 338, perView: 1 });
  const pages = Math.max(1, items.length - size.perView + 1);
  const current = Math.min(index, pages - 1);
  const go = (i: number) => setIndex(Math.min(Math.max(i, 0), pages - 1));

  useEffect(() => {
    const measure = () => {
      const card = wrap.current?.querySelector<HTMLElement>('.person');
      if (!wrap.current || !card) return;
      const step = card.offsetWidth + GAP;
      setSize({ step, perView: Math.max(1, Math.floor(wrap.current.clientWidth / step)) });
    };
    measure();
    addEventListener('resize', measure);
    return () => removeEventListener('resize', measure);
  }, []);

  return (
    <div className="carousel">
      <div className="track-wrap" ref={wrap}
        onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(current + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}>
        <div className="track" style={{ transform: `translateX(${-current * size.step}px)` }}>
          {items.map(item => (
            <article className="person" key={item.title}>
              <Art art={item.art} /><div className="meta"><h3>{item.title}</h3><small>{item.sub}</small></div>
            </article>
          ))}
        </div>
      </div>
      <div className="c-ctrl">
        <button type="button" aria-label="Previous" disabled={current === 0} onClick={() => go(current - 1)}>
          <svg viewBox="0 0 28 20"><path d="M27 10H2m8-8-8 8 8 8" fill="none" stroke="currentColor" /></svg>
        </button>
        <button type="button" aria-label="Next" disabled={current >= pages - 1} onClick={() => go(current + 1)}>
          <svg viewBox="0 0 28 20"><path d="M1 10h25m-8-8 8 8-8 8" fill="none" stroke="currentColor" /></svg>
        </button>
      </div>
      <div className="dots">
        {Array.from({ length: pages }, (_, i) => (
          <button key={i} type="button" className={i === current ? 'on' : undefined} aria-label={`Slide ${i + 1}`} onClick={() => go(i)} />
        ))}
      </div>
    </div>
  );
}
