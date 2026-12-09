'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import TiltGlassCard from './tilt-glass-card';
import { cn } from '@/lib/utils';

export interface StackedCardItem<T> {
  id: string;
  data: T;
  accentColor?: string;
}

interface StackedCardsProps<T> {
  items: StackedCardItem<T>[];
  renderCard: (item: T, index: number, isActive: boolean) => React.ReactNode;
  variant?: 'cascade' | 'deck';
  columns?: 2 | 3;
  className?: string;
  cardClassName?: string;
  tier?: '2' | '3' | 'accent';
  cursorType?: 'card' | 'project';
  cursorLabel?: string;
}

/**
 * Reusable StackedCards component implementing physical 3D layered glass cards:
 * - "cascade": Progressive 3D perspective grid where every card rests on subtle
 *   offset translucent backing plates at distinct Z-depths; hovering lifts a card
 *   above its stack with specular lighting.
 * - "deck": Interactive overlapping 3D card deck where background cards peek
 *   behind the active card without overlapping buttons or overflowing small viewports.
 */
export default function StackedCards<T>({
  items,
  renderCard,
  variant = 'cascade',
  columns = 3,
  className,
  cardClassName,
  tier = '3',
  cursorType = 'card',
  cursorLabel,
}: StackedCardsProps<T>) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  if (variant === 'deck') {
    const total = items.length;
    const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
    const next = () => setActiveIndex((i) => (i + 1) % total);

    return (
      <div className={cn('relative space-y-6 overflow-x-clip', className)}>
        <div
          className="relative min-h-[380px] perspective-1400 flex items-start justify-center pb-10 sm:px-6"
          role="region"
          aria-label="Interactive stacked card deck"
        >
          {items.map((item, idx) => {
            const offset = (idx - activeIndex + total) % total;
            const isFront = offset === 0;
            const visibleDepth = offset <= 3 ? offset : total - offset <= 1 ? -1 : 4;

            if (visibleDepth > 3) return null;

            const translateY = visibleDepth * (isDesktop ? 14 : 10);
            const translateX = isDesktop ? visibleDepth * 14 : 0;
            const scale = 1 - Math.abs(visibleDepth) * 0.04;
            const rotateY = isDesktop ? visibleDepth * -2 : 0;
            const zIndex = total - Math.abs(visibleDepth);
            const opacity = isFront ? 1 : Math.max(0.4, 1 - visibleDepth * 0.25);

            return (
              <motion.div
                key={item.id}
                onClick={() => !isFront && setActiveIndex(idx)}
                animate={{
                  y: translateY,
                  x: translateX,
                  scale,
                  rotateY,
                  opacity,
                }}
                whileHover={
                  isFront
                    ? undefined
                    : { y: translateY - 6, opacity: 0.85 }
                }
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 28,
                }}
                style={{ zIndex }}
                className={cn(
                  'w-full max-w-3xl',
                  isFront
                    ? 'relative'
                    : 'absolute top-0 inset-x-0 sm:inset-x-6 mx-auto cursor-pointer select-none max-h-full overflow-hidden'
                )}
                aria-hidden={!isFront || undefined}
              >
                <TiltGlassCard
                  tier={isFront ? tier : '2'}
                  tiltStrength={isFront ? 5 : 0}
                  hoverLift={isFront}
                  cursorType={isFront ? cursorType : 'card'}
                  cursorLabel={isFront ? cursorLabel : 'Bring Forward'}
                  className={cn(
                    'overflow-hidden',
                    !isFront && 'pointer-events-none [&_a]:hidden [&_button]:hidden',
                    cardClassName
                  )}
                >
                  {renderCard(item.data, idx, isFront)}
                </TiltGlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Deck Controls */}
        {total > 1 && (
          <div className="relative z-20 flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous card in stack"
              className="p-2.5 rounded-full glass-pill text-foreground hover:border-violet-400/50 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select card ${idx + 1}`}
                  className={cn(
                    'h-2 rounded-full transition-all duration-300',
                    idx === activeIndex
                      ? 'w-7 bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.6)]'
                      : 'w-2 bg-white/25 hover:bg-white/45'
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next card in stack"
              className="p-2.5 rounded-full glass-pill text-foreground hover:border-violet-400/50 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    );
  }

  // Cascade 3D Layered Perspective Stack
  const gridCols =
    columns === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <div
      className={cn(
        'grid gap-6 md:gap-7 lg:gap-8 perspective-1400',
        gridCols,
        className
      )}
    >
      {items.map((item, idx) => {
        const isHovered = hoveredIndex === idx;

        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.45,
              delay: (idx % columns) * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            className={cn(
              'relative preserve-3d group',
              isHovered ? 'z-30' : 'z-10'
            )}
          >
            {/* Physical stacked backing glass layers peeking behind each card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl border border-white/[0.06] bg-white/[0.02] translate-x-1.5 translate-y-2 sm:translate-x-2 sm:translate-y-2.5 scale-[0.985] opacity-70 transition-transform duration-300 group-hover:translate-x-3 group-hover:translate-y-3.5"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute inset-0 rounded-2xl border border-white/[0.04] bg-white/[0.012] translate-x-4 translate-y-5 scale-[0.97] opacity-40 transition-transform duration-300 group-hover:translate-x-5 group-hover:translate-y-6"
            />

            <TiltGlassCard
              tier={tier}
              tiltStrength={5.5}
              hoverLift
              cursorType={cursorType}
              cursorLabel={cursorLabel}
              className={cn(
                'h-full overflow-hidden transition-transform duration-200 group-hover:-translate-y-1.5',
                cardClassName
              )}
            >
              {renderCard(item.data, idx, isHovered)}
            </TiltGlassCard>
          </motion.div>
        );
      })}
    </div>
  );
}
