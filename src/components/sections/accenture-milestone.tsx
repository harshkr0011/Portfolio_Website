'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, ExternalLink } from 'lucide-react';
import { accentureMilestone } from '@/data/profile';

const AccentureMilestoneSection = () => {
  return (
    <section id="accenture" className="py-14 md:py-20 editorial-section-divider">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl border border-[#A100FF]/35 bg-gradient-to-br from-[#120C1F] via-[#0D0F16] to-[#0B0D14] p-6 md:p-9 overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A100FF] via-violet-400 to-sky-400" />

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Concise Left Column */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#A100FF]/15 border border-[#A100FF]/40 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 32 32" className="w-5 h-5" aria-label="Accenture Logo">
                    <path d="M7 6L24 16L7 26V20.5L15.5 16L7 11.5V6Z" fill="#A100FF" />
                  </svg>
                </div>
                <div>
                  <p className="font-code text-[11px] uppercase tracking-[0.2em] text-[#D896FF]">
                    {accentureMilestone.eyebrow}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {accentureMilestone.campusContext}
                  </p>
                </div>
              </div>

              <h2 className="font-headline text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                {accentureMilestone.headline}
              </h2>

              <p className="text-sm md:text-base text-slate-300 leading-relaxed border-l-2 border-[#A100FF] pl-4">
                {accentureMilestone.story}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-code text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {accentureMilestone.statusLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-code text-slate-200">
                  <Calendar className="w-3.5 h-3.5 text-[#D896FF]" />
                  {accentureMilestone.loiAcceptedDate}
                </span>
                <a
                  href={accentureMilestone.linkedinPostUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#A100FF]/15 border border-[#A100FF]/40 text-xs font-code text-[#D896FF] hover:text-white transition-colors"
                >
                  LinkedIn <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <p className="text-[11px] text-muted-foreground">
                {accentureMilestone.driveScopeNote}
              </p>
            </div>

            {/* Attached Milestone PNG */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/15 bg-[#090A10] shadow-2xl">
                <Image
                  src={accentureMilestone.evidenceImage}
                  alt="Selected by Accenture — Campus Placement Milestone (3 December 2026)"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AccentureMilestoneSection;
