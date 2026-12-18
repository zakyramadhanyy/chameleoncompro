import type { Metadata } from 'next';
import { CallToAction, Card, Gallery, Media, NumberedList, Row, SectionTitle, Sublist, SplitPage } from '@/components/blocks';
import { aiCta, aiPartners, aiProjects, aiServices, coreTechnologies, whyNow } from '@/content/ai';

export const metadata: Metadata = {
  title: { absolute: 'AI Integration Solutions | Chameleon Global IT Partner' },
  description: 'AI solutions specifically designed to support operations, improve efficiency, and accelerate your business growth. Leverage the power of AI to automate and analyze.',
};

const galleryArt = ['art-j', 'art-e', 'art-l', 'art-i', 'art-c'];

export default function AiIntegrationPage() {
  return (
    <SplitPage label="AI Integration" trail={[['/ai-integration', 'AI Integration']]} title="AI That Adapts to Your Business."
      intro="AI solutions specifically designed to support operations, improve efficiency, and accelerate your business growth.">
      <Media art="art-h" />
      <SectionTitle>What We Build?</SectionTitle>
      <NumberedList items={aiServices} />
      <Gallery figures={aiServices.slice(0, 5).map(([title], i) => ({ art: galleryArt[i], caption: title, wide: i === 0 }))} />
      <Row title="Why Now?" style={{ marginTop: 20 }}><div className="lead">AI Is No Longer Optional</div></Row>
      <NumberedList items={whyNow} />
      <Row title="The Technology We Use" style={{ marginTop: 50 }}>
        <div><p>{aiPartners.join(' · ')}</p><Sublist items={coreTechnologies} /></div>
      </Row>
      <SectionTitle ruled top={40}>AI Project Portfolio Across Industries</SectionTitle>
      <div className="cards">
        {aiProjects.map(p => <Card key={p.slug} href={`/ai-integration/${p.slug}`} art={p.art} title={p.title} sub={p.industry} action="Read More" />)}
      </div>
      <CallToAction {...aiCta} />
    </SplitPage>
  );
}
