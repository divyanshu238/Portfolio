'use client';

// Not a navbar. A thread of light marking how deep into the journey you are.

import { motion, useScroll, useSpring } from 'framer-motion';

export default function ProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });

  return (
    <div
      className="fixed right-5 top-1/2 z-20 hidden h-40 w-px -translate-y-1/2 bg-white/10 sm:block"
      aria-hidden="true"
    >
      <motion.div
        style={{ scaleY }}
        className="h-full w-full origin-top bg-gradient-to-b from-cyan-300/80 to-violet-400/80"
      />
    </div>
  );
}
