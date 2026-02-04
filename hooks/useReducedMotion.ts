'use client';

/**
 * useReducedMotion Hook
 *
 * Respects user's preference for reduced motion
 * Returns true if user prefers reduced motion
 *
 * This hook checks both the system preference (prefers-reduced-motion)
 * and a manual override via data-motion attribute on html element
 */

import { useEffect, useState } from 'react';

export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check media query for prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent | MediaQueryList) => {
      setPrefersReducedMotion(event.matches);
    };

    // Modern browsers
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
    }
    // Legacy browsers
    else {
      mediaQuery.addListener(handleChange);
    }

    // Check for manual override via data attribute
    const observer = new MutationObserver(() => {
      const motionAttr = document.documentElement.getAttribute('data-motion');
      if (motionAttr === 'reduced') {
        setPrefersReducedMotion(true);
      } else if (motionAttr === 'full') {
        setPrefersReducedMotion(false);
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-motion'],
    });

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleChange);
      } else {
        mediaQuery.removeListener(handleChange);
      }
      observer.disconnect();
    };
  }, []);

  return prefersReducedMotion;
}

/**
 * useMotionPreference Hook
 *
 * Similar to useReducedMotion but returns 'reduced' | 'full'
 * Useful for conditional animation configurations
 */
export function useMotionPreference(): 'reduced' | 'full' {
  const reducedMotion = useReducedMotion();
  return reducedMotion ? 'reduced' : 'full';
}

/**
 * Initialize motion preference detection
 * Call this in your root layout or app component
 * Sets data-motion attribute on html element based on user preference
 */
export function initializeMotionPreference(): void {
  if (typeof window === 'undefined') return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.setAttribute('data-motion', reduced ? 'reduced' : 'full');
}
