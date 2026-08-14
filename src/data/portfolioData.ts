import { Project, Service, ProblemSolutionItem, ProcessStage, PhilosophyPillar } from '../types';

export const BRAND_DATA = {
  name: 'Rex',
  brandName: 'Build with Rex',
  profession: 'Wix Website Designer & Redesign Expert',
  experience: '4+ Years Experience',
  behanceUrl: 'https://www.behance.net/rexdigitalz',
  positioning: "I don't just make websites look good. I design websites that make businesses look credible, communicate clearly, and turn visitors into customers.",
  supportingMessage: "I design and redesign websites that look premium, feel effortless to use, and are built around the goals of the business behind them.",
  microHook: "Your website should not just exist. It should do some of the selling.",
};

export const PROJECTS: Project[] = [
  {
    id: 'vertex-real-estate',
    title: 'Vertex Real Estate',
    platform: 'Wix',
    category: 'Website Redesign',
    description: 'A cleaner, more professional real estate experience designed to improve presentation, navigation, and trust.',
    deliverables: ['Full Wix Redesign', 'Property Showcase Architecture', 'Mobile UX Optimization', 'Lead Capture Funnel'],
    challenge: 'Previous site suffered from cluttered property grids, inconsistent typography, slow page interaction on mobile devices, and scattered enquiry buttons that led to high bounce rates.',
    solution: 'Restructured the site with clean spatial hierarchy, prominent high-resolution property frames, intuitive neighborhood filters, and streamlined inquiry touchpoints that make exploring listings frictionless.',
    colorScheme: {
      bg: 'bg-[#181C24]',
      accent: 'text-[#E11D48]',
      border: 'border-[#2D3340]',
      pillBg: 'bg-[#222834]',
      tagColor: 'text-[#94A3B8]',
    },
    metricsHighlight: 'Optimized for high-trust property browsing & instant contact',
    behanceUrl: 'https://www.behance.net/rexdigitalz',
  },
  {
    id: 'nexora-consulting',
    title: 'Nexora Consulting',
    platform: 'Wix',
    category: 'Website Design',
    description: 'A polished consulting website focused on communicating expertise clearly while creating a stronger first impression.',
    deliverables: ['Custom Wix Layout', 'Service Offering Architecture', 'Client Case Presentation', 'Consultation Booking Flow'],
    challenge: 'Complex strategic offerings were buried in lengthy dense paragraphs without clear value propositions or direct scheduling paths.',
    solution: 'Engineered an editorial visual rhythm with bold, scannable value summaries, structured service breakdowns, and clear discovery call entry points.',
    colorScheme: {
      bg: 'bg-[#161D1A]',
      accent: 'text-[#10B981]',
      border: 'border-[#24332D]',
      pillBg: 'bg-[#1C2622]',
      tagColor: 'text-[#A7F3D0]',
    },
    metricsHighlight: 'Refined editorial layout positioning core consulting expertise',
    behanceUrl: 'https://www.behance.net/rexdigitalz',
  },
  {
    id: 'kindwell-foundation',
    title: 'Kindwell Foundation',
    platform: 'Wix',
    category: 'Nonprofit Website',
    description: 'A warm and accessible digital presence designed to communicate the organization\'s mission clearly.',
    deliverables: ['Wix Studio Experience', 'Accessible Typography & Contrast', 'Impact Transparency Layout', 'Donation Flow'],
    challenge: 'Outdated nonprofit portal lacked visual storytelling, making it difficult for supporters to understand the real community impact and donate easily.',
    solution: 'Designed an uplifting, human-centered layout with warm earth tones, generous whitespace, clear program breakdowns, and a seamless contribution flow.',
    colorScheme: {
      bg: 'bg-[#231E19]',
      accent: 'text-[#F59E0B]',
      border: 'border-[#3D3328]',
      pillBg: 'bg-[#2E271F]',
      tagColor: 'text-[#FDE68A]',
    },
    metricsHighlight: 'Accessible, human-first structure with transparent impact narratives',
    behanceUrl: 'https://www.behance.net/rexdigitalz',
  },
  {
    id: 'lavia-journeys',
    title: 'LaVia Journeys',
    platform: 'Wix',
    category: 'Travel Website',
    description: 'A visually engaging travel experience designed to make exploration and discovery feel effortless.',
    deliverables: ['Wix Interactive Experience', 'Curated Itinerary Cards', 'Editorial Destination Previews', 'Inquiry Integration'],
    challenge: 'Bespoke expedition itineraries felt generic, with overwhelming text blocks that failed to convey the premium nature of bespoke adventures.',
    solution: 'Created an inspiring editorial magazine format with rich photographic viewports, interactive route highlights, and contextual booking inquiries.',
    colorScheme: {
      bg: 'bg-[#191C28]',
      accent: 'text-[#38BDF8]',
      border: 'border-[#272E45]',
      pillBg: 'bg-[#202538]',
      tagColor: 'text-[#BAE6FD]',
    },
    metricsHighlight: 'Immersive editorial destination curation with intuitive routes',
    behanceUrl: 'https://www.behance.net/rexdigitalz',
  },
  {
    id: 'zenith-fit',
    title: 'Zenith Fit',
    platform: 'Wix',
    category: 'E-commerce Website',
    description: 'A modern fitness-focused e-commerce experience combining strong visual presentation with intuitive browsing.',
    deliverables: ['Wix E-Commerce Setup', 'Product Detail Optimization', 'Mobile-First Shopping UX', 'Checkout Streamlining'],
    challenge: 'Shoppers struggled to understand product specifications and sizing quickly, causing high cart abandonment on mobile.',
    solution: 'Streamlined the product discovery flow with high-impact visual hierarchy, prominent feature highlights, fast variant selection, and clear checkout cues.',
    colorScheme: {
      bg: 'bg-[#1F1B24]',
      accent: 'text-[#F43F5E]',
      border: 'border-[#352D3E]',
      pillBg: 'bg-[#292230]',
      tagColor: 'text-[#FECDD3]',
    },
    metricsHighlight: 'High-energy layout engineered for swift mobile browsing & conversion',
    behanceUrl: 'https://www.behance.net/rexdigitalz',
  },
];

