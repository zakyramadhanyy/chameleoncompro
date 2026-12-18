export type ProjectCategory = 'Web & Mobile App' | 'Corporate Website' | 'Company Profile' | 'E-Commerce' | 'Service Platform' | 'Custom Loyalty Platform';

export interface Project {
  slug: string; name: string; industry: string; category: ProjectCategory; year: string; description: string;
  /** Shorter name for the one-line rows on /portfolio */
  shortName?: string;
  /** Page title; falls back to `name` */
  headline?: string;
  services?: string[];
  story?: [title: string, text: string][];
  /** Generated artwork shown until `image` is set */
  art: string;
  /** Cover in /public, 16:9 */
  image?: string;
  alt?: string;
  gallery?: string[];
}

export type InsightCategory = 'Technology' | 'Product' | 'Maintenance';

export interface Insight { slug: string; title: string; cat: InsightCategory; date: string; summary: string; image: string; alt: string }

export interface Expertise { slug: string; title: string; tagline: string; overview: string; features: string[]; art: string }

export interface AiProject { slug: string; title: string; industry: string; client: string; date: string; summary: string; caseStudy: string; art: string }

export interface Role { slug: string; title: string; team: string; location: string; type: string; summary: string; todo: string[]; bring: string[] }

export type LegalPage = [title: string, sections: [heading: string, text: string][]];
