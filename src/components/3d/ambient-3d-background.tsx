'use client';

import React from 'react';

/**
 * Ultra-lightweight static/GPU-composited 3D dark architectural environment.
 * Avoids scroll-linked repaints, SVG noise filters, and massive CSS blur filters
 * so scrolling stays locked at 60 FPS across laptops and mobile devices.
 */
export default function Ambient3DBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#06070B]"
      aria-hidden="true"
    >
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-editorial-grid opacity-60" />

      {/* Upper 3D perspective architectural plane */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[140vw] h-[480px] opacity-30"
        style={{ perspective: '900px' }}
      >
        <div
          className="w-full h-full bg-perspective-grid [mask-image:radial-gradient(ellipse_65%_65%_at_50%_30%,#000_25%,transparent_80%)]"
          style={{ transform: 'rotateX(66deg)' }}
        />
      </div>

      {/* Smooth pre-blended radial spotlights (no live CSS blur filter overhead) */}
      <div
        className="absolute -top-48 left-1/2 -translate-x-1/2 h-[640px] w-[1100px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 50% at 50% 42%, rgba(124, 58, 237, 0.16) 0%, rgba(56, 189, 248, 0.06) 45%, transparent 75%)',
        }}
      />

      <div
        className="absolute top-[45vh] -right-32 h-[540px] w-[540px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.09) 0%, rgba(139, 92, 246, 0.04) 45%, transparent 72%)',
        }}
      />

      {/* Subtle architectural glass shards */}
      <div className="hidden lg:block absolute top-[18vh] left-[6%] w-48 h-48 rounded-3xl border border-white/[0.045] bg-white/[0.01] rotate-12" />
      <div className="hidden lg:block absolute top-[62vh] right-[7%] w-64 h-40 rounded-3xl border border-white/[0.04] bg-white/[0.008] -rotate-6" />

      {/* Vignette edge framing */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_58%,rgba(4,5,9,0.72)_100%)]" />
    </div>
  );
}
