import type { ProjectItem } from '../types/os';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mymoney',
    name: 'My Money Manager',
    tagline: 'Personal finance and everyday expense tracking software.',
    status: 'Active Repository',
    category: 'Finance & Productivity',
    description:
      'A dedicated personal finance tracker built to record income, daily expenses, and category balances with clarity and speed.',
    highlights: [
      'Structured income and expense logging',
      'Clean category organization for day-to-day budgeting',
      'Source repository maintained openly on GitHub',
    ],
    stack: ['Web / App Engineering', 'State Management', 'Financial Tracking'],
    githubUrl: 'https://github.com/Barela08/mymoney',
    editableNote: 'Public GitHub repository available for inspection.',
  },
  {
    id: 'resto-os',
    name: 'RESTO OS',
    tagline: 'Restaurant operating system for order, table, and kitchen workflows.',
    status: 'Active Repository',
    category: 'Operations & POS',
    description:
      'An operational software suite aimed at streamlining restaurant billing, order routing, menu management, and daily service coordination.',
    highlights: [
      'Order and table management workflow',
      'Designed around real-world hospitality operations',
      'Source repository maintained openly on GitHub',
    ],
    stack: ['Operations Software', 'POS Workflows', 'Full-Stack Architecture'],
    githubUrl: 'https://github.com/Barela08/RESTO-OS',
    editableNote: 'Public GitHub repository available for inspection.',
  },
  {
    id: 'elitedrive',
    name: 'EliteDrive',
    tagline: 'Modern mobility and vehicle management experience.',
    status: 'Prototype',
    category: 'Mobility & Interface Design',
    description:
      'An interactive prototype exploring clean vehicle showcase, driver booking workflows, and responsive dashboard ergonomics.',
    highlights: [
      'Focused interface exploration for automotive services',
      'Booking and fleet presentation flow',
      'Built as an iterative product prototype',
    ],
    stack: ['UI Architecture', 'Interactive Prototyping', 'Responsive Web'],
    editableNote: 'Prototype stage — interface and flow iteration.',
  },
  {
    id: 'apnagaon',
    name: 'ApnaGaon',
    tagline: 'Digital village and local community information concept.',
    status: 'Concept',
    category: 'Civic & Community',
    description:
      'A regional community platform concept connecting local announcements, essential directories, and village-level civic services in an accessible format.',
    highlights: [
      'Community-first accessibility in Hindi, Marathi, and English contexts',
      'Local directory and essential updates structure',
      'Low-friction mobile-friendly information architecture',
    ],
    stack: ['Community Platform', 'Multilingual UX', 'Information Architecture'],
    editableNote: 'Concept blueprint exploring rural and local digital access.',
  },
  {
    id: 'charli-ai',
    name: 'Charli AI Assistant',
    tagline: 'Experimental assistant workflow and automation project.',
    status: 'Experiment',
    category: 'AI/ML & Automation',
    description:
      'An ongoing experiment testing task automation, command routing, and conversational developer utility concepts.',
    highlights: [
      'Command-driven productivity experiments',
      'Exploring practical AI/ML integration patterns',
      'Focus on deterministic helper workflows',
    ],
    stack: ['AI/ML Exploration', 'Automation', 'Python / TypeScript'],
    editableNote: 'R&D experiment — not a production service.',
  },
];
