'use client';

// Text arrives the way the story says it does: as a transmission,
// decoding from static into meaning when it enters the viewport.

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

const GLYPHS = '\u2591\u2592\u2593#01<>/{}+*';

export default function DecodeText({
  text,
  delay = 0,
  className = '',
}: {
  text: string;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const [out, setOut] = useState('\u00a0');

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOut(text);
      return;
    }
    let raf = 0;
    let frame = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      if (now < start) {
        raf = requestAnimationFrame(tick);
        return;
      }
      frame++;
      const reveal = Math.floor((now - start) / 45);
      let s = '';
      for (let i = 0; i < text.length; i++) {
        if (i < reveal) s += text[i];
        else s += text[i] === ' ' ? ' ' : GLYPHS[(i * 7 + frame) % GLYPHS.length];
      }
      setOut(s);
      if (reveal <= text.length) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, text, delay]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {out}
    </span>
  );
}
