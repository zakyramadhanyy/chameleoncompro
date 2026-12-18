import type { Metadata } from 'next';
import { CallToAction, Media, Row, SectionTitle, Sublist, SplitPage } from '@/components/blocks';
import { Carousel } from '@/components/blocks/Carousel';
import { PartnerMarquee } from '@/components/blocks/PartnerMarquee';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { disciplines, journey, values } from '@/content/company';
import { TAGLINE } from '@/content/site';

export const metadata: Metadata = {
  title: { absolute: 'About Us & Our Story | Chameleon Global IT Partner' },
  description: "Learn about Chameleon's story, values, and our beloved network of partners. We are a trusted global IT partner and software house.",
};

const valueArt = ['art-h', 'art-j', 'art-f', 'art-e', 'art-l', 'art-c'];

export default function AboutPage() {
  return (
    <SplitPage label="About Us" trail={[['/about', 'About Us']]} title="Building Digital Foundations for Sustainable Growth." intro={TAGLINE}>
      <Row title="Founding and Early Years"><div className="lead">The beginning of Chameleon and the first steps that shaped our direction.</div></Row>
      <Media art="art-f" />
      <div className="awards" style={{ marginTop: 0 }}>
        <SplitHeading as="h2" className="section-title" style={{ paddingTop: 0 }} text="Our Journey" />
        <table className="journey"><tbody>
          {journey.map(([year, title, text]) => (
            <tr key={year}><td>{year}</td><td><span className="award-pill" data-i={title[0]}>{title}</span></td><td>{text}</td></tr>
          ))}
        </tbody></table>
      </div>
      <SectionTitle ruled top={60}>Chameleon Foundational Values</SectionTitle>
      <Carousel items={values.map(([title, text], i) => ({ title, sub: text, art: valueArt[i] }))} />
      <SectionTitle ruled top={30}>Our Beloved Network of Partners</SectionTitle>
      <PartnerMarquee />
      <Row title="Software House" style={{ marginTop: 40 }}><Sublist items={disciplines} /></Row>
      <CallToAction />
    </SplitPage>
  );
}
