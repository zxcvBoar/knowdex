export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: string[];
}

export type ProjectStatus = 'thesis' | 'ongoing' | 'personal';

export interface Project {
  id: string;
  name: string;
  tagline: string;
  tech: string[];
  highlights: string[];
  category: 'web' | 'mobile';
  image: string;
  metric?: string;
  status?: ProjectStatus;
  accent: 'blue' | 'purple' | 'teal';
}

export interface ExperienceEntry {
  role: string;
  org: string;
  place: string;
  period: string;
  summary: string;
  responsibilities: string[];
}

export interface LeadershipRole {
  role: string;
  org: string;
  period: string;
}

export interface EducationEntry {
  degree: string;
  school: string;
  location: string;
  period: string;
  thesis?: string;
  awards: string[];
  leadership: LeadershipRole[];
}

export interface Certification {
  name: string;
  description?: string;
  date?: string;
}

export interface NavSection {
  id: string;
  label: string;
}
