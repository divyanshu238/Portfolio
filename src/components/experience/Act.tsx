'use client';

// A narrative moment. Not a section — a held breath inside the journey.
// Each act now carries its own light, its own length, and — for the
// chambers — its own living machinery.

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { StoryAct } from '@/lib/story';
import DecodeText from './DecodeText';
import MachineDiagnostic from './MachineDiagnostic';
import RhythmField from './RhythmField';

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
  const accent = act.accent;

  return (
    <section
      ref={ref}
      className="relative"
      style={{ height: act.height ?? (last ? '170vh' : '220vh') }}
    >
      <div className={`sticky top-0 flex h-screen items-center px-6 sm:px-12 lg:px-24 ${WRAP[align]}`}>
        <motion.div style={{ opacity, y }} className="max-w-2xl">
          <p
            className="font-mono text-[0.65rem] uppercase tracking-[0.45em] sm:text-xs"
            style={{ color: accent }}
          >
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

          {act.variant === 'machine' && <MachineDiagnostic accent={accent} className={flow} />}
          {act.variant === 'sound' && <RhythmField accent={accent} className={flow} />}

          {act.link && (
            <a
              href={act.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-block border-b border-faint pb-1 font-mono text-sm uppercase tracking-[0.25em] text-ink transition-colors duration-300 hover:border-ink"
            >
              <span
                className="mr-3 inline-block h-1 w-1 rounded-full align-middle"
                style={{ background: accent, boxShadow: `0 0 8px 1px ${accent}66` }}
              />
              {act.link.label} ↗
            </a>
          )}

          {act.transmissions && (
            <div className="mt-14 flex justify-center gap-10 sm:gap-16">
              {act.transmissions.map((t) => (
                <a
                  key={t.label}
                  href={t.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center gap-3"
                >
                  <span
                    className="block h-14 w-px transition-all duration-500 group-hover:h-20"
                    style={{ backgroundImage: `linear-gradient(to bottom, transparent, ${accent})` }}
                  />
                  <span
                    className="block h-1.5 w-1.5 rounded-full transition-transform duration-500 group-hover:scale-150"
                    style={{ background: accent, boxShadow: `0 0 14px 2px ${accent}66` }}
                  />
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.35em] text-dim transition-colors duration-300 group-hover:text-ink">
                    {t.label}
                  </span>
                </a>
              ))}
            </div>
          )}

          {act.caption && (
            <p className="mt-12 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-faint">
              <DecodeText text={act.caption} />
            </p>
          )}

          {last && act.coda && (
            <p className="mt-16 font-mono text-xs text-faint">
              {act.coda}
              <span className="animate-blink ml-1" style={{ color: accent }}>
                \u258d
              </span>
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
