'use client';

import { motion } from 'framer-motion';
import { Trophy, Users, Megaphone, Award, HeartHandshake, ExternalLink, Info } from 'lucide-react';
import { achievementsList } from '@/data/profile';
import { Badge } from '@/components/ui/badge';

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Career: Trophy,
  Leadership: Users,
  Community: Megaphone,
  Technical: Award,
};

const AchievementsSection = () => {
  return (
    <section id="achievements" className="py-20 md:py-28 editorial-section-divider">
      <div className="container mx-auto px-4 md:px-6 space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl space-y-3"
        >
          <p className="font-code text-xs uppercase tracking-[0.22em] text-violet-400">
            06 // Beyond Code: Leadership, Community & Impact
          </p>
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Beyond Code: Leadership, Community & Impact
          </h2>
          <p className="text-sm md:text-base text-muted-foreground">
            Milestones across campus placement, student communities, technical advocacy, and social outreach. Self-reported community metrics are clearly labeled alongside verified records.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievementsList.map((item, idx) => {
            const Icon = item.id === 'social-outreach-mentorship'
              ? HeartHandshake
              : categoryIcons[item.category] || Trophy;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
                className="rounded-2xl border border-white/[0.08] bg-[#0D0F16] p-6 flex flex-col justify-between space-y-4 hover:border-violet-400/35 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <Badge
                        variant="outline"
                        className="font-code text-[10px] border-white/15 text-slate-300"
                      >
                        {item.category}
                      </Badge>
                      <span className="font-code text-[10px] text-muted-foreground">
                        {item.date}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-headline text-lg font-bold text-foreground leading-snug">
                      {item.title}
                    </h3>
                    <p className="font-code text-xs text-violet-300 mt-1">
                      {item.organization}
                    </p>
                  </div>

                  {item.metric && (
                    <div className="rounded-lg bg-white/[0.03] border border-white/[0.07] px-3.5 py-2.5">
                      <p className="font-headline font-bold text-sm text-sky-300">
                        {item.metric}
                      </p>
                      {item.metricNote && (
                        <p className="text-[11px] text-amber-300/90 mt-1 flex items-start gap-1.5">
                          <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span>{item.metricNote}</span>
                        </p>
                      )}
                    </div>
                  )}

                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                    {item.summary}
                  </p>

                  <ul className="space-y-1.5">
                    {item.highlights.map((h) => (
                      <li key={h} className="text-xs text-slate-300 flex items-start gap-2">
                        <span className="text-violet-400 mt-0.5">›</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between gap-2 text-[11px] font-code">
                  <span
                    className={
                      item.verificationStatus === 'Verified'
                        ? 'text-emerald-300'
                        : 'text-amber-300/90'
                    }
                  >
                    {item.verificationStatus}
                  </span>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-violet-300 hover:text-violet-200 inline-flex items-center gap-1"
                    >
                      Verify <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
