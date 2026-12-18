import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CallToAction, Card, MetaList, SectionTitle, SplitPage } from '@/components/blocks';
import { JsonLd } from '@/components/blocks/JsonLd';
import { formatDate, insights } from '@/content/insights';
import { SITE_NAME, SITE_URL } from '@/content/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => insights.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const insight = insights.find(t => t.slug === slug);
  if (!insight) return {};
  const title = `${insight.title} | Chameleon Insight`;
  const url = `/insight/${slug}`;
  return {
    title: { absolute: title },
    description: insight.summary,
    alternates: { canonical: url },
    openGraph: {
      type: 'article', siteName: SITE_NAME, url, title, description: insight.summary,
      publishedTime: insight.date, section: insight.cat, images: [{ url: insight.image, width: 1600, height: 900, alt: insight.alt }],
    },
    twitter: { card: 'summary_large_image' },
  };
}

export default async function InsightArticlePage({ params }: Props) {
  const { slug } = await params;
  const insight = insights.find(t => t.slug === slug);
  if (!insight) notFound();
  const url = `${SITE_URL}/insight/${slug}`;
  const organization = { '@type': 'Organization', name: SITE_NAME, url: SITE_URL };

  return (
    <SplitPage
      label={insight.title}
      trail={[['/insight', 'Insight'], [`/insight/${slug}`, insight.title]]}
      title={`${insight.title}.`}
      intro={insight.summary}
      aside={<MetaList items={[['Category', insight.cat], ['Published', <time key="date" dateTime={insight.date}>{formatDate(insight.date)}</time>]]} />}
    >
      <JsonLd data={{
        '@graph': [
          { '@type': 'BlogPosting', headline: insight.title, description: insight.summary, image: SITE_URL + insight.image,
            datePublished: insight.date, articleSection: insight.cat, inLanguage: 'en', mainEntityOfPage: url, author: organization, publisher: organization },
          { '@type': 'BreadcrumbList', itemListElement: [['Home', SITE_URL], ['Insight', `${SITE_URL}/insight`], [insight.title, url]]
            .map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
        ],
      }} />
      <div className="news-photo news-cover">
        <Image src={insight.image} alt={insight.alt} fill preload sizes="(max-width:900px) 100vw, 62vw" />
      </div>
      <p className="news-standfirst">{insight.summary}</p>
      <SectionTitle ruled>Related Articles</SectionTitle>
      <div className="cards">
        {insights.filter(t => t !== insight).map(o => <Card key={o.slug} href={`/insight/${o.slug}`} art="art-g" image={o.image} title={o.title} sub={`${o.cat} · ${formatDate(o.date)}`} action="Read More" />)}
      </div>
      <CallToAction />
    </SplitPage>
  );
}
