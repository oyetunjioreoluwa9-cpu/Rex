import React from 'react';
import { BRAND_DATA } from '../data/portfolioData';
import { ExternalLink, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="bg-[#111111] text-slate-300 border-t border-slate-800 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-12 border-b border-slate-800">
          {/* Brand & Tagline */}
          <div className="space-y-2 max-w-md">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E11D48]" />
              <span className="font-bold text-xl tracking-tight text-white">
                {BRAND_DATA.brandName}
              </span>
            </div>
            <p className="text-sm text-slate-400">
              Web design focused on clarity, usability, and conversion.
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap items-center gap-6 sm:gap-8 text-sm font-medium text-slate-300">
            <a href="#work" className="hover:text-white hover:underline transition">
              Work
            </a>
            <a href="#services" className="hover:text-white hover:underline transition">
              Services
            </a>
            <a href="#about" className="hover:text-white hover:underline transition">
              About
            </a>
            <a href="#process" className="hover:text-white hover:underline transition">
              Process
            </a>
            <a href="#contact" className="hover:text-white hover:underline transition">
              Contact
            </a>
          </nav>

          {/* Social / Behance */}
          <div className="flex items-center space-x-4">
            <a
              href={BRAND_DATA.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 text-xs font-semibold text-white bg-slate-800 hover:bg-[#E11D48] px-3.5 py-2 rounded-md transition"
            >
              <span>Behance</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-md bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright & Notes */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; 2026 Build with Rex. All rights reserved.
          </div>
          <div className="text-slate-400">
            Wix Website Designer &amp; Redesign Expert • UI/UX
          </div>
        </div>
      </div>
    </footer>
  );
};
