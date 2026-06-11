'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper, { itemVariants } from '@/components/ui/SectionWrapper';
import { dsaTopics, complexityData } from '@/lib/constants';

// ── Sorting Visualizer ──
function SortingGalaxy() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [algo, setAlgo] = useState('merge');
  const [sorting, setSorting] = useState(false);
  const barsRef = useRef<number[]>([]);
  const animRef = useRef<number>(0);

  const algorithms = [
    { id: 'bubble', name: 'Bubble Sort', time: 'O(n²)', space: 'O(1)', stable: true },
    { id: 'selection', name: 'Selection Sort', time: 'O(n²)', space: 'O(1)', stable: false },
    { id: 'merge', name: 'Merge Sort', time: 'O(n log n)', space: 'O(n)', stable: true },
    { id: 'quick', name: 'Quick Sort', time: 'O(n log n)', space: 'O(log n)', stable: false },
  ];

  const resetBars = useCallback(() => {
    const count = 40;
    barsRef.current = Array.from({ length: count }, () => Math.random() * 0.9 + 0.1);
  }, []);

  useEffect(() => {
    resetBars();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (parent) { canvas.width = parent.clientWidth; canvas.height = parent.clientHeight; }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const bars = barsRef.current;
      const barW = (w - (bars.length - 1) * 2) / bars.length;

      bars.forEach((val, i) => {
        const barH = val * (h - 20);
        const x = i * (barW + 2);
        const y = h - barH;
        const hue = 220 + val * 100;
        ctx.fillStyle = `hsla(${hue}, 80%, 60%, 0.8)`;
        ctx.beginPath();
        ctx.roundRect(x, y, barW, barH, 2);
        ctx.fill();
        // Glow
        ctx.shadowColor = `hsla(${hue}, 80%, 60%, 0.3)`;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      });
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [resetBars]);

  const sort = async () => {
    if (sorting) return;
    setSorting(true);
    resetBars();
    const bars = barsRef.current;
    const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

    if (algo === 'bubble') {
      for (let i = 0; i < bars.length; i++) {
        for (let j = 0; j < bars.length - i - 1; j++) {
          if (bars[j] > bars[j + 1]) {
            [bars[j], bars[j + 1]] = [bars[j + 1], bars[j]];
            await delay(15);
          }
        }
      }
    } else if (algo === 'selection') {
      for (let i = 0; i < bars.length; i++) {
        let min = i;
        for (let j = i + 1; j < bars.length; j++) {
          if (bars[j] < bars[min]) min = j;
        }
        [bars[i], bars[min]] = [bars[min], bars[i]];
        await delay(30);
      }
    } else if (algo === 'merge') {
      const mergeSort = async (arr: number[], l: number, r: number): Promise<void> => {
        if (l >= r) return;
        const m = Math.floor((l + r) / 2);
        await mergeSort(arr, l, m);
        await mergeSort(arr, m + 1, r);
        const left = arr.slice(l, m + 1), right = arr.slice(m + 1, r + 1);
        let i = 0, j = 0, k = l;
        while (i < left.length && j < right.length) {
          arr[k++] = left[i] <= right[j] ? left[i++] : right[j++];
          await delay(20);
        }
        while (i < left.length) { arr[k++] = left[i++]; await delay(20); }
        while (j < right.length) { arr[k++] = right[j++]; await delay(20); }
      };
      await mergeSort(bars, 0, bars.length - 1);
    } else if (algo === 'quick') {
      const quickSort = async (arr: number[], lo: number, hi: number): Promise<void> => {
        if (lo >= hi) return;
        const pivot = arr[hi];
        let i = lo;
        for (let j = lo; j < hi; j++) {
          if (arr[j] < pivot) { [arr[i], arr[j]] = [arr[j], arr[i]]; i++; await delay(20); }
        }
        [arr[i], arr[hi]] = [arr[hi], arr[i]];
        await quickSort(arr, lo, i - 1);
        await quickSort(arr, i + 1, hi);
      };
      await quickSort(bars, 0, bars.length - 1);
    }
    setSorting(false);
  };

  const selected = algorithms.find((a) => a.id === algo)!;

  return (
    <div className="glass rounded-2xl p-6 mb-10">
      <h3 className="text-lg font-semibold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
        Sorting Galaxy
      </h3>
      <div className="flex flex-wrap gap-2 mb-4">
        {algorithms.map((a) => (
          <button key={a.id} onClick={() => { setAlgo(a.id); resetBars(); }}
            className={`px-3 py-1.5 text-xs rounded-lg transition-all duration-200 cursor-pointer ${
              algo === a.id ? 'bg-accent-blue/20 text-accent-blue border border-accent-blue/30' : 'glass text-text-secondary hover:text-text-primary'
            }`}>
            {a.name}
          </button>
        ))}
        <button onClick={sort} disabled={sorting}
          className="px-4 py-1.5 text-xs rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white cursor-pointer disabled:opacity-50">
          {sorting ? 'Sorting...' : 'Visualize'}
        </button>
      </div>
      <div className="relative h-48 md:h-64 rounded-xl overflow-hidden bg-bg-primary/50">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>
      <div className="flex gap-6 mt-4 text-xs text-text-secondary">
        <span>Time: <span className="text-accent-blue font-mono">{selected.time}</span></span>
        <span>Space: <span className="text-accent-purple font-mono">{selected.space}</span></span>
        <span>{selected.stable ? '✓ Stable' : '✗ Unstable'}</span>
      </div>
    </div>
  );
}

