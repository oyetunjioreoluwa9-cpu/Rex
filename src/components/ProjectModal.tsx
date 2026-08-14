import React, { useEffect } from 'react';
import { Project } from '../types';
import { ProjectMockupSvg } from './ProjectMockupSvg';
import { X, ExternalLink, ArrowRight, CheckCircle2, ShieldCheck, Layers } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
  allProjects: Project[];
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onSelectProject,
  allProjects,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#111111]/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div
        id="project-modal-container"
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#F7F7F5] border border-[#E0E0DC] rounded-xl shadow-2xl overflow-y-auto flex flex-col z-10 text-[#111111]"
      >
        {/* Top Header */}
        <div className="sticky top-0 bg-[#F7F7F5]/95 backdrop-blur border-b border-[#E5E5E0] px-6 py-4 flex items-center justify-between z-20">
          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#111111] text-[#F7F7F5]">
              {project.platform}
            </span>
            <span className="text-xs font-medium text-[#666666] tracking-wide uppercase">
              {project.category}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <a
              href={project.behanceUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center space-x-1 text-xs font-medium text-[#111111] hover:text-[#E11D48] transition px-3 py-1.5 rounded-md hover:bg-[#EAEAE6]"
            >
              <span>Behance Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#666666] hover:text-[#111111] hover:bg-[#EAEAE6] transition"
              aria-label="Close project modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 md:p-8 space-y-8">
          {/* Title & Core Summary */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#111111]">
              {project.title}
            </h2>
            <p className="text-base md:text-lg text-[#666666] mt-2 font-normal leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Browser Mockup Preview */}
          <div className="w-full aspect-[16/10] sm:aspect-[16/9] rounded-lg overflow-hidden shadow-lg border border-[#D5D5D0]">
            <ProjectMockupSvg projectId={project.id} isDetailed={true} />
          </div>

          {/* Strategy & Deliverables Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Challenge & Solution */}
            <div className="space-y-4">
              <div className="p-5 bg-white rounded-lg border border-[#E5E5E0] space-y-2">
                <div className="text-xs font-semibold text-[#E11D48] uppercase tracking-wider">
                  The Problem / Challenge
                </div>
                <p className="text-sm text-[#444444] leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              <div className="p-5 bg-white rounded-lg border border-[#E5E5E0] space-y-2">
                <div className="text-xs font-semibold text-emerald-600 uppercase tracking-wider flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>The Design Solution</span>
                </div>
                <p className="text-sm text-[#444444] leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Key Deliverables & Specifications */}
            <div className="p-5 bg-white rounded-lg border border-[#E5E5E0] flex flex-col justify-between space-y-4">
              <div>
                <div className="text-xs font-semibold text-[#111111] uppercase tracking-wider flex items-center space-x-1.5 mb-3">
                  <Layers className="w-4 h-4 text-[#E11D48]" />
                  <span>Project Deliverables</span>
                </div>
                <ul className="space-y-2.5">
                  {project.deliverables.map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-[#444444]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48] mt-2 mr-2.5 flex-shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.metricsHighlight && (
                <div className="pt-4 border-t border-[#F0F0EC] flex items-center space-x-2 text-xs text-[#666666]">
                  <ShieldCheck className="w-4 h-4 text-[#E11D48] flex-shrink-0" />
                  <span className="font-medium text-[#111111]">{project.metricsHighlight}</span>
                </div>
              )}
            </div>
          </div>

          {/* Modal Bottom Actions */}
          <div className="pt-6 border-t border-[#E5E5E0] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-[#666666]">
              Next Project:{' '}
              <button
                onClick={() => onSelectProject(nextProject)}
                className="font-semibold text-[#111111] hover:text-[#E11D48] underline ml-1"
              >
                {nextProject.title} ({nextProject.platform})
              </button>
            </div>

            <div className="flex items-center space-x-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="flex-1 sm:flex-none px-4 py-2 text-sm font-medium border border-[#D0D0CA] rounded-md hover:bg-[#EAEAE6] transition"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={onClose}
                className="flex-1 sm:flex-none inline-flex items-center justify-center space-x-2 px-5 py-2 text-sm font-semibold bg-[#E11D48] text-white rounded-md hover:bg-[#BE123C] transition shadow-sm"
              >
                <span>Discuss Similar Project</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
