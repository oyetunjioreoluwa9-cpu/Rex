import React from 'react';
import { PHILOSOPHY_PILLARS, BRAND_DATA } from '../data/portfolioData';
import { CheckCircle2, ExternalLink, Sparkles, User, HeartHandshake, ShieldCheck } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Photo Card & Experience Badges */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            {/* Clearly marked editorial placeholder [Rex's Photo] */}
            <div className="relative aspect-[4/5] rounded-3xl bg-[#FAF9F5] border-2 border-neutral-300 p-8 flex flex-col items-center justify-center text-center overflow-hidden shadow-inner">
              <div className="w-20 h-20 rounded-2xl bg-amber-400 text-neutral-950 flex items-center justify-center mb-4 shadow-md font-extrabold text-2xl">
                <User className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="font-mono text-xs font-bold text-neutral-900 tracking-wider uppercase bg-white px-3 py-1.5 rounded-full border border-neutral-300 shadow-xs">
                  [Rex's Photo Placeholder]
                </span>
                <p className="text-xs text-neutral-500 pt-2 max-w-xs font-medium">
                  Freelance Wix Website Designer &amp; Redesign Specialist
                </p>
              </div>

              <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-neutral-200 shadow-lg flex items-center justify-between text-left">
                <div>
                  <div className="font-extrabold text-neutral-950 text-sm">Rex</div>
                  <div className="text-neutral-500 text-xs">Build with Rex</div>
                </div>
                <div className="text-right">
                  <div className="text-amber-600 font-extrabold text-sm">4+ Years</div>
                  <div className="text-neutral-400 text-[11px]">Client Experience</div>
                </div>
              </div>
            </div>

            {/* Quick Strengths */}
            <div className="bg-[#FAF9F5] p-5 rounded-2xl border border-neutral-200 space-y-3">
              <div className="text-xs font-extrabold text-neutral-900 uppercase tracking-wider">
                Platforms &amp; Capabilities
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-xs font-semibold text-neutral-700">
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-500" />
                  <span>Wix Studio &amp; Classic</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-500" />
                  <span>Website Redesigns</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-500" />
                  <span>Shopify Storefronts</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-500" />
                  <span>WordPress Sites</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Design Philosophy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 text-xs font-extrabold text-neutral-950 bg-amber-300 px-3 py-1 rounded-full uppercase tracking-wider">
                <span>Meet Your Designer</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 leading-tight">
                A designer who cares about what happens <span className="bg-amber-300 px-2 py-0.5 rounded text-neutral-950 underline decoration-neutral-950/30">after</span> the pretty homepage.
              </h2>
            </div>

            <div className="space-y-4 text-base sm:text-lg text-neutral-600 leading-relaxed font-normal">
              <p>
                Hey, I'm Rex. For over four years, I've worked directly with founders, business owners, and creators who were frustrated by websites that looked outdated or failed to turn traffic into paying clients.
              </p>
              <p>
                My primary craft is <strong className="text-neutral-900 font-bold">Wix and Wix Studio</strong> website redesigns, supported by deep experience in Shopify e-commerce and custom WordPress development.
              </p>
              <p>
                I pair high-end visual design with conversion architecture. Because a pretty website means very little if your visitors can't understand what you do in 3 seconds or get lost trying to contact you.
              </p>
            </div>

            {/* Design Philosophy Sub-Section */}
            <div className="pt-6 border-t border-neutral-200 space-y-4">
              <div className="flex items-center space-x-2 text-xs font-extrabold text-neutral-900 uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>The Core Operating Pillars</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {PHILOSOPHY_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="p-5 bg-[#FAF9F5] rounded-2xl border border-neutral-200 space-y-2"
                  >
                    <div className="text-sm font-extrabold text-neutral-900">
                      {pillar.title}
                    </div>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Behance Link */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={BRAND_DATA.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-xs sm:text-sm font-bold text-neutral-950 hover:text-amber-600 underline underline-offset-4 transition"
              >
                <span>Explore my design history &amp; concept prototypes on Behance</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

