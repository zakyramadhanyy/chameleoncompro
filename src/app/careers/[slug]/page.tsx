import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Media, MetaList, Row, SectionTitle, Sublist, SplitPage } from '@/components/blocks';
import { RoleList } from '@/components/blocks/RoleList';
import { roles } from '@/content/roles';
import { MAIL } from '@/content/site';
import { artAt } from '@/lib/art';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => roles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const role = roles.find(r => r.slug === slug);
  return { title: role?.title, description: role?.summary };
}

export default async function RolePage({ params }: Props) {
  const { slug } = await params;
  const role = roles.find(r => r.slug === slug);
  if (!role) notFound();
  const apply = `mailto:${MAIL}?subject=${encodeURIComponent(`Application: ${role.title}`)}`;

  return (
    <SplitPage
      label={role.title}
      trail={[['/careers', 'Careers'], [`/careers/${slug}`, role.title]]}
      title={role.title.endsWith('?') ? role.title : `${role.title}.`}
      intro={role.summary}
      aside={<>
        <MetaList items={[['Team', role.team], ['Location', role.location], ['Type', role.type]]} />
        <a className="btn-pill fade-up" href={apply}>Apply now →</a>
      </>}
     
    >
      <Media art={artAt('art-a', roles.indexOf(role) * 2)} />
      <Row title="About the role"><p>{role.summary}</p></Row>
      <Row title="What you'll do"><Sublist items={role.todo} /></Row>
      <Row title="What you'll bring"><Sublist items={role.bring} /></Row>
      <Row title="How to apply"><p>Send your CV and portfolio to <a className="ulink" href={apply}>{MAIL}</a> with the role in the subject line. We reply to every application.</p></Row>
      <SectionTitle>Other Roles</SectionTitle>
      <RoleList roles={roles.filter(r => r !== role)} />
    </SplitPage>
  );
}
