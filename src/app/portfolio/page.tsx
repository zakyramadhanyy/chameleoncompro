import type { Metadata } from 'next';
import { WorkIndex } from '@/components/pages/WorkIndex';
import { projects } from '@/content/projects';
import { SITE_NAME } from '@/content/site';

const title = 'Portfolio & Projects | Chameleon Global IT Partner';
const description = 'Explore our portfolio of strategic digital products built to deliver measurable business impact. We build the right solution from the start.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/portfolio' },
  openGraph: { type: 'website', siteName: SITE_NAME, url: '/portfolio', title, description, images: projects[0].image },
  twitter: { card: 'summary_large_image' },
};

export default function PortfolioPage() {
  return <WorkIndex />;
}
