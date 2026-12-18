import type { Role } from './types';

export const roles: Role[] = [
  { slug: 'senior-frontend-engineer', title: 'Senior Frontend Engineer', team: 'Engineering', location: 'Jakarta / Hybrid', type: 'Full-time',
    summary: 'Lead the frontend of client products, from design handoff to production, and help shape how we build for the web.',
    todo: ['Build fast, accessible interfaces in React and TypeScript', 'Work with designers from the first sketch', 'Review code and mentor other engineers', 'Help choose tools and patterns for new projects'],
    bring: ['5+ years building production web apps', 'Strong eye for detail and motion', 'Experience with performance and accessibility', 'Clear written communication'] },
  { slug: 'product-designer', title: 'Product Designer', team: 'Design', location: 'Jakarta / Bandung', type: 'Full-time',
    summary: 'Design products end to end, from research and flows to polished interfaces and design systems.',
    todo: ['Run research and usability sessions', 'Design flows, prototypes and final UI', 'Maintain and extend design systems', 'Present work directly to clients'],
    bring: ['3+ years in product or UX/UI design', 'A portfolio that shows your process', 'Comfort with Figma and prototyping', 'Curiosity about how things are built'] },
  { slug: 'ai-engineer', title: 'AI Engineer', team: 'Lab', location: 'Bandung / Hybrid', type: 'Full-time',
    summary: 'Prototype and ship AI features with our Lab team, from retrieval systems to workflow automation.',
    todo: ['Build RAG and LLM-based features on real client data', 'Design evaluations that show whether something works', 'Integrate AI into existing systems and APIs', 'Explain trade-offs to non-technical teams'],
    bring: ['Solid Python or TypeScript', 'Hands-on experience with LLM APIs', 'A habit of testing before shipping', 'Interest in practical, not flashy, AI'] },
  { slug: 'project-manager', title: 'Project Manager', team: 'Client Services', location: 'Jakarta', type: 'Full-time',
    summary: 'Keep projects on time and clients informed, and make sure the team has what it needs to do great work.',
    todo: ['Plan sprints and track delivery', 'Be the main point of contact for clients', 'Spot risks early and resolve them', 'Run kick-offs, demos and retrospectives'],
    bring: ['3+ years managing digital projects', 'Calm, clear communication', 'Experience with agile delivery', 'Fluent Bahasa Indonesia and English'] },
  { slug: 'dont-see-your-role', title: 'Can\'t see your role?', team: 'Open application', location: 'Jakarta / Bandung', type: 'Any',
    summary: 'There may be no vacancy that fits you right now, but we are always happy to hear from talented people. Send your CV and portfolio and we will keep them on file for future opportunities.',
    todo: ['Tell us what you would like to work on', 'Share a few projects you are proud of'],
    bring: ['Your CV', 'A portfolio or links to your work'] },
];
