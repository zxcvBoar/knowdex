export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-paper" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage: 'radial-gradient(rgba(23, 23, 27, 0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="absolute inset-x-0 top-0 h-[55vh] bg-radial-fade" />

      <div className="absolute -left-40 top-0 h-[460px] w-[460px] rounded-full bg-accent-indigo/[0.07] blur-[130px] animate-blob" />
      <div className="absolute right-[-180px] top-[28%] h-[500px] w-[500px] rounded-full bg-accent-violet/[0.08] blur-[140px] animate-blob-slow" />
      <div className="absolute left-1/3 bottom-[-220px] h-[500px] w-[500px] rounded-full bg-accent-coral/[0.05] blur-[150px] animate-blob" />

      <div className="bg-noise absolute inset-0 mix-blend-multiply opacity-[0.025]" />
    </div>
  );
}
