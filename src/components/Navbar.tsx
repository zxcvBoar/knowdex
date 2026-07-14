import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navSections } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(navSections.map((s) => s.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="section-container">
        <div
          className={`flex items-center justify-between rounded-2xl border border-border-soft px-4 py-3 backdrop-blur-xl transition-colors duration-300 sm:px-6 ${
            scrolled ? 'bg-surface-glass shadow-card' : 'bg-transparent border-transparent'
          }`}
        >
          {/* Brand */}
          <button
            onClick={() => handleNavClick('home')}
            className="font-mono text-sm font-medium text-ink transition-colors hover:text-accent-blue"
            aria-label="Go to top"
          >
            <span className="text-accent-blue">&lt;</span>KD
            <span className="text-accent-purple"> /&gt;</span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {navSections.map((section) => {
              const isActive = activeId === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => handleNavClick(section.id)}
                  className="relative rounded-full px-4 py-2 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
                  aria-current={isActive ? 'true' : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-surface-elevated border border-border-soft"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className={`relative ${isActive ? 'text-ink' : ''}`}>{section.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <button onClick={() => handleNavClick('contact')} className="btn-primary !px-5 !py-2 text-xs">
              Let&apos;s Talk
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className="rounded-lg border border-border-soft p-2 text-ink md:hidden"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile nav */}
        <AnimatePresence>
          {isOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="mt-2 overflow-hidden rounded-2xl border border-border-soft bg-surface-glass backdrop-blur-xl md:hidden"
              aria-label="Mobile"
            >
              <div className="flex flex-col p-2">
                {navSections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => handleNavClick(section.id)}
                    className={`rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                      activeId === section.id
                        ? 'bg-surface-elevated text-ink'
                        : 'text-ink-secondary hover:bg-surface-elevated/60 hover:text-ink'
                    }`}
                  >
                    {section.label}
                  </button>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
