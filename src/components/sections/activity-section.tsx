'use client';

import { motion } from 'framer-motion';
import { Github, Code2, ExternalLink, Linkedin, GitBranch, CheckCircle2, Award } from 'lucide-react';
import { engineeringMetrics } from '@/data/profile';
import AnimatedCounter from '@/components/shared/animated-counter';
import TiltGlassCard from '@/components/shared/tilt-glass-card';

const ActivitySection = () => {
  const { github, leetcode } = engineeringMetrics;

  const leetcodeBreakdown = [
    { label: 'Easy', count: leetcode.easySolved, total: leetcode.totalSolved, barColor: 'bg-emerald-400' },
    { label: 'Medium', count: leetcode.mediumSolved, total: leetcode.totalSolved, barColor: 'bg-amber-400' },
    { label: 'Hard', count: leetcode.hardSolved, total: leetcode.totalSolved, barColor: 'bg-rose-400' },
  ];

  return (
    <section id="activity" className="py-16 md:py-24 editorial-section-divider">
      <div className="container mx-auto px-4 md:px-6 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="font-code text-xs uppercase tracking-[0.22em] text-violet-400">
              08 // Engineering Activity
            </p>
            <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              GitHub & LeetCode Metrics
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="https://www.linkedin.com/in/harsh-kumar-1b359b21a/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-code px-3.5 py-2 rounded-xl glass-pill text-sky-300 hover:text-white transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              LinkedIn Profile
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://www.credly.com/users/harsh-kumar.c66093ec"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-code px-3.5 py-2 rounded-xl glass-pill text-violet-300 hover:text-white transition-colors"
            >
              <Award className="w-3.5 h-3.5" />
              Credly Badges
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 perspective-1000">
          {/* GitHub Glass Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <TiltGlassCard tier="2" tiltStrength={5.5} className="p-6 space-y-5 h-full">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl glass-pill flex items-center justify-center">
                    <Github className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-headline text-lg font-bold text-foreground">
                      GitHub · @{github.username}
                    </h3>
                    <p className="font-code text-xs text-emerald-300 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Verified via GitHub API
                    </p>
                  </div>
                </div>
                <a
                  href={github.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-code text-violet-300 hover:text-violet-200"
                >
                  Profile <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl glass-tier-1 p-4">
                  <p className="font-headline text-3xl font-bold text-foreground">
                    <AnimatedCounter to={github.publicRepos} />
                  </p>
                  <p className="font-code text-xs text-muted-foreground mt-1">
                    Public Repositories
                  </p>
                </div>
                <div className="rounded-xl glass-tier-1 p-4">
                  <p className="font-headline text-3xl font-bold text-sky-300">
                    {github.topLanguages.length}
                  </p>
                  <p className="font-code text-xs text-muted-foreground mt-1">
                    Primary Languages
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {github.topLanguages.map((lang) => (
                  <span
                    key={lang}
                    className="inline-flex items-center gap-1.5 font-code text-xs px-3 py-1 rounded-lg glass-pill text-slate-200"
                  >
                    <GitBranch className="w-3 h-3 text-violet-400" />
                    {lang}
                  </span>
                ))}
              </div>
            </TiltGlassCard>
          </motion.div>

          {/* LeetCode Glass Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <TiltGlassCard tier="2" tiltStrength={5.5} className="p-6 space-y-5 h-full">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/35 flex items-center justify-center">
                    <Code2 className="w-5 h-5 text-amber-300" />
                  </div>
                  <div>
                    <h3 className="font-headline text-lg font-bold text-foreground">
                      LeetCode · {leetcode.username}
                    </h3>
                    <p className="font-code text-xs text-emerald-300 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Verified via LeetCode GraphQL
                    </p>
                  </div>
                </div>
                <a
                  href={leetcode.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-code text-violet-300 hover:text-violet-200"
                >
                  Profile <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl glass-tier-1 p-4">
                  <p className="font-headline text-3xl font-bold text-foreground">
                    <AnimatedCounter to={leetcode.totalSolved} />
                  </p>
                  <p className="font-code text-xs text-muted-foreground mt-1">
                    Problems Solved
                  </p>
                </div>
                <div className="rounded-xl glass-tier-1 p-4">
                  <p className="font-headline text-2xl md:text-3xl font-bold text-amber-300">
                    #{leetcode.ranking.toLocaleString()}
                  </p>
                  <p className="font-code text-xs text-muted-foreground mt-1">
                    Global Ranking
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {leetcodeBreakdown.map((tier) => {
                  const pct = Math.round((tier.count / tier.total) * 100);
                  return (
                    <div key={tier.label} className="space-y-1">
                      <div className="flex justify-between text-xs font-code">
                        <span className="text-slate-200">{tier.label}</span>
                        <span className="text-muted-foreground">{tier.count} solved</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                          className={`h-full rounded-full ${tier.barColor}`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </TiltGlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ActivitySection;