export const SERVICES: Service[] = [
  {
    number: '01',
    title: 'Wix Website Design',
    shortDesc: 'Custom Wix websites designed around your brand, audience, and business goals.',
    detailedPoints: [
      'Bespoke visual layouts crafted from scratch without cookie-cutter templates',
      'Clean architecture structured specifically for your target audience',
      'Full Wix Editor / Wix Studio mastery with rock-solid responsive breakpoints',
      'Built-in Wix SEO and page speed best practices from day one'
    ],
    idealFor: 'Businesses needing a distinctive, high-performing online home.',
    platformBadge: 'Wix & Wix Studio'
  },
  {
    number: '02',
    title: 'Website Redesign',
    shortDesc: 'A complete visual and UX refresh for websites that feel outdated, confusing, or underperforming.',
    detailedPoints: [
      'In-depth audit of current friction points, bounce factors, and navigational bottlenecks',
      'Modernized typographic hierarchy, spatial rhythm, and aesthetic elevation',
      'Restructured user pathways to turn passive visitors into qualified inquiries',
      'Smooth migration and asset preservation with zero downtime'
    ],
    idealFor: 'Growing companies whose current website no longer matches their quality.',
    platformBadge: 'Wix • Shopify • WordPress'
  },
  {
    number: '03',
    title: 'Landing Pages',
    shortDesc: 'Focused landing pages designed to communicate one clear offer and guide visitors toward action.',
    detailedPoints: [
      'High-impact hero section with unmistakable value propositions',
      'Strategic objection-handling flow designed to build instant credibility',
      'Distraction-free layout laser-focused on a single conversion outcome',
      'Mobile-optimized touch targets and rapid loading times'
    ],
    idealFor: 'Product launches, marketing campaigns, lead funnels, and special service offers.',
    platformBadge: 'Conversion-Focused'
  },
  {
    number: '04',
    title: 'Shopify Redesign',
    shortDesc: 'Premium Shopify redesigns focused on stronger product presentation, smoother navigation, and a better buying experience.',
    detailedPoints: [
      'Refined storefront aesthetics that elevate brand authority and perception',
      'Intuitive collection filtering and rapid product comparison layouts',
      'Optimized product detail pages (PDPs) that clearly answer buyer questions',
      'Frictionless checkout path engineered to reduce cart drop-offs'
    ],
    idealFor: 'E-commerce stores wanting to turn more traffic into completed orders.',
    platformBadge: 'Shopify'
  },
  {
    number: '05',
    title: 'WordPress Website Design',
    shortDesc: 'Clean, professional WordPress websites for brands, creators, professionals, and businesses.',
    detailedPoints: [
      'Lightweight, clean visual architectures without unnecessary bloat',
      'Intuitive content publishing layouts designed for effortless client maintenance',
      'Fully responsive layouts engineered for cross-device consistency',
      'Seamless integration with essential business and CRM tools'
    ],
    idealFor: 'Professionals, thought leaders, and content-driven service businesses.',
    platformBadge: 'WordPress'
  },
];

