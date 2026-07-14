import { useState } from 'react';
import { Mail, Phone, Github, Linkedin, Copy, Check } from 'lucide-react';
import { contact } from '../data/profile';
import Reveal from './Reveal';

const links = [
  {
    icon: Mail,
    label: 'Email',
    value: contact.email,
    href: `mailto:${contact.email}`,
    copyable: true,
    valueClassName: 'text-white',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: contact.phone,
    href: `tel:${contact.phoneHref}`,
    copyable: true,
    valueClassName: 'text-white',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'View my repositories',
    href: contact.github,
    copyable: false,
    valueClassName: 'text-white',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Connect with me',
    href: contact.linkedin,
    copyable: false,
    valueClassName: 'text-white',
  },
];

export default function Contact() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Clipboard API unavailable — the link itself still works.
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32" aria-label="Contact">
      <div className="section-container">
        <Reveal className="text-center">
          <p className="eyebrow justify-center">// 06 — Contact</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Let&apos;s build something reliable.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-secondary">
            Open to software engineering, backend, full-stack, and IT opportunities.
            Reach out through whichever channel works best for you.
          </p>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
          {links.map((link, i) => {
            const Icon = link.icon;
            const isCopied = copied === link.value;
            return (
              <Reveal key={link.label} delay={i * 0.08}>
                <div className="card card-hover group flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    onClick={(event) => {
                      if (link.copyable) {
                        event.preventDefault();
                        void handleCopy(link.value);
                      }
                    }}
                    className="flex w-full flex-1 items-center gap-4 sm:w-auto"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-gradient-soft text-accent-blue">
                      <Icon size={19} />
                    </div>
                    <div className="min-w-0 text-left">
                      <p className="font-mono text-xs uppercase tracking-wide text-ink-muted">
                        {link.label}
                      </p>
                      <p className={`truncate text-sm sm:text-base ${link.valueClassName ?? 'text-ink'}`}>
                        {link.value}
                      </p>
                    </div>
                  </a>

                  {link.copyable && (
                    <button
                      onClick={() => handleCopy(link.value)}
                      className="shrink-0 self-start rounded-lg border border-border-soft p-2 text-ink-secondary transition-colors hover:border-accent-blue/50 hover:text-ink sm:self-auto"
                      aria-label={`Copy ${link.label.toLowerCase()}`}
                    >
                      {isCopied ? (
                        <Check size={15} className="text-accent-green" />
                      ) : (
                        <Copy size={15} />
                      )}
                    </button>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
