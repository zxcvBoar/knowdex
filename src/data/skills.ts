import type { SkillCategory } from './types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'Code2',
    skills: ['Java', 'JavaScript', 'TypeScript', 'PHP', 'Python', 'Kotlin', 'C', 'C#'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'LayoutTemplate',
    skills: ['React', 'HTML5', 'CSS3', 'Material UI'],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'Server',
    skills: ['Node.js', 'Firebase', 'PHP'],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'Database',
    skills: ['MySQL', 'PostgreSQL', 'Firestore', 'Supabase'],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'Wrench',
    skills: ['Git', 'GitHub', 'VS Code', 'Power BI', 'Excel', 'Cisco Packet Tracer'],
  },
  {
    id: 'concepts',
    title: 'Concepts',
    icon: 'Network',
    skills: ['REST APIs', 'OOP', 'Data Structures', 'System Design', 'Role-Based Access Control', 'Database Design'],
  },
];