export const PROBLEMS_SOLUTIONS: ProblemSolutionItem[] = [
  {
    id: 'outdated',
    problemTitle: 'Looks outdated',
    problemDesc: 'Your business has evolved, but your website still looks like it hasn\'t.',
    solutionTitle: 'Modern Visual Elevation',
    solutionDesc: 'A sharp, contemporary redesign that accurately reflects the quality and standard of your work today.',
    impactIcon: 'RefreshCw',
  },
  {
    id: 'navigation',
    problemTitle: 'Hard to navigate',
    problemDesc: 'Visitors have to think too much to find what they need.',
    solutionTitle: 'Frictionless Architecture',
    solutionDesc: 'Clean hierarchy and logical structure that naturally guides visitors to the right information in seconds.',
    impactIcon: 'Compass',
  },
  {
    id: 'value',
    problemTitle: 'Doesn\'t communicate value',
    problemDesc: 'Your website doesn\'t immediately explain why someone should choose you.',
    solutionTitle: 'Crystal Clear Positioning',
    solutionDesc: 'Prominent, compelling messaging that communicates your core value proposition within the first 5 seconds.',
    impactIcon: 'Target',
  },
  {
    id: 'mobile',
    problemTitle: 'Not mobile-friendly',
    problemDesc: 'The desktop version looks fine, but the mobile experience falls apart.',
    solutionTitle: 'Mobile-First Precision',
    solutionDesc: 'Carefully designed mobile viewports with comfortable touch targets and effortless scrolling.',
    impactIcon: 'Smartphone',
  },
  {
    id: 'cta',
    problemTitle: 'Weak calls to action',
    problemDesc: 'Visitors reach the end of the page without knowing what to do next.',
    solutionTitle: 'Contextual Action Triggers',
    solutionDesc: 'Strategic, clear calls to action placed right when the visitor is ready to make a decision.',
    impactIcon: 'MousePointerClick',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Understand',
    description: 'We look at your business, audience, current website, goals, and what\'s not working.',
    keyAction: 'Discovery, audience analysis & friction audit',
  },
  {
    number: '02',
    title: 'Structure',
    description: 'I organize the content and user journey so visitors can understand your offer without getting lost.',
    keyAction: 'Information architecture & wireframe strategy',
  },
  {
    number: '03',
    title: 'Design',
    description: 'I create the visual direction, responsive layouts, interactions, and overall experience.',
    keyAction: 'Bespoke UI design & interactive prototypes',
  },
  {
    number: '04',
    title: 'Refine',
    description: 'We review the work, make adjustments, test the experience, and prepare the final website.',
    keyAction: 'Cross-device QA, SEO check & seamless launch',
  },
];

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    title: 'Clarity',
    description: 'Visitors should understand what you do without having to work for it.',
    badge: 'Zero Confusion',
  },
  {
    title: 'Confidence',
    description: 'Your website should make people feel like they\'ve found the right business.',
    badge: 'Instant Credibility',
  },
  {
    title: 'Conversion',
    description: 'Every important page should guide visitors toward a meaningful next step.',
    badge: 'Measurable Action',
  },
];

