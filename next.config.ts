import type { NextConfig } from 'next';
import { EXPERIENCE_3D_URL } from './src/content/site';

// Earlier URLs, kept working
const moved: [from: string, to: string][] = [
  ['studio', 'about'], ['thoughts', 'insight'], ['work', 'portfolio'], ['services', 'expertise'], ['lab', 'ai-integration'],
];

const config: NextConfig = {
  turbopack: { root: import.meta.dirname },
  async redirects() {
    return [
      { source: '/studio/:slug', destination: '/about', permanent: true },
      ...moved.flatMap(([from, to]) => [
        { source: `/${from}`, destination: `/${to}`, permanent: true },
        { source: `/${from}/:slug`, destination: `/${to}/:slug`, permanent: true },
      ]),
      // Lives on its own site; temporary so the address can change
      { source: '/3d-experience', destination: EXPERIENCE_3D_URL, permanent: false },
      // Studio detail pages were removed
      { source: '/about/:slug', destination: '/about', permanent: true },
      // Same project, now listed under the client's name
      { source: '/portfolio/redefining-light-elevating-space', destination: '/portfolio/onna', permanent: true },
      // URLs of the previous chameleon.co.id, so existing links and search results keep working
      { source: '/collaboration', destination: '/contact', permanent: true },
      { source: '/expertise/custom-loyalty-platform-1', destination: '/expertise/custom-loyalty-platform', permanent: true },
      { source: '/expertise/product-development-2', destination: '/expertise/product-development', permanent: true },
      { source: '/expertise/website-and-apps-maintenance-3', destination: '/expertise/website-and-apps-maintenance', permanent: true },
      { source: '/insight/how-custom-software-drives-business-efficiency-2', destination: '/insight/how-custom-software-drives-business-efficiency', permanent: true },
      { source: '/insight/building-scalable-digital-products-2', destination: '/insight/building-scalable-digital-products-from-day-one', permanent: true },
      { source: '/insight/maintenance-is-critical-2', destination: '/insight/maintenance-is-critical-for-modern-applications', permanent: true },
      { source: '/ai-project/:slug', destination: '/ai-integration/:slug', permanent: true },
      { source: '/cgi', destination: '/ai-integration', permanent: false },
    ];
  },
};

export default config;
