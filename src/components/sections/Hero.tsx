'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '@/lib/constants';

const HeroScene = dynamic(() => import('@/components/three/HeroScene'), {
  ssr: false,
  loading: () => null,
});

export default function Hero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };

    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, -rect.top / rect.height));
        setScrollProgress(progress);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Role cycling
    const roleInterval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % personalInfo.roles.length);
    }, 2500);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      clearInterval(roleInterval);
    };
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <HeroScene mouse={mouse} scrollProgress={scrollProgress} />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Status badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-sm text-text-secondary">Open to opportunities</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4"
          style={{ fontFamily: 'var(--font-heading)' }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <span className="block text-text-primary">{personalInfo.firstName}</span>
          <span className="block gradient-text glow-text">{personalInfo.lastName}</span>
        </motion.h1>

        {/* Animated role */}
        <motion.div
          className="h-8 mb-6 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={roleIndex}
              className="text-lg md:text-xl font-medium gradient-text-blue"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {personalInfo.roles[roleIndex]}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="text-base md:text-lg text-text-secondary max-w-xl mx-auto mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {personalInfo.tagline}
        </motion.p>

        {/* Stats */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className="glass px-5 py-2.5 rounded-xl">
            <span className="text-accent-blue font-bold text-lg">{personalInfo.cgpa}</span>
            <span className="text-text-tertiary text-sm ml-2">CGPA</span>
          </div>
          <div className="glass px-5 py-2.5 rounded-xl">
            <span className="text-accent-purple font-bold text-lg">6</span>
            <span className="text-text-tertiary text-sm ml-2">Certifications</span>
          </div>
          <div className="glass px-5 py-2.5 rounded-xl">
            <span className="text-accent-cyan font-bold text-lg">3</span>
            <span className="text-text-tertiary text-sm ml-2">Projects</span>
          </div>
          <div className="glass px-5 py-2.5 rounded-xl">
            <span className="text-accent-teal font-bold text-lg">470+</span>
            <span className="text-text-tertiary text-sm ml-2">DSA Problems</span>
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <a href="#projects" onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="group relative px-8 py-3.5 rounded-xl font-medium text-white overflow-hidden cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}>
            <span className="relative z-10">View Projects</span>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <a href="#dsa" onClick={(e) => { e.preventDefault(); document.querySelector('#dsa')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="px-8 py-3.5 rounded-xl font-medium glass glass-hover text-text-primary transition-all duration-200 cursor-pointer">
            DSA Universe
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
        <span className="text-xs text-text-tertiary uppercase tracking-widest">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-border-subtle flex justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-text-tertiary animate-scroll-hint" />
        </div>
      </motion.div>
    </section>
  );
}