// ── Complexity Constellation ──
function ComplexityConstellation() {
  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
        Complexity Constellation
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {complexityData.map((c, i) => (
          <motion.div key={c.notation}
            className="group relative glass rounded-xl p-4 text-center cursor-default"
            whileHover={{ scale: 1.05, y: -4 }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}>
            <div className="text-2xl font-bold font-mono mb-1" style={{ color: c.color }}>{c.notation}</div>
            <div className="text-xs text-text-secondary mb-2">{c.name}</div>
            {/* Hover tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 glass rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
              <p className="text-xs text-text-primary font-medium mb-1">{c.example}</p>
              <p className="text-xs text-text-secondary">{c.description}</p>
            </div>
            {/* Glow dot */}
            <div className="w-2 h-2 rounded-full mx-auto animate-pulse-glow" style={{ background: c.color }} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function DSAUniverse() {
  return (
    <SectionWrapper id="dsa">
      <motion.span variants={itemVariants} className="text-sm font-medium text-accent-cyan uppercase tracking-widest mb-4 block">
        DSA Universe
      </motion.span>
      <motion.h2 variants={itemVariants} className="section-title mb-4">
        Algorithms & <span className="gradient-text">Data Structures</span>
      </motion.h2>
      <motion.p variants={itemVariants} className="section-subtitle mb-14">
        A deep dive into the fundamental building blocks of computer science — visualized, interactive, and alive.
      </motion.p>

      {/* DSA Topic Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
        {dsaTopics.map((topic, i) => (
          <motion.div key={topic.name}
            className="glass rounded-xl p-4 text-center group hover:bg-bg-glass-hover transition-all duration-200 cursor-default"
            whileHover={{ y: -3 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}>
            <div className="text-2xl mb-2 opacity-60 group-hover:opacity-100 transition-opacity" style={{ color: topic.color }}>
              {topic.icon}
            </div>
            <div className="text-sm font-medium text-text-primary">{topic.name}</div>
            <div className="text-xs text-text-tertiary mt-1">{topic.problems}+ solved</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Sorting Galaxy */}
      <motion.div variants={itemVariants}>
        <SortingGalaxy />
      </motion.div>

      {/* Complexity Constellation */}
      <motion.div variants={itemVariants}>
        <ComplexityConstellation />
      </motion.div>
    </SectionWrapper>
  );
}
