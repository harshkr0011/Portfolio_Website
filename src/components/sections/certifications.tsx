'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  ExternalLink,
  ZoomIn,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import {
  certificationsList,
  credlyMongoBadges,
  type CertificationCategory,
  type CertificationItem,
} from '@/data/profile';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

const filterCategories: ('All' | CertificationCategory)[] = [
  'All',
  'Database',
  'Artificial Intelligence',
  'Web Development',
  'Software Engineering',
  'Cloud & Networking',
  'Other',
];

const Certifications = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | CertificationCategory>('All');
  const [showAllCreds, setShowAllCreds] = useState(false);
  const [showMongoBadges, setShowMongoBadges] = useState(false);
  const [lightboxCert, setLightboxCert] = useState<CertificationItem | null>(null);

  const filteredCerts = useMemo(() => {
    if (activeCategory === 'All') return certificationsList;
    return certificationsList.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const visibleCerts = showAllCreds ? filteredCerts : filteredCerts.slice(0, 6);

  return (
    <section id="certifications" className="py-20 md:py-28 editorial-section-divider">
      <div className="container mx-auto px-4 md:px-6 space-y-12">
        {/* Header + Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-code text-xs uppercase tracking-[0.22em] text-violet-400">
                05 // Licenses & Certifications
              </p>
              <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                Verified Credentials & Technical Training
              </h2>
              <p className="text-sm md:text-base text-muted-foreground">
                Includes 19 verified Credly badges across MongoDB & IBM, freeCodeCamp, Google, Forage, and academic coursework listed on my resume.
              </p>
            </div>
            <a
              href="https://www.credly.com/users/harsh-kumar.c66093ec"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-code px-4 py-2 rounded-lg border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-foreground self-start"
            >
              <Award className="w-4 h-4 text-violet-400" />
              Verify on Credly
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex flex-wrap gap-2">
            {filterCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setShowAllCreds(false);
                }}
                className={cn(
                  'px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-all',
                  activeCategory === cat
                    ? 'bg-violet-600/20 border-violet-400/50 text-violet-200'
                    : 'bg-white/[0.03] border-white/[0.08] text-muted-foreground hover:text-foreground'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleCerts.map((cert, idx) => (
              <motion.article
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, delay: (idx % 3) * 0.05 }}
                className="group rounded-2xl border border-white/[0.08] bg-[#0D0F16] overflow-hidden flex flex-col hover:border-violet-400/40 transition-colors"
              >
                {/* Certificate Image or Issuer Placeholder */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0C12] border-b border-white/[0.07]">
                  {cert.image ? (
                    <>
                      <Image
                        src={cert.image}
                        alt={`${cert.name} certificate`}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <button
                        type="button"
                        onClick={() => setLightboxCert(cert)}
                        className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-xs font-semibold text-white"
                        aria-label={`Inspect ${cert.name} certificate`}
                      >
                        <ZoomIn className="w-4 h-4 text-violet-300" />
                        View Certificate
                      </button>
                    </>
                  ) : (
                    <div className="h-full w-full p-5 flex flex-col justify-between bg-gradient-to-br from-white/[0.03] to-transparent">
                      <div className="flex items-center justify-between">
                        <span className="font-code text-[11px] uppercase tracking-wider text-violet-300 px-2.5 py-0.5 rounded bg-violet-500/15 border border-violet-500/30">
                          {cert.category}
                        </span>
                        <Award className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-headline font-bold text-base text-foreground line-clamp-2">
                          {cert.issuer}
                        </p>
                        <p className="font-code text-[11px] text-amber-300/80 mt-1 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Certificate image awaiting upload
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-5 flex flex-col flex-grow space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-code text-[10px] uppercase tracking-wider text-muted-foreground">
                      {cert.issuer}
                    </span>
                    {cert.verificationStatus === 'Verified' ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-code text-emerald-300 shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                        Verified
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-code text-amber-300/90 shrink-0">
                        Resume Verified
                      </span>
                    )}
                  </div>

                  <h3 className="font-headline text-lg font-bold text-foreground leading-snug">
                    {cert.name}
                  </h3>

                  {cert.description && (
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                      {cert.description}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cert.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="font-code text-[10px] px-2 py-0.5 rounded bg-white/[0.05] text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 mt-auto border-t border-white/[0.07] space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-code text-muted-foreground">
                      <span>Issued: {cert.issued}</span>
                      {cert.credentialId && (
                        <span className="truncate max-w-[130px]" title={cert.credentialId}>
                          ID: {cert.credentialId}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      {cert.image && (
                        <button
                          type="button"
                          onClick={() => setLightboxCert(cert)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground bg-white/[0.05] hover:bg-white/[0.1] px-3 py-1.5 rounded-lg border border-white/10 transition-colors"
                        >
                          <ZoomIn className="w-3.5 h-3.5 text-violet-300" />
                          View Certificate
                        </button>
                      )}
                      {cert.link && (
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-violet-300 hover:text-violet-200 ml-auto"
                        >
                          Verify Credential
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Actions: Show All Certs + Expand 18 MongoDB Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {filteredCerts.length > 6 && (
            <button
              type="button"
              onClick={() => setShowAllCreds((v) => !v)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/15 text-xs font-semibold text-foreground transition-colors"
            >
              {showAllCreds ? 'Show Fewer Certifications' : `View All ${filteredCerts.length} Certifications`}
              {showAllCreds ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowMongoBadges((v) => !v)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600/20 hover:bg-violet-600/30 border border-violet-400/40 text-xs font-semibold text-violet-200 transition-colors"
          >
            {showMongoBadges
              ? 'Hide 18 MongoDB Credly Badges'
              : 'Inspect All 18 MongoDB Credly Badges'}
            {showMongoBadges ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {/* Expandable 18 Verified MongoDB Credly Badges Drawer */}
        <AnimatePresence>
          {showMongoBadges && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="rounded-2xl border border-white/10 bg-[#0B0D14] p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/[0.07]">
                  <div>
                    <h3 className="font-headline text-lg font-bold text-foreground">
                      MongoDB University · 18 Verified Credly Skill Badges
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Retrieved directly from Credly public profile (Jun 28–29, 2025).
                    </p>
                  </div>
                  <a
                    href="https://www.credly.com/users/harsh-kumar.c66093ec"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-code text-violet-300 hover:underline inline-flex items-center gap-1"
                  >
                    Credly Profile <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {credlyMongoBadges.map((badge) => (
                    <a
                      key={badge.id}
                      href={badge.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:border-violet-400/40 transition-colors group"
                    >
                      <Image
                        src={badge.imageUrl}
                        alt={badge.name}
                        width={44}
                        height={44}
                        className="rounded-md shrink-0 bg-white/5"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-foreground group-hover:text-violet-300 line-clamp-2">
                          {badge.name}
                        </p>
                        <p className="font-code text-[10px] text-muted-foreground mt-0.5">
                          {badge.issued}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Lightbox Modal for Readable Certificate Inspection */}
      <Dialog open={Boolean(lightboxCert)} onOpenChange={(open) => !open && setLightboxCert(null)}>
        <DialogContent className="max-w-4xl bg-[#0D0F16] border-white/15 text-foreground">
          {lightboxCert && (
            <>
              <DialogHeader>
                <DialogTitle className="font-headline text-xl">{lightboxCert.name}</DialogTitle>
                <DialogDescription className="text-xs font-code text-muted-foreground">
                  {lightboxCert.issuer} · Issued {lightboxCert.issued}
                  {lightboxCert.credentialId ? ` · ID: ${lightboxCert.credentialId}` : ''}
                </DialogDescription>
              </DialogHeader>
              {lightboxCert.image && (
                <div className="relative w-full aspect-[16/11] rounded-xl overflow-hidden border border-white/10 bg-black/40">
                  <Image
                    src={lightboxCert.image}
                    alt={lightboxCert.name}
                    fill
                    className="object-contain p-2"
                  />
                </div>
              )}
              <div className="flex items-center justify-between pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {lightboxCert.skills.map((s) => (
                    <span key={s} className="font-code text-[11px] px-2 py-0.5 rounded bg-white/[0.05] text-slate-300">
                      {s}
                    </span>
                  ))}
                </div>
                {lightboxCert.link && (
                  <a
                    href={lightboxCert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shrink-0"
                  >
                    Verify Online
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Certifications;
