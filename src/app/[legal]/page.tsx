import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Row, SplitPage } from '@/components/blocks';
import { legal } from '@/content/legal';

type Props = { params: Promise<{ legal: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(legal).map(slug => ({ legal: slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: legal[(await params).legal]?.[0] };
}

export default async function LegalPage({ params }: Props) {
  const { legal: slug } = await params;
  if (!legal[slug]) notFound();
  const [title, sections] = legal[slug];
  return (
    <SplitPage label={title} trail={[[`/${slug}`, title]]} title={`${title}.`} intro="Last updated 2 November 2026.">
      {sections.map(([heading, text], i) => <Row key={heading} title={`${String(i + 1).padStart(2, '0')}. ${heading}`}><p>{text}</p></Row>)}
    </SplitPage>
  );
}
