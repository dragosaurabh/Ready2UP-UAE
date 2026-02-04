'use client';

/**
 * useScrollTrigger Hook
 *
 * Detects scroll position and provides utilities for scroll-based animations
 * Useful for header transformations, scroll progress, etc.
 */

import { useEffect, useState, useCallback } from 'react';

interface UseScrollTriggerOptions {
  threshold?: number; // Scroll position to trigger (in pixels)
  debounce?: number; // Debounce delay in ms
}

export function useScrollTrigger(options: UseScrollTriggerOptions = {}) {
  const { threshold = 50, debounce = 10 } = options;

  const [scrollY, setScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('down');
  const [prevScrollY, setPrevScrollY] = useState(0);

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;

    setScrollY(currentScrollY);
    setIsScrolled(currentScrollY > threshold);

    // Determine scroll direction
    if (currentScrollY > prevScrollY) {
      setScrollDirection('down');
    } else if (currentScrollY < prevScrollY) {
      setScrollDirection('up');
    }

    setPrevScrollY(currentScrollY);
  }, [threshold, prevScrollY]);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const debouncedHandleScroll = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleScroll, debounce);
    };

    // Initial check
    handleScroll();

    window.addEventListener('scroll', debouncedHandleScroll, { passive: true });

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('scroll', debouncedHandleScroll);
    };
  }, [handleScroll, debounce]);

  return {
    scrollY,
    isScrolled,
    scrollDirection,
  };
}

/**
 * useScrollProgress Hook
 *
 * Calculates scroll progress as a percentage (0-100)
 * Useful for scroll indicators and progress bars
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const calculateProgress = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;

      const totalScroll = documentHeight - windowHeight;
      const currentProgress = (scrollTop / totalScroll) * 100;

      setProgress(Math.min(Math.max(currentProgress, 0), 100));
    };

    calculateProgress();

    window.addEventListener('scroll', calculateProgress, { passive: true });
    window.addEventListener('resize', calculateProgress);

    return () => {
      window.removeEventListener('scroll', calculateProgress);
      window.removeEventListener('resize', calculateProgress);
    };
  }, []);

  return progress;
}

/**
 * useElementScrollProgress Hook
 *
 * Calculates scroll progress for a specific element
 * Returns 0 when element top enters viewport, 100 when element bottom leaves viewport
 */
export function useElementScrollProgress(elementRef: React.RefObject<HTMLElement>) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const calculateProgress = () => {
      if (!elementRef.current) return;

      const element = elementRef.current;
      const rect = element.getBoundingClientRect();
      const elementTop = rect.top;
      const elementHeight = rect.height;
      const windowHeight = window.innerHeight;

      // Calculate progress from 0 (top enters viewport) to 100 (bottom leaves viewport)
      const totalDistance = windowHeight + elementHeight;
      const currentDistance = windowHeight - elementTop;
      const currentProgress = (currentDistance / totalDistance) * 100;

      setProgress(Math.min(Math.max(currentProgress, 0), 100));
    };

    calculateProgress();

    window.addEventListener('scroll', calculateProgress, { passive: true });
    window.addEventListener('resize', calculateProgress);

    return () => {
      window.removeEventListener('scroll', calculateProgress);
      window.removeEventListener('resize', calculateProgress);
    };
  }, [elementRef]);

  return progress;
}