export const CREDIBILITY_ITEMS = [
  { label: '4+ Years Designing Websites', highlight: true },
  { label: 'Wix • Shopify • WordPress', highlight: false },
  { label: 'Responsive by Default', highlight: false },
  { label: 'Design + UX Thinking', highlight: false },
];

export const TOPIC_FILTERS = [
  { id: 'all', label: 'All Solutions', icon: 'Sparkles', desc: 'Browse full capabilities & portfolio' },
  { id: 'redesign', label: 'Website Redesigns', icon: 'RefreshCw', desc: 'Transform outdated sites into conversion engines' },
  { id: 'landing-pages', label: 'High-Converting Landing Pages', icon: 'Target', desc: 'Single-offer pages designed to capture leads' },
  { id: 'shopify', label: 'Shopify E-Commerce', icon: 'ShoppingBag', desc: 'Frictionless stores that increase average order value' },
  { id: 'mobile-ux', label: 'Mobile UX & Speed', icon: 'Smartphone', desc: 'Fix bounce rates and mobile drop-offs' },
  { id: 'wix-studio', label: 'Wix Studio Builds', icon: 'Layout', desc: 'Bespoke custom layouts with seamless client editing' },
];

export const FRAMEWORK_DATA = {
  title: 'The 3-Second Clarity Framework™',
  subtitle: 'A proven system that transforms confusing, low-converting websites into high-trust client magnets.',
  description: 'Most visitors decide whether to stay or bounce in under 3 seconds. Here is the exact 3-part blueprint I use on every Wix, Shopify, and WordPress redesign:',
  steps: [
    {
      num: '01',
      title: 'The 3-Second Value Hook',
      desc: 'Immediate, crystal-clear positioning above the fold so visitors instantly know what you do, who it is for, and why they should care.',
      highlight: 'Eliminates bounce rates'
    },
    {
      num: '02',
      title: 'Frictionless Visual Rhythm',
      desc: 'Strategic typography, generous breathing room, and scannable content blocks that guide casual skimmers effortlessly down the page.',
      highlight: 'Engages skimmers & readers'
    },
    {
      num: '03',
      title: 'Contextual Conversion Funnels',
      desc: 'High-trust calls to action placed at natural decision points, replacing vague forms with compelling reasons to reach out.',
      highlight: 'Turns visitors into clients'
    }
  ],
  comparison: {
    beforeTitle: 'Typical Outdated Website',
    beforePoints: [
      'Cluttered text walls with no clear reading hierarchy',
      'Confusing navigation that forces visitors to hunt',
      'Generic template aesthetics that harm credibility',
      'Slow mobile experience with awkward pinch-to-zoom',
      'Vague buttons like "Submit" or "Click Here"'
    ],
    afterTitle: 'Rex Redesigned Website',
    afterPoints: [
      'Bold, unmistakable value statement in the first 3 seconds',
      'Intuitive spatial hierarchy that effortlessly guides skimmers',
      'Bespoke, premium visual design tailored to your brand',
      'Flawless, touch-optimized mobile experience at 60fps',
      'Clear, persuasive action triggers that convert visitors'
    ]
  }
};

