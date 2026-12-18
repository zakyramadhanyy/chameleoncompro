import { TransitionLink } from '@/components/chrome/TransitionLink';
import { PageTheme } from '@/components/chrome/PageTheme';
import { RevealScope } from '@/components/motion/RevealScope';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { HomeOffers } from '@/components/pages/HomeOffers';
import { Hero } from '@/components/three/Hero';
import { home } from '@/content/home';

export default function Home() {
  return (
    <RevealScope className="page" id="home" aria-label="Home">
      <PageTheme brand="light" button="dark" />
      <Hero />
      <div className="home-copy">
        <div className="stack">
          <span className="eyebrow home-eyebrow fade-up">{home.eyebrow}</span>
          <SplitHeading text={home.heading} />
          <p className="fade-up">{home.text}</p>
          <div className="home-actions fade-up">
            <TransitionLink className="home-primary" href={home.primary.href}>{home.primary.label} <span aria-hidden="true">→</span></TransitionLink>
            <TransitionLink className="ulink" href={home.secondary.href}>{home.secondary.label}</TransitionLink>
          </div>
        </div>
      </div>
      <HomeOffers />
    </RevealScope>
  );
}
