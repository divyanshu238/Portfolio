'use client';

import { motion } from 'framer-motion';
import SectionWrapper, { itemVariants } from '@/components/ui/SectionWrapper';
import { education } from '@/lib/constants';

export default function Education() {
  return (
    <SectionWrapper id="education">
      <motion.span variants={itemVariants} className="text-sm font-medium text-accent-purple uppercase tracking-widest mb-4 block">
        Education
      </motion.span>
      <motion.h2 variants={itemVariants} className="section-title mb-4">
        Academic <span className="gradient-text">journey</span>
      </motion.h2>
      <motion.p variants={itemVariants} className="section-subtitle mb-14">
        Building a strong foundation in computer science and engineering.
      </motion.p>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border-subtle" />

        {education.map((edu, i) => (
          <motion.div
            key={edu.institution}
            className={`relative flex items-start gap-8 mb-12 ${
              i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            }`}
            initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Timeline dot */}
            <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent-purple border-2 border-bg-primary z-10">
              <div className="absolute inset-0 rounded-full bg-accent-purple animate-pulse-glow" />
            </div>

            {/* Content card */}
            <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] glass rounded-2xl p-6 md:p-8 ${
              i % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
            }`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-accent-purple/10">
                  <svg className="w-5 h-5 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
                  </svg>
                </div>
                <span className="text-sm text-accent-purple font-medium">{edu.period}</span>
              </div>

              <h3 className="text-xl font-bold text-text-primary mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                {edu.degree}
              </h3>
              <p className="text-text-secondary text-sm mb-4">{edu.description}</p>

              <div className="flex items-center gap-4">
                <div className="glass rounded-lg px-4 py-2">
                  <span className="text-accent-blue font-bold text-lg">{edu.cgpa}</span>
                  <span className="text-text-tertiary text-sm ml-2">CGPA</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
