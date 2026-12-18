import type { Metadata } from 'next';
import Image from 'next/image';
import { CallToAction, SplitPage, Sublist } from '@/components/blocks';
import { JsonLd } from '@/components/blocks/JsonLd';
import { OfferArt } from '@/components/blocks/OfferArt';
import { TransitionLink } from '@/components/chrome/TransitionLink';
import { products } from '@/content/products';
import { SITE_NAME, SITE_URL } from '@/content/site';

const title = 'Products: Ticketing, HRIS, Loyalty and More';
const description = 'Products built by Chameleon: Tiketo event ticketing, Jade digital invitations, Tanding padel tournaments, HRIS, a 3D browser game, and a white-label loyalty platform.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/product' },
  openGraph: { type: 'website', siteName: SITE_NAME, url: '/product', title: `${title} | ${SITE_NAME}`, description, images: products[0].image },
  twitter: { card: 'summary_large_image' },
};

const SIZES = '(max-width: 900px) 100vw, 66vw';

export default function ProductPage() {
  return (
    <SplitPage label="Product Chameleon" trail={[['/product', 'Product Chameleon']]} title="Products we built ourselves."
      intro="Six products from our own team, for events, sport, HR, and retail."
      aside={
        <nav className="product-index fade-up" aria-label="Products">
          <ul>
            {products.map(p => <li key={p.slug}><TransitionLink href={`/product#${p.slug}`}><span>{p.name}</span><small>{p.type}</small></TransitionLink></li>)}
          </ul>
        </nav>
      }>
      <JsonLd data={{
        '@type': 'ItemList', name: 'Chameleon products',
        itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, description: p.text, url: `${SITE_URL}/product#${p.slug}` })),
      }} />
      {products.map((p, i) => (
        <article className="product" id={p.slug} key={p.slug} aria-labelledby={`${p.slug}-name`}>
          <div className="shot fade-up" style={{ background: p.art?.background }}>
            {p.image && <Image src={p.image} alt={p.alt ?? p.name} fill preload={i === 0} sizes={SIZES} />}
            {!p.image && p.art && <OfferArt name={p.art.name} />}
          </div>
          <div className="product-body fade-up">
            <div>
              <h2 id={`${p.slug}-name`}>{p.name}</h2>
              <p className="product-type"><span>{p.type}</span>{p.kind}</p>
            </div>
            <div>
              <h3>{p.headline}</h3>
              <p>{p.text}</p>
              <Sublist items={p.features} />
              <div className="product-links">
                {p.links.map(l => l.href.startsWith('/')
                  ? <TransitionLink key={l.href} className="btn-pill" href={l.href}>{l.label} →</TransitionLink>
                  : <a key={l.href} className="btn-pill" href={l.href} target="_blank" rel="noopener">{l.label} ↗</a>)}
              </div>
            </div>
          </div>
        </article>
      ))}
      <CallToAction />
    </SplitPage>
  );
}
