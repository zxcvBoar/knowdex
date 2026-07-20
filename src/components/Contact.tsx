import { useState } from 'react';
import { Mail, Phone, Github, Linkedin, Copy, Check, ArrowUpRight } from 'lucide-react';
import { contact } from '../data/profile';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const copyItems = [
  { id: 'email', icon: Mail, label: 'Email', value: contact.email },
  { id: 'phone', icon: Phone, label: 'Phone', value: contact.phone },
];

const linkItems = [
  { id: 'github', icon: Github, label: 'GitHub', value: 'View my repositories', href: contact.github },
  { id: 'linkedin', icon: Linkedin, label: 'LinkedIn', value: 'Connect with me', href: contact.linkedin },
];

export default function Contact() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
      setTimeout(() => setCopied((current) => (current === id ? null : current)), 1800);
    } catch {
      // Clipboard API unavailable in this browser context — value is still visible to select manually.
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32" aria-label="Contact">
      <div className="section-container">
        <SectionHeading
          eyebrow="Contact"
          index="06"
          lines={["Let's talk."]}
          description="Open to software engineering, backend, and full-stack roles — startups, enterprise teams, or anything in between. Tap to copy, or reach out directly."
          align="center"
        />

        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
          {copyItems.map((item, i) => {
            const Icon = item.icon;
            const isCopied = copied === item.id;
            return (
              <Reveal key={item.id} delay={i * 0.08}>
                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.value)}
                  className="card card-hover group flex w-full items-center gap-4 p-5 text-left shadow-soft"
                  aria-label={`Copy ${item.label.toLowerCase()}: ${item.value}`}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-gradient-soft text-accent-indigo">
                    <Icon size={19} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs uppercase tracking-wide text-ink-muted">
                      {item.label}
                    </p>
                    <p className="truncate text-sm text-ink sm:text-base">{item.value}</p>
                  </div>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isCopied
                        ? 'border-accent-green/30 bg-accent-green/10 text-accent-green'
                        : 'border-border-strong text-ink-secondary group-hover:border-ink/40 group-hover:text-ink'
                    }`}
                  >
                    {isCopied ? <Check size={14} /> : <Copy size={14} />}
                  </span>
                </button>
              </Reveal>
            );
          })}

          {linkItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} delay={(i + 2) * 0.08}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-hover group flex w-full items-center gap-4 p-5 shadow-soft"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-gradient-soft text-accent-violet">
                    <Icon size={19} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs uppercase tracking-wide text-ink-muted">
                      {item.label}
                    </p>
                    <p className="truncate text-sm text-ink sm:text-base">{item.value}</p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-strong text-ink-secondary transition-colors group-hover:border-ink/40 group-hover:text-ink">
                    <ArrowUpRight size={14} />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.32} className="mx-auto mt-4 max-w-3xl text-center">
          <p className="text-xs text-ink-muted">Based in {contact.location}</p>
        </Reveal>
      </div>
    </section>
  );
}
