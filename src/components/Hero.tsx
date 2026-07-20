import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, FolderGit2 } from 'lucide-react';

const ROLES = [
  'building backend systems',
  'shipping full-stack products',
  'solving real problems',
  'learning something new',
];

function useTypewriter(words: string[], typingMs = 55, pauseMs = 1400, deletingMs = 30) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting'>('typing');

  useEffect(() => {
    const current = words[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === 'typing') {
      if (text.length < current.length) {
        timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typingMs);
      } else {
        timeout = setTimeout(() => setPhase('pausing'), pauseMs);
      }
    } else if (phase === 'pausing') {
      timeout = setTimeout(() => setPhase('deleting'), 200);
    } else {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), deletingMs);
      } else {
        setPhase('typing');
        setWordIndex((i) => (i + 1) % words.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, phase, wordIndex, words, typingMs, pauseMs, deletingMs]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(ROLES);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-16"
      aria-label="Introduction"
    >
      <div className="section-container w-full">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="eyebrow"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-green opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-green" />
              </span>
              Know Dex &mdash; open to new opportunities
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="mt-6 font-display text-6xl font-semibold leading-[0.94] tracking-tight text-ink sm:text-7xl md:text-8xl lg:text-[6.5rem]"
            >
              Kim Dexter
              <br />
              Diano.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 max-w-xl text-balance text-base leading-relaxed text-ink-secondary sm:text-lg"
            >
              I&apos;m a Computer Science graduate who likes turning messy, real-world problems
              into software that actually works. Most of what I build lives across the stack,
              but I&apos;m happiest in the backend and the data underneath it.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <button onClick={() => scrollTo('projects')} className="btn-primary">
                <FolderGit2 size={16} />
                View Projects
              </button>
              <a href="/Name_Resume.pdf" download="Name_Resume.pdf" className="btn-secondary">
                <Download size={16} />
                Download Resume
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="lg:col-span-4"
          >
            <button
              onClick={() => scrollTo('contact')}
              className="group flex w-full flex-col justify-between gap-6 rounded-3xl border border-border-strong bg-surface p-6 text-left shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
                  $ status
                </span>
                <ArrowRight
                  size={16}
                  className="text-ink-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink"
                />
              </div>
              <p className="font-display text-2xl font-medium leading-snug text-ink">
                Currently {typed}
                <span className="ml-0.5 inline-block h-5 w-[2px] translate-y-0.5 animate-pulse bg-accent-indigo" />
              </p>
              <p className="text-sm text-ink-secondary">Tap to get in touch &rarr;</p>
            </button>
          </motion.div>
        </div>
      </div>

      <motion.button
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-ink-muted transition-colors hover:text-ink sm:block"
        aria-label="Scroll to About section"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1"
        >
          <ArrowDown size={18} />
        </motion.span>
      </motion.button>
    </section>
  );
}
