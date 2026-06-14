'use client';

import { Navigation } from '@/components/navigation';
import { Hero } from '@/components/hero';
import { About } from '@/components/about';
import { Services } from '@/components/services';
import { Videos } from '@/components/videos';
import { Certificates } from '@/components/certificates';
import { Testimonials } from '@/components/testimonials';
import { Contact } from '@/components/contact';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Videos />
      <Certificates />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
