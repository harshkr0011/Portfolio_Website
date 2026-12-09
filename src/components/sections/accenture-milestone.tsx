'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, ExternalLink } from 'lucide-react';
import { accentureMilestone } from '@/data/profile';
import TiltGlassCard from '@/components/shared/tilt-glass-card';

const AccentureMilestoneSection = () => {
  return (
    <section id="accenture" className="py-16 md:py-24 editorial-section-divider">
      <div className="container mx-auto px-4 md:px-6 perspective-1400">
        <motion.div
          initial={{ opacity: 0, y: 28, rotateX: 5 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Stacked Physical Glass Backing Layers */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl border border-[#A100FF]/20 bg-[#A100FF]/[0.04] translate-x-2.5 translate-y-3 scale-[0.985]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl border border-sky-400/10 bg-sky-500/[0.02] -translate-x-2 translate-y-5 scale-[0.97]"
          />

          <TiltGlassCard
            tier="accent"
            tiltStrength={4.5}
            className="rounded-3xl p-6 md:p-10 overflow-hidden"
          >
            {/* Top precision accent rim */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#A100FF] via-violet-300 to-sky-400" />

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Milestone Details */}
              <div className="lg:col-span-6 space-y-5">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-[#A100FF]/20 border border-[#D896FF]/40 backdrop-blur-md flex items-center justify-center shrink-0 shadow-[0_0_24px_rgba(161,0,255,0.3)]">
                    <svg viewBox="0 0 32 32" className="w-5 h-5" aria-label="Accenture Logo">
                      <path d="M7 6L24 16L7 26V20.5L15.5 16L7 11.5V6Z" fill="#D896FF" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-code text-[11px] uppercase tracking-[0.2em] text-[#E5B8FF]">
                      {accentureMilestone.eyebrow}
                    </p>
                    <p className="text-xs text-slate-300/80">
                      {accentureMilestone.campusContext}
                    </p>
                  </div>
                </div>

                <h2 className="font-headline text-2xl md:text-4xl font-bold tracking-tight text-foreground">
                  {accentureMilestone.headline}
                </h2>

                <p className="text-sm md:text-base text-slate-200/90 leading-relaxed border-l-2 border-[#C084FC] pl-4">
                  {accentureMilestone.story}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-xs font-code text-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {accentureMilestone.statusLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass-pill text-xs font-code text-slate-100">
                    <Calendar className="w-3.5 h-3.5 text-[#D896FF]" />
                    {accentureMilestone.loiAcceptedDate}
                  </span>
                  <a
                    href={accentureMilestone.linkedinPostUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#A100FF]/20 hover:bg-[#A100FF]/35 border border-[#C084FC]/45 text-xs font-code text-[#E5B8FF] hover:text-white transition-colors"
                  >
                    LinkedIn <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <p className="text-[11px] text-slate-300/70">
                  {accentureMilestone.driveScopeNote}
                </p>
              </div>

              {/* Right Layered Evidence Glass Frame */}
              <div className="lg:col-span-6 relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl border border-white/15 bg-white/[0.04] translate-x-2.5 translate-y-2.5"
                />
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/20 bg-[#090A10] shadow-2xl">
                  <Image
                    src={accentureMilestone.evidenceImage}
                    alt="Selected by Accenture — Campus Placement Milestone (3 December 2026)"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </TiltGlassCard>
        </motion.div>
      </div>
    </section>
  );
};

export default AccentureMilestoneSection;
