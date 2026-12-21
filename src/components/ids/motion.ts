'use client';

import { useEffect, useLayoutEffect, type RefObject, type DependencyList } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Runs GSAP setup scoped to a container. Animations are only created when the
 * visitor has not asked for reduced motion; everything is reverted on unmount,
 * so timelines and ScrollTriggers never leak between route changes.
 */
export function useGsap(
  scope: RefObject<HTMLElement | null>,
  setup: (self: { isDesktop: boolean }) => void | (() => void),
  deps: DependencyList = []
) {
  useIsoLayoutEffect(() => {
    if (!scope.current) return;
    const mm = gsap.matchMedia(scope.current);
    mm.add(
      { motion: MOTION_OK, isDesktop: '(min-width: 1024px)' },
      (ctx) => {
        const { motion, isDesktop } = ctx.conditions as { motion: boolean; isDesktop: boolean };
        if (!motion) return;
        return setup({ isDesktop });
      }
    );
    return () => mm.revert();
  }, deps);
}
