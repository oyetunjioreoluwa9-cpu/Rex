import React, { useState } from 'react';
import { Project } from '../types';
import { PROJECTS, BRAND_DATA } from '../data/portfolioData';
import { ProjectMockupSvg } from './ProjectMockupSvg';
import { ArrowRight, ExternalLink, Sparkles, Filter, CheckCircle2 } from 'lucide-react';

interface SelectedWorkProps {
  onSelectProject: (project: Project) => void;
  activeTopic?: string;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onSelectProject, activeTopic = 'all' }) => {
  const [filter, setFilter] = useState<string>('all');

  const filterOptions = [
    { id: 'all', label: 'All Projects' },
    { id: 'Wix', label: 'Wix Redesigns' },
    { id: 'Shopify', label: 'Shopify Stores' },
    { id: 'WordPress', label: 'WordPress' },
  ];

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === 'all') return true;
    return p.platform === filter;
  });

  return (
    <section id="work" className="py-24 md:py-32 bg-[#F7F7F5] border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6 border-b border-neutral-200 pb-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center space-x-2 text-xs font-extrabold text-neutral-900 bg-amber-300 px-3 py-1 rounded-full uppercase tracking-wider">
              <span>Selected Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900">
              Websites Designed for <span className="underline decoration-amber-400">Action</span>
            </h2>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
              Every website below was engineered to eliminate friction, establish instant authority, and guide visitors smoothly into paying customers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Filter Tabs */}
            <div className="flex bg-neutral-200/80 p-1 rounded-xl">
              {filterOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setFilter(opt.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    filter === opt.id
                      ? 'bg-neutral-950 text-white shadow-xs'
                      : 'text-neutral-600 hover:text-black'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <a
              href={BRAND_DATA.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-white hover:bg-neutral-100 text-neutral-950 border border-neutral-300 px-4 py-2 rounded-xl text-xs font-bold transition shadow-xs"
            >
              <span>Behance</span>
              <ExternalLink className="w-3.5 h-3.5 text-amber-600" />
            </a>
          </div>
        </div>

        {/* Project Cards */}
        <div className="space-y-16 md:space-y-20">
          {filteredProjects.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                onClick={() => onSelectProject(project)}
                className="group cursor-pointer bg-white border border-neutral-200 hover:border-amber-400/80 rounded-3xl p-6 sm:p-8 md:p-10 transition-all duration-300 shadow-sm hover:shadow-xl"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                    isEven ? '' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Visual Preview Frame */}
                  <div
                    className={`lg:col-span-7 overflow-hidden rounded-2xl bg-[#111111] border border-neutral-800 shadow-md ${
                      isEven ? 'order-1' : 'order-1 lg:order-2'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                      <ProjectMockupSvg projectId={project.id} />
                    </div>
                  </div>

                  {/* Project Details */}
                  <div
                    className={`lg:col-span-5 flex flex-col justify-between space-y-6 ${
                      isEven ? 'order-2' : 'order-2 lg:order-1'
                    }`}
                  >
                    <div className="space-y-4">
                      {/* Platform & Category Tags */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold bg-neutral-950 text-amber-300">
                          {project.platform}
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-neutral-100 text-neutral-700 border border-neutral-200">
                          {project.category}
                        </span>
                      </div>

                      {/* Project Name */}
                      <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900 group-hover:text-black">
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Key Challenge & Solution Sneak Peek */}
                      <div className="bg-[#FAF9F5] p-3.5 rounded-xl border border-neutral-200/80 text-xs text-neutral-600 space-y-1">
                        <div className="font-bold text-neutral-900">Strategic Transformation:</div>
                        <div className="line-clamp-2">{project.solution}</div>
                      </div>

                      {/* Deliverables Pills */}
                      <div className="pt-1">
                        <div className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider mb-2">
                          Deliverables &amp; Focus
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {project.deliverables.map((item, idx) => (
                            <span
                              key={idx}
                              className="text-[11px] font-semibold bg-neutral-100 text-neutral-800 px-2.5 py-1 rounded-md"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* View Project CTA */}
                    <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                      <div className="inline-flex items-center space-x-2 text-sm font-extrabold text-neutral-950 group-hover:text-amber-600 transition-colors">
                        <span>Inspect Full Case Study</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5" />
                      </div>
                      <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                        {project.metricsHighlight || 'Custom Wix Architecture'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Behance Callout Card */}
        <div className="mt-16 bg-neutral-900 text-white rounded-3xl p-8 sm:p-10 text-center max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl border border-neutral-800">
          <div className="text-left space-y-1.5">
            <div className="flex items-center space-x-2 text-xs font-extrabold text-amber-400 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Full Creative Archive</span>
            </div>
            <h4 className="text-xl font-bold text-white">
              Looking for more industry-specific design concepts?
            </h4>
            <p className="text-xs sm:text-sm text-neutral-400">
              Explore live prototypes, responsive Wix layouts, and brand systems on Behance.
            </p>
          </div>
          <a
            href={BRAND_DATA.behanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap inline-flex items-center space-x-2 bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs sm:text-sm font-extrabold px-6 py-3.5 rounded-xl transition shadow-md"
          >
            <span>Visit Behance Portfolio</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

