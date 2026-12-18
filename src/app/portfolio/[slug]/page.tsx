import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CallToAction, Media, MetaList, Row, SectionTitle, SplitPage } from '@/components/blocks';
import { Carousel } from '@/components/blocks/Carousel';
import { JsonLd } from '@/components/blocks/JsonLd';
import { TransitionLink } from '@/components/chrome/TransitionLink';
import { projects } from '@/content/projects';
import { SITE_NAME, SITE_URL } from '@/content/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) return {};
  const url = `/portfolio/${slug}`;
  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: url },
    openGraph: { type: 'article', siteName: SITE_NAME, url, title: `${project.name} | ${SITE_NAME}`, description: project.description, images: project.image },
    twitter: { card: 'summary_large_image' },
  };
}

const SIZES = '(max-width:900px) 100vw, 62vw';

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex(p => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const { gallery = [], story = [['Overview', project.description]] } = project;
  const others = [...projects.slice(index + 1), ...projects.slice(0, index)];
  const perSection = Math.ceil(gallery.length / story.length);

  return (
    <SplitPage
      label={project.name}
      trail={[['/portfolio', 'Portfolio'], [`/portfolio/${slug}`, project.name]]}
      title={project.headline ?? project.name}
      intro={project.description}
      aside={<>
        <MetaList items={[
          ['Industry', project.industry], ['Category', project.category],
          ...(project.services ? [['Services', project.services.join(', ')] as [string, string]] : []),
          ['Year', project.year],
        ]} />
        <TransitionLink className="btn-pill fade-up" href="/contact">Start a Conversation →</TransitionLink>
      </>}
    >
      <JsonLd data={{
        '@type': 'BreadcrumbList',
        itemListElement: [['Home', SITE_URL], ['Portfolio', `${SITE_URL}/portfolio`], [project.name, `${SITE_URL}/portfolio/${slug}`]]
          .map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
      }} />
      {project.image
        ? <div className="shot"><Image src={project.image} alt={project.alt ?? project.name} fill preload sizes={SIZES} /></div>
        : <Media art={project.art} />}
      {story.map(([title, text], s) => (
        <div key={title}>
          <Row title={title}><p>{text}</p></Row>
          {gallery.slice(s * perSection, (s + 1) * perSection).map((src, i) => (
            <div className="shot" key={src}><Image src={src} alt={`${project.name} design, screen ${s * perSection + i + 1}`} fill sizes={SIZES} /></div>
          ))}
        </div>
      ))}
      <SectionTitle ruled>More Projects</SectionTitle>
      <Carousel three items={others.map(o => ({
        title: o.shortName ?? o.name, sub: o.category, art: o.art, image: o.image, href: `/portfolio/${o.slug}`, action: 'Learn More',
      }))} />
      <CallToAction />
    </SplitPage>
  );
}
