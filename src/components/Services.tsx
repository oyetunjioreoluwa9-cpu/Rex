import React, { useState } from 'react';
import { SERVICES } from '../data/portfolioData';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';

interface ServicesProps {
  onSelectServiceForInquiry?: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectServiceForInquiry }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section id="services" className="py-24 md:py-32 bg-[#EFEFEA]/50 border-t border-[#E5E5E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16 md:mb-20 space-y-3">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold text-[#E11D48] uppercase tracking-wider">
            <span>● Capabilities &amp; Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#111111]">
            What I Can Help You Build
          </h2>
          <p className="text-base sm:text-lg text-[#666666] leading-relaxed">
            Whether you're starting from scratch or your current website needs a serious rethink,
            I can help turn it into something clearer, sharper, and easier to use.
          </p>
        </div>

        {/* Editorial List Layout */}
        <div className="divide-y divide-[#DCDCD7] border-y border-[#DCDCD7]">
          {SERVICES.map((service, index) => {
            const isExpanded = expandedIndex === index;

            return (
              <div
                key={service.number}
                id={`service-row-${service.number}`}
                className="group py-8 md:py-10 transition-colors duration-200"
              >
                <div
                  onClick={() => toggleExpand(index)}
                  className="cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start md:items-center space-x-6 md:space-x-10">
                    <span className="font-mono text-sm md:text-base font-bold text-[#E11D48]">
                      {service.number}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-[#111111] group-hover:text-[#E11D48] transition-colors">
                          {service.title}
                        </h3>
                        {service.platformBadge && (
                          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-[#EAEAE6] text-[#444444] rounded border border-[#D5D5D0]">
                            {service.platformBadge}
                          </span>
                        )}
                      </div>
                      <p className="text-sm md:text-base text-[#666666] mt-1.5 max-w-2xl">
                        {service.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 self-end md:self-center pl-12 md:pl-0">
                    <span className="text-xs font-semibold text-[#888888] hidden sm:inline-block">
                      {isExpanded ? 'Hide Details' : 'View Scope'}
                    </span>
                    <div
                      className={`w-9 h-9 rounded-full border border-[#D0D0CA] flex items-center justify-center transition-transform duration-200 ${
                        isExpanded
                          ? 'bg-[#111111] text-white rotate-45 border-[#111111]'
                          : 'bg-white text-[#111111] group-hover:border-[#E11D48] group-hover:text-[#E11D48]'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Expanded Scope Details */}
                {isExpanded && (
                  <div className="mt-6 pt-6 border-t border-[#E5E5E0] pl-12 md:pl-16 grid grid-cols-1 md:grid-cols-12 gap-6 bg-white/70 p-6 rounded-xl border border-[#E0E0DC] my-4">
                    <div className="md:col-span-8 space-y-3">
                      <div className="text-xs font-bold text-[#111111] uppercase tracking-wider flex items-center space-x-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#E11D48]" />
                        <span>Included In This Engagement</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {service.detailedPoints.map((point, pIdx) => (
                          <div key={pIdx} className="flex items-start space-x-2 text-xs text-[#444444]">
                            <Check className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="md:col-span-4 flex flex-col justify-between border-t md:border-t-0 md:border-l border-[#E5E5E0] pt-4 md:pt-0 md:pl-6 space-y-4">
                      <div>
                        <div className="text-[11px] font-bold text-[#888888] uppercase tracking-wider">
                          Ideal For
                        </div>
                        <p className="text-xs text-[#333333] mt-1 font-medium">
                          {service.idealFor}
                        </p>
                      </div>

                      <a
                        href="#contact"
                        onClick={() => onSelectServiceForInquiry && onSelectServiceForInquiry(service.title)}
                        className="inline-flex items-center justify-center space-x-1.5 bg-[#111111] hover:bg-[#E11D48] text-white text-xs font-semibold px-4 py-2.5 rounded-md transition"
                      >
                        <span>Discuss Your Website</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
