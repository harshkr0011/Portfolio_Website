'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  ArrowUpRight,
  Layers,
  CheckCircle2,
  PlayCircle,
  Cpu,
  LayoutGrid,
  GalleryHorizontalEnd,
} from 'lucide-react';
import { projectsList, type ProjectItem, type ProjectCategory } from '@/data/profile';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import StackedCards from '@/components/shared/stacked-cards';
import TiltGlassCard from '@/components/shared/tilt-glass-card';
import { cn } from '@/lib/utils';

const categories: ('All' | ProjectCategory)[] = [
  'All',
  'Full-Stack',
  'AI & Automation',
  'Systems & Backend',
  'Frontend',
];

const ProjectPreviewSurface = ({
  project,
  elevated = false,
}: {
  project: ProjectItem;
  elevated?: boolean;
}) => {
  if (project.image) {
    return (
      <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#090B12] border-b border-white/[0.08]">
        <Image
          src={project.image}
          alt={`${project.title} application preview`}
          fill
          sizes="(max-width: 768px) 100vw, 600px"
          className={cn(
            'object-cover object-top transition-transform duration-700 ease-out',
            elevated ? 'group-hover:scale-[1.07]' : 'group-hover:scale-[1.05]'
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C14] via-transparent to-white/[0.04] opacity-70" />
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full glass-floating text-[10px] font-code text-violet-200">
          {project.category}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[16/9] overflow-hidden bg-gradient-to-br from-[#0F1220] via-[#0B0D14] to-[#08090F] border-b border-white/[0.08] p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="font-code text-[11px] uppercase tracking-wider text-violet-200 px-2.5 py-0.5 rounded-full glass-pill">
          {project.category}
        </span>
        <span className="font-code text-[11px] text-emerald-300/90 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
          {project.status}
        </span>
      </div>
      <div className="space-y-2 my-auto transition-transform duration-500 group-hover:translate-x-1">
        <div className="flex items-center gap-2 text-xs font-code text-sky-300">
          <Cpu className="w-3.5 h-3.5" />
          <span>System Architecture</span>
        </div>
        <p className="font-code text-xs text-slate-300 leading-relaxed line-clamp-2">
          {project.details.architecture}
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {project.techStack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="font-code text-[10px] px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.08] text-slate-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [flagshipMode, setFlagshipMode] = useState<'cascade' | 'deck'>('cascade');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const flagshipProjects = useMemo(
    () =>
      projectsList
        .filter((p) => typeof p.featuredRank === 'number')
        .sort((a, b) => (a.featuredRank || 99) - (b.featuredRank || 99)),
    []
  );

  const catalogProjects = useMemo(() => {
    const nonFlagship = projectsList.filter((p) => typeof p.featuredRank !== 'number');
    if (activeCategory === 'All') return nonFlagship;
    return nonFlagship.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const flagshipItems = useMemo(
    () => flagshipProjects.map((p) => ({ id: p.slug, data: p })),
    [flagshipProjects]
  );

  return (
    <section id="projects" className="py-20 md:py-28 editorial-section-divider">
      <div className="container mx-auto px-4 md:px-6 space-y-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="space-y-3 max-w-2xl">
            <p className="font-code text-xs uppercase tracking-[0.22em] text-violet-400">
              03 // Featured Engineering Work
            </p>
            <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Production systems & AI-powered platforms.
            </h2>
            <p className="text-sm md:text-base text-muted-foreground">
              Every project below was audited directly against its source repository on GitHub—highlighting real architecture, problem-solving, and live deployments.
            </p>
          </div>
          <a
            href="https://github.com/harshkr0011?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            className="inline-flex items-center gap-2 text-xs font-code px-4 py-2.5 rounded-xl glass-tier-2 hover:border-violet-400/45 text-foreground transition-all self-start"
          >
            <Github className="w-4 h-4" />
            All 30 GitHub Repositories
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        {/* Flagship 3 Projects — 3D Stacked Glass Cards */}
        <div className="space-y-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-code uppercase tracking-widest text-muted-foreground">
              <Layers className="w-3.5 h-3.5 text-violet-400" />
              Flagship 3D Case Studies
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-xl glass-tier-1">
              <button
                type="button"
                onClick={() => setFlagshipMode('cascade')}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-code transition-colors',
                  flagshipMode === 'cascade'
                    ? 'bg-violet-500/25 text-white border border-violet-400/40'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                3D Stack Grid
              </button>
              <button
                type="button"
                onClick={() => setFlagshipMode('deck')}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-code transition-colors',
                  flagshipMode === 'deck'
                    ? 'bg-violet-500/25 text-white border border-violet-400/40'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <GalleryHorizontalEnd className="w-3.5 h-3.5" />
                Interactive Deck
              </button>
            </div>
          </div>

          <StackedCards
            items={flagshipItems}
            variant={flagshipMode}
            columns={3}
            tier="3"
            cursorType="project"
            cursorLabel="Inspect"
            renderCard={(project, idx) => (
              <div className="flex flex-col h-full">
                <ProjectPreviewSurface project={project} elevated />

                <div className="p-6 flex flex-col flex-grow space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-code text-[11px] text-violet-300 uppercase tracking-wider">
                        0{idx + 1} · {project.subtitle}
                      </p>
                      <h3 className="font-headline text-xl font-bold text-foreground mt-1">
                        {project.title}
                      </h3>
                    </div>
                    <Badge
                      variant="outline"
                      className="border-emerald-500/35 bg-emerald-500/15 text-emerald-300 text-[10px] font-code shrink-0"
                    >
                      {project.status}
                    </Badge>
                  </div>

                  <p className="text-sm text-slate-300/90 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="rounded-xl glass-tier-1 p-3.5 text-xs text-slate-300">
                    <span className="font-code text-sky-400 block mb-1">Problem Solved:</span>
                    {project.details.problem}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-code text-[11px] px-2.5 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.08] text-slate-200 transition-colors group-hover:border-violet-400/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 mt-auto border-t border-white/[0.09] flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="flex-1 min-w-[150px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600/90 to-indigo-600/90 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-semibold border border-violet-300/30 shadow-[0_8px_20px_rgba(124,58,237,0.28)] transition-all whitespace-nowrap"
                    >
                      Architecture &amp; Details
                    </button>
                    <div className="flex items-center gap-2 shrink-0">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl glass-pill hover:border-sky-400/50 text-xs font-medium text-foreground transition-colors"
                          aria-label={`Live demo for ${project.title}`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Live
                        </a>
                      )}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl glass-pill hover:border-white/30 text-xs font-medium text-foreground transition-colors"
                        aria-label={`GitHub repository for ${project.title}`}
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          />
        </div>

        {/* Complete Project Catalog with Category Filters */}
        <div className="space-y-6 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="font-headline text-2xl font-bold text-foreground">
              More Engineering Projects
            </h3>
            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl glass-tier-1">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      'relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors',
                      active ? 'text-white' : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="projectFilterPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-violet-500/25 border border-violet-400/45"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000">
            <AnimatePresence mode="popLayout">
              {catalogProjects.map((project) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                >
                  <TiltGlassCard
                    tier="2"
                    tiltStrength={6}
                    cursorType="project"
                    cursorLabel="Inspect"
                    className="h-full overflow-hidden flex flex-col group"
                  >
                    <div className="flex flex-col h-full">
                      <ProjectPreviewSurface project={project} />
                      <div className="p-5 flex flex-col flex-grow space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="font-code text-[10px] uppercase tracking-wider text-violet-300">
                              {project.category}
                            </span>
                            <h4 className="font-headline text-lg font-bold text-foreground">
                              {project.title}
                            </h4>
                          </div>
                          <span className="font-code text-[10px] text-muted-foreground shrink-0">
                            {project.date.slice(0, 7)}
                          </span>
                        </div>

                        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed flex-grow">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="font-code text-[10px] px-2 py-0.5 rounded bg-white/[0.06] border border-white/[0.06] text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="text-xs font-semibold text-violet-300 hover:text-violet-200 inline-flex items-center gap-1"
                          >
                            Quick Inspect
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>

                          <div className="flex items-center gap-2">
                            <Link
                              href={`/projects/${project.slug}`}
                              className="text-[11px] font-code text-muted-foreground hover:text-foreground"
                            >
                              Full Page
                            </Link>
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg glass-pill hover:border-sky-400/50 text-foreground"
                                aria-label={`Live demo for ${project.title}`}
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded-lg glass-pill hover:border-white/30 text-foreground"
                              aria-label={`Source code for ${project.title}`}
                            >
                              <Github className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TiltGlassCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Interactive Glass Case Study Modal */}
      <Dialog open={Boolean(selectedProject)} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto glass-tier-3 border-white/20 text-foreground">
          {selectedProject && (
            <>
              <DialogHeader className="space-y-2">
                <div className="flex items-center justify-between pr-6">
                  <span className="font-code text-xs uppercase tracking-widest text-violet-300">
                    {selectedProject.category} · {selectedProject.subtitle}
                  </span>
                  <Badge variant="outline" className="font-code text-[11px] border-emerald-400/35 text-emerald-300">
                    {selectedProject.status}
                  </Badge>
                </div>
                <DialogTitle className="font-headline text-2xl md:text-3xl font-bold">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-sm text-slate-300">
                  {selectedProject.details.longDescription}
                </DialogDescription>
              </DialogHeader>

              {selectedProject.image && (
                <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/15 my-2">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    className="object-cover object-top"
                  />
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4 py-2">
                <div className="p-4 rounded-xl glass-tier-1 space-y-1.5">
                  <p className="font-code text-xs text-sky-400 uppercase">Problem Statement</p>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                    {selectedProject.details.problem}
                  </p>
                </div>
                <div className="p-4 rounded-xl glass-tier-1 space-y-1.5">
                  <p className="font-code text-xs text-emerald-400 uppercase">Engineering Solution</p>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                    {selectedProject.details.solution}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-violet-500/[0.08] border border-violet-400/25 space-y-1.5">
                <p className="font-code text-xs text-violet-300 uppercase">Architecture & My Contribution</p>
                <p className="font-code text-xs text-slate-200">{selectedProject.details.architecture}</p>
                <p className="text-xs md:text-sm text-slate-300 pt-1">
                  {selectedProject.details.contribution}
                </p>
              </div>

              <div className="space-y-2">
                <p className="font-code text-xs text-muted-foreground uppercase">Implemented Features</p>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {selectedProject.details.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs md:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {selectedProject.techStack.map((t) => (
                  <span key={t} className="font-code text-[11px] px-2.5 py-1 rounded-md glass-pill text-slate-200">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open Live Demo
                  </a>
                )}
                {selectedProject.videoUrl && (
                  <a
                    href={selectedProject.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/15 border border-red-500/30 text-red-200 text-xs font-semibold"
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    Video Walkthrough
                  </a>
                )}
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-pill hover:border-white/30 text-xs font-semibold"
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub Repository
                </a>
                <Link
                  href={`/projects/${selectedProject.slug}`}
                  onClick={() => setSelectedProject(null)}
                  className="ml-auto text-xs font-code text-violet-300 hover:text-violet-200 inline-flex items-center gap-1"
                >
                  Dedicated Page <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ProjectsSection;
