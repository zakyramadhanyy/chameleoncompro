import type { Metadata } from 'next';
import { CallToAction, Card, Media, MetaList, Row, SectionTitle, Sublist, SplitPage } from '@/components/blocks';
import { TransitionLink } from '@/components/chrome/TransitionLink';
import { expertise } from '@/content/expertise';
import { projects } from '@/content/projects';

const loyalty = expertise.find(e => e.slug === 'custom-loyalty-platform')!;
const intro = 'Chameleon offers a white-label loyalty platform to help SMEs improve customer retention and engagement.';

export const metadata: Metadata = { title: 'Product Chameleon', description: intro };

export default function ProductPage() {
  const related = projects.filter(p => p.category === 'Custom Loyalty Platform');
  return (
    <SplitPage label="Product Chameleon" trail={[['/product', 'Product Chameleon']]} title={`${loyalty.title}.`} intro={intro}
      aside={<>
        <MetaList items={[['Key Features', loyalty.tagline]]} />
        <TransitionLink className="btn-pill fade-up" href="/contact">Start a Conversation →</TransitionLink>
      </>}>
      <Media art={loyalty.art} />
      <Row title="Overview"><p>{loyalty.overview}</p></Row>
      <Row title="Key Features"><Sublist items={loyalty.features} /></Row>
      {related.length > 0 && <>
        <SectionTitle>Our Portfolio</SectionTitle>
        <div className="cards">
          {related.map(p => <Card key={p.slug} href={`/portfolio/${p.slug}`} art={p.art} image={p.image} title={p.name} sub={`${p.client} · ${p.category}`} action="Learn More" />)}
        </div>
      </>}
      <CallToAction />
    </SplitPage>
  );
}
