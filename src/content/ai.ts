import type { AiProject } from './types';

export const aiServices: [title: string, text: string][] = [
  ['AI Chatbot & Customer Service', 'An AI assistant that answers customer questions naturally, 24 hours a day, and integrates with WhatsApp, your website, or your app.'],
  ['Data Analysis & Automated Reports', 'AI helps analyze your sales, transaction, and operational data, then presents it as easy-to-understand insights.'],
  ['Document & Workflow Automation', 'Reduce manual data entry—from document processing and forms to internal approval processes.'],
  ['Integrating AI into Your Systems', 'Integrate AI seamlessly into your existing business systems, enabling smarter workflows, better insights, and improved efficiency.'],
  ['Recommendations & Personalization', 'A system that delivers personalized product, content, and offer recommendations to help customers discover what matters most to them.'],
  ['Smart Search AI', 'AI that helps customers or internal teams instantly find information from company documents, catalogs, or databases.'],
];

export const whyNow: [title: string, text: string][] = [
  ['Save Operational Time', 'Repetitive tasks that usually take hours can be completed in a matter of minutes.'],
  ['Faster Response', 'Customers get instant answers anytime, without waiting for business hours.'],
  ['Data-Driven Decisions', 'The accumulated data is transformed into actionable insights.'],
  ['Ready to Compete', "Competitors are starting to adopt AI. It's time for your business to catch up."],
];

export const aiPartners = ['OpenAI', 'Claude', 'Anthropic', 'Gemini', 'n8n'];
export const coreTechnologies = ['Large Language Models (LLM)', 'Natural Language', 'Machine Learning', 'RAG / Knowledge Base', 'Workflow Automation', 'Cloud Infrastructure'];

export const aiProjects: AiProject[] = [
  { slug: 'undp-platform', title: 'United Nations Development Platform', industry: 'International Education', client: 'United Nations Development', date: '15 June 2026', art: 'art-j',
    summary: 'AI-powered platform for international education and development tracking.',
    caseStudy: 'Detailed case study of the UNDP platform integration with AI.' },
  { slug: 'tanding-platform', title: 'Tanding Platform', industry: 'Sport', client: 'Tanding Platform', date: '20 June 2026', art: 'art-a',
    summary: 'AI-driven matchmaking and analytics for sports competitions.',
    caseStudy: 'Detailed case study of the Tanding platform and its AI capabilities.' },
];

export const aiCta = {
  eyebrow: 'AI Integration',
  heading: 'Build Smarter Solutions With AI',
  text: 'Leverage the power of AI to automate, analyze, and innovate. We help you turn ideas into intelligent solutions that drive real business results.',
  action: 'Start Your AI Journey',
};
