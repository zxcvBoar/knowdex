import {
  Code2,
  LayoutTemplate,
  Server,
  Database,
  Wrench,
  Network,
  Brain,
  PenTool,
  Cpu,
  type LucideIcon,
} from 'lucide-react';
import { skillCategories } from '../data/skills';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const iconMap: Record<string, LucideIcon> = {
  Code2,
  LayoutTemplate,
  Server,
  Database,
  Wrench,
  Network,
  Brain,
  PenTool,
  Cpu,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32" aria-label="Technical skills">
      <div className="section-container">
        <SectionHeading
          eyebrow="// Skills"
          lines={['What I build with.']}
          description="A toolkit shaped by building complete systems — from the schema to the interface on top of it."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => {
            const Icon = iconMap[category.icon];
            return (
              <Reveal key={category.id} delay={(i % 3) * 0.06}>
                <div className="card card-hover h-full p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-gradient-soft text-accent-purple">
                      <Icon size={18} />
                    </div>
                    <h3 className="font-display text-lg font-medium text-ink">{category.title}</h3>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-border-soft bg-surface/60 px-2.5 py-1 font-mono text-xs text-ink-secondary transition-colors hover:border-accent-blue/50 hover:text-ink"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
