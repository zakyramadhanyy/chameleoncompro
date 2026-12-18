'use client';

import { useRef, useState, type PointerEvent } from 'react';
import { offers, proof } from '@/content/home';
import { OfferArt } from '../blocks/OfferArt';
import { TransitionLink } from '../chrome/TransitionLink';

/** Right-hand panel of the home page: what Chameleon sells, plus one piece of related work. */
export function HomeOffers() {
  const preview = useRef<HTMLDivElement>(null);
  // `slide`: the card glides only when moving between rows, not when it first appears
  const [state, setState] = useState<{ active: number | null; y: number; slide: boolean }>({ active: null, y: 0, slide: false });

  const show = (i: number, row: HTMLElement) =>
    setState(s => ({ active: i, y: row.offsetTop + row.offsetHeight / 2, slide: s.active !== null }));
  const hide = () => setState(s => ({ ...s, active: null }));

  const follow = (e: PointerEvent<HTMLUListElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    preview.current?.style.setProperty('--mx', String((e.clientX - box.left) / box.width - 0.5));
    preview.current?.style.setProperty('--my', String((e.clientY - box.top) / box.height - 0.5));
  };

  return (
    <section className="offers" aria-labelledby="offers-title">
      <div className={`offer-preview ${state.active !== null ? 'on' : ''} ${state.slide ? 'slide' : ''}`}
        ref={preview} style={{ top: state.y }} aria-hidden="true">
        <div className="offer-card">
          {offers.map((offer, i) => (
            <div key={offer.href} className={`offer-art ${state.active === i ? 'on' : ''}`}>
              {offer.image ? <img src={offer.image} alt="" /> : <OfferArt name={offer.art} />}
            </div>
          ))}
        </div>
      </div>
      <div className="offers-inner">
        <h2 className="eyebrow fade-up" id="offers-title">What we build</h2>
        <ul className={state.active !== null ? 'hovering' : undefined} onPointerMove={follow} onMouseLeave={hide}>
          {offers.map((offer, i) => (
            <li key={offer.href} className="fade-up" data-active={state.active === i}
              onMouseEnter={e => show(i, e.currentTarget)} onFocus={e => show(i, e.currentTarget)} onBlur={hide}>
              <TransitionLink href={offer.href}>
                <span className="offer-title">{offer.title}<span className="offer-arrow" aria-hidden="true">→</span></span>
                <span className="offer-text">{offer.text}</span>
              </TransitionLink>
            </li>
          ))}
        </ul>
        <TransitionLink className="offers-proof fade-up" href={`/portfolio/${proof.project.slug}`}>
          <span>{proof.label}</span>
          <span className="ulink">{proof.project.name}, {proof.project.year}</span>
        </TransitionLink>
      </div>
    </section>
  );
}
