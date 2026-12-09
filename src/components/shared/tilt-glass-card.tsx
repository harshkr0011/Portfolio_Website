'use client';

import React, { useRef, useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface TiltGlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  tier?: '1' | '2' | '3' | 'accent';
  tiltStrength?: number;
  hoverLift?: boolean;
  glare?: boolean;
  cursorType?: 'card' | 'project';
  cursorLabel?: string;
}

const tierClasses: Record<NonNullable<TiltGlassCardProps['tier']>, string> = {
  '1': 'glass-tier-1',
  '2': 'glass-tier-2',
  '3': 'glass-tier-3',
  accent: 'glass-accent',
};

/**
 * Lightweight 3D Glassmorphism card:
 * - rAF-throttled cursor tilt on fine pointer devices (zero synchronous layout thrash)
 * - Clean GPU transform reset on mouse leave
 * - Zero permanent will-change memory overhead
 */
export default function TiltGlassCard({
  children,
  className,
  tier = '2',
  tiltStrength = 5.5,
  hoverLift = true,
  glare = true,
  cursorType = 'card',
  cursorLabel,
  ...props
}: TiltGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const rectRef = useRef<DOMRect | null>(null);
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanTilt(fine && !reduced);
  }, []);

  const handleMouseEnter = () => {
    if (!canTilt || !cardRef.current) return;
    rectRef.current = cardRef.current.getBoundingClientRect();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current) return;

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const el = cardRef.current;
      if (!el) return;
      const rect = rectRef.current || el.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const px = (x / rect.width) * 100;
      const py = (y / rect.height) * 100;

      const rotateY = ((x / rect.width) - 0.5) * (tiltStrength * 2);
      const rotateX = (0.5 - (y / rect.height)) * (tiltStrength * 2);

      el.style.setProperty('--px', `${px.toFixed(1)}%`);
      el.style.setProperty('--py', `${py.toFixed(1)}%`);
      el.style.setProperty('--glare-opacity', '1');
      el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(${hoverLift ? '10px' : '0px'})`;
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    rectRef.current = null;
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--glare-opacity', '0');
    cardRef.current.style.transform = '';
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-cursor={cursorType}
      data-cursor-label={cursorLabel}
      className={cn(
        'relative rounded-2xl transition-[transform,border-color,box-shadow] duration-200 ease-out',
        tierClasses[tier],
        hoverLift && 'hover:border-white/25',
        className
      )}
      {...props}
    >
      {/* Top specular glass rim highlight */}
      <div
        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
        aria-hidden="true"
      />

      {/* Cursor-following localized radial glass sheen */}
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200"
          style={{
            opacity: 'var(--glare-opacity, 0)' as unknown as number,
            background:
              'radial-gradient(320px circle at var(--px, 50%) var(--py, 50%), rgba(255,255,255,0.09), rgba(167,139,250,0.05) 38%, transparent 70%)',
          }}
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
