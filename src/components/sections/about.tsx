'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Server, Database, Cpu, GraduationCap, MapPin, Globe } from 'lucide-react';
import { personalInfo, skillCategories } from '@/data/profile';
import TiltGlassCard from '@/components/shared/tilt-glass-card';
import { cn } from '@/lib/utils';

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  frontend: Layers,
  backend: Server,
  databases: Database,
  'ai-languages': Cpu,
};

const AboutSection = () => {
  const [activeCategory, setActiveCategory] = useState<string>(skillCategories[0].id);

  const currentCategory =
    skillCategories.find((c) => c.id === activeCategory) || skillCategories[0];

  return (
    <section id="about" className="py-20 md:py-28 editorial-section-divider">
      <div className="container mx-auto px-4 md:px-6 space-y-20">
        {/* Professional Overview */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <motion.div
            className="lg:col-span-5 space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-code text-xs uppercase tracking-[0.22em] text-violet-400">
              01 // Profile Overview
            </p>
            <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Engineering reliable products from UI to database.
            </h2>
            <div className="flex flex-wrap gap-2 pt-2">
              {personalInfo.languages.map((lang) => (
                <span
                  key={lang.name}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-pill text-xs font-code text-slate-200"
                >
                  <Globe className="w-3 h-3 text-violet-400" />
                  {lang.name} · {lang.proficiency}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="text-base md:text-lg text-slate-300 leading-relaxed">
              {personalInfo.aboutNarrative}
            </p>
            <div className="grid sm:grid-cols-3 gap-4 pt-2 perspective-1000">
              <TiltGlassCard tier="2" tiltStrength={6} className="p-4 rounded-2xl">
                <GraduationCap className="w-5 h-5 text-violet-400 mb-2.5" />
                <p className="font-headline font-semibold text-sm text-foreground">
                  B.Tech CSE (2023–2027)
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Lovely Professional University
                </p>
              </TiltGlassCard>

              <TiltGlassCard tier="2" tiltStrength={6} className="p-4 rounded-2xl">
                <MapPin className="w-5 h-5 text-sky-400 mb-2.5" />
                <p className="font-headline font-semibold text-sm text-foreground">
                  Jalandhar & Noida
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Open to Software Engineering Roles
                </p>
              </TiltGlassCard>

              <TiltGlassCard tier="2" tiltStrength={6} className="p-4 rounded-2xl">
                <Cpu className="w-5 h-5 text-emerald-400 mb-2.5" />
                <p className="font-headline font-semibold text-sm text-foreground">
                  MERN + Django + AI
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Full-Stack & GenAI Workflows
                </p>
              </TiltGlassCard>
            </div>
          </motion.div>
        </div>

        {/* Technical Skills Matrix with Stacked Glass Layers */}
        <motion.div
          id="skills"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-code text-xs uppercase tracking-[0.22em] text-violet-400">
                02 // Technical Stack
              </p>
              <h3 className="font-headline text-2xl md:text-3xl font-bold text-foreground mt-2">
                Core Technologies & Engineering Capabilities
              </h3>
            </div>
            <div className="flex flex-wrap gap-2 p-1 rounded-xl glass-tier-1">
              {skillCategories.map((cat) => {
                const Icon = categoryIcons[cat.id] || Layers;
                const active = cat.id === activeCategory;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={cn(
                      'relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors',
                      active ? 'text-white' : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="skillCategoryPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-lg bg-violet-500/25 border border-violet-400/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                      />
                    )}
                    <Icon className="relative z-10 w-3.5 h-3.5" />
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stacked backing frame behind active Skills Matrix */}
          <div className="relative perspective-1400">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl border border-white/[0.05] bg-white/[0.015] translate-x-2.5 translate-y-3 scale-[0.985]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl border border-white/[0.03] bg-white/[0.01] translate-x-5 translate-y-6 scale-[0.97]"
            />

            <TiltGlassCard tier="3" tiltStrength={3.5} hoverLift={false} className="rounded-3xl p-6 md:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 mb-6 border-b border-white/[0.08]">
                <h4 className="font-headline text-lg font-semibold text-foreground">
                  {currentCategory.label}
                </h4>
                <p className="text-xs md:text-sm text-muted-foreground">
                  {currentCategory.description}
                </p>
              </div>

              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {currentCategory.skills.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.28, delay: idx * 0.035 }}
                    whileHover={{ y: -4, scale: 1.02 }}
                    className="group relative rounded-xl glass-tier-1 hover:border-violet-400/45 px-4 py-3.5 transition-all"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-headline font-semibold text-sm text-foreground group-hover:text-violet-200 transition-colors">
                        {skill.name}
                      </span>
                      <span className="font-code text-[10px] px-2 py-0.5 rounded-md bg-white/[0.07] border border-white/[0.08] text-slate-300 shrink-0">
                        {skill.level}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </TiltGlassCard>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
