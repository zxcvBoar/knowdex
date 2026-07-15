import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Mail, FolderGit2 } from 'lucide-react';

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
      className="relative flex min-h-screen items-center pt-32 pb-20"
      aria-label="Introduction"
    >
      <div className="section-container">
        <div className="mx-auto max-w-4xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs font-medium uppercase tracking-[0.35em] text-accent-blue"
          >
            Know Dex
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 font-display text-6xl font-semibold leading-[0.95] tracking-tighter text-ink sm:text-7xl md:text-8xl lg:text-[7.5rem]"
          >
            Kim Dexter
            <br />
            Diano
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 flex items-center justify-center"
          >
            <div className="inline-flex max-w-full items-center rounded-lg border border-border-soft bg-surface-glass px-4 py-2 font-mono text-sm text-ink-secondary backdrop-blur-md sm:text-base">
              <span className="text-accent-purple">$</span>
              <span className="ml-2 truncate text-ink">{typed}</span>
              <span className="ml-0.5 inline-block h-4 w-[2px] shrink-0 animate-blink bg-accent-blue sm:h-5" />
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mx-auto mt-7 max-w-2xl text-balance text-base leading-relaxed text-ink-secondary sm:text-lg"
          >
            I&apos;m a Computer Science graduate who likes turning messy, real-world problems
            into software that actually works. Most of what I build lives across the stack, but
            I&apos;m happiest in the backend and the data underneath it — figuring out how a
            system should behave, then making it hold up in practice.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            <button onClick={() => scrollTo('projects')} className="btn-primary">
              <FolderGit2 size={16} />
              View Projects
            </button>
            <a href="/resume.pdf" download className="btn-secondary">
              <Download size={16} />
              Download Resume
            </a>
            <button onClick={() => scrollTo('contact')} className="btn-secondary">
              <Mail size={16} />
              Contact Me
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-border-soft bg-surface-glass px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-green opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-green" />
            </span>
            <span className="font-mono text-xs text-ink-secondary">Open to new opportunities</span>
          </motion.div>
        </div>
      </div>

      <motion.button
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-muted transition-colors hover:text-accent-blue"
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
