'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Lightweight, GPU-accelerated 3D CSS architectural environment.
 * Combines a deep obsidian base, subtle film grain, a 3D perspective floor grid,
 * ambient volumetric light sources, and scroll-linked parallax translucent glass planes.
 */
export default function Ambient3DBackground() {
  const { scrollYProgress } = useScroll();
  const yLayerSlow = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const yLayerMedium = useTransform(scrollYProgress, [0, 1], [0, -220]);
  const rotateGrid = useTransform(scrollYProgress, [0, 1], [68, 62]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#06070B]"
      aria-hidden="true"
    >
      {/* Base subtle architectural grid */}
      <div className="absolute inset-0 bg-editorial-grid opacity-60" />

      {/* Subtle noise texture */}
      <div className="absolute inset-0 bg-noise-subtle opacity-[0.028] mix-blend-overlay" />

      {/* Upper 3D perspective atmospheric plane */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[150vw] h-[520px] opacity-35"
        style={{ perspective: '900px' }}
      >
        <motion.div
          style={{ rotateX: rotateGrid }}
          className="w-full h-full bg-perspective-grid [mask-image:radial-gradient(ellipse_65%_65%_at_50%_30%,#000_25%,transparent_80%)]"
        />
      </div>

      {/* Top ambient light source (refined violet + ice blue) */}
      <motion.div
        style={{ y: yLayerSlow }}
        className="absolute -top-56 left-1/2 -translate-x-1/2 h-[620px] w-[1040px] rounded-full blur-[150px] animate-pulse-ambient"
        aria-hidden="true"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(124, 58, 237, 0.24) 0%, rgba(56, 189, 248, 0.1) 42%, transparent 72%)',
          }}
        />
      </motion.div>

      {/* Secondary lower ambient glow */}
      <motion.div
        style={{ y: yLayerMedium }}
        className="absolute top-[55vh] -right-40 h-[520px] w-[520px] rounded-full opacity-25 blur-[140px]"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(139, 92, 246, 0.08) 55%, transparent 78%)',
          }}
        />
      </motion.div>

      {/* Parallax floating translucent architectural glass shards */}
      <motion.div
        style={{ y: yLayerSlow }}
        className="hidden lg:block absolute top-[18vh] left-[6%] w-48 h-48 rounded-3xl border border-white/[0.05] bg-white/[0.012] rotate-12"
      />
      <motion.div
        style={{ y: yLayerMedium }}
        className="hidden lg:block absolute top-[62vh] right-[7%] w-64 h-40 rounded-3xl border border-white/[0.045] bg-white/[0.01] -rotate-6"
      />

      {/* Pointer-following subtle ambient light (driven purely by CSS vars, zero React re-renders) */}
      <div
        className="hidden md:block absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(620px circle at var(--cursor-x, 50vw) var(--cursor-y, 35vh), rgba(139, 92, 246, 0.075), rgba(56, 189, 248, 0.025) 35%, transparent 70%)',
        }}
      />

      {/* Vignette edge framing */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(4,5,9,0.72)_100%)]" />
    </div>
  );
}
