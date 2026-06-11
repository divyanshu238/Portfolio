'use client';

import { useState, useEffect, useCallback } from 'react';
import Lenis from 'lenis';

import LoadingScreen from '@/components/ui/LoadingScreen';
import CursorGlow from '@/components/ui/CursorGlow';
import AuroraBackground from '@/components/background/AuroraBackground';
import Navbar from '@/components/ui/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import DSAUniverse from '@/components/sections/DSAUniverse';
import Projects from '@/components/sections/Projects';
import EngineeringDashboard from '@/components/sections/EngineeringDashboard';
import Certifications from '@/components/sections/Certifications';
import Education from '@/components/sections/Education';
import Contact from '@/components/sections/Contact';

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  // Lenis smooth scroll
  useEffect(() => {
    if (!loaded) return;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, [loaded]);

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}
      <main className={`relative min-h-screen ${loaded ? '' : 'overflow-hidden h-screen'}`}>
        <CursorGlow />
        <AuroraBackground />
        <Navbar />

        {/* Cinematic narrative flow:
            AI Core Processor → About → Skills → DSA Universe →
            Projects Laboratory → Engineering Dashboard →
            Cloud Certifications → Education → Contact Portal */}
        <Hero />
        <About />
        <Skills />
        <DSAUniverse />
        <Projects />
        <EngineeringDashboard />
        <Certifications />
        <Education />
        <Contact />
      </main>
    </>
  );
}
