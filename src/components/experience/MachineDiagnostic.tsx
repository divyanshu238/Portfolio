'use client';

// CodeFixer is not described — it is witnessed.
// A diagnostic loop: the machine scans, flags the flaw, heals the line.

import { useEffect, useRef, useState } from 'react';

const CASES = [
  {
    bad: 'for (int i = 0; i <= arr.length; i++)',
    good: 'for (int i = 0; i < arr.length; i++)',
    label: 'off_by_one \u2192 patched',
  },
  {
    bad: 'if (user == null) { user.save(); }',
    good: 'if (user != null) { user.save(); }',
    label: 'null_deref \u2192 patched',
  },
  {
    bad: 'while (true) { queue.poll(); }',
    good: 'while (!queue.isEmpty()) { queue.poll(); }',
    label: 'infinite_loop \u2192 patched',
  },
];

type Phase = 'scan' | 'flag' | 'fix';

export default function MachineDiagnostic({
  accent,
  className = '',
}: {
  accent: string;
  className?: string;
}) {
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>('scan');
  const [reduced, setReduced] = useState(false);
  const [active, setActive] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReduced(true);
      setPhase('fix');
      return;
    }
    // The machine only works while its chamber is on screen
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !active) return;
    const t = setTimeout(
      () => {
        if (phase === 'scan') setPhase('flag');
        else if (phase === 'flag') setPhase('fix');
        else {
          setIdx((i) => (i + 1) % CASES.length);
          setPhase('scan');
        }
      },
      phase === 'scan' ? 1300 : phase === 'flag' ? 1400 : 2000
    );
    return () => clearTimeout(t);
  }, [phase, reduced, active]);

  const c = CASES[idx];

  return (
    <div ref={root} className={`mt-10 max-w-xl font-mono text-xs sm:text-sm ${className}`} aria-hidden="true">
      <div className="relative overflow-hidden py-2">
        {phase === 'flag' ? (
          <p className="animate-glitch whitespace-nowrap text-red-400/90">{c.bad}</p>
        ) : phase === 'fix' ? (
          <p className="whitespace-nowrap text-emerald-300/90">{c.good}</p>
        ) : (
          <p className="whitespace-nowrap text-dim">{c.bad}</p>
        )}
        {!reduced && phase === 'scan' && (
          <span
            className="animate-scan absolute top-0 h-full w-12"
            style={{ background: `linear-gradient(90deg, transparent, ${accent}40, transparent)` }}
          />
        )}
      </div>
      <p className="mt-2 text-[0.6rem] uppercase tracking-[0.3em]">
        {phase === 'fix' ? (
          <span style={{ color: accent }}>{c.label}</span>
        ) : (
          <span className="text-faint">scanning…</span>
        )}
      </p>
    </div>
  );
}
