'use client';

import { useEffect, useRef, useState } from 'react';
import { projectCategories, projects } from '@/content/projects';
import type { ProjectCategory } from '@/content/types';
import { Art } from '../blocks/Art';
import { PageTheme, setHeaderTone } from '../chrome/PageTheme';
import { TransitionLink } from '../chrome/TransitionLink';

const ROW = 85;
const VISIBLE = 6;
const filters: ('all' | ProjectCategory)[] = ['all', ...projectCategories];

export function WorkIndex() {
  const root = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [offset, setOffset] = useState(0);
  const [active, setActive] = useState<string | null>(null);

  const shown = projects.filter(p => filter === 'all' || p.category === filter);
  const max = Math.max(0, shown.length - VISIBLE);
  const move = (by: number) => setOffset(o => Math.min(Math.max(o + by, 0), max));

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (innerWidth > 900 && e.deltaY) setOffset(o => Math.min(Math.max(o + Math.sign(e.deltaY), 0), max));
    };
    el.addEventListener('wheel', onWheel, { passive: true });
    return () => el.removeEventListener('wheel', onWheel);
  }, [max]);

  const enter = (slug: string) => { setActive(slug); setHeaderTone('light', 'light'); };
  const leave = () => { setActive(null); setHeaderTone('dark', 'dark'); };

  return (
    <section ref={root} className={`page ${active ? 'hover' : ''}`} id="work" aria-label="Portfolio">
      <PageTheme brand="dark" button="dark" />
      <h1 className="sr-only">Solutions Built Across Strategic Industry Pillars</h1>
      <div className="work-wrap">
        <div className="filters">
          {filters.map(f => (
            <button key={f} type="button" className={f === filter ? 'on' : undefined} aria-pressed={f === filter}
              onClick={() => { setFilter(f); setOffset(0); }}>
              {f === 'all' ? 'View all' : f}
            </button>
          ))}
        </div>
        <div className="work-list-wrap">
          <div className="work-viewport">
            <ul className="work-list" style={{ transform: `translateY(${-offset * ROW}px)` }} onMouseLeave={leave}>
              {shown.map(p => (
                <li key={p.slug} className={active === p.slug ? 'on' : undefined} onMouseEnter={() => enter(p.slug)}>
                  <TransitionLink href={`/portfolio/${p.slug}`}>
                    <span className="t">{p.name}</span>
                    <span className="i">{String(projects.indexOf(p) + 1).padStart(2, '0')}</span>
                    <span className="tags"><span>{p.category}</span></span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="work-foot">
            <TransitionLink className="eyebrow ulink" href="/contact">Start a Conversation</TransitionLink>
            <div className="arrows">
              <button type="button" aria-label="Previous projects" disabled={offset === 0} onClick={() => move(-2)}>
                <svg viewBox="0 0 48 24"><path d="M1 22 24 2l23 20" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
              </button>
              <button type="button" aria-label="More projects" disabled={offset >= max} onClick={() => move(2)}>
                <svg viewBox="0 0 48 24"><path d="M1 2l23 20L47 2" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
              </button>
            </div>
          </div>
        </div>
        <div className="work-preview" aria-hidden="true">
          <Art art={projects[0].art} image={projects[0].image} className={active ? '' : 'on'} />
          {projects.map(p => (
            <div key={p.slug} className={`art ${p.image ? 'photo' : p.art} ${active === p.slug ? 'on' : ''}`}
              style={p.image ? { backgroundImage: `url("${p.image}")` } : undefined}>
              <span className="art-label">{p.client} · {p.year}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
