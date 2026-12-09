'use client';

import { motion } from 'framer-motion';
import { Github, Code2, ExternalLink, Linkedin, GitBranch, CheckCircle2, Clock } from 'lucide-react';
import { engineeringMetrics, linkedInActivity } from '@/data/profile';
import AnimatedCounter from '@/components/shared/animated-counter';
import { Badge } from '@/components/ui/badge';

const ActivitySection = () => {
  const { github, leetcode } = engineeringMetrics;

  const leetcodeBreakdown = [
    { label: 'Easy', count: leetcode.easySolved, total: leetcode.totalSolved, barColor: 'bg-emerald-400' },
    { label: 'Medium', count: leetcode.mediumSolved, total: leetcode.totalSolved, barColor: 'bg-amber-400' },
    { label: 'Hard', count: leetcode.hardSolved, total: leetcode.totalSolved, barColor: 'bg-rose-400' },
  ];

  return (
    <section id="activity" className="py-20 md:py-28 editorial-section-divider">
      <div className="container mx-auto px-4 md:px-6 space-y-20">
        {/* GitHub & LeetCode Activity */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl space-y-3"
          >
            <p className="font-code text-xs uppercase tracking-[0.22em] text-violet-400">
              08 // Engineering Activity & Problem Solving
            </p>
            <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              GitHub & LeetCode Metrics
            </h2>
            <p className="text-sm md:text-base text-muted-foreground">
              Snapshot verified via GitHub REST API and LeetCode GraphQL API for <code className="font-code text-violet-300">harshkr0011</code> / <code className="font-code text-violet-300">Harshkr0011</code>.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* GitHub Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-white/[0.08] bg-[#0D0F16] p-6 md:p-7 space-y-6"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center">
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
                  className="inline-flex items-center gap-1.5 text-xs font-code text-violet-300 hover:text-violet-200"
                >
                  Profile <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <p className="font-headline text-3xl font-bold text-foreground">
                    <AnimatedCounter to={github.publicRepos} />
                  </p>
                  <p className="font-code text-xs text-muted-foreground mt-1">
                    Public Repositories
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <p className="font-headline text-3xl font-bold text-sky-300">
                    {github.topLanguages.length}
                  </p>
                  <p className="font-code text-xs text-muted-foreground mt-1">
                    Primary Languages
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-code text-xs text-muted-foreground uppercase">
                  Active Language Ecosystem
                </p>
                <div className="flex flex-wrap gap-2">
                  {github.topLanguages.map((lang) => (
                    <span
                      key={lang}
                      className="inline-flex items-center gap-1.5 font-code text-xs px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.07] text-slate-200"
                    >
                      <GitBranch className="w-3 h-3 text-violet-400" />
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="space-y-1.5 text-xs md:text-sm text-muted-foreground">
                {github.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="text-violet-400">›</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* LeetCode Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="rounded-2xl border border-white/[0.08] bg-[#0D0F16] p-6 md:p-7 space-y-6"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center">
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
                  className="inline-flex items-center gap-1.5 text-xs font-code text-violet-300 hover:text-violet-200"
                >
                  Profile <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <p className="font-headline text-3xl font-bold text-foreground">
                    <AnimatedCounter to={leetcode.totalSolved} />
                  </p>
                  <p className="font-code text-xs text-muted-foreground mt-1">
                    Problems Solved
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <p className="font-headline text-2xl md:text-3xl font-bold text-amber-300">
                    #{leetcode.ranking.toLocaleString()}
                  </p>
                  <p className="font-code text-xs text-muted-foreground mt-1">
                    Global Ranking
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {leetcodeBreakdown.map((tier) => {
                  const pct = Math.round((tier.count / tier.total) * 100);
                  return (
                    <div key={tier.label} className="space-y-1">
                      <div className="flex justify-between text-xs font-code">
                        <span className="text-slate-300">{tier.label}</span>
                        <span className="text-muted-foreground">{tier.count} solved</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${tier.barColor}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Curated LinkedIn Activity / Selected Posts */}
        <div id="linkedin-activity" className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-code text-xs uppercase tracking-[0.22em] text-violet-400">
                09 // LinkedIn Highlights
              </p>
              <h3 className="font-headline text-2xl md:text-3xl font-bold text-foreground">
                Selected Professional Updates & Milestones
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground">
                Curated milestones maintained in <code className="font-code text-slate-300">src/data/profile.ts</code>. Because LinkedIn blocks automated post scraping (authwall), exact post permalinks await confirmation where noted.
              </p>
            </div>
            <a
              href="https://www.linkedin.com/in/harsh-kumar-1b359b21a/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-code px-4 py-2 rounded-lg border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-foreground self-start"
            >
              <Linkedin className="w-4 h-4 text-sky-400" />
              Connect on LinkedIn
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {linkedInActivity.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.05 }}
                className="rounded-2xl border border-white/[0.08] bg-[#0D0F16] p-5 flex flex-col justify-between space-y-4 hover:border-sky-400/35 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="font-code text-[10px] border-sky-400/30 text-sky-300">
                      {post.category}
                    </Badge>
                    <span className="font-code text-[11px] text-muted-foreground">
                      {post.date}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-headline font-bold text-base text-foreground leading-snug">
                      {post.title}
                    </h4>
                    <p className="font-code text-[11px] text-violet-300 mt-1">
                      {post.organization}
                    </p>
                  </div>

                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between gap-2 text-[11px] font-code">
                  {post.verificationStatus === 'Verified' ? (
                    <span className="text-emerald-300 inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Verified
                    </span>
                  ) : (
                    <span className="text-amber-300/90 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Permalink pending
                    </span>
                  )}

                  {post.postUrl && (
                    <a
                      href={post.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-300 hover:text-sky-200 inline-flex items-center gap-1"
                    >
                      View <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ActivitySection;
