import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CallToAction, Card, Media, MetaList, Row, SectionTitle, SplitPage } from '@/components/blocks';
import { insights } from '@/content/insights';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => insights.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const insight = insights.find(t => t.slug === slug);
  return { title: insight && { absolute: `${insight.title} | Chameleon Insight` }, description: insight?.summary };
}

export default async function InsightArticlePage({ params }: Props) {
  const { slug } = await params;
  const insight = insights.find(t => t.slug === slug);
  if (!insight) notFound();

  return (
    <SplitPage
      label={insight.title}
      trail={[['/insight', 'Insight'], [`/insight/${slug}`, insight.title]]}
      title={`${insight.title}.`}
      intro={insight.summary}
      aside={<MetaList items={[['Category', insight.cat], ['Published', insight.date]]} />}
    >
      <Media art={insight.art} />
      <Row title="Summary"><p>{insight.summary}</p></Row>
      <SectionTitle>Related Articles</SectionTitle>
      <div className="cards">
        {insights.filter(t => t !== insight).map(o => <Card key={o.slug} href={`/insight/${o.slug}`} art={o.art} title={o.title} sub={`${o.cat} · ${o.date}`} action="Read More" />)}
      </div>
      <CallToAction />
    </SplitPage>
  );
}
