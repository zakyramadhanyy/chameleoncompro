import type { Insight, InsightCategory } from './types';

export const insights: Insight[] = [
  { slug: 'how-custom-software-drives-business-efficiency', title: 'How Custom Software Drives Business Efficiency', cat: 'Technology', date: '12 March 2026', art: 'art-g',
    summary: 'Why tailored digital solutions outperform off the shelf tools in solving real operational challenges.' },
  { slug: 'building-scalable-digital-products-from-day-one', title: 'Building Scalable Digital Products from Day One', cat: 'Product', date: '17 March 2026', art: 'art-c',
    summary: 'Key principles in design, architecture, and development that prepare your product for growth.' },
  { slug: 'maintenance-is-critical-for-modern-applications', title: 'Maintenance Is Critical for Modern Applications', cat: 'Maintenance', date: '18 March 2026', art: 'art-f',
    summary: 'How proactive monitoring and continuous updates protect performance, security, and user experience.' },
];

export const insightCategories: InsightCategory[] = ['Technology', 'Product', 'Maintenance'];
