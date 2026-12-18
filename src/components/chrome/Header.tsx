'use client';

import { useEffect, useState } from 'react';
import { legal } from '@/content/legal';
import { projects } from '@/content/projects';
import { EXPERIENCE_3D_URL, social } from '@/content/site';
import { TransitionLink } from './TransitionLink';
import { useMenuHint } from './useMenuHint';

const count = (n: number) => String(n).padStart(2, '0');

interface MenuItem { href: string; label: string; art: string; count?: string }

const groups: { title?: string; items: MenuItem[] }[] = [
  { title: 'Company', items: [
    { href: '/about', label: 'About Us', art: 'art-g' },
    { href: '/insight', label: 'Insight', art: 'art-e' },
  ] },
  { title: 'Work', items: [
    { href: '/portfolio', label: 'Portfolio', art: 'art-m', count: count(projects.length) },
    { href: '/product', label: 'Product Chameleon', art: 'art-k' },
    { href: '/ai-integration', label: 'AI Integration', art: 'art-h' },
  ] },
  { title: 'Services', items: [
    { href: '/expertise', label: 'Expertise', art: 'art-c' },
    { href: EXPERIENCE_3D_URL, label: '3D Experience', art: 'art-l' },
  ] },
  { items: [{ href: '/contact', label: 'Contact', art: 'art-j' }] },
];

export function Header({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const hint = useMenuHint(open);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    document.body.classList.toggle('menu-hover', open && hovered !== null);
  }, [open, hovered]);

  useEffect(() => {
    if (!open) { setHovered(null); return; }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  let order = 0;

  return (
    <>
      <header className="site-header">
        <TransitionLink className="brand" href="/" aria-label="Chameleon home">
          <svg viewBox="0 0 58 45" aria-hidden="true">
            <path fill="currentColor" d="M0 0h34v12H14v21h20v12H0zM36 12h14v9H36zM36 24h14v9H36z" />
            <circle cx="55" cy="42" r="2" fill="currentColor" />
          </svg>
        </TransitionLink>
        <button className={`menu-btn ${hint === 'off' ? '' : 'hinting'} ${hint === 'label' || hint === 'nudge' ? 'hint-label' : ''} ${hint === 'nudge' ? 'nudge' : ''}`}
          type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span className="menu-hint" aria-hidden="true">Explore the menu →</span>
          <span>Menu</span>
          <svg viewBox="0 0 11 11" aria-hidden="true"><path d="M5.5 0v11M0 5.5h11" stroke="currentColor" strokeWidth="1" /></svg>
        </button>
      </header>

      <nav className="menu" id="menu" aria-label="Main">
        <div className="wipe" /><div className="wipe" /><div className="wipe" />
        <div className="menu-inner" data-lenis-prevent>
          <div className="menu-nav" onMouseLeave={() => setHovered(null)}>
            {groups.map(group => (
              <div className="menu-group" key={group.title ?? 'more'}>
                {group.title && <p className="menu-group-title">{group.title}</p>}
                <ul>
                  {group.items.map(item => {
                    const i = order++;
                    const content = (
                      <>
                        {/* Staggered entrance; the hover rule in CSS overrides this delay */}
                        <span className="t" style={{ transitionDelay: open ? `${0.3 + i * 0.04}s` : undefined }}>{item.label}</span>
                        {item.count && <span className="i">{item.count}</span>}
                      </>
                    );
                    return (
                      <li key={item.href} className={hovered === i ? 'on' : undefined} onMouseEnter={() => setHovered(i)}>
                        {item.href.startsWith('/')
                          ? <TransitionLink href={item.href}>{content}</TransitionLink>
                          : <a href={item.href} target="_blank" rel="noopener">{content}</a>}
                        <span className={`pv ${item.art}`} />
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <div className="menu-sub menu-social">
            {(['LinkedIn', 'X', 'Instagram'] as const).map(name => (
              <a key={name} className="ulink" href={social[name]} target="_blank" rel="noopener">{name}</a>
            ))}
          </div>
          <div className="menu-sub menu-legal">
            {Object.entries(legal).map(([slug, [title]]) => (
              <TransitionLink key={slug} className="ulink" href={`/${slug}`}>{title}</TransitionLink>
            ))}
          </div>
          <div className="menu-sub"><TransitionLink className="pill" href="/contact">Start a Conversation</TransitionLink></div>
          <div className="menu-foot">© {new Date().getFullYear()} Chameleon. All Rights Reserved<br />Powering digital solutions</div>
        </div>
      </nav>
    </>
  );
}
