'use client';

import { useRef, useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '@/lib/constants';

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glowX, setGlowX] = useState(50);
  const [glowY, setGlowY] = useState(50);
  const [expanded, setExpanded] = useState(false);

  const handleMouseMove = (e: MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setRotateX((y - rect.height / 2) / 15);
    setRotateY((rect.width / 2 - x) / 15);
    setGlowX((x / rect.width) * 100);
    setGlowY((y / rect.height) * 100);
  };

  const handleMouseLeave = () => { setRotateX(0); setRotateY(0); setGlowX(50); setGlowY(50); };

  return (
    <motion.div ref={cardRef} className="relative group" style={{ perspective: '1000px' }}
      onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.7, delay: index * 0.15 }}>
      <div className="relative overflow-hidden rounded-2xl p-[1px] transition-all duration-300"
        style={{ transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`, transformStyle: 'preserve-3d', transition: 'transform 0.15s ease-out' }}>
        {/* Glow border */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(139, 92, 246, 0.4), rgba(59, 130, 246, 0.1), transparent 70%)` }} />

        <div className="relative rounded-2xl p-6 md:p-8 bg-bg-secondary border border-border-subtle group-hover:border-border-hover transition-all duration-300">
          <div className={`h-1.5 w-20 rounded-full bg-gradient-to-r ${project.gradient} mb-6`} />

          <div className="flex items-start justify-between mb-2">
            <h3 className="text-xl md:text-2xl font-bold text-text-primary" style={{ fontFamily: 'var(--font-heading)' }}>
              {project.title}
            </h3>
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                className="text-xs px-2.5 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 cursor-pointer">
                Live
              </a>
            )}
          </div>
          <p className="text-sm text-accent-blue mb-4 font-medium">{project.tagline}</p>
          <p className="text-text-secondary text-sm leading-relaxed mb-5">{project.description}</p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 mb-5">
            {project.tech.map((t) => (
              <span key={t} className="px-3 py-1 text-xs rounded-full border border-border-subtle text-text-secondary bg-bg-card">{t}</span>
            ))}
          </div>

          {/* Expandable challenges / learnings */}
          <button onClick={() => setExpanded(!expanded)}
            className="text-xs text-text-tertiary hover:text-text-secondary transition-colors mb-3 cursor-pointer flex items-center gap-1">
            <span>{expanded ? 'Hide' : 'Show'} Engineering Details</span>
            <motion.svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}
              animate={{ rotate: expanded ? 180 : 0 }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </motion.svg>
          </button>

          <AnimatePresence>
            {expanded && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                <div className="grid md:grid-cols-2 gap-4 pt-2 border-t border-border-subtle">
                  <div>
                    <h4 className="text-xs text-text-tertiary uppercase tracking-wide mb-2">Challenges</h4>
                    <ul className="space-y-1.5">
                      {project.challenges.map((c, i) => (
                        <li key={i} className="text-xs text-text-secondary flex gap-2">
                          <span className="text-accent-purple mt-0.5">→</span>{c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs text-text-tertiary uppercase tracking-wide mb-2">Key Learnings</h4>
                    <ul className="space-y-1.5">
                      {project.learnings.map((l, i) => (
                        <li key={i} className="text-xs text-text-secondary flex gap-2">
                          <span className="text-accent-cyan mt-0.5">✓</span>{l}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Links */}
          <div className="flex gap-4 mt-4">
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent-blue transition-colors duration-200 cursor-pointer">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              Source Code
            </a>
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent-cyan transition-colors duration-200 cursor-pointer">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
                Live Demo
              </a>
            )}
          </div>

          {/* Corner glow */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{ background: 'radial-gradient(circle at top right, rgba(139, 92, 246, 0.1), transparent 70%)' }} />
        </div>
      </div>
    </motion.div>
  );
}
