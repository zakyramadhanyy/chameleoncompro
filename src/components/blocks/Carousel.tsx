'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { TransitionLink } from '../chrome/TransitionLink';
import { Art } from './Art';

const GAP = 20;

interface Item { title: string; sub: string; art: string; image?: string; href?: string; action?: string }

/** Moves one card at a time. With `three`, shows three cards across and moves a whole set at a time. */
export function Carousel({ items, three }: { items: Item[]; three?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [size, setSize] = useState({ step: 338, perView: 1 });
  const last = Math.max(0, items.length - size.perView);
  const pages = three ? Math.ceil(items.length / size.perView) : last + 1;
  const current = Math.min(index, pages - 1);
  const first = Math.min(three ? current * size.perView : current, last);
  const go = (i: number) => setIndex(Math.min(Math.max(i, 0), pages - 1));

  useEffect(() => {
    const measure = () => {
      const card = wrap.current?.querySelector<HTMLElement>('.person');
      if (!wrap.current || !card) return;
      const step = card.getBoundingClientRect().width + GAP; // offsetWidth rounds, which drifts over many cards
      setSize({ step, perView: Math.max(1, Math.floor((wrap.current.clientWidth + GAP + 1) / step)) });
    };
    measure();
    addEventListener('resize', measure);
    return () => removeEventListener('resize', measure);
  }, []);

  return (
    <div className={`carousel ${three ? 'three' : ''}`}>
      <div className="track-wrap" ref={wrap}
        onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(current + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}>
        <div className="track" style={{ transform: `translateX(${-first * size.step}px)` }}>
          {items.map((item, i) => {
            const card = (
              <>
                {item.image
                  ? <div className="art"><Image src={item.image} alt="" fill sizes="(max-width:900px) 80vw, 620px" style={{ objectFit: 'cover' }} /></div>
                  : <Art art={item.art} />}
                <div className="meta"><h3>{item.title}</h3><small>{item.sub}</small>{item.action && <span className="btn-pill">{item.action} →</span>}</div>
              </>
            );
            // Cards outside the view stay out of the tab order, otherwise focus would scroll the track
            return item.href
              ? <TransitionLink className="person" key={item.title} href={item.href} tabIndex={i >= first && i < first + size.perView ? undefined : -1}>{card}</TransitionLink>
              : <article className="person" key={item.title}>{card}</article>;
          })}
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
