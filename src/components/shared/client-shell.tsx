'use client';

import React from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Ambient3DBackground from '@/components/3d/ambient-3d-background';
import InteractiveCursor from '@/components/shared/interactive-cursor';

export default function ClientShell({ children }: { children: React.ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <Ambient3DBackground />
      <InteractiveCursor />

      {/* Top scroll progress hairline */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-500 via-sky-400 to-violet-500 origin-left z-[60]"
        style={{ scaleX }}
      />

      <div className="relative z-10">{children}</div>
    </MotionConfig>
  );
}
