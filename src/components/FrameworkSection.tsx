import React, { useState } from 'react';
import { FRAMEWORK_DATA } from '../data/portfolioData';
import { CheckCircle2, XCircle, ArrowRight, Sparkles, Zap, ShieldCheck, TrendingUp } from 'lucide-react';

interface FrameworkSectionProps {
  onStartProject: () => void;
}

export const FrameworkSection: React.FC<FrameworkSectionProps> = ({ onStartProject }) => {
  const [activeTab, setActiveTab] = useState<'comparison' | 'steps'>('comparison');
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <section id="framework" className="py-20 bg-[#FAF9F5] border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400 text-neutral-950 text-xs font-extrabold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Signature Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-900 leading-tight">
            The <span className="bg-amber-300 px-2 py-0.5 rounded text-neutral-950 underline decoration-neutral-950/30">3-Second Clarity</span> Framework™
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed font-normal">
            {FRAMEWORK_DATA.subtitle} Most visitors decide whether to hire you or bounce within 3 seconds of loading your page.
          </p>
        </div>

        {/* 3 Core Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {FRAMEWORK_DATA.steps.map((step, idx) => (
            <div
              key={step.num}
              className="bg-white rounded-2xl p-7 border border-neutral-200 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-xl bg-amber-400/20 text-neutral-950 font-extrabold text-lg flex items-center justify-center border border-amber-400/30">
                    {step.num}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-700">
                    {step.highlight}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center text-xs font-semibold text-neutral-500 gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-500" />
                <span>Standard across every build</span>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Before vs After Visual Comparison */}
        <div className="bg-neutral-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl overflow-hidden border border-neutral-800">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-neutral-800">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">
                Visual Proof & Conversion Logic
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                What Happens When You Fix The Foundation
              </h3>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-neutral-400">Drag comparison:</span>
              <input
                type="range"
                min="10"
                max="90"
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="w-32 accent-amber-400 cursor-pointer"
              />
              <span className="text-xs font-bold text-amber-400">{sliderPosition}% Modern</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Outdated Website Card */}
            <div className="bg-neutral-950/80 rounded-2xl p-6 sm:p-8 border border-red-900/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="w-8 h-8 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center">
                    <XCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">
                      {FRAMEWORK_DATA.comparison.beforeTitle}
                    </h4>
                    <p className="text-xs text-red-400 font-medium">Loses 70%+ of potential leads</p>
                  </div>
                </div>

                <ul className="space-y-3.5">
                  {FRAMEWORK_DATA.comparison.beforePoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-neutral-400">
                      <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 p-4 rounded-xl bg-red-950/20 border border-red-900/40 text-xs text-neutral-400">
                <span className="font-bold text-red-300">The Cost: </span>
                Visitors form an impression in milliseconds. If it looks confusing or outdated, they assume your service is too.
              </div>
            </div>

            {/* Rex Redesign Card */}
            <div className="bg-neutral-800/80 rounded-2xl p-6 sm:p-8 border border-amber-400/50 relative overflow-hidden flex flex-col justify-between shadow-lg">
              <div className="absolute top-0 right-0 bg-amber-400 text-neutral-950 text-[11px] font-extrabold uppercase px-3 py-1 rounded-bl-xl tracking-wider">
                High Conversion Standard
              </div>

              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="w-8 h-8 rounded-full bg-amber-400/20 text-amber-400 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">
                      {FRAMEWORK_DATA.comparison.afterTitle}
                    </h4>
                    <p className="text-xs text-amber-400 font-medium">Builds trust & drives qualified inquiries</p>
                  </div>
                </div>

                <ul className="space-y-3.5">
                  {FRAMEWORK_DATA.comparison.afterPoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-neutral-200">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                      <span className="font-medium">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-neutral-700/80 flex items-center justify-between">
                <div className="text-xs text-neutral-300">
                  Ready to upgrade your website?
                </div>
                <button
                  onClick={onStartProject}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs transition-colors cursor-pointer"
                >
                  Apply To Your Site
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
