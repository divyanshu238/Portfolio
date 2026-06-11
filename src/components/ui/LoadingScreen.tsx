'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);

  const phases = [
    'Initializing neural nodes...',
    'Powering up AI Core...',
    'Loading DSA Universe...',
    'Connecting data streams...',
    'System ready.',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }
        return p + 2;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    setPhase(Math.min(Math.floor(progress / 20), phases.length - 1));
  }, [progress, phases.length]);

  return (
    <AnimatePresence>
      {progress <= 100 && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
          style={{ background: '#06070a' }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
        >
          {/* Neural network dots */}
          <div className="absolute inset-0 overflow-hidden">
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: 3,
                  height: 3,
                  background: i % 2 === 0 ? '#3b82f6' : '#8b5cf6',
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  opacity: [0, 0.6, 0],
                  scale: [0, 1.5, 0],
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          {/* Processor icon */}
          <motion.div
            className="relative mb-10"
            animate={{ rotateY: [0, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          >
            <div className="w-16 h-16 border border-accent-blue/30 rounded-lg relative">
              <div className="absolute inset-2 border border-accent-purple/40 rounded" />
              <div className="absolute inset-4 bg-accent-blue/10 rounded-sm" />
              {/* Pins */}
              {[0, 1, 2, 3].map((i) => (
                <div key={`pin-t-${i}`}>
                  <div className="absolute w-0.5 h-2 bg-accent-blue/30" style={{ top: -8, left: 8 + i * 12 }} />
                  <div className="absolute w-0.5 h-2 bg-accent-blue/30" style={{ bottom: -8, left: 8 + i * 12 }} />
                  <div className="absolute w-2 h-0.5 bg-accent-blue/30" style={{ left: -8, top: 8 + i * 12 }} />
                  <div className="absolute w-2 h-0.5 bg-accent-blue/30" style={{ right: -8, top: 8 + i * 12 }} />
                </div>
              ))}
              {/* Pulse */}
              <motion.div
                className="absolute inset-0 rounded-lg"
                style={{ boxShadow: '0 0 30px rgba(59, 130, 246, 0.3)' }}
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </div>
          </motion.div>

          {/* Phase text */}
          <motion.p
            className="text-sm text-text-secondary mb-6 font-mono"
            key={phase}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {phases[phase]}
          </motion.p>

          {/* Progress bar */}
          <div className="w-48 h-0.5 bg-bg-tertiary rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
                width: `${progress}%`,
              }}
            />
          </div>

          <p className="text-xs text-text-tertiary mt-3 font-mono">{progress}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
