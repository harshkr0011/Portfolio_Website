'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

type CursorVariant = 'default' | 'pointer' | 'card' | 'project' | 'text';

/**
 * Premium desktop-only custom cursor system.
 * - Activates ONLY on fine pointer devices (mouse/trackpad) and respects prefers-reduced-motion.
 * - Zero-lag central dot + spring-interpolated translucent glass ring.
 * - Magnetic subtle attraction on [data-magnetic] / buttons.
 * - Contextual state labels for project previews / certificate inspection.
 * - Updates CSS custom properties (--cursor-x, --cursor-y) for ambient background lighting.
 */
export default function InteractiveCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [label, setLabel] = useState<string>('');
  const [isPressed, setIsPressed] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringX = useMotionValue(-100);
  const ringY = useMotionValue(-100);
  const smoothX = useSpring(ringX, { stiffness: 360, damping: 28, mass: 0.45 });
  const smoothY = useSpring(ringY, { stiffness: 360, damping: 28, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCapability = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      if (active) {
        document.body.classList.add('custom-cursor-active');
      } else {
        document.body.classList.remove('custom-cursor-active');
      }
    };

    syncCapability();
    finePointer.addEventListener('change', syncCapability);
    reducedMotion.addEventListener('change', syncCapability);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      finePointer.removeEventListener('change', syncCapability);
      reducedMotion.removeEventListener('change', syncCapability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let latestX = -100;
    let latestY = -100;

    const updateDom = () => {
      rafId = 0;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${latestX}px, ${latestY}px, 0)`;
      }
      document.documentElement.style.setProperty('--cursor-x', `${latestX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${latestY}px`);
    };

    const resolveTargetState = (target: EventTarget | null, clientX: number, clientY: number) => {
      if (!(target instanceof HTMLElement)) {
        setVariant('default');
        setLabel('');
        ringX.set(clientX);
        ringY.set(clientY);
        return;
      }

      const customEl = target.closest<HTMLElement>('[data-cursor]');
      const cursorType = customEl?.dataset.cursor;
      const customLabel = customEl?.dataset.cursorLabel || '';

      if (cursorType === 'project') {
        setVariant('project');
        setLabel(customLabel || 'Inspect');
        ringX.set(clientX);
        ringY.set(clientY);
        return;
      }

      if (cursorType === 'card') {
        setVariant('card');
        setLabel(customLabel);
        ringX.set(clientX);
        ringY.set(clientY);
        return;
      }

      const interactiveEl = target.closest<HTMLElement>(
        'a, button, [role="button"], [data-magnetic]'
      );

      if (interactiveEl) {
        setVariant('pointer');
        setLabel('');
        // Gentle magnetic pull toward center of small controls/buttons
        const rect = interactiveEl.getBoundingClientRect();
        if (rect.width <= 260 && rect.height <= 80) {
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          ringX.set(clientX + (cx - clientX) * 0.22);
          ringY.set(clientY + (cy - clientY) * 0.22);
        } else {
          ringX.set(clientX);
          ringY.set(clientY);
        }
        return;
      }

      if (target.closest('input, textarea')) {
        setVariant('text');
        setLabel('');
      } else {
        setVariant('default');
        setLabel('');
      }
      ringX.set(clientX);
      ringY.set(clientY);
    };

    const onMouseMove = (e: MouseEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (!visible) setVisible(true);
      if (!rafId) {
        rafId = requestAnimationFrame(updateDom);
      }
      resolveTargetState(e.target, e.clientX, e.clientY);
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);
    const onMouseDown = () => setIsPressed(true);
    const onMouseUp = () => setIsPressed(false);
    const onTouchStart = () => {
      setVisible(false);
      document.body.classList.remove('custom-cursor-active');
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('touchstart', onTouchStart, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchstart', onTouchStart);
    };
  }, [enabled, ringX, ringY, visible]);

  if (!enabled || !visible) return null;

  const ringSize =
    variant === 'project'
      ? 68
      : variant === 'pointer'
      ? 46
      : variant === 'card'
      ? 52
      : variant === 'text'
      ? 24
      : 34;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden="true">
      {/* Outer translucent glass ring */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          scale: isPressed ? 0.86 : 1,
          borderColor:
            variant === 'pointer' || variant === 'project'
              ? 'rgba(196, 181, 253, 0.65)'
              : variant === 'card'
              ? 'rgba(125, 211, 252, 0.45)'
              : 'rgba(255, 255, 255, 0.28)',
          backgroundColor:
            variant === 'project'
              ? 'rgba(124, 58, 237, 0.2)'
              : variant === 'pointer'
              ? 'rgba(167, 139, 250, 0.12)'
              : 'rgba(255, 255, 255, 0.03)',
        }}
        transition={{
          type: 'spring',
          stiffness: 420,
          damping: 30,
        }}
        className="fixed top-0 left-0 rounded-full border backdrop-blur-[2px] flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.2)]"
      >
        <AnimatePresence mode="wait">
          {variant === 'project' && label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.15 }}
              className="font-code text-[9px] uppercase tracking-widest text-white font-semibold select-none"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Zero-lag central precision dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-[3px] -mt-[3px] w-[6px] h-[6px] rounded-full bg-white shadow-[0_0_10px_rgba(167,139,250,0.9)] transition-opacity duration-150"
        style={{
          opacity: variant === 'project' ? 0.2 : 1,
        }}
      />
    </div>
  );
}
