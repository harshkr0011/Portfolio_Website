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
  X,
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
import { cn } from '@/lib/utils';

const categories: ('All' | ProjectCategory)[] = [
  'All',
  'Full-Stack',
  'AI & Automation',
  'Systems & Backend',
  'Frontend',
];

const ProjectPreviewSurface = ({ project }: { project: ProjectItem }) => {
  if (project.image) {
    return (
      <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#0B0D14]">
        <Image
          src={project.image}
          alt={`${project.title} application preview`}
          fill
          sizes="(max-width: 768px) 100vw, 600px"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F16] via-transparent to-transparent opacity-60" />
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#0B0D14] border-b border-white/[0.06] p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="font-code text-[11px] uppercase tracking-wider text-violet-300 px-2 py-0.5 rounded bg-violet-500/15 border border-violet-500/30">
          {project.category}
        </span>
        <span className="font-code text-[11px] text-muted-foreground">
          {project.status}
        </span>
      </div>
      <div className="space-y-2 my-auto">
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
            className="font-code text-[10px] px-2 py-0.5 rounded bg-white/[0.05] text-muted-foreground"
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
            className="inline-flex items-center gap-2 text-xs font-code px-4 py-2.5 rounded-lg border border-white/15 bg-white/[0.03] hover:bg-white/[0.07] text-foreground transition-colors self-start"
          >
            <Github className="w-4 h-4" />
            All 30 GitHub Repositories
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        {/* Flagship 3 Projects — Larger Editorial Presentation */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-xs font-code uppercase tracking-widest text-muted-foreground">
            <Layers className="w-3.5 h-3.5 text-violet-400" />
            Flagship Case Studies
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {flagshipProjects.map((project, idx) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group rounded-2xl border border-white/10 bg-[#0D0F16] overflow-hidden flex flex-col hover:border-violet-400/45 transition-all duration-300"
              >
                <ProjectPreviewSurface project={project} />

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
                      className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-[10px] font-code shrink-0"
                    >
                      {project.status}
                    </Badge>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div className="rounded-lg bg-white/[0.02] border border-white/[0.06] p-3 text-xs text-slate-300">
                    <span className="font-code text-sky-400 block mb-1">Problem Solved:</span>
                    {project.details.problem}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-code text-[11px] px-2.5 py-0.5 rounded-md bg-white/[0.05] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 mt-auto border-t border-white/[0.07] flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-violet-600/90 hover:bg-violet-500 text-white text-xs font-semibold transition-colors"
                    >
                      Architecture & Details
                    </button>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-medium text-foreground transition-colors"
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
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-medium text-foreground transition-colors"
                      aria-label={`GitHub repository for ${project.title}`}
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Complete Project Catalog with Category Filters */}
        <div className="space-y-6 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="font-headline text-2xl font-bold text-foreground">
              More Engineering Projects
            </h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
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
          </div>

          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {catalogProjects.map((project) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="group rounded-xl border border-white/[0.08] bg-[#0C0E15] overflow-hidden flex flex-col hover:border-violet-400/40 transition-colors"
                >
                  <ProjectPreviewSurface project={project} />
                  <div className="p-5 flex flex-col flex-grow space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-code text-[10px] uppercase tracking-wider text-violet-400">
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
                          className="font-code text-[10px] px-2 py-0.5 rounded bg-white/[0.05] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between gap-2">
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
                            className="p-1.5 rounded-md bg-white/[0.05] hover:bg-white/[0.1] text-foreground"
                            aria-label={`Live demo for ${project.title}`}
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-md bg-white/[0.05] hover:bg-white/[0.1] text-foreground"
                          aria-label={`Source code for ${project.title}`}
                        >
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Interactive Project Architecture & Case Study Modal */}
      <Dialog open={Boolean(selectedProject)} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0D0F16] border-white/15 text-foreground">
          {selectedProject && (
            <>
              <DialogHeader className="space-y-2">
                <div className="flex items-center justify-between pr-6">
                  <span className="font-code text-xs uppercase tracking-widest text-violet-400">
                    {selectedProject.category} · {selectedProject.subtitle}
                  </span>
                  <Badge variant="outline" className="font-code text-[11px]">
                    {selectedProject.status}
                  </Badge>
                </div>
                <DialogTitle className="font-headline text-2xl md:text-3xl font-bold">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-sm text-muted-foreground">
                  {selectedProject.details.longDescription}
                </DialogDescription>
              </DialogHeader>

              {selectedProject.image && (
                <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/10 my-2">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    className="object-cover object-top"
                  />
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4 py-2">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] space-y-1.5">
                  <p className="font-code text-xs text-sky-400 uppercase">Problem Statement</p>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                    {selectedProject.details.problem}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] space-y-1.5">
                  <p className="font-code text-xs text-emerald-400 uppercase">Engineering Solution</p>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                    {selectedProject.details.solution}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-violet-500/[0.06] border border-violet-500/20 space-y-1.5">
                <p className="font-code text-xs text-violet-300 uppercase">Architecture & My Contribution</p>
                <p className="font-code text-xs text-slate-200">{selectedProject.details.architecture}</p>
                <p className="text-xs md:text-sm text-muted-foreground pt-1">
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
                  <span key={t} className="font-code text-[11px] px-2.5 py-1 rounded bg-white/[0.05] text-slate-200">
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
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold"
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
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/15 border border-red-500/30 text-red-200 text-xs font-semibold"
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    Video Walkthrough
                  </a>
                )}
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-semibold"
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
