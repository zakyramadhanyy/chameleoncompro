import type { Insight, InsightCategory } from './types';

/** Newest first: the first one is the lead story on /insight. `date` is YYYY-MM-DD. */
export const insights: Insight[] = ([
  { slug: 'how-custom-software-drives-business-efficiency', title: 'How Custom Software Drives Business Efficiency', cat: 'Technology', date: '2026-03-12',
    image: '/images/insight/custom-software.webp', alt: 'Two colleagues discussing charts on a laptop in an office',
    summary: 'Why tailored digital solutions outperform off the shelf tools in solving real operational challenges.' },
  { slug: 'building-scalable-digital-products-from-day-one', title: 'Building Scalable Digital Products from Day One', cat: 'Product', date: '2026-03-17',
    image: '/images/insight/scalable-products.webp', alt: 'A designer sketching app screens and user flows on paper',
    summary: 'Key principles in design, architecture, and development that prepare your product for growth.' },
  { slug: 'maintenance-is-critical-for-modern-applications', title: 'Maintenance Is Critical for Modern Applications', cat: 'Maintenance', date: '2026-03-18',
    image: '/images/insight/app-maintenance.webp', alt: 'An engineer working across several monitors showing code',
    summary: 'How proactive monitoring and continuous updates protect performance, security, and user experience.' },
] satisfies Insight[]).sort((a, b) => b.date.localeCompare(a.date));

export const insightCategories: InsightCategory[] = ['Technology', 'Product', 'Maintenance'];

/** '2026-03-18' → '18 March 2026' */
export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
