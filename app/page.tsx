export default function Home() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f8f6f2] text-[#111111]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_#fde68a,_transparent_55%),radial-gradient(circle_at_bottom,_#fecaca,_transparent_45%)] opacity-60" />
      <main className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-8 py-28 text-center sm:gap-8">
        <p className="text-xs uppercase tracking-[0.3em] text-[#7a6f64]">
          Under Construction
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Vermilion Dynamics
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-[#3f3a35] sm:text-lg">
          We build systems that make the world a safer place. The next
          generation of safety infrastructure is in motion.
        </p>
        <div className="mt-2 h-px w-20 bg-[#c8b8a8]" />
        <p className="text-sm text-[#6d6257]">
          Quietly assembling. Launch details soon.
        </p>
      </main>
    </div>
  );
}
