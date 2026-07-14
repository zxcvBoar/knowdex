/**
 * Fixed, decorative background: a faint circuit-style grid plus slow-drifting
 * gradient blobs. Sits behind all content (z-0) and never intercepts input.
 */
export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-base" aria-hidden="true">
      {/* Subtle dot-grid texture */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(154, 163, 190, 0.14) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Top radial glow */}
      <div className="absolute inset-x-0 top-0 h-[60vh] bg-radial-fade" />

      {/* Drifting gradient blobs */}
      <div className="absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-accent-blue/20 blur-[120px] animate-blob" />
      <div className="absolute right-[-160px] top-[30%] h-[460px] w-[460px] rounded-full bg-accent-purple/20 blur-[130px] animate-blob-slow" />
      <div className="absolute left-1/3 bottom-[-200px] h-[480px] w-[480px] rounded-full bg-accent-teal/10 blur-[140px] animate-blob" />

      {/* Vignette to keep edges dark and content readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-base" />
    </div>
  );
}
