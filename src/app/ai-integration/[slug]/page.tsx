import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CallToAction, Card, Media, MetaList, Row, SectionTitle, SplitPage } from '@/components/blocks';
import { aiCta, aiProjects } from '@/content/ai';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => aiProjects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = aiProjects.find(p => p.slug === slug);
  return { title: project && { absolute: `${project.title} | Chameleon AI Project` }, description: project?.summary };
}

export default async function AiProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = aiProjects.find(p => p.slug === slug);
  if (!project) notFound();

  return (
    <SplitPage
      label={project.title}
      trail={[['/ai-integration', 'AI Integration'], [`/ai-integration/${slug}`, project.title]]}
      title={`${project.title}.`}
      intro={project.summary}
      aside={<MetaList items={[['Client', project.client], ['Industry', project.industry], ['Date', project.date]]} />}
    >
      <Media art={project.art} />
      <Row title="Case Study"><p>{project.caseStudy}</p></Row>
      <SectionTitle>Other AI Projects</SectionTitle>
      <div className="cards">
        {aiProjects.filter(p => p !== project).map(o => <Card key={o.slug} href={`/ai-integration/${o.slug}`} art={o.art} title={o.title} sub={o.industry} action="Read More" />)}
      </div>
      <CallToAction {...aiCta} />
    </SplitPage>
  );
}
