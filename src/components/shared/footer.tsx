'use client';

import Link from 'next/link';
import { Github, Linkedin, Twitter, Youtube, Mail, ExternalLink, Award, Code2 } from 'lucide-react';
import Logo from './logo';
import { navItems } from '@/components/shared/header';
import { personalInfo } from '@/data/profile';
import BackToTopButton from './back-to-top-button';

const footerSocials = [
  { href: 'https://github.com/harshkr0011', label: 'GitHub', icon: Github },
  { href: 'https://www.linkedin.com/in/harsh-kumar-1b359b21a/', label: 'LinkedIn', icon: Linkedin },
  { href: 'https://leetcode.com/u/Harshkr0011/', label: 'LeetCode', icon: Code2 },
  { href: 'https://www.credly.com/users/harsh-kumar.c66093ec', label: 'Credly', icon: Award },
  { href: 'https://x.com/Harshkr04_19?t=mJRp9uIuzQINXol5pjV3DA&s=08', label: 'X (Twitter)', icon: Twitter },
  { href: 'https://www.youtube.com/@KnowledgeWallahHarsh', label: 'YouTube', icon: Youtube },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#07080C]/90 backdrop-blur-md">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Logo className="w-9 h-9 rounded-lg border border-white/15 object-cover" />
              <div>
                <p className="font-headline text-base font-bold text-foreground">{personalInfo.name}</p>
                <p className="font-code text-xs text-muted-foreground">harshkr0011.in</p>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              B.Tech Computer Science & Engineering student at Lovely Professional University (Class of 2027), building full-stack systems and AI-powered web applications.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 text-xs font-code text-violet-300 hover:text-violet-200 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                {personalInfo.email}
              </a>
              <span className="text-white/20">·</span>
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-code text-muted-foreground hover:text-foreground transition-colors"
              >
                Resume PDF <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-code text-xs uppercase tracking-widest text-muted-foreground mb-4">
              Sections
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-foreground transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 md:text-right">
            <h3 className="font-code text-xs uppercase tracking-widest text-muted-foreground mb-4">
              Profiles & Verification
            </h3>
            <div className="flex flex-wrap md:justify-end gap-2.5">
              {footerSocials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-muted-foreground hover:text-foreground hover:border-violet-400/50 transition-all"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground font-code">
              Selected by Accenture · LPU 2027 Batch
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>&copy; {year} {personalInfo.name}. Crafted with Next.js, TypeScript & Tailwind CSS.</p>
          <p className="font-code">
            Canonical: <a href="https://harshkr0011.in" className="hover:text-foreground">harshkr0011.in</a>
          </p>
        </div>
      </div>
      <BackToTopButton />
    </footer>
  );
};

export default Footer;
