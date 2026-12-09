'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import { experienceList } from '@/data/profile';

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 md:py-28 editorial-section-divider">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-14 space-y-3"
        >
          <p className="font-code text-xs uppercase tracking-[0.22em] text-violet-400">
            04 // Professional Experience & Leadership
          </p>
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Internships, Campus Partnerships & Student Leadership
          </h2>
          <p className="text-sm md:text-base text-muted-foreground">
            Hands-on software engineering, beta product testing, AI evangelism, and leading student organizations at Lovely Professional University.
          </p>
        </motion.div>

        {/* Premium Vertical Professional Timeline */}
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-5 md:left-7 top-2 bottom-2 w-px bg-gradient-to-b from-violet-500/60 via-white/15 to-transparent" />

          <div className="space-y-8">
            {experienceList.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative pl-14 md:pl-20"
              >
                {/* Organization Monogram Node */}
                <div
                  className="absolute left-0 md:left-2 top-5 w-10 h-10 rounded-xl border border-white/15 bg-[#0D0F16] flex items-center justify-center font-headline font-bold text-xs shadow-lg"
                  style={{
                    color: item.accentColor,
                    boxShadow: `0 0 0 4px #08090D`,
                  }}
                >
                  {item.logoText}
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#0D0F16]/90 p-6 md:p-7 hover:border-white/20 transition-colors space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-headline text-xl font-bold text-foreground">
                          {item.title}
                        </h3>
                        <span className="font-code text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-muted-foreground">
                          {item.employmentType}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-violet-300 mt-1 flex items-center gap-2">
                        <Briefcase className="w-3.5 h-3.5" />
                        {item.company}
                      </p>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1 font-code text-xs text-muted-foreground shrink-0">
                      <span className="inline-flex items-center gap-1.5 text-slate-200">
                        <Calendar className="w-3.5 h-3.5 text-violet-400" />
                        {item.year}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  {item.responsibilities.length > 0 && (
                    <ul className="space-y-2 pt-1">
                      {item.responsibilities.map((resp) => (
                        <li
                          key={resp}
                          className="flex items-start gap-2.5 text-xs md:text-sm text-muted-foreground"
                        >
                          <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.achievements.length > 0 && (
                    <div className="rounded-lg bg-white/[0.025] border border-white/[0.06] px-4 py-3 flex items-start gap-2.5 text-xs text-slate-300">
                      <Sparkles className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{item.achievements[0]}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="font-code text-[11px] px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
