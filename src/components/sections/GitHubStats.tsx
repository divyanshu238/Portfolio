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

export default function GitHubStats() {
  const { user, repos, languages, loading, error } = useGitHub(personalInfo.githubUsername);
  const totalStars = repos.reduce((a, r) => a + r.stargazers_count, 0);
  const sortedLangs = Object.entries(languages).sort((a, b) => b[1] - a[1]);
  const totalLang = sortedLangs.reduce((a, [, c]) => a + c, 0);

  return (
    <SectionWrapper id="github">
      <motion.span variants={itemVariants} className="text-sm font-medium text-accent-blue uppercase tracking-widest mb-4 block">Open Source</motion.span>
      <motion.h2 variants={itemVariants} className="section-title mb-4">GitHub <span className="gradient-text">activity</span></motion.h2>
      <motion.p variants={itemVariants} className="section-subtitle mb-14">Real-time statistics from my GitHub profile.</motion.p>

      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-accent-blue border-t-transparent rounded-full animate-spin" /></div>
      ) : error ? (
        <div className="text-center py-20 text-text-secondary">Unable to load GitHub data.</div>
      ) : (
        <>
          <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { label: 'Repositories', value: user?.public_repos || 0, color: 'text-accent-blue' },
              { label: 'Stars', value: totalStars, color: 'text-accent-purple' },
              { label: 'Followers', value: user?.followers || 0, color: 'text-accent-cyan' },
              { label: 'Following', value: user?.following || 0, color: 'text-accent-teal' },
            ].map((s) => (
              <div key={s.label} className="glass rounded-xl p-5 text-center">
                <div className={`text-2xl md:text-3xl font-bold ${s.color}`} style={{ fontFamily: 'var(--font-heading)' }}>{s.value}</div>
                <div className="text-sm text-text-secondary mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>

          {sortedLangs.length > 0 && (
            <motion.div variants={itemVariants} className="glass rounded-2xl p-6 mb-10">
              <h3 className="text-lg font-semibold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Language Distribution</h3>
              <div className="flex h-3 rounded-full overflow-hidden mb-4">
                {sortedLangs.map(([l, c]) => (
                  <div key={l} style={{ width: `${(c / totalLang) * 100}%`, background: langColors[l] || '#6b7280' }} title={`${l}: ${Math.round((c / totalLang) * 100)}%`} />
                ))}
              </div>
              <div className="flex flex-wrap gap-4">
                {sortedLangs.slice(0, 6).map(([l, c]) => (
                  <div key={l} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ background: langColors[l] || '#6b7280' }} />
                    <span className="text-sm text-text-secondary">{l} ({Math.round((c / totalLang) * 100)}%)</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>Recent Repositories</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {repos.slice(0, 6).map((repo, i) => (
                <motion.a key={repo.id} href={repo.html_url} target="_blank" rel="noopener noreferrer"
                  className="glass rounded-xl p-5 hover:bg-bg-glass-hover transition-all duration-200 cursor-pointer group"
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }} whileHover={{ y: -3 }}>
                  <h4 className="text-sm font-semibold text-text-primary group-hover:text-accent-blue transition-colors truncate mb-2">{repo.name}</h4>
                  <p className="text-xs text-text-secondary line-clamp-2 mb-4 min-h-[2rem]">{repo.description || 'No description'}</p>
                  <div className="flex items-center gap-4 text-xs text-text-tertiary">
                    {repo.language && (
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: langColors[repo.language] || '#6b7280' }} />
                        {repo.language}
                      </div>
                    )}
                    <span>⭐ {repo.stargazers_count}</span>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </SectionWrapper>
  );
}
