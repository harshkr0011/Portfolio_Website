'use client';

import React, { useEffect, useState } from 'react';
import { MotionConfig, motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';

export default function ClientShell({ children }: { children: React.ReactNode }) {
  const [showIntro, setShowIntro] = useState(false);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);

    if (!mq.matches && !sessionStorage.getItem('hk_intro_seen')) {
      setShowIntro(true);
      const timer = setTimeout(() => {
        setShowIntro(false);
        sessionStorage.setItem('hk_intro_seen', '1');
      }, 950);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const onMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reducedMotion]);

  return (
    <MotionConfig reducedMotion="user">
      {/* Subtle fixed editorial background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[#08090D]" />
        <div className="absolute inset-0 bg-editorial-grid opacity-70" />
        <div
          className="absolute -top-40 left-1/2 h-[540px] w-[900px] -translate-x-1/2 rounded-full opacity-20 blur-[140px]"
          style={{
            background:
              'radial-gradient(circle, rgba(124,58,237,0.45) 0%, rgba(56,189,248,0.18) 45%, transparent 75%)',
          }}
        />
        {cursorPos && !reducedMotion && (
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(520px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(139, 92, 246, 0.07), transparent 70%)`,
            }}
          />
        )}
      </div>

      {/* Top scroll progress hairline */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-500 via-sky-400 to-violet-500 origin-left z-[60]"
        style={{ scaleX }}
      />

      {/* Brief editorial intro curtain */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#08090D] border-b border-white/10"
            aria-hidden="true"
          >
            <div className="flex flex-col items-center gap-3 text-center px-6">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="font-code text-xs tracking-[0.35em] uppercase text-violet-400"
              >
                HK // HARSHKR0011.IN
              </motion.span>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="h-[1px] w-40 bg-gradient-to-r from-transparent via-violet-400 to-transparent origin-center"
              />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 0.15, duration: 0.3 }}
                className="text-xs text-muted-foreground font-code"
              >
                Full-Stack Engineering & Applied AI
              </motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10">{children}</div>
    </MotionConfig>
  );
}
