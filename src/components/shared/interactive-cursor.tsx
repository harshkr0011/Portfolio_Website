'use client';

import React, { useEffect, useRef, useState } from 'react';

type CursorVariant = 'default' | 'pointer' | 'card' | 'project' | 'text';

/**
 * Zero-lag desktop-only custom cursor.
 * Uses pure requestAnimationFrame DOM transform interpolation (no Framer Motion springs,
 * no per-frame React setState, no getBoundingClientRect reflows, and no backdrop-blur)
 * so the dot and outer ring track instantaneously at 60-120 FPS.
 */
export default function InteractiveCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [variant, setVariant] = useState<CursorVariant>('default');

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const variantRef = useRef<CursorVariant>('default');
  const labelRef = useRef('');
  const visibleRef = useRef(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCapability = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      document.body.classList.toggle('custom-cursor-active', active);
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

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let pressed = false;
    let rafId = 0;

    const tick = () => {
      // Fast critically-damped lerp so ring hugs dot tightly without lag
      ringX += (targetX - ringX) * 0.42;
      ringY += (targetY - ringY) * 0.42;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
        dotRef.current.style.opacity =
          !visibleRef.current || variantRef.current === 'project' ? '0' : '1';
      }

      if (ringRef.current) {
        const scale = pressed ? 0.85 : 1;
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
        ringRef.current.style.opacity = visibleRef.current ? '1' : '0';
      }

      if (Math.abs(targetX - ringX) > 0.25 || Math.abs(targetY - ringY) > 0.25) {
        rafId = requestAnimationFrame(tick);
      } else {
        ringX = targetX;
        ringY = targetY;
        if (ringRef.current) {
          const scale = pressed ? 0.85 : 1;
          ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
        }
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const updateVariantFromTarget = (target: EventTarget | null) => {
      let nextVariant: CursorVariant = 'default';
      let nextLabel = '';

      if (target instanceof HTMLElement) {
        const customEl = target.closest<HTMLElement>('[data-cursor]');
        const cursorType = customEl?.dataset.cursor;
        if (cursorType === 'project') {
          nextVariant = 'project';
          nextLabel = customEl?.dataset.cursorLabel || 'Inspect';
        } else if (target.closest('a, button, [role="button"], [data-magnetic]')) {
          nextVariant = 'pointer';
        } else if (cursorType === 'card') {
          nextVariant = 'card';
        } else if (target.closest('input, textarea, select')) {
          nextVariant = 'text';
        }
      }

      if (nextVariant !== variantRef.current) {
        variantRef.current = nextVariant;
        setVariant(nextVariant);
      }
      if (nextLabel !== labelRef.current) {
        labelRef.current = nextLabel;
        setLabel(nextLabel);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visibleRef.current) {
        visibleRef.current = true;
        ringX = targetX;
        ringY = targetY;
      }
      updateVariantFromTarget(e.target);
      scheduleTick();
    };

    const onMouseLeave = () => {
      visibleRef.current = false;
      scheduleTick();
    };

    const onMouseDown = () => {
      pressed = true;
      scheduleTick();
    };

    const onMouseUp = () => {
      pressed = false;
      scheduleTick();
    };

    const onTouchStart = () => {
      visibleRef.current = false;
      document.body.classList.remove('custom-cursor-active');
      scheduleTick();
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchstart', onTouchStart);
    };
  }, [enabled]);

  if (!enabled) return null;

  const ringClass =
    variant === 'project'
      ? 'w-[62px] h-[62px] border-violet-300/75 bg-violet-600/25'
      : variant === 'pointer'
      ? 'w-[42px] h-[42px] border-violet-300/65 bg-violet-500/15'
      : variant === 'card'
      ? 'w-[44px] h-[44px] border-sky-300/45 bg-white/[0.03]'
      : variant === 'text'
      ? 'w-[22px] h-[22px] border-white/40 bg-transparent'
      : 'w-[30px] h-[30px] border-white/30 bg-white/[0.02]';

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden="true">
      <div
        ref={ringRef}
        style={{ opacity: 0 }}
        className={`fixed top-0 left-0 rounded-full border flex items-center justify-center transition-[width,height,background-color,border-color] duration-150 ease-out ${ringClass}`}
      >
        {variant === 'project' && label && (
          <span className="font-code text-[9px] uppercase tracking-widest text-white font-semibold select-none">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 -ml-[3px] -mt-[3px] w-[6px] h-[6px] rounded-full bg-white shadow-[0_0_8px_rgba(167,139,250,0.85)]"
      />
    </div>
  );
}
