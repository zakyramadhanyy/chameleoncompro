import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CallToAction, Card, Media, MetaList, Row, SectionTitle, SplitPage } from '@/components/blocks';
import { TransitionLink } from '@/components/chrome/TransitionLink';
import { projects } from '@/content/projects';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  return { title: project?.name, description: project?.description };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex(p => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const others = projects.filter(p => p !== project);

  return (
    <SplitPage
      label={project.name}
      trail={[['/portfolio', 'Portfolio'], [`/portfolio/${slug}`, project.name]]}
      title={project.name}
      intro={project.description}
      aside={<>
        <MetaList items={[['Client', project.client], ['Category', project.category], ['Year', project.year]]} />
        <TransitionLink className="btn-pill fade-up" href="/contact">Start a Conversation →</TransitionLink>
      </>}
    >
      <Media art={project.art} image={project.image} />
      <Row title="Overview"><p>{project.description}</p></Row>
      <CallToAction />
      <SectionTitle>Our Portfolio</SectionTitle>
      <div className="cards">
        {others.map(o => <Card key={o.slug} href={`/portfolio/${o.slug}`} art={o.art} image={o.image} title={o.name} sub={`${o.client} · ${o.category}`} action="Learn More" />)}
      </div>
    </SplitPage>
  );
}
