import type { Metadata } from 'next';
import { WorkIndex } from '@/components/pages/WorkIndex';

export const metadata: Metadata = {
  title: { absolute: 'Portfolio & Projects | Chameleon Global IT Partner' },
  description: 'Explore our portfolio of strategic digital products built to deliver measurable business impact. We build the right solution from the start.',
};

export default function PortfolioPage() {
  return <WorkIndex />;
}
