import type { Metadata } from 'next';
import { CallToAction, SplitPage } from '@/components/blocks';
import { JsonLd } from '@/components/blocks/JsonLd';
import { InsightIndex } from '@/components/pages/InsightIndex';
import { insights } from '@/content/insights';
import { SITE_NAME, SITE_URL } from '@/content/site';

const title = 'Digital Insights & Blog | Chameleon IT Partner';
const description = 'Data-driven intelligence for strategic decision making. Ideas, strategies, and lessons from building digital products.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/insight' },
  openGraph: { type: 'website', siteName: SITE_NAME, url: '/insight', title, description, images: [{ url: insights[0].image, width: 1600, height: 900, alt: insights[0].alt }] },
  twitter: { card: 'summary_large_image' },
};

export default function InsightPage() {
  return (
    <SplitPage label="Digital Insight" trail={[['/insight', 'Insight']]} title="Data Driven Intelligence for Strategic Decision Making."
      intro="Ideas, strategies, and lessons from building digital products.">
      <JsonLd data={{
        '@type': 'Blog', name: 'Chameleon Insight', description, url: `${SITE_URL}/insight`,
        publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
        blogPost: insights.map(t => ({
          '@type': 'BlogPosting', headline: t.title, description: t.summary, datePublished: t.date, articleSection: t.cat,
          url: `${SITE_URL}/insight/${t.slug}`, image: SITE_URL + t.image,
        })),
      }} />
      <InsightIndex />
      <CallToAction />
    </SplitPage>
  );
}
