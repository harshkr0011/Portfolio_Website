'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Menu, FileText, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import Logo from './logo';
import { personalInfo } from '@/data/profile';
import { cn } from '@/lib/utils';

export const navItems = [
  { id: 'home', href: '/#home', label: 'Home' },
  { id: 'about', href: '/#about', label: 'About' },
  { id: 'experience', href: '/#experience', label: 'Experience' },
  { id: 'projects', href: '/#projects', label: 'Projects' },
  { id: 'certifications', href: '/#certifications', label: 'Certifications' },
  { id: 'achievements', href: '/#achievements', label: 'Achievements' },
  { id: 'contact', href: '/#contact', label: 'Contact' },
];

const Header = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== '/') return;
    const sectionIds = navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const isActive = (id: string) => pathname === '/' && activeSection === id;

  return (
    <header className="sticky top-0 z-50 w-full px-3 sm:px-6 pt-3 pointer-events-none">
      <div
        className={cn(
          'pointer-events-auto container mx-auto flex h-14 md:h-16 items-center justify-between px-4 md:px-5 rounded-2xl transition-all duration-300',
          isScrolled
            ? 'glass-floating shadow-[0_18px_48px_rgba(0,0,0,0.65)]'
            : 'bg-[#0B0D14]/45 backdrop-blur-xl border border-white/[0.1] shadow-[0_8px_32px_rgba(0,0,0,0.3)]'
        )}
      >
        <Link
          href="/"
          className="flex items-center gap-3 group shrink-0"
          aria-label="Harsh Kumar — Home"
        >
          <Logo className="w-8 h-8 rounded-lg border border-white/20 object-cover shadow-md transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-headline text-sm md:text-base font-bold tracking-tight text-foreground group-hover:text-violet-300 transition-colors">
              Harsh Kumar
            </span>
            <span className="font-code text-[10px] tracking-widest uppercase text-muted-foreground">
              harshkr0011.in
            </span>
          </div>
        </Link>

        {/* Desktop Floating Glass Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.07]"
        >
          {navItems.map((item) => {
            const active = isActive(item.id);
            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  'relative px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider transition-colors rounded-lg',
                  active ? 'text-white' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="activeNavGlassPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-white/[0.11] border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_4px_12px_rgba(124,58,237,0.22)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Compact lg nav (between lg and xl) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex xl:hidden items-center gap-0.5 p-1 rounded-xl bg-white/[0.03] border border-white/[0.07]"
        >
          {navItems.map((item) => {
            const active = isActive(item.id);
            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  'relative px-2 py-1.5 text-[10px] font-medium uppercase tracking-wider transition-colors rounded-lg',
                  active ? 'text-white' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="activeNavGlassPillCompact"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-white/[0.11] border border-white/20"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <Link
            href="/blog"
            className="text-xs font-medium text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-lg hover:bg-white/[0.05] transition-colors"
          >
            Blog
          </Link>
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-violet-600/90 to-indigo-600/90 hover:from-violet-500 hover:to-indigo-500 text-white border border-violet-300/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_20px_rgba(124,58,237,0.35)] transition-all hover:-translate-y-0.5"
          >
            <FileText className="w-3.5 h-3.5" />
            Resume
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>

        {/* Mobile Nav */}
        <div className="lg:hidden flex items-center gap-2">
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold glass-pill text-foreground"
          >
            <FileText className="w-3.5 h-3.5 text-violet-300" />
            CV
          </a>
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
                className="rounded-xl hover:bg-white/[0.08]"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full max-w-xs bg-[#090B12]/90 backdrop-blur-2xl border-l border-white/15"
            >
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <SheetDescription className="sr-only">
                Navigate across portfolio sections.
              </SheetDescription>
              <div className="flex flex-col h-full pt-4">
                <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                  <Logo className="w-8 h-8 rounded-lg border border-white/15 object-cover" />
                  <div>
                    <p className="font-headline font-bold text-sm">Harsh Kumar</p>
                    <p className="font-code text-[11px] text-muted-foreground">Full-Stack Developer</p>
                  </div>
                </div>
                <nav className="flex flex-col gap-1.5 py-6">
                  {navItems.map((item) => (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        'px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center justify-between',
                        isActive(item.id)
                          ? 'bg-violet-500/20 text-violet-200 border border-violet-400/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]'
                          : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.05]'
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive(item.id) && <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />}
                    </Link>
                  ))}
                  <Link
                    href="/blog"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/[0.05]"
                  >
                    Engineering Blog
                  </Link>
                </nav>
                <div className="mt-auto pt-4 border-t border-white/10">
                  <a
                    href={personalInfo.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-violet-600 hover:bg-violet-500 text-white shadow-[0_8px_24px_rgba(124,58,237,0.35)]"
                  >
                    <FileText className="w-4 h-4" />
                    Download Resume (PDF)
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
