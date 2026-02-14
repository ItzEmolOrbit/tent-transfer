
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { HowItWorks } from '@/components/HowItWorks';
import { About } from '@/components/About';
import { Footer } from '@/components/Footer';

import { Stats } from '@/components/Stats';
import { Testimonials } from '@/components/Testimonials';
import { Steps } from '@/components/Steps';
import { CTA } from '@/components/CTA';
import SmoothScroll from '@/components/SmoothScroll';

export default function Home() {
  return (
    <SmoothScroll>
      <main className="bg-[#fefce8] relative">
        <Header />
        <Hero />


        {/* Dark Mode Transition Container */}
        {/* Removed overflow-hidden from parent to allow sticky positioning in children */}
        <div className="bg-black relative z-20 -mt-24 pt-32">

          <div className="overflow-hidden rounded-t-[60px] md:rounded-t-[100px]">
            <Features />
          </div>

          <HowItWorks />

          <Steps />

          <About />


          {/* Metrics Section moved to second last position as requested */}
          <Stats />

          {/* Testimonials Section */}
          <Testimonials />

          <div className="overflow-hidden">
            <CTA />
            <Footer />
          </div>

        </div>
      </main>
    </SmoothScroll>
  );
}