export const AUDIT_QUESTIONS: {
  id: number;
  question: string;
  options: { label: string; points: number; description: string }[];
}[] = [
  {
    id: 1,
    question: 'How does your current website look compared to your current business standard?',
    options: [
      { label: 'Outdated / Built 3+ years ago', points: 10, description: 'Our business has grown, but our website still looks like the early days.' },
      { label: 'Generic Template / DIY Look', points: 20, description: 'It works, but feels like a cookie-cutter template without distinct authority.' },
      { label: 'Decent, but underperforming', points: 30, description: 'Looks acceptable, but visitors rarely convert into booked inquiries.' },
      { label: 'Modern & High-End', points: 40, description: 'Looks polished and aligns well with our current industry positioning.' },
    ],
  },
  {
    id: 2,
    question: 'How quickly can a first-time visitor understand your core offering?',
    options: [
      { label: 'They have to read multiple pages to figure it out', points: 10, description: 'Core value is buried beneath paragraphs of technical text.' },
      { label: 'It takes 10 to 15 seconds of browsing', points: 20, description: 'Headings are somewhat vague or generic marketing jargon.' },
      { label: 'Within 5 seconds, but could be clearer', points: 30, description: 'The main tagline is there, but secondary benefits are muddy.' },
      { label: 'In under 3 seconds immediately', points: 40, description: 'The hero section states what, who, and why with absolute clarity.' },
    ],
  },
  {
    id: 3,
    question: 'What is your current mobile browsing experience like?',
    options: [
      { label: 'Clunky, awkward, or hard to tap on phones', points: 10, description: 'Text overlaps, images break, or navigation is frustrating on mobile.' },
      { label: 'Standard desktop shrink-down', points: 20, description: 'Works, but touch targets are small and font sizes are hard to read.' },
      { label: 'Responsive, but not optimized for speed', points: 30, description: 'Layout adapts, but takes several seconds to load over mobile data.' },
      { label: 'Fast, smooth & specifically designed for mobile', points: 40, description: 'Fluid scrolling, thumb-friendly navigation, and instant loading.' },
    ],
  },
  {
    id: 4,
    question: 'How effective are your website’s calls to action (CTAs)?',
    options: [
      { label: 'Vague contact buttons or hidden forms', points: 10, description: 'Visitors reach the bottom of pages without clear guidance on what to do.' },
      { label: 'Generic "Submit" or "Learn More" links', points: 20, description: 'Action triggers lack compelling reasons to click right now.' },
      { label: 'Present, but only on the contact page', points: 30, description: 'Inquiry opportunities are not woven contextually through service sections.' },
      { label: 'Strategic, high-converting action points throughout', points: 40, description: 'Every section naturally funnels high-intent visitors to book or buy.' },
    ],
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Why do you specialize in Wix and Wix Studio for custom redesigns?',
    answer: 'Wix and Wix Studio provide the ideal balance of bespoke design precision and effortless client autonomy. Unlike rigid platforms or custom code bases that require a developer for every small text tweak, Wix allows us to craft world-class, responsive, high-speed designs that you and your team can easily update, manage, and expand without ongoing technical friction.',
    category: 'Platform'
  },
  {
    question: 'Do you also work on Shopify and WordPress websites?',
    answer: 'Yes! While Wix is my primary specialty, I regularly design and redesign high-converting Shopify e-commerce storefronts and custom WordPress websites for businesses with established systems on those platforms.',
    category: 'Platform'
  },
  {
    question: 'How long does a typical website redesign project take?',
    answer: 'Most standard redesigns take between 2 to 4 weeks from discovery to final launch, depending on the scope of pages and complexity. High-converting single landing pages can often be completed in 7 to 10 days.',
    category: 'Process'
  },
  {
    question: 'What happens to my existing SEO rankings and domain?',
    answer: 'Your existing SEO equity is preserved with extreme care. We ensure proper 301 redirect mapping, meta tag optimization, clean URL structures, and fast page loading speeds so your search rankings transition smoothly without loss of traffic.',
    category: 'SEO & Tech'
  },
  {
    question: 'Do I need to have all my text and images ready before starting?',
    answer: 'Not at all. Part of my process includes structuring your information architecture, refining headline messaging for conversion clarity, and guiding you on what content is needed. If you already have assets, we elevate and organize them strategically.',
    category: 'Content'
  },
  {
    question: 'How do we get started on a redesign or new site?',
    answer: 'Simply click "Book a Redesign" or fill out the quick inquiry form below. We will discuss your current bottlenecks, review your timeline and budget, and map out a clear action plan for your new site.',
    category: 'Getting Started'
  }
];

