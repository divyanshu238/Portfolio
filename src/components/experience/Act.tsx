'use client';

// A narrative moment. Not a section — a held breath inside the journey.
// Each act pins the viewport while the world behind it transforms.

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { StoryAct } from '@/lib/story';

const WRAP: Record<string, string> = {
  left: 'justify-start text-left',
  center: 'justify-center text-center',
  right: 'justify-end text-right',
};

export default function Act({ act, last = false }: { act: StoryAct; last?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  const opacity = useTransform(
    scrollYProgress,
    last ? [0.2, 0.45, 1] : [0.22, 0.42, 0.6, 0.8],
    last ? [0, 1, 1] : [0, 1, 1, 0]
  );
  const y = useTransform(scrollYProgress, [0.22, 0.45], [64, 0]);

  const align = act.align ?? 'center';
  const flow = align === 'center' ? 'mx-auto' : align === 'right' ? 'ml-auto' : '';

  return (
    <section ref={ref} className="relative" style={{ height: last ? '160vh' : '220vh' }}>
      <div className={`sticky top-0 flex h-screen items-center px-6 sm:px-12 lg:px-24 ${WRAP[align]}`}>
        <motion.div style={{ opacity, y }} className="max-w-2xl">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.45em] text-dim sm:text-xs">
            {act.eyebrow}
          </p>
          <h2 className="headline mt-6 text-4xl font-semibold leading-[1.04] text-ink sm:text-6xl lg:text-7xl">
            {act.title.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className={`mt-8 max-w-xl text-base leading-relaxed text-dim sm:text-lg ${flow}`}>
            {act.body}
          </p>
          {act.link && (
            <a
              href={act.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-block border-b border-faint pb-1 font-mono text-sm uppercase tracking-[0.25em] text-ink transition-colors duration-300 hover:border-ink"
            >
              {act.link.label} ↗
            </a>
          )}
          {act.transmissions && (
            <div className={`mt-12 flex flex-wrap gap-x-10 gap-y-4 ${align === 'center' ? 'justify-center' : ''}`}>
              {act.transmissions.map((t) => (
                <a
                  key={t.label}
                  href={t.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs uppercase tracking-[0.3em] text-dim transition-colors duration-300 hover:text-ink"
                >
                  {t.label} ↗
                </a>
              ))}
            </div>
          )}
          {act.caption && (
            <p className="mt-12 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-faint">
              {act.caption}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
