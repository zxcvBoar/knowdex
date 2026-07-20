import { GraduationCap, ShieldCheck, MapPin, Sparkles } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { contact } from '../data/profile';

const facts = [
  {
    icon: GraduationCap,
    label: 'Education',
    value: 'BS Computer Science, graduating May 2026',
  },
  {
    icon: ShieldCheck,
    label: 'Eligibility',
    value: 'Civil Service Professional Eligibility',
  },
  {
    icon: MapPin,
    label: 'Based in',
    value: contact.location,
  },
  {
    icon: Sparkles,
    label: 'What I care about',
    value: 'Clean systems, clear data, and software people can trust',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32" aria-label="About me">
      <div className="section-container">
        <SectionHeading eyebrow="About" index="01" lines={['A bit about', 'how I work.']} />

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-16">
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="space-y-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
              <p>
                I got into computer science because I liked figuring out how things worked, and I
                stayed for the part where you get to build the thing yourself. Over the past few
                years that&apos;s meant designing databases, wiring up APIs, and building
                interfaces for systems that real people &mdash; clinic staff, teachers, job
                seekers &mdash; actually use day to day.
              </p>
              <p>
                I tend to gravitate toward the backend: modeling data, thinking through edge
                cases, and making sure a system still behaves sensibly once real users get their
                hands on it. That said, I&apos;m comfortable owning a project end to end, from a
                React interface down to the schema underneath it, which usually means I&apos;m
                the one who ends up caring about how all the pieces fit together.
              </p>
              <p>
                Outside of pure code, I&apos;ve picked up a genuine interest in networking, IoT,
                and the operational side of IT &mdash; the kind of infrastructure work that keeps
                everything else running. I like being useful in more than one way, and I&apos;m
                always looking for the next problem worth solving.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="lg:col-span-2">
            <div className="card space-y-5 p-6 shadow-soft sm:p-7">
              {facts.map((fact, i) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.label}
                    className={`flex items-start gap-4 ${i !== 0 ? 'border-t border-border-soft pt-5' : ''}`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-gradient-soft text-accent-indigo">
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-xs uppercase tracking-wide text-ink-muted">
                        {fact.label}
                      </p>
                      <p className="mt-1 text-sm text-ink sm:text-base">{fact.value}</p>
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
