export interface SkillDomain {
  id: string;
  name: string;
  summary: string;
  items: string[];
}

export interface HackifyProService {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export const SITE_CONFIG = {
  osName: 'NILESH OS',
  proposedSubdomain: import.meta.env.VITE_SITE_URL || 'https://os.nileshbarela.site',
  primaryWebsite: 'https://www.nileshbarela.site',
  githubProfile: 'https://github.com/Barela08',
};

export const PERSONAL_PROFILE = {
  name: 'Nilesh Barela',
  role: 'Developer and Founder of HackifyPro',
  shortRole: 'Developer · Founder, HackifyPro',
  email: 'barelanilesh483@gmail.com',
  website: 'https://www.nileshbarela.site',
  github: 'https://github.com/Barela08',
  languages: ['Hindi', 'English', 'Marathi'],
  interests: [
    'Web Development',
    'Android Development',
    'AI/ML',
    'Data Science',
    'Cybersecurity',
    'Software Engineering',
    'Automation',
  ],
  bio: 'Nilesh Barela is a software developer and the founder of HackifyPro, focused on building practical web applications, Android experiences, intelligent automation workflows, and dependable business software.',
  approach:
    'Focused on shipping clear, maintainable systems across web, mobile, and automation—from foundational business websites and custom operational tools to exploratory AI assistants and security-conscious engineering.',
};

export const HACKIFYPRO_PROFILE = {
  brand: 'HackifyPro',
  founder: 'Nilesh Barela',
  email: 'hackifypro@gmail.com',
  phoneDisplay: '+91 7414935405',
  phoneHref: 'tel:+917414935405',
  whatsappHref:
    'https://wa.me/917414935405?text=Hello%20HackifyPro%2C%20I%20would%20like%20to%20discuss%20a%20project.',
  tagline: 'Practical web, mobile, ERP/CRM, and automation engineering for growing organizations.',
  overview:
    'HackifyPro is a software development studio founded by Nilesh Barela. We design and engineer reliable digital systems tailored to business operations—spanning custom websites, Android and web apps, ERP/CRM workflows, and process automation.',
  services: [
    {
      id: 'business-websites',
      title: 'Professional Business Websites',
      summary: 'Fast, responsive, SEO-ready websites designed to clearly represent your brand and convert inquiries.',
      deliverables: ['Responsive design', 'SEO & structured metadata', 'Inquiry & WhatsApp integration'],
    },
    {
      id: 'android-web-apps',
      title: 'Android and Web Applications',
      summary: 'End-to-end application engineering built for everyday usability across phones and desktop browsers.',
      deliverables: ['Android mobile builds', 'Modern TypeScript web apps', 'API & data architecture'],
    },
    {
      id: 'custom-software',
      title: 'Custom Software Development',
      summary: 'Purpose-built internal tools and domain applications tailored around how your team actually works.',
      deliverables: ['Requirements mapping', 'Modular architecture', 'Maintainable handover'],
    },
    {
      id: 'erp-crm',
      title: 'ERP and CRM Solutions',
      summary: 'Centralized operations for inventory, orders, customer pipelines, billing, and team visibility.',
      deliverables: ['Customer & lead tracking', 'Operational dashboards', 'Role-based workflows'],
    },
    {
      id: 'automation',
      title: 'Business Process Automation',
      summary: 'Eliminate repetitive manual entry by connecting forms, notifications, reporting, and routine triggers.',
      deliverables: ['Workflow scripting', 'Automated alerts & exports', 'Data pipeline cleanup'],
    },
    {
      id: 'consultation',
      title: 'Technical Consultation',
      summary: 'Pragmatic guidance on architecture, stack selection, security posture, and product roadmaps.',
      deliverables: ['Architecture review', 'Stack & feasibility audit', 'Implementation planning'],
    },
  ] as HackifyProService[],
};

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'web',
    name: 'Web Development',
    summary: 'Responsive interfaces, modern component architectures, and full-stack web services.',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML5 & CSS3', 'Tailwind CSS', 'Node.js', 'Express', 'REST APIs'],
  },
  {
    id: 'android',
    name: 'Android Development',
    summary: 'Mobile-first interfaces, lifecycle-aware apps, and pragmatic utilities for Android devices.',
    items: ['Android SDK', 'Mobile UI/UX', 'Offline-First Thinking', 'Responsive Touch Ergonomics'],
  },
  {
    id: 'ai-data',
    name: 'AI/ML & Data Science',
    summary: 'Applied machine learning exploration, assistant workflows, and structured data analysis.',
    items: ['Python', 'Data Analysis', 'Applied AI Assistants', 'Prompt & Workflow Orchestration'],
  },
  {
    id: 'security',
    name: 'Cybersecurity',
    summary: 'Security-aware engineering with input validation, least privilege, and defensive hygiene.',
    items: ['Input Validation', 'Rate Limiting', 'OWASP Awareness', 'Secure Configuration'],
  },
  {
    id: 'engineering',
    name: 'Software Engineering & Automation',
    summary: 'Version-controlled workflows, operational tooling, and business process automation.',
    items: ['Git & GitHub', 'Process Automation', 'System Design', 'ERP/CRM Workflows', 'Linux & CLI'],
  },
];
