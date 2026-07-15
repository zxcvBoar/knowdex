import type { ExperienceEntry, EducationEntry, Certification, NavSection } from './types';

export const experience: ExperienceEntry[] = [
  {
    role: 'Intern',
    org: 'College of Computer Studies',
    place: 'Tomas Claudio Colleges, Morong, Rizal',
    period: 'January 2025 – May 2026',
    summary:
      'A year embedded inside a real academic department — half tech support, half operations, all hands-on.',
    responsibilities: [
      'Mentored students through programming exercises and project work, turning debugging sessions into moments where things finally clicked',
      'Partnered with faculty and fellow interns to work through day-to-day problems and ship practical fixes rather than quick patches',
      'Kept academic operations running by streamlining documentation, data encoding, and reporting that staff relied on weekly',
      'Supported classroom and lab activities, picking up the rhythm of coordinating with people as much as writing code',
    ],
  },
];

export const education: EducationEntry[] = [
  {
    degree: 'Bachelor of Science in Computer Science',
    school: 'Tomas Claudio Colleges',
    location: 'Morong, Rizal',
    period: '2023 – 2026',
    thesis:
      'Clinic Management System — a Firebase and React platform built around QR/barcode check-in, inventory tracking, and reporting for a clinic managing 4,200+ patient records.',
    awards: [
      "Dean's Lister, 2023 – 2026",
      'Algorithm Architect Award, 2026',
      'Gawad Tomas Claudio Award, 2026',
      'Student Leadership Excellence Award, 2026',
    ],
    leadership: [
      { role: 'Internal Vice President', org: 'ComSci Attitude', period: '2024 – 2025' },
      { role: 'Organization Facilitator', org: 'Python ComSci', period: '2025 – 2026' },
    ],
  },
];

export const certifications: Certification[] = [
  {
    name: 'Civil Service Professional Eligibility',
    description: 'Philippine Civil Service Commission — professional-level eligibility.',
    date: 'August 2025',
  },
  {
    name: 'System Development Series (101–105)',
    description:
      'A five-part training covering payroll and salary system design, project evaluation systems, biometric and facial recognition integration, and system presentation.',
  },
  {
    name: 'Database Structure & SQL Training',
    description:
      'Focused on data relationships — joins, linking, and the fundamentals of solid database structure.',
  },
  {
    name: 'Strengthening Human Firewalls Towards Cyber Resilience',
    description:
      'A seminar on cybersecurity awareness and building more resilient organizational security practices.',
  },
];

export const navSections: NavSection[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const contact = {
  email: 'dexter.diano03@gmail.com',
  phone: '0905 549 5120',
  phoneHref: '+639055495120',
  github: 'https://github.com/zxcvboar',
  linkedin: 'https://www.linkedin.com/in/kim-dexter-diano-96b158321/',
  location: 'Morong, Rizal, Philippines',
};
