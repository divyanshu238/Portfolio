'use client';

// MoodTunes is not described — it is felt.
// A field of light bars breathing to a rhythm, and the rhythm
// follows the visitor's pointer: the light is listening.

import { useEffect, useRef } from 'react';

const BARS = 32;

export default function RhythmField({
  accent,
  className = '',
}: {
  accent: string;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const bars = Array.from(el.children) as HTMLElement[];

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      bars.forEach((b, i) => {
        b.style.transform = `scaleY(${0.2 + Math.abs(Math.sin(i * 0.7)) * 0.6})`;
      });
      return;
    }

    let raf = 0;
    let running = false;
    let mx = 0.5;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth;
    };

    const tick = (t: number) => {
      const time = t / 1000;
      for (let i = 0; i < bars.length; i++) {
        const center = 1 - Math.abs(i / (BARS - 1) - mx) * 1.4;
        const env = Math.max(0.12, center);
        const v = 0.15 + Math.abs(Math.sin(time * (1.4 + (i % 5) * 0.35) + i * 0.6)) * env;
        bars[i].style.transform = `scaleY(${v})`;
      }
      if (running) raf = requestAnimationFrame(tick);
    };

    // The field only breathes while its chamber is on screen
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        window.addEventListener('pointermove', onMove, { passive: true });
        raf = requestAnimationFrame(tick);
      } else if (!entry.isIntersecting && running) {
        running = false;
        window.removeEventListener('pointermove', onMove);
        cancelAnimationFrame(raf);
      }
    });
    io.observe(el);

    return () => {
      io.disconnect();
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div
      ref={wrap}
      className={`mt-10 flex h-20 w-full max-w-md items-end gap-[3px] ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: BARS }).map((_, i) => (
        <span
          key={i}
          className="block h-full w-full origin-bottom rounded-t-sm"
          style={{ background: `linear-gradient(to top, ${accent}cc, ${accent}22)` }}
        />
      ))}
    </div>
  );
}
