import React from 'react';
import { PROCESS_STAGES } from '../data/portfolioData';
import { ArrowRight, Compass, Layout, Palette, Sparkles } from 'lucide-react';

export const Process: React.FC = () => {
  const getStageIcon = (number: string) => {
    switch (number) {
      case '01':
        return <Compass className="w-5 h-5 text-[#E11D48]" />;
      case '02':
        return <Layout className="w-5 h-5 text-[#E11D48]" />;
      case '03':
        return <Palette className="w-5 h-5 text-[#E11D48]" />;
      case '04':
        return <Sparkles className="w-5 h-5 text-[#E11D48]" />;
      default:
        return null;
    }
  };

  return (
    <section id="process" className="py-24 md:py-32 bg-[#EFEFEA]/50 border-t border-[#E5E5E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20 space-y-3">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold text-[#E11D48] uppercase tracking-wider">
            <span>● Workflow &amp; Delivery</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#111111]">
            How I Work
          </h2>
          <p className="text-base sm:text-lg text-[#666666] leading-relaxed">
            Simple process. Clear communication. No unnecessary complexity.
          </p>
        </div>

        {/* Process Stages Timeline */}
        <div className="relative">
          {/* Connecting Line (Desktop Horizontal) */}
          <div className="hidden lg:block absolute top-12 left-8 right-8 h-0.5 bg-[#D5D5CF] -z-0" />

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {PROCESS_STAGES.map((stage, index) => (
              <div
                key={stage.number}
                id={`process-stage-${stage.number}`}
                className="bg-white border border-[#E0E0DC] hover:border-[#111111] p-6 sm:p-7 rounded-xl flex flex-col justify-between transition-all duration-200 shadow-xs hover:shadow-md space-y-6"
              >
                <div className="space-y-4">
                  {/* Stage Number & Icon */}
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-lg bg-[#F7F7F5] border border-[#E0E0DC] flex items-center justify-center font-mono font-bold text-sm text-[#111111]">
                      {stage.number}
                    </span>
                    <div className="p-2 bg-[#FDF2F4] rounded-lg">
                      {getStageIcon(stage.number)}
                    </div>
                  </div>

                  {/* Stage Title */}
                  <h3 className="text-xl font-bold tracking-tight text-[#111111]">
                    {stage.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
                    {stage.description}
                  </p>
                </div>

                {/* Key Action Pill */}
                <div className="pt-3 border-t border-[#F0F0EC] text-[11px] font-medium text-[#444444]">
                  <span className="text-[#888888] font-mono block text-[10px] uppercase mb-0.5">Focus</span>
                  {stage.keyAction}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Process Call to Action Banner */}
        <div className="mt-14 pt-8 border-t border-[#DCDCD7] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-xs sm:text-sm text-[#555555]">
            Have questions about timelines, Wix handoff, or project requirements?
          </div>
          <a
            href="#contact"
            className="inline-flex items-center space-x-2 bg-[#111111] hover:bg-[#E11D48] text-white text-xs font-semibold px-5 py-3 rounded-md transition group"
          >
            <span>Let's Work Together</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};
