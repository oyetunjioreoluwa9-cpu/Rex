import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  return (
    <section id="final-cta" className="py-20 md:py-28 bg-[#111111] text-white relative overflow-hidden">
      {/* Subtle Background Glow Accent */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#E11D48]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        <div className="inline-flex items-center space-x-2 bg-[#1A1A1A] border border-slate-800 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase text-slate-300">
          <span className="w-2 h-2 rounded-full bg-[#E11D48] animate-pulse" />
          <span>Ready For A Serious Rethink?</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight max-w-4xl mx-auto">
          Your next website could be the one{' '}
          <span className="text-[#FB7185]">people remember.</span>
        </h2>

        <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
          If your current website feels outdated, confusing, or simply doesn't represent the quality of your business anymore, let's change that.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            id="final-cta-primary"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-[#E11D48] hover:bg-[#BE123C] text-white text-sm font-bold px-8 py-4 rounded-md transition duration-150 shadow-lg group"
          >
            <span>Let's Build Something Better</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>

          <a
            href="#work"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-transparent hover:bg-white/10 text-slate-200 border border-slate-700 text-sm font-semibold px-7 py-4 rounded-md transition duration-150"
          >
            <span>View My Work</span>
            <ArrowUpRight className="w-4 h-4 text-slate-400" />
          </a>
        </div>
      </div>
    </section>
  );
};
