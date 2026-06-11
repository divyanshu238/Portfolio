'use client';

// The color grade. The page itself breathes with the acts:
// a deep tint rises from below and shifts hue as the world
// transforms, film grain holds it together, a vignette frames it,
// and at the very end the dawn floods the page — not just the canvas.

import {
  motion,
  useMotionTemplate,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

// Scroll positions of each act's center, matched to the journey's heights
const STOPS = [0, 0.14, 0.28, 0.43, 0.59, 0.74, 0.88, 1];
const TINTS = [
  '#062029', // overture/signal — cold cyan deep
  '#190f38', // synapse — violet deep
  '#2e1507', // forge — ember deep
  '#071e33', // machine — steel deep
  '#2e0d26', // waveform — magenta deep
  '#072721', // network — teal deep
  '#2e2306', // galaxy — gold deep
  '#2e1a0e', // horizon — dawn deep
];

export default function Atmosphere() {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 50, damping: 22 });
  const tint = useTransform(p, STOPS, TINTS);
  const glow = useMotionTemplate`radial-gradient(90% 65% at 50% 112%, ${tint} 0%, transparent 70%)`;
  const dawn = useTransform(p, [0.88, 1], [0, 0.5]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{ backgroundImage: glow, opacity: 0.65 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[1] h-1/2"
        style={{
          opacity: dawn,
          backgroundImage: 'linear-gradient(to top, rgba(255, 176, 116, 0.3), transparent)',
        }}
      />
      <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-[2]" />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[2]"
        style={{ boxShadow: 'inset 0 0 18vw rgba(0, 0, 0, 0.75)' }}
      />
    </>
  );
}
