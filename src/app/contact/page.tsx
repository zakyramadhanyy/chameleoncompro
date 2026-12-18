import type { Metadata } from 'next';
import { Row, SectionTitle, SplitPage } from '@/components/blocks';
import { ContactForm, NewsletterForm } from '@/components/blocks/ContactForms';
import { ADDRESS, MAIL, WEBSITE } from '@/content/site';

export const metadata: Metadata = {
  title: { absolute: 'Collaboration & Contact | Partner with Chameleon' },
  description: 'Start a conversation and partner with Chameleon. We build scalable digital products for growing startups and organizations committed to innovation.',
};

export default function ContactPage() {
  return (
    <SplitPage label="Contact" trail={[['/contact', 'Contact']]} title="Partnering with organizations committed to innovation and sustainable growth."
      intro={<a className="ulink" href={`mailto:${MAIL}`}>{MAIL}</a>}>
      <Row title="Collaboration"><div className="lead">Building Scalable Digital Products for Growing Startups</div></Row>
      <Row title="Let's connect constellations"><p>Let&apos;s align our constellations! Reach out and let the magic of collaboration illuminate our skies.</p></Row>
      <ContactForm />
      <Row title="Get In Touch" style={{ marginTop: 60 }}>
        <p>
          We&apos;re here to understand your needs, answer your questions, and help you find the right digital solution for your business.<br /><br />
          <a className="ulink" href={`mailto:${MAIL}`}>{MAIL}</a><br />
          <a className="ulink" href={WEBSITE} target="_blank" rel="noopener">{WEBSITE.replace('https://', '')}</a><br />
          <a className="ulink" href={`https://maps.google.com/?q=${encodeURIComponent(ADDRESS)}`} target="_blank" rel="noopener">{ADDRESS}</a>
        </p>
      </Row>
      <SectionTitle ruled top={40}>Subscribe to our newsletter</SectionTitle>
      <NewsletterForm />
    </SplitPage>
  );
}
