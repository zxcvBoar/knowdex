import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative border-t border-border-soft py-10">
      <div className="section-container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-xs text-ink-muted">
          Designed and Developed by <span className="text-ink-secondary">Kim Dexter Diano</span>
        </p>

        <div className="flex items-center gap-4">
          <p className="text-xs text-ink-muted">&copy; {new Date().getFullYear()}</p>
          <button
            onClick={scrollTop}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border-strong text-ink-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:text-ink"
            aria-label="Back to top"
          >
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
