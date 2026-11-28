export function Portrait() {
  return (
    <div
      data-portrait
      className="relative z-10 mx-auto w-full max-w-[280px] shrink-0 [perspective:900px] md:mx-0 md:max-w-none md:-translate-x-12 lg:max-w-[520px]"
    >
      <div className="glow-warm pointer-events-none absolute inset-x-8 top-16 bottom-10 rounded-full bg-yellow-400/40 blur-3xl transition-opacity duration-500" aria-hidden />
      <div className="glow-neon pointer-events-none absolute inset-x-2 top-10 bottom-6 rounded-full bg-fuchsia-500/50 opacity-0 blur-3xl transition-opacity duration-500" aria-hidden />
      <div className="glow-neon pointer-events-none absolute inset-x-10 top-24 bottom-4 rounded-full bg-cyan-400/40 opacity-0 blur-3xl transition-opacity duration-500" aria-hidden />
      <img
        src="/diego-portrait.png"
        alt="Diego Leo Yodico"
        className="portrait-idle relative ml-auto h-auto w-full object-contain"
      />
    </div>
  );
}
