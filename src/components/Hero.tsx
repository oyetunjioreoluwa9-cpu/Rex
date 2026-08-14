import React, { useState } from 'react';
import { ArrowRight, Sparkles, ShieldCheck, CheckCircle2, Eye, Smartphone, Monitor, Award } from 'lucide-react';
import { ProjectMockupSvg } from './ProjectMockupSvg';
import { BRAND_DATA } from '../data/portfolioData';

interface HeroProps {
  onOpenProject: (projectId: string) => void;
  onOpenAudit: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenProject, onOpenAudit }) => {
  const [activeDevice, setActiveDevice] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#F7F7F5]"
    >
      {/* Subtle Background Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-rose-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Personal Greeting & Bold Headline */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Mel Robbins-style personal greeting badge */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center space-x-2 bg-neutral-900 text-white px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                <span>Hey, I'm Rex</span>
              </div>
              <div className="inline-flex items-center space-x-1.5 bg-amber-100 border border-amber-300/80 px-3 py-1.5 rounded-full text-xs font-bold text-amber-950">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Wix Designer &amp; Redesign Expert</span>
              </div>
            </div>

            {/* Main Punchy Display Headline with Signature Marker Highlight */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-neutral-900 leading-[1.12]">
              Stop losing clients to a website that doesn't{' '}
              <span className="bg-amber-300 px-2.5 py-0.5 rounded-lg text-neutral-950 inline-block shadow-sm underline decoration-neutral-950/20">
                do your work justice.
              </span>
            </h1>

            {/* Supporting Conversational Copy */}
            <p className="text-base sm:text-lg text-neutral-600 font-normal leading-relaxed max-w-2xl">
              I design and redesign <strong className="text-neutral-900 font-bold">Wix, Shopify, and WordPress</strong> websites
              for businesses ready to look credible, communicate their value in 3 seconds, and turn visitors into booked clients.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1 w-full sm:w-auto">
              <a
                href="#contact"
                id="hero-primary-cta"
                className="inline-flex items-center justify-center space-x-2 bg-neutral-950 hover:bg-neutral-800 text-white text-sm sm:text-base font-extrabold px-8 py-4 rounded-xl transition duration-150 shadow-lg group cursor-pointer"
              >
                <span>Start Your Redesign</span>
                <ArrowRight className="w-4 h-4 text-amber-400 transition-transform group-hover:translate-x-1" />
              </a>

              <button
                onClick={onOpenAudit}
                id="hero-audit-cta"
                className="inline-flex items-center justify-center space-x-2 bg-amber-400 hover:bg-amber-300 text-neutral-950 border border-amber-500/40 text-sm sm:text-base font-extrabold px-7 py-4 rounded-xl transition duration-150 shadow-sm cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-neutral-950" />
                <span>Take 60-Sec Friction Audit</span>
              </button>
            </div>

            {/* Micro Hook */}
            <div className="pt-2 flex items-center space-x-2.5 text-xs sm:text-sm text-neutral-700 font-semibold border-l-4 border-amber-400 pl-3.5 py-1">
              <span>{BRAND_DATA.microHook}</span>
            </div>

            {/* Trust Checklist */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-neutral-200 w-full text-xs font-semibold text-neutral-600">
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>Zero cookie-cutter templates</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>100% Mobile &amp; responsive</span>
              </div>
              <div className="flex items-center space-x-1.5 col-span-2 sm:col-span-1">
                <ShieldCheck className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>Conversion-first UX logic</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Interactive Device Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Device Toggle Header */}
              <div className="flex items-center justify-between mb-3 bg-white p-2 rounded-2xl border border-neutral-200 shadow-sm">
                <div className="flex items-center gap-2 pl-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span className="text-xs font-bold text-neutral-800">Featured Work: Vertex Real Estate</span>
                </div>
                <div className="flex items-center gap-1 bg-neutral-100 p-1 rounded-xl">
                  <button
                    onClick={() => setActiveDevice('desktop')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-all ${
                      activeDevice === 'desktop'
                        ? 'bg-neutral-900 text-white shadow-xs'
                        : 'text-neutral-600 hover:text-black'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                    <span>Desktop</span>
                  </button>
                  <button
                    onClick={() => setActiveDevice('mobile')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-all ${
                      activeDevice === 'mobile'
                        ? 'bg-neutral-900 text-white shadow-xs'
                        : 'text-neutral-600 hover:text-black'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Mobile</span>
                  </button>
                </div>
              </div>

              {/* Main Frame */}
              <div className="relative bg-[#181C24] p-3 rounded-2xl border border-neutral-800 shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-between px-3 py-1.5 text-xs text-neutral-400 border-b border-neutral-800 mb-2">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                  </div>
                  <div className="bg-neutral-900/90 text-neutral-400 px-3 py-0.5 rounded text-[11px] font-mono">
                    https://vertex-estate.wixsite.com
                  </div>
                  <button
                    onClick={() => onOpenProject('vertex-real-estate')}
                    className="inline-flex items-center space-x-1 text-[11px] text-amber-400 hover:underline cursor-pointer font-semibold"
                  >
                    <Eye className="w-3 h-3" />
                    <span>Details</span>
                  </button>
                </div>

                <div className={`rounded-xl overflow-hidden transition-all duration-300 ${
                  activeDevice === 'mobile' ? 'max-w-[280px] mx-auto aspect-[9/16]' : 'aspect-[4/3]'
                }`}>
                  <ProjectMockupSvg projectId="vertex-real-estate" />
                </div>
              </div>

              {/* Floating Credibility Pill */}
              <div className="absolute -bottom-5 -left-4 sm:-bottom-6 sm:-left-5 bg-white border border-neutral-200 p-4 rounded-2xl shadow-xl flex items-center space-x-3 text-xs">
                <div className="w-10 h-10 rounded-xl bg-amber-400 text-neutral-950 flex items-center justify-center font-extrabold text-sm shadow-sm">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-extrabold text-neutral-900 text-sm">Wix Studio Specialist</div>
                  <div className="text-neutral-500 text-[11px]">4+ Years of High-Trust Redesigns</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

