'use client';

import { useEffect, useRef, useState } from 'react';

export type ScrollDirection = 'down' | 'up';

const STAGGER_DELAYS = [
  'delay-100',
  'delay-250',
  'delay-400',
  'delay-550',
  'delay-700',
  'delay-850',
] as const;

/**
 * Bi-directional scroll reveal hook: cascades top-to-bottom on downward scroll,
 * reverses order bottom-to-top when scrolling back up from below, and fades out
 * smoothly when scrolled past either viewport edge.
 */
export function useDirectionalScrollReveal<T extends HTMLElement = HTMLElement>(
  enterViewportRatio = 0.85,
  exitTopOffset = 140
) {
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollDirection, setScrollDirection] = useState<ScrollDirection>('down');

  useEffect(() => {
    let rafId: number;
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;

        const currentScrollY = window.scrollY;
        // Detect scroll direction with 2px threshold to ignore micro-jitters
        if (Math.abs(currentScrollY - lastScrollY) > 2) {
          setScrollDirection(currentScrollY > lastScrollY ? 'down' : 'up');
          lastScrollY = currentScrollY;
        }

        const rect = el.getBoundingClientRect();
        const windowH = window.innerHeight;
        const inView = rect.top < windowH * enterViewportRatio && rect.bottom > exitTopOffset;
        setIsVisible(inView);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, [enterViewportRatio, exitTopOffset]);

  const getTransitionClass = (orderDown: number, orderUp: number, isScaleElement = false) => {
    if (!isVisible) {
      return isScaleElement
        ? 'opacity-0 translate-y-7 scale-[0.98] duration-500 delay-0'
        : 'opacity-0 translate-y-7 duration-500 delay-0';
    }

    const activeIndex = scrollDirection === 'down' ? orderDown : orderUp;
    const clampedIndex = Math.min(Math.max(activeIndex, 0), STAGGER_DELAYS.length - 1);
    const activeDelay = STAGGER_DELAYS[clampedIndex];

    return isScaleElement
      ? `opacity-100 translate-y-0 scale-100 duration-1000 ${activeDelay}`
      : `opacity-100 translate-y-0 duration-900 ${activeDelay}`;
  };

  return { ref, isVisible, scrollDirection, getTransitionClass };
}
