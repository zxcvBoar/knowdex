import type { SkillCategory } from './types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    icon: 'Code2',
    skills: ['Java', 'JavaScript', 'TypeScript', 'Python', 'C++', 'C', 'Kotlin'],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'Server',
    skills: ['Node.js', 'Firebase', 'PHP', 'Supabase'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'LayoutTemplate',
    skills: ['React', 'HTML', 'Material UI'],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'Database',
    skills: ['MySQL', 'Firestore', 'PostgreSQL'],
  },
  {
    id: 'core',
    title: 'Core Concepts',
    icon: 'Brain',
    skills: ['OOP', 'Data Structures', 'Problem Solving', 'System Design'],
  },
  {
    id: 'hci',
    title: 'HCI & Design',
    icon: 'PenTool',
    skills: ['UI/UX Design', 'Wireframing', 'Usability Testing'],
  },
  {
    id: 'networking',
    title: 'Networking',
    icon: 'Network',
    skills: ['Cisco Packet Tracer', 'LAN/WAN', 'Router & Switch Configuration'],
  },
  {
    id: 'iot',
    title: 'IoT & Embedded',
    icon: 'Cpu',
    skills: ['Arduino', 'Sensors', 'Microcontrollers'],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'Wrench',
    skills: ['Power BI', 'Excel'],
  },
];
