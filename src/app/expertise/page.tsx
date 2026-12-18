import type { Metadata } from 'next';
import { CallToAction, Media, NumberedList, Row, SectionTitle, SplitPage } from '@/components/blocks';
import { LinkList } from '@/components/blocks/LinkList';
import { expertise, expertiseHeading, strengths } from '@/content/expertise';

export const metadata: Metadata = {
  title: { absolute: 'Expertise & Services | Chameleon Global IT Partner' },
  description: 'Discover our industry-focused digital solutions with precision and strategic insight. Advanced and highly reliable performance.',
};

export default function ExpertisePage() {
  return (
    <SplitPage label="Expertise" trail={[['/expertise', 'Expertise']]} title="Delivering industry focused digital solutions with precision and strategic insight."
      intro={`${expertiseHeading}.`}>
      <Row title="Expertise"><div className="lead">{expertiseHeading}.</div></Row>
      <LinkList items={expertise.map(e => ({ href: `/expertise/${e.slug}`, title: e.title, label: e.tagline, text: e.overview }))} />
      <Media art="art-c" style={{ marginTop: 40 }} />
      <SectionTitle>The Expertise Behind Our IT Solutions</SectionTitle>
      <NumberedList items={strengths} />
      <CallToAction />
    </SplitPage>
  );
}
