import type { MetadataRoute } from 'next';
import { legal } from '@/content/legal';
import { projects } from '@/content/projects';
import { aiProjects } from '@/content/ai';
import { expertise } from '@/content/expertise';
import { insights } from '@/content/insights';
import { roles } from '@/content/roles';
import { SITE_URL } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '', '/portfolio', '/about', '/expertise', '/ai-integration', '/product', '/insight', '/careers', '/contact',
    ...projects.map(p => `/portfolio/${p.slug}`),
    ...expertise.map(e => `/expertise/${e.slug}`),
    ...aiProjects.map(p => `/ai-integration/${p.slug}`),
    ...roles.map(r => `/careers/${r.slug}`),
    ...Object.keys(legal).map(slug => `/${slug}`),
  ].map((path): MetadataRoute.Sitemap[number] => ({ url: SITE_URL + path }))
    .concat(insights.map(t => ({ url: `${SITE_URL}/insight/${t.slug}`, lastModified: t.date })));
}
