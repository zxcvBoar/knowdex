import type { ExperienceEntry, EducationEntry, Certification, NavSection } from './types';

export const experience: ExperienceEntry[] = [
  {
    role: 'Intern',
    org: 'College of Computer Studies',
    place: 'Tomas Claudio Colleges',
    period: 'January 2025 – May 2026',
    responsibilities: [
      'Provided technical support for faculty and student systems',
      'Prepared and maintained technical documentation',
      'Assisted students with lab and programming coursework',
      'Supported development and maintenance of internal programs',
      'Handled administrative and records-related tasks',
    ],
  },
];

export const education: EducationEntry[] = [
  {
    degree: 'Bachelor of Science in Computer Science',
    school: 'Tomas Claudio Colleges',
    period: '2023 – 2026',
    achievements: [
      "Dean's Lister",
      'Algorithm Architect Award',
      'Gawad Tomas Claudio Award',
      'Student Leadership Excellence Award',
    ],
  },
];

export const certifications: Certification[] = [
  { name: 'Civil Service Professional Eligibility' },
  { name: 'Cybersecurity Seminar' },
  { name: 'SQL and Database Structure' },
  { name: 'System Development Series' },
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
};
