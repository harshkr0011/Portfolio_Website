'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ExternalLink } from 'lucide-react';
import { experienceList } from '@/data/profile';
import TiltGlassCard from '@/components/shared/tilt-glass-card';

const ExperienceSection = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="py-20 md:py-28 editorial-section-divider">
      <div className="container mx-auto px-4 md:px-6 space-y-12">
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
            className="inline-flex items-center gap-1.5 text-xs font-code px-3.5 py-2 rounded-xl glass-pill text-sky-300 hover:text-white transition-colors self-start"
          >
            Full History on LinkedIn <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        {/* Interactive 3D Timeline */}
        <div ref={timelineRef} className="relative pl-8 sm:pl-12 md:pl-0">
          {/* Static background rail */}
          <div
            aria-hidden="true"
            className="absolute left-3.5 sm:left-5 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-[2px] bg-white/[0.08] rounded-full"
          />
          {/* Scroll-driven illuminated connecting beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute left-3.5 sm:left-5 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-violet-400 via-sky-400 to-violet-500 shadow-[0_0_16px_rgba(139,92,246,0.65)]"
          />

          <div className="space-y-8 md:space-y-10 perspective-1400">
            {experienceList.map((item, idx) => {
              const isLeft = idx % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="relative md:grid md:grid-cols-12 md:gap-8 items-center"
                >
                  {/* Floating Glass Timeline Node */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[29px] sm:-left-[35px] md:left-1/2 md:-translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 z-20"
                  >
                    <div
                      className="w-8 h-8 rounded-full glass-floating flex items-center justify-center font-headline font-bold text-[10px] shadow-[0_0_24px_rgba(139,92,246,0.35)]"
                      style={{
                        color: item.accentColor,
                        borderColor: `${item.accentColor}66`,
                      }}
                    >
                      {item.logoText}
                    </div>
                  </div>

                  {/* Card Slot (alternating sides on desktop, stacked backing layer) */}
                  <div
                    className={
                      isLeft
                        ? 'md:col-span-5 md:col-start-1'
                        : 'md:col-span-5 md:col-start-8'
                    }
                  >
                    <div className="relative group">
                      {/* Stacked physical glass shadow layer */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-2xl border border-white/[0.06] bg-white/[0.02] translate-x-2 translate-y-2.5 scale-[0.985] transition-transform duration-300 group-hover:translate-x-3 group-hover:translate-y-3.5"
                      />

                      <TiltGlassCard
                        tier="2"
                        tiltStrength={6}
                        className="p-5 md:p-6 flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div
                                className="w-10 h-10 rounded-xl glass-pill flex items-center justify-center font-headline font-bold text-xs shrink-0"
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
                            <span className="font-code text-[10px] px-2.5 py-0.5 rounded-full glass-pill text-slate-200 shrink-0">
                              {item.employmentType}
                            </span>
                          </div>

                          <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                            {item.description}
                          </p>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {item.skills.map((skill) => (
                              <span
                                key={skill}
                                className="font-code text-[10px] px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.07] text-slate-300"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-3 font-code text-[11px] text-muted-foreground">
                            <span className="inline-flex items-center gap-1 text-slate-200">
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
                      </TiltGlassCard>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
