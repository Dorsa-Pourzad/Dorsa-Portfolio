import { assetUrl } from '@/utils/assetUrl';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  cardSummary: string;
  summary: string;
  metrics: ProjectMetric[];
  challenge: string;
  solution: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  images: { src: string; caption: string }[];
  is3D?: boolean;
  accentTone: 'navy' | 'brown' | 'cherry';
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companySubtitle: string;
  period: string;
  url?: string;
  isCurrent?: boolean;
  bullets: string[];
  stack: string[];
}

export type SkillCategory = 'All' | 'Frontend' | 'UI & Styling' | 'State & Testing' | 'Tools & AI';

export type SkillLogoId =
  | 'react'
  | 'typescript'
  | 'nextjs'
  | 'javascript'
  | 'threejs'
  | 'tailwind'
  | 'vite'
  | 'html5'
  | 'css3'
  | 'shadcn'
  | 'radix'
  | 'mui'
  | 'tanstack'
  | 'zustand'
  | 'vitest'
  | 'playwright'
  | 'figma'
  | 'git';

export interface SkillItem {
  name: string;
  logo: SkillLogoId;
  category: Exclude<SkillCategory, 'All'>;
  orbit: 1 | 2 | 3;
  accent: string;
}

export const PROFILE = {
  name: 'Dorsa Pourzad',
  firstName: 'Dorsa',
  role: 'Frontend Developer',
  location: 'Tehran, Iran',
  email: 'dorsapourzad13@gmail.com',
  github: 'https://github.com/Dorsa-Pourzad',
  linkedin: 'https://linkedin.com/in/dorsa-pourzad-18108b342',
  resumeUrl: assetUrl('/Dorsa-Pourzad-Resume-Portfolio.pdf'),
  avatarPath: assetUrl('/images/dorsa-avatar.jpg'),
  availability: 'Available for Frontend Roles',
  typingPhrases: [
    'feel effortless.',
    'move like glass.',
    'scale cleanly.',
    'invite curiosity.',
  ],
  bio: 'Frontend Developer crafting responsive React, TypeScript, and Next.js interfaces—blending clean architecture, thoughtful UX details, and interactive 3D web experiences.',
  education: {
    degree: 'B.Sc. in Computer Engineering',
    school: 'Islamic Azad University',
    period: '2023 – Present',
  },
  languages: [
    { name: 'Persian', level: 'Native' },
    { name: 'English', level: 'Intermediate' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'midnight-classics',
    title: 'Midnight Classics',
    subtitle: 'Interactive 3D 1924 Ford Model T Showcase',
    category: 'Interactive 3D · WebGL',
    year: '2026',
    role: 'Creator & Frontend Developer',
    cardSummary:
      'Real-time 3D 1924 Ford Model T showroom with studio lighting, articulated doors, and tactile camera presets.',
    summary:
      'An interactive 3D automotive showroom featuring a 1924 Ford Model T built with React Three Fiber, studio lighting presets, articulated doors, headlights, and tactile camera choreography.',
    metrics: [
      { value: '6', label: 'Camera Presets' },
      { value: 'Real-Time', label: 'WebGL & PBR' },
      { value: 'On-Demand', label: 'Lazy GLB Load' },
    ],
    challenge:
      'Delivering a rich, interactive 3D automotive experience without slowing down the portfolio’s initial load or breaking on constrained devices.',
    solution:
      'Code-split the Three.js viewer via React.lazy, coordinated camera & door/headlight state in Zustand, and added an automatic procedural fallback vehicle.',
    highlights: [
      'Real-time 3D scene built with Three.js, React Three Fiber, and Drei with smooth damped orbit & camera presets.',
      'Interactive doors, headlight rig, and hotspot inspection backed by a clean Zustand store.',
      'Includes an automatic procedural fallback vehicle and lazy-loaded GLB model pipeline for resilient UX.',
    ],
    stack: ['React 19', 'TypeScript', 'Three.js', 'React Three Fiber', 'Drei', 'Zustand', 'Vite'],
    githubUrl: 'https://github.com/Dorsa-Pourzad/midnight-classics',
    images: [
      {
        src: assetUrl('/images/projects/midnight-1.png'),
        caption: 'Midnight Classics — 1924 Ford Model T studio hero showcase',
      },
      {
        src: assetUrl('/images/projects/midnight-2.png'),
        caption: 'Real-time burgundy finish & articulated lighting configuration',
      },
    ],
    is3D: true,
    accentTone: 'cherry',
    featured: true,
  },
  {
    id: 'tavano',
    title: 'TAVANO & TavanoPay',
    subtitle: 'Senior-Care Technology Platform & Interactive Demo',
    category: 'Web Platform · Product UI',
    year: '2026',
    role: 'Frontend Developer / Web Designer',
    cardSummary:
      'Production Persian RTL web platform and interactive mobile app demo for TAVANO’s senior-care & fintech suite.',
    summary:
      'Public web platform and interactive mobile product showcase for TAVANO’s senior-care management and financial software suite, engineered for clarity, SEO, and smooth Persian RTL layouts.',
    metrics: [
      { value: 'RTL', label: 'Persian-First UI' },
      { value: 'Interactive', label: 'In-Page App Demo' },
      { value: 'Structured', label: 'SEO & Sitemap' },
    ],
    challenge:
      'Explaining a multi-product senior-care and financial suite clearly to care centers and families without overwhelming them with static screenshots.',
    solution:
      'Built an interactive embedded mobile product preview directly on the site, paired with validated REST API demo-request forms and route-level code splitting.',
    highlights: [
      'Translated UI/UX designs into modular, responsive Persian React & TypeScript pages with reusable sections.',
      'Built an interactive mobile product demo and REST API–powered request/contact flows with validation and loading states.',
      'Engineered structured SEO (metadata, schema, sitemap, canonical URLs) alongside code splitting and lazy loading.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Radix UI', 'REST API'],
    liveUrl: 'https://taavano.ir',
    images: [
      {
        src: assetUrl('/images/projects/tavano-1.jpg'),
        caption: 'Dual product overview — TAVANO care suite & TavanoPay financial dashboard',
      },
      {
        src: assetUrl('/images/projects/tavano-4.jpg'),
        caption: 'Interactive embedded mobile app demo coded directly inside the website',
      },
      {
        src: assetUrl('/images/projects/tavano-2.jpg'),
        caption: 'Interactive mobile product preview with live tab switching',
      },
      {
        src: assetUrl('/images/projects/tavano-3.jpg'),
        caption: 'TavanoPay financial clarity showcase with KPI floating cards',
      },
    ],
    accentTone: 'navy',
    featured: true,
  },
  {
    id: 'pejixfit',
    title: 'PEJIX FIT',
    subtitle: 'Dark-Mode Fitness Coaching Landing Page',
    category: 'Landing Page · Responsive RTL',
    year: '2026',
    role: 'Frontend Developer (Landing Page)',
    cardSummary:
      'High-contrast dark-mode RTL landing page for an online fitness coaching platform, AI assistant, and PWA.',
    summary:
      'A high-contrast, dark-mode landing page for an online fitness coaching platform and PWA—highlighting personalized coaching tiers, an AI physique assistant, and an integrated exercise video library.',
    metrics: [
      { value: 'PWA', label: 'Mobile-First Flow' },
      { value: 'Dark RTL', label: 'Editorial Layout' },
      { value: 'Modular', label: 'Coaching Tiers' },
    ],
    challenge:
      'Presenting personalized coaching plans, an AI physique assistant, and a video library in a high-converting mobile flow with crisp Persian RTL readability.',
    solution:
      'Crafted a high-contrast dark editorial hierarchy with modular bento sections, clear PWA install prompts, and optimized media delivery.',
    highlights: [
      'Designed and implemented a sleek dark editorial grid tailored for Persian RTL typography and mobile conversions.',
      'Structured modular landing sections for coaching plans, AI assistant highlights, app capabilities, and PWA install CTAs.',
      'Focused on crisp visual hierarchy, fast asset delivery, and responsive polish across mobile and desktop viewports.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive RTL', 'Performance', 'PWA'],
    liveUrl: 'https://pejixfit.com',
    images: [
      {
        src: assetUrl('/images/projects/pejixfit-1.png'),
        caption: 'PEJIX FIT dark-mode hero showcasing personalized training and PWA install',
      },
      {
        src: assetUrl('/images/projects/pejixfit-2.png'),
        caption: 'AI physique assistant supporting multi-angle visual analysis & Q&A',
      },
      {
        src: assetUrl('/images/projects/pejixfit-3.png'),
        caption: 'Coaching tiers & feature bento built for responsive Persian RTL',
      },
    ],
    accentTone: 'cherry',
  },
  {
    id: 'pardis-toos',
    title: 'Pardis Toos',
    subtitle: 'Senior Care & Rehabilitation Center Website',
    category: 'Freelance · Next.js & SEO',
    year: '2025–2026',
    role: 'Freelance Frontend Developer',
    cardSummary:
      'Warm, SEO-first Next.js website introducing Pardis Toos’s care environment, 4-step admission flow, and FAQs.',
    summary:
      'A warm, trustworthy responsive website built with Next.js to introduce Pardis Toos’s care environment, admission journey, photo gallery, FAQs, and consultation flows to families.',
    metrics: [
      { value: 'Next.js', label: 'SEO-First Build' },
      { value: '4-Step', label: 'Admission Journey' },
      { value: 'Accessible', label: 'Family-First UX' },
    ],
    challenge:
      'Helping families researching senior care on mobile quickly understand the care environment, admission process, and consultation options.',
    solution:
      'Architected a calm, responsive Next.js experience with a clear 4-step admission guide, structured FAQs, photo gallery, and SEO-friendly metadata.',
    highlights: [
      'Crafted a serene, accessible multi-section experience with a visual 4-step admission journey and media gallery.',
      'Architected reusable Next.js & TypeScript components with SEO-friendly metadata and fast page transitions.',
      'Delivered end-to-end as a completed freelance engagement tailored to families browsing on mobile and desktop.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Responsive Design', 'SEO'],
    liveUrl: 'https://pardistoos-center.ir/',
    images: [
      {
        src: assetUrl('/images/projects/pardis-2.jpg'),
        caption: 'Hero showcase introducing 15+ years of senior care in Mashhad',
      },
      {
        src: assetUrl('/images/projects/pardis-1.jpg'),
        caption: 'Four-step guided admission flow with consultation CTAs',
      },
    ],
    accentTone: 'brown',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-tavano',
    role: 'Frontend Developer / Web Designer',
    company: 'TAVANO',
    companySubtitle: 'Senior Care Technology',
    period: 'Apr 2026 – Dec 2026',
    url: 'https://taavano.ir',
    isCurrent: true,
    bullets: [
      'Built TAVANO’s public site for senior-care solutions, services, and its product portfolio in responsive Persian React & TypeScript.',
      'Developed an interactive mobile product demo and integrated REST APIs for contact and demo request forms with validation, loading, and error states.',
      'Improved SEO with structured data, sitemap, and canonical URLs; optimized performance via lazy loading and code splitting.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Radix UI', 'React Router', 'REST API'],
  },
  {
    id: 'exp-freelance',
    role: 'Freelance Frontend Developer',
    company: 'Independent Freelance',
    companySubtitle: 'Web Apps, Landing Pages & 3D Experiences',
    period: 'Apr 2026',
    isCurrent: true,
    bullets: [
      'Delivered end-to-end responsive websites, high-converting landing pages, and mobile-first PWAs including Pardis Toos and PEJIX FIT.',
      'Architected modular React, TypeScript, and Next.js interfaces with SEO-first structure, RTL polish, and smooth Framer Motion interactions.',
      'Built interactive 3D web experiences using Three.js and React Three Fiber alongside type-safe state management and automated testing.',
    ],
    stack: [
      'React',
      'TypeScript',
      'Next.js',
      'Three.js',
      'React Three Fiber',
      'Tailwind CSS',
      'Vite',
      'shadcn/ui',
      'Material UI',
      'Zustand',
      'TanStack Query',
      'REST API',
      'PWA',
      'SEO',
      'Playwright',
      'Vitest',
      'Figma',
    ],
  },
];

// 3 concentric 3D planetary orbits for the Skills Solar System
export const SKILLS: SkillItem[] = [
  // Inner Orbit (5 Core Planets)
  { name: 'React', logo: 'react', category: 'Frontend', orbit: 1, accent: '#61DAFB' },
  { name: 'TypeScript', logo: 'typescript', category: 'Frontend', orbit: 1, accent: '#3178C6' },
  { name: 'Next.js', logo: 'nextjs', category: 'Frontend', orbit: 1, accent: '#E5DDD2' },
  { name: 'JavaScript', logo: 'javascript', category: 'Frontend', orbit: 1, accent: '#F7DF1E' },
  { name: 'Three.js', logo: 'threejs', category: 'Frontend', orbit: 1, accent: '#A6263E' },

  // Middle Orbit (6 UI, Build & State Planets)
  { name: 'Tailwind CSS', logo: 'tailwind', category: 'UI & Styling', orbit: 2, accent: '#38BDF8' },
  { name: 'Vite', logo: 'vite', category: 'Frontend', orbit: 2, accent: '#A78BFA' },
  { name: 'shadcn/ui', logo: 'shadcn', category: 'UI & Styling', orbit: 2, accent: '#D8CFC4' },
  { name: 'Radix UI', logo: 'radix', category: 'UI & Styling', orbit: 2, accent: '#C49A7B' },
  { name: 'Material UI', logo: 'mui', category: 'UI & Styling', orbit: 2, accent: '#007FFF' },
  { name: 'Zustand', logo: 'zustand', category: 'State & Testing', orbit: 2, accent: '#B88463' },

  // Outer Orbit (7 Web, Data, Testing & Design Planets)
  { name: 'TanStack Query', logo: 'tanstack', category: 'State & Testing', orbit: 3, accent: '#FF4154' },
  { name: 'HTML5', logo: 'html5', category: 'Frontend', orbit: 3, accent: '#E34F26' },
  { name: 'CSS3', logo: 'css3', category: 'UI & Styling', orbit: 3, accent: '#1572B6' },
  { name: 'Vitest', logo: 'vitest', category: 'State & Testing', orbit: 3, accent: '#729B1B' },
  { name: 'Playwright', logo: 'playwright', category: 'State & Testing', orbit: 3, accent: '#2EAD33' },
  { name: 'Figma', logo: 'figma', category: 'Tools & AI', orbit: 3, accent: '#F24E1E' },
  { name: 'Git', logo: 'git', category: 'Tools & AI', orbit: 3, accent: '#F05032' },
];
