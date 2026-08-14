import React from 'react';
import { CREDIBILITY_ITEMS } from '../data/portfolioData';

export const TrustStrip: React.FC = () => {
  return (
    <section
      id="trust-strip"
      className="border-y border-[#E5E5E0] bg-[#EFEFEA]/60 py-6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 items-center text-center">
          {CREDIBILITY_ITEMS.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-center space-x-2 py-1 px-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48]" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#222222]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
