'use client';

// ═══════════════════════════════════════════════════════════
// THE JOURNEY — director's cut
// Overture → Signal → Forge → Creator → Network → Evolution → Horizon
// The cosmos transforms, the atmosphere color-grades the page,
// and the text arrives as decoded transmissions.
// ═══════════════════════════════════════════════════════════

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, useScroll, useTransform } from 'framer-motion';
import Lenis from 'lenis';

import Act from '@/components/experience/Act';
import Atmosphere from '@/components/experience/Atmosphere';
import DecodeText from '@/components/experience/DecodeText';
import SignalThread from '@/components/experience/SignalThread';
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
      <Atmosphere />
      <SignalThread />

      <div className="relative z-10">
        {/* Overture — darkness, a pulse, a transmission decoding itself */}
        <section className="relative flex h-screen items-center justify-center">
          <motion.div
            style={{ opacity: overtureOpacity }}
            className="flex flex-col items-center text-center"
          >
            <span className="animate-pulse-soft block h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_24px_6px_rgba(103,232,249,0.55)]" />
            <p className="mt-10 font-mono text-[0.6rem] uppercase tracking-[0.5em] text-faint">
              <DecodeText text="a transmission is arriving" delay={400} />
            </p>
            <span className="animate-plumb mt-16 block h-16 w-px bg-gradient-to-b from-cyan-200/70 to-transparent" />
            <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.5em] text-dim">
              <DecodeText text="follow it down" delay={1600} />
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
