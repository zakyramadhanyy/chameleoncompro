export type ProjectCategory = 'Product Development' | 'Custom Loyalty Platform' | 'Visitors and Apps';

export interface Project {
  slug: string; name: string; client: string; category: ProjectCategory; year: string; description: string;
  /** Generated artwork shown until `image` is set */
  art: string;
  /** File in /public, e.g. '/images/portfolio/redefining-light.jpg' */
  image?: string;
}

export type InsightCategory = 'Technology' | 'Product' | 'Maintenance';

export interface Insight { slug: string; title: string; cat: InsightCategory; date: string; summary: string; art: string }

export interface Expertise { slug: string; title: string; tagline: string; overview: string; features: string[]; art: string }

export interface AiProject { slug: string; title: string; industry: string; client: string; date: string; summary: string; caseStudy: string; art: string }

export type LegalPage = [title: string, sections: [heading: string, text: string][]];
