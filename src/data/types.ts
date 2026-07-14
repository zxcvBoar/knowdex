export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: string[];
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  tech: string[];
  highlights: string[];
  category: 'web' | 'mobile';
  metric?: string;
  accent: 'blue' | 'purple' | 'teal';
}

export interface ExperienceEntry {
  role: string;
  org: string;
  place: string;
  period: string;
  responsibilities: string[];
}

export interface EducationEntry {
  degree: string;
  school: string;
  period: string;
  achievements: string[];
}

export interface Certification {
  name: string;
  issuer?: string;
}

export interface NavSection {
  id: string;
  label: string;
}
