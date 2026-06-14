'use client';

import { ChevronDown } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-primary via-primary to-primary/90 text-white flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-accent/10 rounded-full blur-3xl -top-20 -right-20"></div>
        <div className="absolute w-96 h-96 bg-accent/5 rounded-full blur-3xl bottom-0 -left-20"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center py-20">
        <div className="mb-8 flex justify-center">
          <div className="relative w-32 h-32 bg-accent/20 rounded-full border-4 border-accent flex items-center justify-center">
            <div className="text-5xl font-bold">UD</div>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-balance">
          Ujjal Dahal
        </h1>

        <p className="text-xl md:text-2xl text-white/80 mb-8 font-light max-w-2xl mx-auto text-balance">
          Consulting Expert at Educlid Consulting Services
        </p>

        <p className="text-lg text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed">
          Empowering educational and business growth through strategic consulting, professional certifications, and comprehensive training programs
        </p>

        <div className="flex gap-4 justify-center flex-wrap mb-12">
          <Link
            href="#services"
            className="px-8 py-3 bg-accent text-primary font-semibold rounded-lg hover:bg-accent/90 transition-colors"
          >
            Explore Services
          </Link>
          <Link
            href="#contact"
            className="px-8 py-3 border-2 border-accent text-white font-semibold rounded-lg hover:bg-accent/10 transition-colors"
          >
            Get in Touch
          </Link>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6" />
        </div>
      </div>
    </section>
  );
}
