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
} from 'lucide-react';
import { personalInfo, engineeringMetrics } from '@/data/profile';
import { AIWelcome } from '@/components/ai-welcome';
import AnimatedCounter from '@/components/shared/animated-counter';

const HeroSection = () => {
  const quickMetrics = [
    { label: 'Public GitHub Repos', value: engineeringMetrics.github.publicRepos, suffix: '' },
    { label: 'LeetCode Solved', value: engineeringMetrics.leetcode.totalSolved, suffix: '+' },
    { label: 'Credly Verified Badges', value: 19, suffix: '' },
    { label: 'B.Tech Graduation', value: 2027, suffix: '', raw: true },
  ];

  return (
    <section
      id="home"
      className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Intro Column */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Status Pill */}
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-code text-muted-foreground">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-foreground font-medium">Selected by Accenture</span>
              <span className="text-white/25">·</span>
              <span>LPU B.Tech CSE ’27</span>
            </div>

            {/* Name & Role */}
            <div className="space-y-3">
              <p className="font-code text-xs md:text-sm tracking-[0.22em] uppercase text-violet-400">
                {personalInfo.name} · {personalInfo.roleHeadline}
              </p>
              <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-foreground">
                {personalInfo.heroHeadline}
              </h1>
            </div>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              {personalInfo.heroSupporting}
            </p>

            {/* Preserved AI Welcome Greeting */}
            <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] max-w-2xl">
              <Sparkles className="w-4 h-4 text-violet-400 shrink-0 mt-1" />
              <div className="text-xs md:text-sm text-slate-300 leading-relaxed">
                <AIWelcome />
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-all shadow-[0_8px_24px_rgba(124,58,237,0.3)] hover:-translate-y-0.5"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/15 text-foreground text-sm font-semibold transition-all hover:-translate-y-0.5"
              >
                <FileText className="w-4 h-4 text-violet-300" />
                View Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/10 hover:border-white/25 text-muted-foreground hover:text-foreground text-sm font-medium transition-all"
              >
                Let&apos;s Connect
              </a>
            </div>

            {/* Social Row */}
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-code text-muted-foreground">
              <a
                href="https://github.com/harshkr0011"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Github className="w-4 h-4" />
                github.com/harshkr0011
              </a>
              <span className="text-white/20">/</span>
              <a
                href="https://www.linkedin.com/in/harsh-kumar-1b359b21a/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <span className="text-white/20">/</span>
              <a
                href="https://leetcode.com/u/Harshkr0011/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Code2 className="w-4 h-4" />
                LeetCode
              </a>
              <span className="text-white/20">/</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-violet-400" />
                LPU, Punjab
              </span>
            </div>
          </motion.div>

          {/* Editorial Portrait Column */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative mx-auto max-w-md">
              {/* Subtle geometric frame offset */}
              <div className="absolute -inset-3 rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 via-transparent to-sky-500/10 pointer-events-none" />

              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#0F1118] shadow-2xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={personalInfo.photoUrl}
                    alt="Harsh Kumar — Full-Stack Developer & B.Tech CSE Student at LPU"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/20 to-transparent" />
                </div>

                {/* Editorial Caption Footer */}
                <div className="p-5 border-t border-white/10 bg-[#0D0F16]/95 backdrop-blur-md">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-headline font-bold text-base text-foreground">
                        {personalInfo.name}
                      </p>
                      <p className="font-code text-xs text-muted-foreground">
                        B.Tech CSE · Lovely Professional University
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-violet-500/15 border border-violet-400/30 text-[11px] font-code text-violet-300">
                      <Award className="w-3.5 h-3.5" />
                      Perplexity Partner
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Verified Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-white/[0.08] pt-8"
        >
          {quickMetrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-5 py-4"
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
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
