'use client';

import { Share2, Mail, ExternalLink } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-accent mb-3">UD</h3>
            <p className="text-white/70">
              Professional consulting services dedicated to educational and business excellence.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="text-white/70 hover:text-accent transition-colors">Services</a></li>
              <li><a href="#videos" className="text-white/70 hover:text-accent transition-colors">Videos</a></li>
              <li><a href="#certificates" className="text-white/70 hover:text-accent transition-colors">Certifications</a></li>
              <li><a href="#contact" className="text-white/70 hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-3 bg-accent/20 rounded-lg hover:bg-accent hover:text-primary transition-all"
                aria-label="LinkedIn"
              >
                <Share2 className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-3 bg-accent/20 rounded-lg hover:bg-accent hover:text-primary transition-all"
                aria-label="Twitter"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
              <a
                href="mailto:ujjal@educlid.com"
                className="p-3 bg-accent/20 rounded-lg hover:bg-accent hover:text-primary transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-white/60">
            &copy; {currentYear} Ujjal Dahal. All rights reserved. | Educlid Consulting Services
          </p>
        </div>
      </div>
    </footer>
  );
}
