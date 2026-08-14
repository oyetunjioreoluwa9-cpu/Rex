import React from 'react';
import { PROBLEMS_SOLUTIONS } from '../data/portfolioData';
import { ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';

export const ProblemSolution: React.FC = () => {
  return (
    <section id="problem-solution" className="py-24 md:py-32 bg-[#F7F7F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20 space-y-4">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold text-[#E11D48] uppercase tracking-wider">
            <span>● Common Website Bottlenecks</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#111111] leading-tight">
            Your website might not need more features.{' '}
            <span className="text-[#E11D48]">It might need more clarity.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#666666] leading-relaxed">
            Most underperforming websites aren't broken technically — they fail to communicate value quickly, overload visitors with clutter, or hide the next step.
          </p>
        </div>

        {/* 5 Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROBLEMS_SOLUTIONS.map((item, index) => (
            <div
              key={item.id}
              className={`p-6 sm:p-7 rounded-xl border bg-white transition-all duration-200 flex flex-col justify-between space-y-6 ${
                index === 0 ? 'border-[#E0E0DC] hover:border-[#111111]' : 'border-[#E0E0DC] hover:border-[#B5B5AD]'
              }`}
            >
              {/* Problem Statement */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-xs font-bold text-[#E11D48] uppercase tracking-wider">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Problem 0{index + 1}</span>
                </div>
                <h3 className="text-lg font-bold text-[#111111] tracking-tight">
                  {item.problemTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
                  {item.problemDesc}
                </p>
              </div>

              {/* Solution Transform */}
              <div className="pt-4 border-t border-[#F0F0EC] space-y-1.5 bg-[#FBFBFA] -mx-6 -mb-6 p-5 rounded-b-xl border-t">
                <div className="flex items-center space-x-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{item.solutionTitle}</span>
                </div>
                <p className="text-xs text-[#555555] leading-relaxed">
                  {item.solutionDesc}
                </p>
              </div>
            </div>
          ))}

          {/* Solution Banner Box spanning the remainder or 6th slot */}
          <div className="p-7 rounded-xl bg-[#111111] text-white flex flex-col justify-between space-y-6 shadow-md">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 bg-[#E11D48] text-white px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                The Solution
              </div>
              <h3 className="text-xl font-bold tracking-tight text-white">
                That's where I come in.
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                I redesign the structure, visuals, and user experience so your website feels clearer, more credible, and easier to act on.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center justify-between bg-[#E11D48] hover:bg-[#BE123C] text-white text-xs font-bold px-4 py-3 rounded-md transition group"
            >
              <span>Fix My Website</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
