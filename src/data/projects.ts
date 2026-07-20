import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 'clinic-management-system',
    image: '/images/projects/clinicmanagement.png',
    name: 'Clinic Management System',
    tagline:
      'My thesis project — a full patient management platform built to replace paper queues with something a real clinic could run on daily.',
    tech: ['React', 'Firebase', 'Firestore'],
    highlights: [
      'Designed a QR/barcode check-in flow so patients could queue in seconds instead of waiting on a front desk log',
      'Modeled patient and inventory data in Firestore to keep records searchable and consistent as the clinic scaled',
      'Built reporting views that turned raw visit data into something staff could actually act on',
      'Scaled to support 4,200+ real patient records in production use',
    ],
    category: 'web',
    metric: '4,200+ patient records',
    status: 'thesis',
    accent: 'blue',
  },
  {
    id: 'inventory-management-system',
    image: '/images/projects/inventorymanagement.png',
    name: 'Inventory Management System',
    tagline:
      'Led development of a department-scoped inventory system built to keep accountability clear when multiple teams share the same stockroom.',
    tech: ['React', 'Firebase'],
    highlights: [
      'Structured access so each department could only see and manage its own inventory',
      'Built an end-to-end borrowing and return workflow to keep equipment accountable',
      'Worked closely with a teammate on frontend design to keep the interface simple for non-technical staff',
      'Added reporting to make stock levels and usage patterns visible at a glance',
    ],
    category: 'web',
    accent: 'purple',
  },
  {
    id: 'vanta-academic-system',
    image: '/images/projects/vantaacademic.png',
    name: 'Vanta Academic System',
    tagline:
      'A five-role academic platform designed to bring attendance and grading into one consistent system instead of scattered spreadsheets.',
    tech: ['React', 'Firebase'],
    highlights: [
      'Designed role-based permissions across five distinct user types, from students to administrators',
      'Replaced manual roll call with QR-based attendance tracking',
      'Built grade management with exportable reports for recordkeeping',
      'Balanced flexibility for faculty with guardrails that kept the data trustworthy',
    ],
    category: 'web',
    accent: 'teal',
  },
  {
    id: 'talent-bridge',
    image: '/images/projects/talentbridge.png',
    name: 'Talent Bridge',
    tagline:
      'Architected a multi-role job platform connecting companies and applicants, built around structure that could grow with more employers over time.',
    tech: ['React', 'Firebase'],
    highlights: [
      'Designed company-based structures so employers could manage their own postings independently',
      'Built resume upload and file handling for applicants to apply directly through the platform',
      'Created customizable landing pages so companies could shape their own presence',
      'Focused the architecture on separation of roles — applicant, company, and admin — from the ground up',
    ],
    category: 'web',
    accent: 'blue',
  },
  {
    id: 'tech-blitz',
    image: '/images/projects/techblitz.png',
    name: 'Tech Blitz',
    tagline:
      'An ongoing side project exploring competitive coding infrastructure — tournaments, automation, and live game integration.',
    tech: ['React', 'Supabase'],
    highlights: [
      'Building tournament hosting for competitive coding challenges',
      'Working on API-based integration to automate game state and scoring',
      'Using it as a space to get hands-on with Supabase and real-time data patterns',
    ],
    category: 'web',
    status: 'ongoing',
    accent: 'purple',
  },
  {
    id: 'fresh-start',
    image: '/images/projects/freshstart.png',
    name: 'Fresh Start',
    tagline:
      'A personal mobile project — a habit-tracking app supporting vaping cessation, built to explore mobile development beyond the web.',
    tech: ['Mobile App'],
    highlights: [
      'Designed daily habit and streak tracking to reinforce small wins over time',
      'Explored progress visualization as a way to make behavior change feel tangible',
      'Still a work in progress — a project I return to when exploring mobile UX',
    ],
    category: 'mobile',
    status: 'personal',
    accent: 'teal',
  },
];
