'use client';

import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, FileCheck2, ExternalLink, ShieldCheck } from 'lucide-react';
import { accentureMilestone } from '@/data/profile';

const AccentureMilestoneSection = () => {
  return (
    <section id="accenture" className="py-16 md:py-24 editorial-section-divider">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="relative rounded-3xl border border-[#A100FF]/35 bg-gradient-to-br from-[#120C1F] via-[#0D0F16] to-[#0B0D14] p-7 md:p-12 overflow-hidden shadow-[0_24px_80px_rgba(161,0,255,0.12)]"
        >
          {/* Accent top bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A100FF] via-violet-400 to-sky-400" />

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Main Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                {/* Accenture Chevron Mark */}
                <div className="w-11 h-11 rounded-xl bg-[#A100FF]/15 border border-[#A100FF]/40 flex items-center justify-center">
                  <svg
                    viewBox="0 0 32 32"
                    className="w-6 h-6"
                    aria-label="Accenture Chevron Logo"
                  >
                    <path
                      d="M7 6L24 16L7 26V20.5L15.5 16L7 11.5V6Z"
                      fill="#A100FF"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-code text-[11px] uppercase tracking-[0.22em] text-[#D896FF]">
                    {accentureMilestone.eyebrow}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {accentureMilestone.campusContext}
                  </p>
                </div>
              </div>

              <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                {accentureMilestone.headline}
              </h2>

              <blockquote className="text-base md:text-lg text-slate-200 leading-relaxed border-l-2 border-[#A100FF] pl-5">
                &ldquo;{accentureMilestone.story}&rdquo;
              </blockquote>

              <div className="grid sm:grid-cols-2 gap-3 pt-1">
                {accentureMilestone.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
                  >
                    <p className="font-code text-[10px] uppercase tracking-wider text-muted-foreground">
                      {h.label}
                    </p>
                    <p className="font-headline font-semibold text-sm text-foreground mt-0.5">
                      {h.value}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D896FF] shrink-0 mt-0.5" />
                <span>{accentureMilestone.driveScopeNote}</span>
              </p>
            </div>

            {/* Verification & LOI Evidence Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-[#08090D]/80 p-6 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-code text-emerald-300">
                    <CheckCircle2 className="w-4 h-4" />
                    {accentureMilestone.statusLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-code text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5 text-[#D896FF]" />
                    {accentureMilestone.loiAcceptedDate}
                  </span>
                </div>

                {/* Letter of Intent Evidence Slot */}
                <div className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-6 text-center space-y-2.5">
                  <FileCheck2 className="w-8 h-8 text-[#D896FF] mx-auto opacity-85" />
                  <p className="font-headline font-semibold text-sm text-foreground">
                    Letter of Intent Verification Card
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    LOI received and accepted on <strong className="text-slate-200">3 December 2026</strong>. Redacted selection graphic awaiting upload at{' '}
                    <code className="font-code text-[11px] text-violet-300">
                      public/assets/achievements/accenture-selection.png
                    </code>
                    .
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/[0.08]">
                  <span className="font-code text-[11px] text-amber-300/90">
                    Status: {accentureMilestone.verificationStatus}
                  </span>
                  <a
                    href="https://www.linkedin.com/in/harsh-kumar-1b359b21a/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D896FF] hover:text-white transition-colors"
                  >
                    LinkedIn Profile
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AccentureMilestoneSection;
