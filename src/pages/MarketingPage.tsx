import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero/Hero';
import { Problem } from '../components/Sections/Problem';
import { Solution } from '../components/Sections/Solution';
import { HowItWorks } from '../components/Sections/HowItWorks';
import { Testimonials } from '../components/Sections/Testimonials';
import { CTA } from '../components/Sections/CTA';
import { Footer } from '../components/Footer';
import { Particles } from '../components/Particles';
import { useScrollAnimations } from '../useScrollAnimations';

export function MarketingPage() {
  useScrollAnimations();
  return (
    <div className="w-full min-h-screen overflow-x-hidden">
      <Particles />
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
