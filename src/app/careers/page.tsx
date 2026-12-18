import type { Metadata } from 'next';
import { Card, Row, SectionTitle, SplitPage } from '@/components/blocks';
import { RoleList } from '@/components/blocks/RoleList';
import { roles } from '@/content/roles';

export const metadata: Metadata = { title: 'Careers', description: 'Explore open roles in engineering, design and client services across our Jakarta and Bandung studios.' };

export default function CareersPage() {
  return (
    <SplitPage label="Careers" trail={[['/careers', 'Careers']]} title="Careers."
      intro="Explore open roles in engineering, design and client services across our Jakarta and Bandung studios.">
      <Row title="Join Us"><div className="lead">Small teams, real ownership, and work that ships.</div></Row>
      <Row title="How we work"><p>Hybrid by default, with studio days for workshops and reviews. Every project team includes design and engineering from day one, and everyone talks to clients.</p></Row>
      <SectionTitle>Open Roles</SectionTitle>
      <RoleList roles={roles} />
      <div className="cards" style={{ marginTop: 40 }}>
        <Card href="/careers/dont-see-your-role" art="art-k" title="Can't see your role?" sub="Send us your CV and portfolio" action="View" />
        <Card href="/about" art="art-g" title="Life at Chameleon" sub="Our studios and values" action="Visit the studio" />
      </div>
    </SplitPage>
  );
}
