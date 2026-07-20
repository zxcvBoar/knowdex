import { GraduationCap, Award, Users, BadgeCheck, BookOpen } from 'lucide-react';
import { education, certifications } from '../data/profile';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Education() {
  const edu = education[0];

  return (
    <section id="education" className="relative py-24 sm:py-32" aria-label="Education and certifications">
      <div className="section-container">
        <SectionHeading eyebrow="Education" index="05" lines={['What shaped', 'the way I think.']} />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-5">
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="card h-full p-6 shadow-soft sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-gradient-soft text-accent-indigo">
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-medium text-ink">{edu.degree}</h3>
                    <p className="mt-1 text-sm text-ink-secondary">
                      {edu.school} &middot; {edu.location}
                    </p>
                  </div>
                </div>
                <span className="w-fit rounded-full border border-border bg-paper-alt px-3 py-1 font-mono text-xs text-ink-secondary">
                  {edu.period}
                </span>
              </div>

              {edu.thesis && (
                <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-border bg-paper-alt/60 p-4 text-sm leading-relaxed text-ink-secondary">
                  <BookOpen size={16} className="mt-0.5 shrink-0 text-accent-coral" />
                  <p>
                    <span className="font-medium text-ink">Thesis: </span>
                    {edu.thesis}
                  </p>
                </div>
              )}

              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-border-soft pt-6 sm:grid-cols-2">
                {edu.awards.map((a) => (
                  <div key={a} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                    <Award size={15} className="mt-0.5 shrink-0 text-accent-violet" />
                    <span>{a}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="lg:col-span-2">
            <div className="card h-full p-6 shadow-soft sm:p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-gradient-soft text-accent-coral">
                  <Users size={20} />
                </div>
                <h3 className="font-display text-xl font-medium text-ink">Leadership</h3>
              </div>

              <ul className="mt-6 space-y-3 border-t border-border-soft pt-6">
                {edu.leadership.map((role) => (
                  <li
                    key={role.role + role.org}
                    className="rounded-xl border border-border bg-paper-alt/60 px-4 py-3"
                  >
                    <p className="text-sm font-medium text-ink">{role.role}</p>
                    <p className="mt-0.5 text-xs text-ink-secondary">
                      {role.org} &middot; {role.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="mt-6">
          <Reveal delay={0.25}>
            <div className="card p-6 shadow-soft sm:p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-gradient-soft text-accent-indigo">
                  <BadgeCheck size={20} />
                </div>
                <h3 className="font-display text-xl font-medium text-ink">
                  Certifications &amp; Seminars
                </h3>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border-soft pt-6 sm:grid-cols-2">
                {certifications.map((cert) => (
                  <div
                    key={cert.name}
                    className="rounded-2xl border border-border bg-paper-alt/50 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-medium text-ink">{cert.name}</p>
                      {cert.date && (
                        <span className="shrink-0 font-mono text-[11px] text-ink-muted">
                          {cert.date}
                        </span>
                      )}
                    </div>
                    {cert.description && (
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {cert.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
