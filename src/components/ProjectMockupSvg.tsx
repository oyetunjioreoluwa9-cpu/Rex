import React from 'react';

interface ProjectMockupSvgProps {
  projectId: string;
  className?: string;
  isDetailed?: boolean;
}

export const ProjectMockupSvg: React.FC<ProjectMockupSvgProps> = ({ projectId, className = '', isDetailed = false }) => {
  switch (projectId) {
    case 'vertex-real-estate':
      return (
        <div className={`relative w-full h-full bg-[#131720] text-slate-100 rounded-lg overflow-hidden border border-[#2A3245] flex flex-col ${className}`}>
          {/* Browser Bar */}
          <div className="bg-[#0D1017] px-4 py-2.5 border-b border-[#2A3245] flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80"></span>
            </div>
            <div className="bg-[#1A2130] text-[11px] text-slate-400 font-mono px-3 py-0.5 rounded-full border border-slate-700/60 max-w-[200px] truncate">
              vertexrealestate.wixsite.com/luxury
            </div>
            <div className="w-4"></div>
          </div>

          {/* Website Canvas */}
          <div className="p-5 md:p-6 flex-1 flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#131720] to-[#0E121B]">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-[#E11D48] rounded flex items-center justify-center font-bold text-[10px] text-white">V</div>
                <span className="font-semibold text-xs tracking-wider uppercase text-slate-200">VERTEX ESTATES</span>
              </div>
              <div className="hidden sm:flex items-center space-x-3 text-[11px] text-slate-400">
                <span className="text-slate-200 font-medium">Properties</span>
                <span>Neighborhoods</span>
                <span>Valuation</span>
                <span className="bg-[#E11D48] text-white px-2.5 py-1 rounded text-[10px] font-semibold">Schedule Tour</span>
              </div>
            </div>

            {/* Hero Property Showcase */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 my-auto py-3">
              <div className="md:col-span-7 flex flex-col justify-center space-y-2">
                <div className="inline-flex items-center space-x-2 bg-[#E11D48]/15 text-[#FB7185] border border-[#E11D48]/30 px-2 py-0.5 rounded text-[10px] font-semibold w-fit">
                  <span>● EXCLUSIVE REDESIGN</span>
                </div>
                <h4 className="text-lg md:text-xl font-bold tracking-tight text-white leading-tight">
                  Modern Architectural Living In Prime Coastal Heights
                </h4>
                <p className="text-xs text-slate-400 line-clamp-2">
                  High-trust spatial hierarchy and effortless filtered search curated for luxury residential discovery.
                </p>
                <div className="flex items-center space-x-4 pt-1 text-[11px] text-slate-300">
                  <span className="font-semibold text-slate-100">$3,450,000</span>
                  <span className="text-slate-500">|</span>
                  <span>4 Beds</span>
                  <span>•</span>
                  <span>4.5 Baths</span>
                  <span>•</span>
                  <span>4,200 sq ft</span>
                </div>
              </div>

              <div className="md:col-span-5 relative rounded-lg border border-slate-700/60 bg-[#1C2333] p-3 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-2">
                  <span className="uppercase tracking-wider font-semibold text-slate-300">Active Inquiry Flow</span>
                  <span className="text-[#10B981] font-mono">99.4% Responsive</span>
                </div>
                <div className="space-y-2">
                  <div className="h-16 bg-[#252E42] rounded-md border border-slate-700 flex items-center justify-center text-slate-400 text-[10px] font-mono">
                    [High-Res Property Gallery Frame]
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-[9px]">
                    <div className="bg-[#181F2F] p-1.5 rounded border border-slate-800 text-center text-slate-300">Virtual 3D Walk</div>
                    <div className="bg-[#E11D48] p-1.5 rounded text-center text-white font-medium">Book Viewing</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Specs */}
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500">
              <span>Wix Studio Custom Breakpoints</span>
              <span className="text-slate-400 font-mono">Conversion-Optimized UX</span>
            </div>
          </div>
        </div>
      );

    case 'nexora-consulting':
      return (
        <div className={`relative w-full h-full bg-[#111714] text-slate-100 rounded-lg overflow-hidden border border-[#23352B] flex flex-col ${className}`}>
          {/* Browser Bar */}
          <div className="bg-[#0B100E] px-4 py-2.5 border-b border-[#23352B] flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80"></span>
            </div>
            <div className="bg-[#16241E] text-[11px] text-emerald-400/80 font-mono px-3 py-0.5 rounded-full border border-emerald-900/60 max-w-[200px] truncate">
              nexoraconsulting.com
            </div>
            <div className="w-4"></div>
          </div>

          {/* Website Canvas */}
          <div className="p-5 md:p-6 flex-1 flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#111714] to-[#0D1411]">
            <div className="flex items-center justify-between pb-4 border-b border-emerald-950">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-[#10B981]"></span>
                <span className="font-bold text-xs tracking-widest text-emerald-100">NEXORA STRATEGY</span>
              </div>
              <div className="hidden sm:flex items-center space-x-4 text-[11px] text-slate-400">
                <span className="text-emerald-300">Capabilities</span>
                <span>Case Studies</span>
                <span>Advisory</span>
                <span className="border border-emerald-500/40 text-emerald-300 px-2.5 py-1 rounded text-[10px] font-medium">Book Discovery</span>
              </div>
            </div>

            <div className="my-auto py-3 space-y-3">
              <div className="inline-block text-[10px] font-semibold tracking-wider text-emerald-400 uppercase bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded">
                ENTERPRISE ADVISORY & OPERATIONS
              </div>
              <h4 className="text-lg md:text-xl font-bold tracking-tight text-slate-100 max-w-lg leading-tight">
                Clear Strategic Advisory For Fast-Scaling Organizations
              </h4>
              <p className="text-xs text-slate-400 max-w-md">
                Eliminating dense jargon with editorial visual hierarchy that immediately conveys core strategic value.
              </p>

              <div className="grid grid-cols-3 gap-2 pt-2">
                <div className="bg-[#16211C] p-2.5 rounded border border-emerald-900/40">
                  <div className="text-[10px] text-emerald-400 font-semibold">01 / Growth</div>
                  <div className="text-[9px] text-slate-400 mt-1">Market entry & expansion roadmap</div>
                </div>
                <div className="bg-[#16211C] p-2.5 rounded border border-emerald-900/40">
                  <div className="text-[10px] text-emerald-400 font-semibold">02 / Scale</div>
                  <div className="text-[9px] text-slate-400 mt-1">Operational clarity & efficiency</div>
                </div>
                <div className="bg-[#16211C] p-2.5 rounded border border-emerald-900/40">
                  <div className="text-[10px] text-emerald-400 font-semibold">03 / Capital</div>
                  <div className="text-[9px] text-slate-400 mt-1">Due diligence & value architecture</div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-emerald-950 flex items-center justify-between text-[10px] text-slate-500">
              <span>Wix Professional Layout</span>
              <span className="text-emerald-400 font-mono">High-Clarity B2B Positioning</span>
            </div>
          </div>
        </div>
      );

    case 'kindwell-foundation':
      return (
        <div className={`relative w-full h-full bg-[#1C1713] text-slate-100 rounded-lg overflow-hidden border border-[#3A2D23] flex flex-col ${className}`}>
          {/* Browser Bar */}
          <div className="bg-[#120E0B] px-4 py-2.5 border-b border-[#3A2D23] flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80"></span>
            </div>
            <div className="bg-[#261E18] text-[11px] text-amber-300/80 font-mono px-3 py-0.5 rounded-full border border-amber-900/60 max-w-[200px] truncate">
              kindwellfoundation.org
            </div>
            <div className="w-4"></div>
          </div>

          {/* Website Canvas */}
          <div className="p-5 md:p-6 flex-1 flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#1C1713] to-[#15110E]">
            <div className="flex items-center justify-between pb-4 border-b border-amber-950/80">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-[#F59E0B]"></span>
                <span className="font-semibold text-xs tracking-wider text-amber-100">KINDWELL</span>
              </div>
              <div className="hidden sm:flex items-center space-x-3 text-[11px] text-amber-200/60">
                <span className="text-amber-200">Our Mission</span>
                <span>Initiatives</span>
                <span>Annual Impact</span>
                <span className="bg-[#F59E0B] text-slate-950 px-2.5 py-1 rounded text-[10px] font-bold">Donate Now</span>
              </div>
            </div>

            <div className="my-auto py-3 grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-7 space-y-2">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-amber-400">Community First Initiative</span>
                <h4 className="text-lg md:text-xl font-bold tracking-tight text-amber-50 leading-tight">
                  Transparent Support For Resilient Local Communities
                </h4>
                <p className="text-xs text-amber-200/70">
                  Human-first layout ensuring contributors see exactly where funding goes and how families benefit.
                </p>
                <div className="pt-2 flex items-center space-x-2">
                  <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded text-[10px] font-medium">100% Impact Audited</span>
                  <span className="text-amber-400/60 text-xs">→</span>
                  <span className="text-[11px] text-amber-200 underline">Read Report</span>
                </div>
              </div>

              <div className="sm:col-span-5 bg-[#2A211B] rounded-lg p-3 border border-amber-900/40 flex flex-col justify-center space-y-2 text-center">
                <div className="text-[10px] uppercase tracking-widest text-amber-400/80 font-mono">Direct Program Allocation</div>
                <div className="text-2xl font-black text-amber-200 tracking-tight">88.4%</div>
                <div className="text-[9px] text-amber-200/60">Directly into education, nutrition & shelter</div>
              </div>
            </div>

            <div className="pt-3 border-t border-amber-950/80 flex items-center justify-between text-[10px] text-amber-200/40">
              <span>Wix Accessible Web Standards</span>
              <span className="text-amber-300 font-mono">Trust & Transparency</span>
            </div>
          </div>
        </div>
      );

    case 'lavia-journeys':
      return (
        <div className={`relative w-full h-full bg-[#121622] text-slate-100 rounded-lg overflow-hidden border border-[#242D45] flex flex-col ${className}`}>
          {/* Browser Bar */}
          <div className="bg-[#0C101A] px-4 py-2.5 border-b border-[#242D45] flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80"></span>
            </div>
            <div className="bg-[#182133] text-[11px] text-sky-400 font-mono px-3 py-0.5 rounded-full border border-sky-900/60 max-w-[200px] truncate">
              laviajourneys.com/expeditions
            </div>
            <div className="w-4"></div>
          </div>

          {/* Website Canvas */}
          <div className="p-5 md:p-6 flex-1 flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#121622] to-[#0E121C]">
            <div className="flex items-center justify-between pb-4 border-b border-sky-950">
              <div className="flex items-center space-x-2">
                <span className="font-serif italic text-sm text-sky-300 font-bold">LaVia</span>
                <span className="text-[10px] tracking-widest uppercase text-slate-400 font-sans">JOURNEYS</span>
              </div>
              <div className="hidden sm:flex items-center space-x-4 text-[11px] text-slate-400">
                <span className="text-sky-200">Destinations</span>
                <span>Private Charters</span>
                <span>Journal</span>
                <span className="bg-sky-500 text-slate-950 px-2.5 py-1 rounded text-[10px] font-bold">Plan Journey</span>
              </div>
            </div>

            <div className="my-auto py-3 space-y-2">
              <div className="text-[10px] font-semibold uppercase tracking-widest text-sky-400">
                CURATED EXPEDITIONS 2026
              </div>
              <h4 className="text-lg md:text-xl font-bold tracking-tight text-white leading-tight">
                Immersive Nordic Fjords &amp; Alpine Sanctuaries
              </h4>
              <p className="text-xs text-slate-400 max-w-md">
                Editorial magazine format designed to make exploration, itinerary selection, and booking inquiry effortless.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 text-[10px]">
                <div className="bg-[#1A2234] p-2 rounded border border-sky-900/50">
                  <div className="font-semibold text-slate-200">Lofoten Arctic Trail</div>
                  <div className="text-sky-400 font-mono text-[9px] mt-0.5">7 Days • Small Group</div>
                </div>
                <div className="bg-[#1A2234] p-2 rounded border border-sky-900/50">
                  <div className="font-semibold text-slate-200">Dolomites Panorama</div>
                  <div className="text-sky-400 font-mono text-[9px] mt-0.5">5 Days • Private Guide</div>
                </div>
                <div className="bg-[#1A2234] p-2 rounded border border-sky-900/50 hidden sm:block">
                  <div className="font-semibold text-slate-200">Amalfi Coastway</div>
                  <div className="text-sky-400 font-mono text-[9px] mt-0.5">8 Days • Coastal Sail</div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-sky-950 flex items-center justify-between text-[10px] text-slate-500">
              <span>Wix Interactive Experience</span>
              <span className="text-sky-400 font-mono">Bespoke Travel UX</span>
            </div>
          </div>
        </div>
      );

    case 'zenith-fit':
      return (
        <div className={`relative w-full h-full bg-[#18141D] text-slate-100 rounded-lg overflow-hidden border border-[#352740] flex flex-col ${className}`}>
          {/* Browser Bar */}
          <div className="bg-[#100C14] px-4 py-2.5 border-b border-[#352740] flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80"></span>
            </div>
            <div className="bg-[#241A2C] text-[11px] text-rose-400 font-mono px-3 py-0.5 rounded-full border border-rose-900/60 max-w-[200px] truncate">
              zenithfit-gear.store
            </div>
            <div className="w-4"></div>
          </div>

          {/* Website Canvas */}
          <div className="p-5 md:p-6 flex-1 flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#18141D] to-[#120E16]">
            <div className="flex items-center justify-between pb-4 border-b border-rose-950">
              <div className="flex items-center space-x-2">
                <span className="font-black text-xs tracking-tighter text-white uppercase italic">ZENITH // FIT</span>
              </div>
              <div className="hidden sm:flex items-center space-x-3 text-[11px] text-slate-400">
                <span className="text-rose-400 font-semibold">Apparel</span>
                <span>Equipment</span>
                <span>Athletes</span>
                <span className="bg-[#E11D48] text-white px-2 py-0.5 rounded text-[10px] font-bold">Cart (2)</span>
              </div>
            </div>

            <div className="my-auto py-3 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
              <div className="sm:col-span-7 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400">PRO SERIES 2.0</span>
                <h4 className="text-lg md:text-xl font-bold tracking-tight text-white leading-tight">
                  High-Performance Training Gear Engineered For Speed
                </h4>
                <p className="text-xs text-slate-400">
                  Modern e-commerce UI pairing clear technical specifications with quick variant selectors and friction-free checkout.
                </p>
                <div className="flex items-center space-x-2 pt-1">
                  <span className="text-sm font-bold text-white">$88.00</span>
                  <span className="text-[10px] text-emerald-400 font-mono">In Stock • Fast Shipping</span>
                </div>
              </div>

              <div className="sm:col-span-5 bg-[#261C2E] p-3 rounded-lg border border-rose-900/40 space-y-2">
                <div className="h-16 bg-[#32243C] rounded border border-rose-800/40 flex items-center justify-center text-rose-200 text-[10px] font-mono">
                  [Product Detail &amp; Sizing Matrix]
                </div>
                <button className="w-full bg-[#E11D48] hover:bg-[#BE123C] text-white text-[10px] font-bold py-1.5 rounded transition">
                  Quick Add To Bag
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-rose-950 flex items-center justify-between text-[10px] text-slate-500">
              <span>Wix E-Commerce Storefront</span>
              <span className="text-rose-400 font-mono">Conversion-Tuned PDP</span>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
};
