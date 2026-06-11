'use client';

// Not a progress bar. The signal itself, travelling down a thread
// of light as the visitor travels down the journey.

import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export default function SignalThread() {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  const top = useTransform(p, [0, 1], ['0%', '100%']);

  return (
    <div
      className="fixed right-6 top-1/2 z-20 hidden h-44 w-px -translate-y-1/2 bg-white/8 sm:block"
      aria-hidden="true"
    >
      <motion.span
        style={{ top }}
        className="absolute -left-[2.5px] block h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_10px_2px_rgba(103,232,249,0.5)]"
      />
    </div>
  );
}
