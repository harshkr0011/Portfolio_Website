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
 * Reusable 3D Glassmorphism card with:
 * - Cursor-tracking 3D perspective tilt (rotateX / rotateY)
 * - Dynamic elevation and shadow shift on hover
 * - Localized radial glass specular reflection via CSS variables (--px, --py)
 * - Automatic fallback to flat glass on touch devices and reduced motion
 */
export default function TiltGlassCard({
  children,
  className,
  tier = '2',
  tiltStrength = 7,
  hoverLift = true,
  glare = true,
  cursorType = 'card',
  cursorLabel,
  ...props
}: TiltGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [canTilt, setCanTilt] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanTilt(fine && !reduced);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;

    const rotateY = ((x / rect.width) - 0.5) * (tiltStrength * 2);
    const rotateX = (0.5 - (y / rect.height)) * (tiltStrength * 2);

    cardRef.current.style.setProperty('--px', `${px}%`);
    cardRef.current.style.setProperty('--py', `${py}%`);
    cardRef.current.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(${hoverLift ? '14px' : '0px'})`;
  };

  const handleMouseEnter = () => {
    if (!canTilt) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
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
        'relative rounded-2xl preserve-3d transition-[transform,border-color,box-shadow] duration-300 ease-out will-change-transform',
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
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background:
              'radial-gradient(360px circle at var(--px, 50%) var(--py, 50%), rgba(255,255,255,0.11), rgba(167,139,250,0.06) 35%, transparent 70%)',
          }}
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
