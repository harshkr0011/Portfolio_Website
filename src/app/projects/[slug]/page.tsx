import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { projectsList } from '@/data/profile';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Lightbulb,
  Target,
  CheckCircle2,
  Cpu,
  PlayCircle,
} from 'lucide-react';
import Header from '@/components/shared/header';
import Footer from '@/components/shared/footer';

export async function generateStaticParams() {
  return projectsList.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsList.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.description,
    alternates: {
      canonical: `https://harshkr0011.in/projects/${project.slug}`,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsList.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const { title, subtitle, category, status, techStack, details, liveUrl, videoUrl, repoUrl } =
    project;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="mb-8">
            <Link href="/#projects">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Projects
              </Button>
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
            <div className="lg:col-span-2 space-y-8">
              <header className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-code text-xs uppercase tracking-widest text-violet-400">
                    {category} · {subtitle}
                  </span>
                  <Badge variant="outline" className="font-code text-[11px]">
                    {status}
                  </Badge>
                </div>
                <h1 className="font-headline text-3xl md:text-5xl font-bold tracking-tight">
                  {title}
                </h1>
                <div className="flex flex-wrap gap-2 pt-1">
                  {techStack.map((tech) => (
                    <Badge key={tech} variant="secondary" className="font-code text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </header>

              {details.images.length > 0 && (
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 bg-[#0D0F16]">
                  <Image
                    src={details.images[0]}
                    alt={`${title} screenshot`}
                    fill
                    className="object-cover object-top"
                  />
                </div>
              )}

              <section className="space-y-4">
                <p className="text-base md:text-lg text-slate-300 leading-relaxed">
                  {details.longDescription}
                </p>
              </section>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-white/10 bg-[#0D0F16] p-6 space-y-2">
                  <div className="flex items-center gap-2.5 text-sky-400">
                    <Target className="w-5 h-5" />
                    <h2 className="font-headline text-lg font-bold text-foreground">Problem</h2>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{details.problem}</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#0D0F16] p-6 space-y-2">
                  <div className="flex items-center gap-2.5 text-emerald-400">
                    <Lightbulb className="w-5 h-5" />
                    <h2 className="font-headline text-lg font-bold text-foreground">Solution</h2>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{details.solution}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-violet-500/25 bg-violet-500/[0.05] p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-violet-300">
                  <Cpu className="w-5 h-5" />
                  <h2 className="font-headline text-lg font-bold text-foreground">
                    System Architecture & Contribution
                  </h2>
                </div>
                <p className="font-code text-xs md:text-sm text-slate-200">{details.architecture}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{details.contribution}</p>
              </div>
            </div>

            <aside className="lg:col-span-1">
              <div className="sticky top-24 rounded-2xl border border-white/10 bg-[#0D0F16] p-6 space-y-6">
                <div>
                  <h2 className="font-headline text-lg font-bold mb-3">Key Features</h2>
                  <ul className="space-y-2.5">
                    {details.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2.5 pt-4 border-t border-white/10">
                  {liveUrl && (
                    <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                      <Button className="w-full bg-violet-600 hover:bg-violet-500 text-white">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Open Live Demo
                      </Button>
                    </a>
                  )}
                  {videoUrl && (
                    <a href={videoUrl} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" className="w-full border-red-500/30 text-red-200">
                        <PlayCircle className="mr-2 h-4 w-4" />
                        Video Demo
                      </Button>
                    </a>
                  )}
                  <a href={repoUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="w-full border-white/15">
                      <Github className="mr-2 h-4 w-4" />
                      GitHub Repository
                    </Button>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
