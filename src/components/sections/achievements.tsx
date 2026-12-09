'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Megaphone, HeartHandshake, ExternalLink, Info } from 'lucide-react';
import { achievementsList } from '@/data/profile';
import { Badge } from '@/components/ui/badge';
import StackedCards from '@/components/shared/stacked-cards';

const AchievementsSection = () => {
  const achievementItems = useMemo(
    () => achievementsList.map((item) => ({ id: item.id, data: item })),
    []
  );

  return (
    <section id="achievements" className="py-16 md:py-24 editorial-section-divider">
      <div className="container mx-auto px-4 md:px-6 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl space-y-2"
        >
          <p className="font-code text-xs uppercase tracking-[0.22em] text-violet-400">
            06 // Beyond Code
          </p>
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Community & Social Impact
          </h2>
          <p className="text-sm text-muted-foreground">
            Student community building and social outreach beyond engineering roles.
          </p>
        </motion.div>

        <StackedCards
          items={achievementItems}
          variant="cascade"
          columns={2}
          tier="2"
          renderCard={(item) => {
            const Icon = item.id === 'social-outreach-mentorship' ? HeartHandshake : Megaphone;

            return (
              <div className="p-6 flex flex-col justify-between space-y-4 h-full">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-400/35 flex items-center justify-center text-violet-300 shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-headline text-lg font-bold text-foreground leading-snug">
                          {item.title}
                        </h3>
                        <p className="font-code text-xs text-violet-300">{item.organization}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="font-code text-[10px] border-white/20 glass-pill shrink-0">
                      {item.date}
                    </Badge>
                  </div>

                  {item.metric && (
                    <div className="rounded-xl glass-tier-1 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-headline font-bold text-sm text-sky-300">
                        {item.metric}
                      </span>
                      {item.metricNote && (
                        <span className="text-[11px] text-amber-300/90 inline-flex items-center gap-1">
                          <Info className="w-3 h-3" />
                          {item.metricNote}
                        </span>
                      )}
                    </div>
                  )}

                  <p className="text-xs md:text-sm text-slate-300/90 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-code">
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
                      className="text-sky-300 hover:text-sky-200 inline-flex items-center gap-1"
                    >
                      LinkedIn <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            );
          }}
        />
      </div>
    </section>
  );
};

export default AchievementsSection;
