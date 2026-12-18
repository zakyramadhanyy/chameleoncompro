import { Row, SplitPage } from '@/components/blocks';
import { TransitionLink } from '@/components/chrome/TransitionLink';

export default function NotFound() {
  return (
    <SplitPage label="Page not found" trail={[]} title="Page not found." intro="This page has moved or never existed.">
      <Row title="Try instead"><p><TransitionLink className="ulink" href="/portfolio">Work</TransitionLink> · <TransitionLink className="ulink" href="/expertise">Services</TransitionLink> · <TransitionLink className="ulink" href="/contact">Contact</TransitionLink></p></Row>
    </SplitPage>
  );
}
