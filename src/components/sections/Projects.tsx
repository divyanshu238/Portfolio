'use client';

import { motion } from 'framer-motion';
import SectionWrapper, { itemVariants } from '@/components/ui/SectionWrapper';
import ProjectCard from '@/components/ui/ProjectCard';
import { projects } from '@/lib/constants';

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      <motion.span variants={itemVariants} className="text-sm font-medium text-accent-cyan uppercase tracking-widest mb-4 block">
        Projects Laboratory
      </motion.span>
      <motion.h2 variants={itemVariants} className="section-title mb-4">
        Production-grade <span className="gradient-text">systems</span>
      </motion.h2>
      <motion.p variants={itemVariants} className="section-subtitle mb-14">
        From AI-powered code analyzers to full-stack platforms — each project represents real engineering decisions, architectural thinking, and clean implementation.
      </motion.p>

      <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </SectionWrapper>
  );
}
