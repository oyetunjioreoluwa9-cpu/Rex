import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface AnnouncementBarProps {
  onOpenAudit: () => void;
  onOpenContact: () => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ onOpenAudit, onOpenContact }) => {
  return (
    <div className="bg-[#EAB308] text-neutral-950 px-4 py-2.5 text-xs sm:text-sm font-semibold border-b border-amber-400">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-center">
        <div className="flex items-center gap-1.5 bg-neutral-950 text-amber-300 px-2 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider">
          <Sparkles className="w-3 h-3 text-amber-300" />
          <span>Now Booking Q3/Q4</span>
        </div>
        <span className="text-neutral-900 font-medium">
          Ready for a website that actually turns visitors into paying clients?
        </span>
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenAudit}
            className="underline hover:text-black font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
          >
            Take the 60-Sec Website Audit
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <span className="text-neutral-500 hidden md:inline">•</span>
          <button
            onClick={onOpenContact}
            className="hidden md:inline-flex items-center font-bold hover:underline cursor-pointer"
          >
            Book a Redesign Call
          </button>
        </div>
      </div>
    </div>
  );
};
