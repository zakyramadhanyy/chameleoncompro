import { TransitionLink } from '@/components/chrome/TransitionLink';
import { PageTheme } from '@/components/chrome/PageTheme';
import { RevealScope } from '@/components/motion/RevealScope';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Showreel } from '@/components/pages/Showreel';
import { Hero } from '@/components/three/Hero';
import { projects } from '@/content/projects';

export default function Home() {
  return (
    <RevealScope className="page" id="home" aria-label="Home">
      <PageTheme brand="light" button="dark" />
      <Hero />
      <div className="home-copy">
        <div className="stack">
          <span className="eyebrow home-eyebrow fade-up">Development • Designing • Loyalty Platform</span>
          <SplitHeading text="Driving Business Growth Through Smart Technology." />
          <p className="fade-up">Comprehensive digital solutions for forward-thinking businesses, crafted through a deep, 360° understanding of your business landscape.</p>
          <TransitionLink className="eyebrow ulink home-cta fade-up" href="/contact">Start a Conversation</TransitionLink>
        </div>
      </div>
      <Showreel project={projects[0]} />
    </RevealScope>
  );
}
