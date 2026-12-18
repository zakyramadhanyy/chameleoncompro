import type { Metadata } from 'next';
import { CallToAction, Row, SplitPage } from '@/components/blocks';
import { InsightIndex } from '@/components/pages/InsightIndex';

export const metadata: Metadata = {
  title: { absolute: 'Digital Insights & Blog | Chameleon IT Partner' },
  description: 'Data-driven intelligence for strategic decision making. Ideas, strategies, and lessons from building digital products.',
};

export default function InsightPage() {
  return (
    <SplitPage label="Digital Insight" trail={[['/insight', 'Insight']]} title="Data Driven Intelligence for Strategic Decision Making."
      intro="Ideas, strategies, and lessons from building digital products.">
      <Row title="Digital Insights"><div className="lead">Ideas, strategies, and lessons from building digital products.</div></Row>
      <InsightIndex />
      <CallToAction />
    </SplitPage>
  );
}
