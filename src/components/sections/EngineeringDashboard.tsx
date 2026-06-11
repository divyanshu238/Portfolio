'use client';

import { motion } from 'framer-motion';
import SectionWrapper, { itemVariants } from '@/components/ui/SectionWrapper';
import { useGitHub } from '@/hooks/useGitHub';
import { personalInfo } from '@/lib/constants';

const langColors: Record<string, string> = {
  Java: '#b07219', JavaScript: '#f1e05a', TypeScript: '#3178c6',
  Python: '#3572A5', 'C++': '#f34b7d', HTML: '#e34c26',
  CSS: '#563d7c', Kotlin: '#A97BFF', Shell: '#89e051',
};

export default function EngineeringDashboard() {
  const { user, repos, languages, loading, error } = useGitHub(personalInfo.githubUsername);
  const totalStars = repos.reduce((a, r) => a + r.stargazers_count, 0);
  const totalForks = repos.reduce((a, r) => a + r.forks_count, 0);
  const sortedLangs = Object.entries(languages).sort((a, b) => b[1] - a[1]);
  const totalLang = sortedLangs.reduce((a, [, c]) => a + c, 0);

  // Create a mock contribution graph
  const contributionWeeks = Array.from({ length: 20 }, () =>
    Array.from({ length: 7 }, () => Math.floor(Math.random() * 5))
  );

  return (
    <SectionWrapper id="dashboard">
      <motion.span variants={itemVariants} className="text-sm font-medium text-accent-blue uppercase tracking-widest mb-4 block">
        Engineering Dashboard
      </motion.span>
      <motion.h2 variants={itemVariants} className="section-title mb-4">
        Development <span className="gradient-text">analytics</span>
      </motion.h2>
      <motion.p variants={itemVariants} className="section-subtitle mb-14">
        Real-time engineering metrics and coding activity — inspired by the tools I use daily.
      </motion.p>

      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-accent-blue border-t-transparent rounded-full animate-spin" /></div>
      ) : error ? (
        <div className="text-center py-20 text-text-secondary">Unable to load data.</div>
      ) : (
        <div className="space-y-6">
          {/* Stats cards — floating style */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Repositories', value: user?.public_repos || 0, delta: '+2 this year', color: '#3b82f6', icon: '📦' },
              { label: 'Stars Earned', value: totalStars, delta: 'across all repos', color: '#8b5cf6', icon: '⭐' },
              { label: 'Total Forks', value: totalForks, delta: 'community contributions', color: '#06b6d4', icon: '🔱' },
              { label: 'Languages', value: sortedLangs.length, delta: 'actively used', color: '#14b8a6', icon: '💻' },
            ].map((stat, i) => (
              <motion.div key={stat.label}
                className="glass rounded-xl p-5 group hover:bg-bg-glass-hover transition-all duration-200"
                whileHover={{ y: -3 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-text-tertiary uppercase tracking-wide">{stat.label}</span>
                  <span className="text-lg">{stat.icon}</span>
                </div>
                <div className="text-3xl font-bold" style={{ fontFamily: 'var(--font-heading)', color: stat.color }}>
                  {stat.value}
                </div>
                <div className="text-xs text-text-tertiary mt-1">{stat.delta}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Contribution graph + Language distribution */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Contribution Heatmap */}
            <motion.div variants={itemVariants} className="glass rounded-2xl p-6">
              <h3 className="text-sm font-semibold mb-4 text-text-secondary uppercase tracking-wide">Coding Activity</h3>
              <div className="flex gap-0.5 overflow-hidden">
                {contributionWeeks.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-0.5">
                    {week.map((day, di) => (
                      <motion.div key={di}
                        className="w-3 h-3 rounded-sm"
                        style={{
                          background: day === 0 ? 'rgba(255,255,255,0.03)' :
                            `rgba(59, 130, 246, ${0.15 + day * 0.2})`,
                        }}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: (wi * 7 + di) * 0.003 }}
                      />
                    ))}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 mt-4 text-xs text-text-tertiary">
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((l) => (
                  <div key={l} className="w-3 h-3 rounded-sm"
                    style={{ background: l === 0 ? 'rgba(255,255,255,0.03)' : `rgba(59, 130, 246, ${0.15 + l * 0.2})` }} />
                ))}
                <span>More</span>
              </div>
            </motion.div>

            {/* Language Distribution */}
            <motion.div variants={itemVariants} className="glass rounded-2xl p-6">
              <h3 className="text-sm font-semibold mb-4 text-text-secondary uppercase tracking-wide">Language Usage</h3>
              <div className="space-y-3">
                {sortedLangs.slice(0, 5).map(([lang, count], i) => {
                  const pct = Math.round((count / totalLang) * 100);
                  return (
                    <motion.div key={lang} initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}>
                      <div className="flex justify-between text-sm mb-1">
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 rounded-full" style={{ background: langColors[lang] || '#6b7280' }} />
                          <span className="text-text-primary">{lang}</span>
                        </div>
                        <span className="text-text-tertiary font-mono">{pct}%</span>
                      </div>
                      <div className="h-1.5 bg-bg-tertiary rounded-full overflow-hidden">
                        <motion.div className="h-full rounded-full"
                          style={{ background: langColors[lang] || '#6b7280' }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: i * 0.1 }} />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Repository cards */}
          <motion.div variants={itemVariants}>
            <h3 className="text-sm font-semibold mb-4 text-text-secondary uppercase tracking-wide">Repository Activity</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {repos.filter(r => r.name !== personalInfo.githubUsername).slice(0, 6).map((repo, i) => (
                <motion.a key={repo.id} href={repo.html_url} target="_blank" rel="noopener noreferrer"
                  className="glass rounded-xl p-5 hover:bg-bg-glass-hover transition-all duration-200 cursor-pointer group"
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }} whileHover={{ y: -3 }}>
                  <div className="flex items-center gap-2 mb-2">
                    <svg className="w-4 h-4 text-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" />
                    </svg>
                    <h4 className="text-sm font-semibold text-text-primary group-hover:text-accent-blue transition-colors truncate">{repo.name}</h4>
                  </div>
                  <p className="text-xs text-text-secondary line-clamp-2 mb-3 min-h-[2rem]">{repo.description || 'No description'}</p>
                  <div className="flex items-center gap-3 text-xs text-text-tertiary">
                    {repo.language && (
                      <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full" style={{ background: langColors[repo.language] || '#6b7280' }} />
                        {repo.language}
                      </div>
                    )}
                    {repo.stargazers_count > 0 && <span>⭐ {repo.stargazers_count}</span>}
                    {repo.forks_count > 0 && <span>🔱 {repo.forks_count}</span>}
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Codolio link */}
          <motion.div variants={itemVariants} className="text-center pt-4">
            <a href={personalInfo.codolio} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass glass-hover text-sm text-text-primary transition-all duration-200 cursor-pointer">
              <span>View Full Coding Profile on Codolio</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </a>
          </motion.div>
        </div>
      )}
    </SectionWrapper>
  );
}
