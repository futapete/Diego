export function Portrait() {
  return (
    <div className="relative mx-auto w-full max-w-[280px] shrink-0 [perspective:900px] md:mx-0 md:max-w-none md:-translate-x-12 lg:max-w-[520px]">
      <div className="pointer-events-none absolute inset-x-8 top-16 bottom-10 rounded-full bg-yellow-400/40 blur-3xl" aria-hidden />
      <img
        src="/diego-portrait.png"
        alt="Diego Leo Yodico"
        className="portrait-idle relative ml-auto h-auto w-full object-contain"
      />
    </div>
  );
}
