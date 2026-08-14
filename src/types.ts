export interface Project {
  id: string;
  title: string;
  platform: 'Wix' | 'Shopify' | 'WordPress';
  category: 'Website Redesign' | 'Website Design' | 'Nonprofit Website' | 'Travel Website' | 'E-commerce Website';
  description: string;
  deliverables: string[];
  challenge: string;
  solution: string;
  colorScheme: {
    bg: string;
    accent: string;
    border: string;
    pillBg: string;
    tagColor: string;
  };
  metricsHighlight?: string;
  behanceUrl: string;
}

export interface Service {
  number: string;
  title: string;
  shortDesc: string;
  detailedPoints: string[];
  idealFor: string;
  platformBadge?: string;
}

export interface ProblemSolutionItem {
  id: string;
  problemTitle: string;
  problemDesc: string;
  solutionTitle: string;
  solutionDesc: string;
  impactIcon: string;
}

export interface ProcessStage {
  number: string;
  title: string;
  description: string;
  keyAction: string;
}

export interface PhilosophyPillar {
  title: string;
  description: string;
  badge: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}

export interface AuditQuestion {
  id: number;
  question: string;
  options: {
    label: string;
    points: number;
    description: string;
  }[];
}

export interface ProjectInquiryForm {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budgetRange: string;
  projectDetails: string;
}

