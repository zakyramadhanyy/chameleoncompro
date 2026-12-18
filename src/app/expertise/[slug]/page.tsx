import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CallToAction, Card, Media, MetaList, Row, SectionTitle, Sublist, SplitPage } from '@/components/blocks';
import { TransitionLink } from '@/components/chrome/TransitionLink';
import { expertise } from '@/content/expertise';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => expertise.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = expertise.find(e => e.slug === slug);
  return { title: item && { absolute: `${item.title} | Expertise | Chameleon` }, description: item?.overview };
}

export default async function ExpertiseDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = expertise.find(e => e.slug === slug);
  if (!item) notFound();

  return (
    <SplitPage
      label={item.title}
      trail={[['/expertise', 'Expertise'], [`/expertise/${slug}`, item.title]]}
      title={`${item.title}.`}
      intro={item.overview}
      aside={<>
        <MetaList items={[['Key Features', item.tagline]]} />
        <TransitionLink className="btn-pill fade-up" href="/contact">Start a Conversation →</TransitionLink>
      </>}
    >
      <Media art={item.art} />
      <Row title="Overview"><p>{item.overview}</p></Row>
      <Row title="Key Features"><Sublist items={item.features} /></Row>
      <CallToAction />
      <SectionTitle>Other Expertise</SectionTitle>
      <div className="cards">
        {expertise.filter(e => e !== item).map(o => <Card key={o.slug} href={`/expertise/${o.slug}`} art={o.art} title={o.title} sub={o.tagline} action="View Detail" />)}
      </div>
    </SplitPage>
  );
}
