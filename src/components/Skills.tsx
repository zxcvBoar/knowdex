import {
  Code2,
  LayoutTemplate,
  Server,
  Database,
  Wrench,
  Network,
  type LucideIcon,
} from 'lucide-react';
import { skillCategories } from '../data/skills';
import Reveal from './Reveal';

const iconMap: Record<string, LucideIcon> = {
  Code2,
  LayoutTemplate,
  Server,
  Database,
  Wrench,
  Network,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32" aria-label="Technical skills">
      <div className="section-container">
        <Reveal>
          <p className="eyebrow">// 02 — Skills</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Technical Skills
          </h2>
          <p className="mt-4 max-w-2xl text-ink-secondary">
            A toolkit shaped by building complete systems — from schema design to the interface
            end users actually touch.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => {
            const Icon = iconMap[category.icon];
            return (
              <Reveal key={category.id} delay={i * 0.06}>
                <div className="card card-hover h-full p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-gradient-soft text-accent-purple">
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
