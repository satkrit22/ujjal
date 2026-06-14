'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: '#services', label: 'Services' },
    { href: '#videos', label: 'Videos' },
    { href: '#certificates', label: 'Certifications' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#contact', label: 'Contact' }
  ];

  return (
    <nav className="fixed top-0 w-full bg-primary text-white shadow-lg z-40">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-2xl text-accent">
          UD
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8">
          {links.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-accent transition-colors font-semibold text-sm uppercase tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-primary/80 rounded-lg transition-colors"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="absolute top-16 left-0 right-0 bg-primary shadow-lg md:hidden">
            <div className="flex flex-col p-4 gap-2">
              {links.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-4 py-3 hover:bg-primary/80 rounded-lg transition-colors font-semibold text-sm uppercase tracking-wide"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
