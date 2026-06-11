'use client';

import { motion } from 'framer-motion';
import SectionWrapper, { itemVariants } from '@/components/ui/SectionWrapper';
import { personalInfo } from '@/lib/constants';

export default function Contact() {
  return (
    <SectionWrapper id="contact" className="text-center">
      <motion.span variants={itemVariants} className="text-sm font-medium text-accent-pink uppercase tracking-widest mb-4 block">
        Get In Touch
      </motion.span>
      <motion.h2 variants={itemVariants} className="section-title mb-4 mx-auto">
        Let&apos;s build something <span className="gradient-text">amazing</span>
      </motion.h2>
      <motion.p variants={itemVariants} className="section-subtitle mb-12 mx-auto">
        I&apos;m always open to discussing new opportunities, collaborations, or just having a conversation about technology.
      </motion.p>

      <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4 mb-16">
        {/* Email CTA */}
        <a
          href={`mailto:${personalInfo.email}`}
          className="group relative px-8 py-4 rounded-xl font-medium text-white overflow-hidden cursor-pointer"
          style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}
        >
          <span className="relative z-10 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
            </svg>
            Send an Email
          </span>
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </a>

        {/* LinkedIn */}
        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-4 rounded-xl font-medium glass glass-hover text-text-primary flex items-center gap-2 transition-all duration-200 cursor-pointer"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
          LinkedIn
        </a>

        {/* GitHub */}
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-4 rounded-xl font-medium glass glass-hover text-text-primary flex items-center gap-2 transition-all duration-200 cursor-pointer"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
          GitHub
        </a>
      </motion.div>

      {/* Footer */}
      <motion.div variants={itemVariants} className="border-t border-border-subtle pt-8">
        <p className="text-sm text-text-tertiary">
          © {new Date().getFullYear()} {personalInfo.name}. Designed & built with precision.
        </p>
      </motion.div>
    </SectionWrapper>
  );
}
