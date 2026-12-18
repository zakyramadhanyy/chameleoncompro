import type { Metadata } from 'next';
import { CallToAction, Row, SplitPage } from '@/components/blocks';

export const metadata: Metadata = { title: '3D Experience', description: 'An interactive 3D experience by Chameleon.' };

// Placeholder until the content for this page is decided
export default function ExperiencePage() {
  return (
    <SplitPage label="3D Experience" trail={[['/3d-experience', '3D Experience']]} title="3D Experience."
      intro="An interactive 3D experience is on its way.">
      <Row title="Coming soon"><div className="lead">We are building something you can play with. Check back soon.</div></Row>
      <CallToAction />
    </SplitPage>
  );
}
