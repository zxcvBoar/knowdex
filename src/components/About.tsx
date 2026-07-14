import { GraduationCap, ShieldCheck, Server, Cloud } from 'lucide-react';
import Reveal from './Reveal';

const facts = [
  {
    icon: GraduationCap,
    label: 'Degree',
    value: 'BS Computer Science, Graduating May 2026',
    valueClassName: 'text-white',
  },
  {
    icon: ShieldCheck,
    label: 'Eligibility',
    value: 'Civil Service Professional Eligibility',
    valueClassName: 'text-white',
  },
  {
    icon: Server,
    label: 'Hands-on Experience',
    value: 'Built and deployed real-world information systems',
    valueClassName: 'text-white',
  },
  {
    icon: Cloud,
    label: 'Focus Areas',
    value: 'Backend engineering, software development, cloud & system design',
    valueClassName: 'text-white',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32" aria-label="About me">
      <div className="section-container">
        <Reveal>
          <p className="eyebrow">// 01 — About</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Building systems people actually rely on.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-16">
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="space-y-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
              <p>
                I&apos;m a Computer Science graduate (May 2026) from Tomas Claudio Colleges with a
                Civil Service Professional Eligibility and a track record of shipping software
                that real institutions use every day — not classroom exercises. My work spans
                clinic operations, academic administration, inventory control, and recruitment,
                built end-to-end from database schema to production UI.
              </p>
              <p>
                I gravitate toward the backend: designing data models, structuring APIs, and
                thinking through how a system should behave under real usage, real roles, and
                real edge cases. At the same time, I&apos;m comfortable owning the full stack —
                from React interfaces down to Firestore rules and PostgreSQL schemas — which lets
                me take a project from idea to something a team can actually operate.
              </p>
              <p>
                I&apos;m currently looking toward backend engineering, full-stack development, and
                IT roles, where reliability, access control, and clear system design
                matter as much as the interface on top.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="lg:col-span-2">
            <div className="card space-y-5 p-6 sm:p-7">
              {facts.map((fact, i) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.label}
                    className={`flex items-start gap-4 text-white ${i !== 0 ? 'border-t border-border-soft pt-5' : ''}`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-gradient-soft text-accent-blue">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wide text-ink-muted">
                        {fact.label}
                      </p>
                      <p className={`mt-1 text-sm text-white sm:text-base ${fact.valueClassName ?? ''}`}>
                        {fact.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
