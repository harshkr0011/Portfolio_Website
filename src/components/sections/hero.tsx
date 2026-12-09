'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  FileText,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Award,
  Code2,
  Cpu,
  Layers,
  Database,
  ChevronDown,
} from 'lucide-react';
import { personalInfo, engineeringMetrics } from '@/data/profile';
import { AIWelcome } from '@/components/ai-welcome';
import AnimatedCounter from '@/components/shared/animated-counter';
import TiltGlassCard from '@/components/shared/tilt-glass-card';

const floatingTechChips = [
  { label: 'Next.js 15 & React', icon: Layers, color: 'text-sky-300', pos: '-top-5 -left-6', anim: 'animate-float-slow' },
  { label: 'Applied GenAI', icon: Cpu, color: 'text-violet-300', pos: 'top-24 -right-8', anim: 'animate-float-delayed' },
  { label: 'MongoDB · 18 Badges', icon: Database, color: 'text-emerald-300', pos: 'bottom-20 -left-9', anim: 'animate-float-delayed' },
];

const HeroSection = () => {
  const quickMetrics = [
    { label: 'Public GitHub Repos', value: engineeringMetrics.github.publicRepos, suffix: '' },
    { label: 'LeetCode Solved', value: engineeringMetrics.leetcode.totalSolved, suffix: '+' },
    { label: 'Credly Verified Badges', value: 19, suffix: '' },
    { label: 'B.Tech Graduation', value: 2027, suffix: '', raw: true },
  ];

  const headlineText = 'Building digital experiences with code, creativity and intelligence.';

  return (
    <section
      id="home"
      className="relative pt-10 pb-20 md:pt-16 md:pb-28 overflow-x-clip"
    >
      {/* Hero ambient volumetric spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-[10%] h-[360px] w-[360px] rounded-full opacity-30 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.35) 0%, rgba(56, 189, 248, 0.14) 55%, transparent 75%)',
        }}
      />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Floating Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex flex-wrap items-center gap-2.5 px-4 py-1.5 rounded-full glass-pill text-xs font-code text-muted-foreground"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-foreground font-medium">Selected by Accenture</span>
              <span className="text-white/25">·</span>
              <span>LPU B.Tech CSE ’27</span>
            </motion.div>

            {/* Name & Role */}
            <div className="space-y-3">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06 }}
                className="space-y-1.5"
              >
                <p className="font-headline text-sm sm:text-base font-bold tracking-[0.28em] uppercase bg-gradient-to-r from-violet-300 via-white to-sky-300 bg-clip-text text-transparent">
                  HARSH KUMAR
                </p>
                <p className="font-code text-xs md:text-sm tracking-wide text-violet-300/90">
                  Full-Stack Developer | AI Enthusiast | Software Engineer
                </p>
              </motion.div>

              <h1 className="font-headline text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.06] text-foreground overflow-hidden">
                <motion.span
                  initial={{ opacity: 0, y: 36 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  {headlineText}
                </motion.span>
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="text-base md:text-lg text-slate-300/90 leading-relaxed max-w-2xl"
            >
              {personalInfo.heroSupporting}
            </motion.p>

            {/* Preserved AI Welcome inside Frosted Glass Bar */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="flex items-start gap-3 px-4 py-3.5 rounded-2xl glass-tier-1 max-w-2xl"
            >
              <Sparkles className="w-4 h-4 text-violet-300 shrink-0 mt-1" />
              <div className="text-xs md:text-sm text-slate-200 leading-relaxed">
                <AIWelcome />
              </div>
            </motion.div>

            {/* Glass CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a
                href="#projects"
                data-magnetic
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-sm font-semibold border border-violet-300/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_12px_32px_rgba(124,58,237,0.4)] transition-all hover:-translate-y-0.5"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-tier-2 hover:border-white/25 text-foreground text-sm font-semibold transition-all hover:-translate-y-0.5"
              >
                <FileText className="w-4 h-4 text-violet-300" />
                View Resume
              </a>
              <a
                href="#contact"
                data-magnetic
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-pill hover:border-sky-400/40 text-slate-200 hover:text-white text-sm font-medium transition-all hover:-translate-y-0.5"
              >
                Let&apos;s Connect
              </a>
            </motion.div>

            {/* Social Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="flex flex-wrap items-center gap-4 pt-1 text-xs font-code text-muted-foreground"
            >
              <a
                href="https://github.com/harshkr0011"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                github.com/harshkr0011
              </a>
              <span className="text-white/20">/</span>
              <a
                href="https://www.linkedin.com/in/harsh-kumar-1b359b21a/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <span className="text-white/20">/</span>
              <a
                href="https://leetcode.com/u/Harshkr0011/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Code2 className="w-4 h-4" />
                LeetCode
              </a>
              <span className="text-white/20">/</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-violet-400" />
                LPU, Punjab
              </span>
            </motion.div>
          </div>

          {/* Right Layered 3D Glass Composition */}
          <motion.div
            className="lg:col-span-5 relative perspective-1400"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative mx-auto max-w-[320px] sm:max-w-[355px] preserve-3d">
              {/* Stacked physical backing glass planes */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-3xl border border-violet-400/20 bg-violet-500/[0.04] backdrop-blur-md translate-x-4 translate-y-4 -rotate-3 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-3xl border border-sky-400/15 bg-sky-500/[0.03] backdrop-blur-md -translate-x-3 translate-y-6 rotate-2 pointer-events-none"
              />

              {/* Main 3D Tilt Glass Profile Panel */}
              <TiltGlassCard
                tier="3"
                tiltStrength={9}
                cursorType="card"
                className="rounded-3xl overflow-hidden"
              >
                <div className="relative aspect-[4/4.3] w-full overflow-hidden">
                  <Image
                    src={personalInfo.photoUrl}
                    alt="Harsh Kumar — Full-Stack Developer & B.Tech CSE Student at LPU"
                    fill
                    priority
                    sizes="(max-width: 768px) 320px, 355px"
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080E] via-transparent to-white/[0.06]" />

                  {/* Inner floating glass status chip */}
                  <div className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full glass-floating text-[10px] font-code text-emerald-300 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Accenture Select
                  </div>
                </div>

                <div className="px-5 py-4 border-t border-white/15 bg-[#0A0C14]/75 backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-headline font-bold text-base text-foreground">
                        {personalInfo.name}
                      </p>
                      <p className="font-code text-[11px] text-muted-foreground">
                        B.Tech CSE · LPU ’27
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-500/20 border border-violet-400/35 text-[10px] font-code text-violet-200">
                      <Award className="w-3 h-3" />
                      Perplexity Partner
                    </span>
                  </div>
                </div>
              </TiltGlassCard>

              {/* Floating 3D Glass Tech Badges (desktop/tablet) */}
              {floatingTechChips.map((chip) => {
                const Icon = chip.icon;
                return (
                  <div
                    key={chip.label}
                    className={`hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl glass-floating text-[11px] font-code text-slate-100 absolute z-20 pointer-events-none ${chip.pos} ${chip.anim}`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${chip.color}`} />
                    <span>{chip.label}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Layered Glass Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-white/[0.08] pt-8"
        >
          {quickMetrics.map((m) => (
            <TiltGlassCard
              key={m.label}
              tier="1"
              tiltStrength={5}
              className="rounded-2xl px-5 py-4"
            >
              <div className="font-headline text-2xl md:text-3xl font-bold text-foreground">
                {m.raw ? (
                  m.value
                ) : (
                  <>
                    <AnimatedCounter to={m.value} />
                    {m.suffix}
                  </>
                )}
              </div>
              <p className="mt-1 font-code text-xs text-muted-foreground">{m.label}</p>
            </TiltGlassCard>
          ))}
        </motion.div>

        {/* Subtle Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.5 }}
          className="mt-10 flex justify-center"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1.5 text-[11px] font-code uppercase tracking-[0.24em] text-muted-foreground hover:text-violet-300 transition-colors"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="p-1.5 rounded-full glass-pill"
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
