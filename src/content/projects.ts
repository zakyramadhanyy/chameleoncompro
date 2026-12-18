import type { Project, ProjectCategory } from './types';

export const projects: Project[] = [
  { slug: 'redefining-light-elevating-space', name: 'Redefining Light. Elevating Space.', client: 'Architecture Firm', category: 'Product Development', year: '2025', art: 'art-m',
    description: 'A new interactive website for an interior architecture firm bringing light and fresh air into everyday interiors.' },
  { slug: 'loyalty-platform-for-modern-retail', name: 'Loyalty Platform for Modern Retail', client: 'Retail Chain', category: 'Custom Loyalty Platform', year: '2025', art: 'art-c',
    description: 'A full-featured loyalty platform designed for retail chains, enabling point accumulation and reward redemption.' },
  { slug: 'visitor-management-system', name: 'Visitor Management System', client: 'Enterprise Office', category: 'Visitors and Apps', year: '2024', art: 'art-j',
    description: 'A smart visitor and apps management system for enterprise offices with digital check-in, badge printing, and analytics.' },
];

export const projectCategories: ProjectCategory[] = ['Product Development', 'Custom Loyalty Platform', 'Visitors and Apps'];
