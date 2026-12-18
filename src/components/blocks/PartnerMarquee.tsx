import { partners } from '@/content/company';

function MarqueeRow({ items, reverse }: { items: typeof partners; reverse?: boolean }) {
  // Rendered twice so the -50% loop is seamless; the copy is hidden from assistive tech
  return (
    <div className={`marquee-row ${reverse ? 'rev' : ''}`}>
      {[...items, ...items].map((p, i) => (
        <div className="logo-tile" key={i} aria-hidden={i >= items.length || reverse}>
          {p.logo ? <img src={p.logo} alt={p.name} decoding="async" /> : <i>{p.name}</i>}
        </div>
      ))}
    </div>
  );
}

export function PartnerMarquee() {
  return <div className="marquee"><MarqueeRow items={partners} /><MarqueeRow items={[...partners].reverse()} reverse /></div>;
}
