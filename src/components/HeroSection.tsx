import { useRef, useEffect, useState } from 'react';
import { useParticles } from '../hooks/useParticles';

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useParticles(canvasRef);

  return (
    <section
      id="hero"
      className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-purple-950 dark:via-slate-950 dark:to-indigo-950"
    >
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full"
          style={{ zIndex: 1 }}
        />
      )}

      <div
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 text-center text-white"
        style={{ zIndex: 2 }}
      >
        <h1
          className="font-bold tracking-tight"
          style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}
        >
          王小明
        </h1>

        <p
          className="mt-4 font-medium text-purple-200"
          style={{ fontSize: 'clamp(1.25rem, 3vw, 2rem)' }}
        >
          前端工程師
        </p>

        <p
          className="mt-6 max-w-xl text-purple-200/80"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)' }}
        >
          專注於打造流暢的使用者體驗
        </p>

        <a
          href="#projects"
          className="mt-10 inline-block rounded-full bg-purple-600 px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-purple-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 dark:bg-purple-500 dark:hover:bg-purple-600 dark:focus-visible:ring-offset-slate-900"
          tabIndex={0}
        >
          查看專案
        </a>
      </div>
    </section>
  );
}
