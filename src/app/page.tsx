'use client';

// ═══════════════════════════════════════════════════════════
// THE JOURNEY
// Not a portfolio. A single continuous travel through a mind:
// Overture → Signal → Forge → Creator → Network → Evolution → Horizon
// The fixed cosmos behind transforms as the story scrolls.
// ═══════════════════════════════════════════════════════════

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, useScroll, useTransform } from 'framer-motion';
import Lenis from 'lenis';

import Act from '@/components/experience/Act';
import ProgressRail from '@/components/experience/ProgressRail';
import { acts } from '@/lib/story';

const CosmosCanvas = dynamic(() => import('@/components/experience/CosmosCanvas'), {
  ssr: false,
});

export default function Home() {
  const progressRef = useRef(0);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      update();
      window.addEventListener('scroll', update, { passive: true });
      return () => window.removeEventListener('scroll', update);
    }

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.6,
    });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      update();
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  // The overture dissolves the moment the descent begins
  const { scrollYProgress } = useScroll();
  const overtureOpacity = useTransform(scrollYProgress, [0, 0.03], [1, 0]);

  return (
    <main className="relative">
      <CosmosCanvas progress={progressRef} />
      <ProgressRail />

      <div className="relative z-10">
        {/* Overture — darkness, a pulse, an invitation */}
        <section className="relative flex h-screen items-center justify-center">
          <motion.div
            style={{ opacity: overtureOpacity }}
            className="flex flex-col items-center text-center"
          >
            <span className="animate-pulse-soft block h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_24px_6px_rgba(103,232,249,0.55)]" />
            <p className="mt-10 font-mono text-[0.6rem] uppercase tracking-[0.5em] text-faint">
              a transmission is arriving
            </p>
            <p className="animate-drift mt-24 font-mono text-[0.6rem] uppercase tracking-[0.5em] text-dim">
              descend ↓
            </p>
          </motion.div>
        </section>

        {acts.map((act, i) => (
          <Act key={act.id} act={act} last={i === acts.length - 1} />
        ))}
      </div>
    </main>
  );
}
