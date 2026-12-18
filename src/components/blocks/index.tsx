import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { legal } from '@/content/legal';
import { cta as defaultCta, MAIL, social, TAGLINE } from '@/content/site';
import { PageTheme } from '../chrome/PageTheme';
import { TransitionLink } from '../chrome/TransitionLink';
import { RevealScope } from '../motion/RevealScope';
import { SplitHeading } from '../motion/SplitHeading';
import { Art } from './Art';

export { Art } from './Art';
export { Media } from './Media';

interface SplitPageProps {
  label: string;
  /** Breadcrumb trail after "Home" */
  trail: [href: string, label: string][];
  title: string;
  intro: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}

/** Inner page layout: fixed mint column on the left, scrolling content on the right. */
export function SplitPage({ label, trail, title, intro, aside, children }: SplitPageProps) {
  return (
    <RevealScope className="page split" aria-label={label}>
      <PageTheme brand="dark" button="light" />
      <aside className="split-aside">
        <div className="crumbs">
          <TransitionLink href="/">Home</TransitionLink>
          {trail.map(([href, text]) => <Fragment key={href}> / <TransitionLink href={href}>{text}</TransitionLink></Fragment>)}
        </div>
        <div className="stack">
          <SplitHeading text={title} />
          <p className="fade-up">{intro}</p>
          {aside}
        </div>
      </aside>
      <div className="split-main">
        {children}
        <SplitFooter />
      </div>
    </RevealScope>
  );
}

function SplitFooter() {
  return (
    <footer className="split-footer">
      <div><h4>{TAGLINE}</h4><a className="ulink" href={`mailto:${MAIL}`}>{MAIL}</a></div>
      <div className="eyebrow">
        © {new Date().getFullYear()} Chameleon. All Rights Reserved<br />Powering digital solutions
        <div className="legal-links">
          {Object.entries(legal).map(([slug, [title]]) => <TransitionLink key={slug} className="ulink" href={`/${slug}`}>{title}</TransitionLink>)}
        </div>
      </div>
    </footer>
  );
}

export function Row({ title, children, style }: { title: string; children: ReactNode; style?: CSSProperties }) {
  return <div className="row fade-up" style={style}><h2>{title}</h2>{children}</div>;
}

export function SectionTitle({ children, ruled, top }: { children: ReactNode; ruled?: boolean; top?: number }) {
  return (
    <h2 className="section-title fade-up" style={{ marginTop: top, borderTop: ruled ? '1px solid var(--line-light)' : undefined }}>
      {children}
    </h2>
  );
}

export function Sublist({ items }: { items: string[] }) {
  return <ul className="sublist">{items.map(x => <li key={x}>{x}</li>)}</ul>;
}

/** Numbered list of services or steps */
export function NumberedList({ items }: { items: [title: string, text: string][] }) {
  return (
    <ul className="svc">
      {items.map(([title, text], i) => (
        <li key={title} className="fade-up">
          <span className="n">{String(i + 1).padStart(2, '0')}</span><span className="t">{title}</span><span className="d">{text}</span>
        </li>
      ))}
    </ul>
  );
}

interface CardProps { href: string; art: string; image?: string; title: string; sub: string; action: string }

export function Card({ href, art, image, title, sub, action }: CardProps) {
  return (
    <TransitionLink className="card fade-up" href={href}>
      <Art art={art} image={image} />
      <div className="meta"><h3>{title}</h3><small>{sub}</small><span className="btn-pill">{action} →</span></div>
    </TransitionLink>
  );
}

export interface Figure { art: string; caption?: string; wide?: boolean }

export function Gallery({ figures, three }: { figures: Figure[]; three?: boolean }) {
  return (
    <div className={`gallery ${three ? 'three' : ''} fade-up`}>
      {figures.map((f, i) => (
        <figure key={i} className={f.wide ? 'wide' : undefined}>
          <Art art={f.art} />
          {f.caption && <figcaption>{f.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

export function MetaList({ items }: { items: [term: string, value: ReactNode][] }) {
  return <dl className="meta-list fade-up">{items.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
}

export function CallToAction({ eyebrow, heading, text, action }: Partial<typeof defaultCta> = {}) {
  const copy = { ...defaultCta, ...(eyebrow && { eyebrow }), ...(heading && { heading }), ...(text && { text }), ...(action && { action }) };
  return (
    <div className="cta-block fade-up">
      <div>
        <span className="eyebrow">{copy.eyebrow}</span>
        <h2>{copy.heading}</h2>
        <p>{copy.text}</p>
        <div className="links"><a className="ulink" href={`mailto:${MAIL}`}>{MAIL}</a></div>
        <div className="social">
          {Object.entries(social).map(([name, href]) => <a key={name} className="ulink" href={href} target="_blank" rel="noopener">{name}</a>)}
        </div>
      </div>
      <TransitionLink className="art-wrap" href="/contact" aria-label={copy.action}>
        <Art art="art-g" image="/images/cta/conversation.webp" /><span className="cta-button">{copy.action} <span aria-hidden="true">→</span></span>
      </TransitionLink>
    </div>
  );
}
