'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ExternalLink } from 'lucide-react';
import { experienceList } from '@/data/profile';

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-16 md:py-24 editorial-section-divider">
      <div className="container mx-auto px-4 md:px-6 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="font-code text-xs uppercase tracking-[0.22em] text-violet-400">
              04 // Experience & Leadership
            </p>
            <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Internships, Campus Partners & Student Leadership
            </h2>
          </div>
          <a
            href="https://www.linkedin.com/in/harsh-kumar-1b359b21a/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-code text-sky-300 hover:text-sky-200 transition-colors self-start"
          >
            Full History on LinkedIn <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {experienceList.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-2xl border border-white/[0.08] bg-[#0D0F16]/90 p-5 md:p-6 hover:border-violet-400/40 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-lg border border-white/15 bg-[#08090D] flex items-center justify-center font-headline font-bold text-xs shrink-0"
                      style={{ color: item.accentColor }}
                    >
                      {item.logoText}
                    </div>
                    <div>
                      <h3 className="font-headline text-base md:text-lg font-bold text-foreground leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs font-medium text-violet-300 flex items-center gap-1.5 mt-0.5">
                        <Briefcase className="w-3 h-3" />
                        {item.company}
                      </p>
                    </div>
                  </div>
                  <span className="font-code text-[10px] px-2 py-0.5 rounded bg-white/[0.05] border border-white/10 text-muted-foreground shrink-0">
                    {item.employmentType}
                  </span>
                </div>

                <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-3 font-code text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1 text-slate-300">
                    <Calendar className="w-3 h-3 text-violet-400" />
                    {item.year}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {item.location}
                  </span>
                </div>

                <a
                  href={item.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-code text-sky-300 hover:text-sky-200"
                >
                  LinkedIn <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
