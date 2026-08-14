import React, { useState, useEffect } from 'react';
import { Project } from './types';
import { PROJECTS } from './data/portfolioData';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { TopicDiscovery } from './components/TopicDiscovery';
import { FrameworkSection } from './components/FrameworkSection';
import { SelectedWork } from './components/SelectedWork';
import { WebsiteAuditTool } from './components/WebsiteAuditTool';
import { Services } from './components/Services';
import { ProblemSolution } from './components/ProblemSolution';
import { Process } from './components/Process';
import { About } from './components/About';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [inquiryService, setInquiryService] = useState<string>('Wix Website Redesign');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');

  useEffect(() => {
    const sections = [
      'hero',
      'topics',
      'framework',
      'work',
      'audit',
      'services',
      'problem-solution',
      'process',
      'about',
      'faq',
      'contact',
    ];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenProjectById = (projectId: string) => {
    const proj = PROJECTS.find((p) => p.id === projectId);
    if (proj) {
      setSelectedProject(proj);
    }
  };

  const handleSelectTopic = (topicId: string) => {
    setSelectedTopic(topicId);
    if (topicId === 'audit') {
      const auditEl = document.getElementById('audit');
      if (auditEl) auditEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      const workEl = document.getElementById('work');
      if (workEl) workEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForInquiry = (serviceTitle: string) => {
    setInquiryService(serviceTitle);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenAuditFromBanner = () => {
    const auditEl = document.getElementById('audit');
    if (auditEl) {
      auditEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-neutral-900 flex flex-col selection:bg-amber-300 selection:text-neutral-950 font-sans antialiased">
      {/* Top Mel Robbins Style Announcement Banner */}
      <AnnouncementBar onOpenAudit={handleOpenAuditFromBanner} />

      {/* Navigation */}
      <Navbar activeSection={activeSection} onOpenAudit={handleOpenAuditFromBanner} />

      {/* Main Content Flow */}
      <main className="flex-1">
        {/* Mel Robbins signature greeting hero */}
        <Hero
          onOpenProject={handleOpenProjectById}
          onOpenAudit={handleOpenAuditFromBanner}
        />

        {/* Quick Credibility Trust Strip */}
        <TrustStrip />

        {/* Topic-First Discovery (Mel Robbins start here concept) */}
        <TopicDiscovery onSelectTopic={handleSelectTopic} />

        {/* 3-Second Website Framework & Methodology Comparison */}
        <FrameworkSection onOpenContact={() => handleSelectServiceForInquiry('Wix Website Redesign')} />

        {/* Selected Work Portfolio Showcase */}
        <SelectedWork
          onSelectProject={setSelectedProject}
          activeTopic={selectedTopic}
        />

        {/* Interactive Self-Assessment Audit Tool */}
        <WebsiteAuditTool onBookConsultation={(service) => handleSelectServiceForInquiry(service)} />

        {/* Capabilities & Services */}
        <Services onSelectServiceForInquiry={handleSelectServiceForInquiry} />

        {/* Bottlenecks vs Transformations */}
        <ProblemSolution />

        {/* 4-Stage Transparent Process */}
        <Process />

        {/* Meet The Designer & Philosophy */}
        <About />

        {/* Frequently Asked Questions */}
        <FAQ onOpenContact={() => handleSelectServiceForInquiry('General Inquiry')} />

        {/* Final Conversion CTA Banner */}
        <FinalCTA />

        {/* Project Inquiry & Booking Form */}
        <Contact initialProjectType={inquiryService} />
      </main>

      {/* Editorial Footer */}
      <Footer />

      {/* Project Case Study Reader Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        allProjects={PROJECTS}
      />
    </div>
  );
}

