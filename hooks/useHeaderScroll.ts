/**
 * useHeaderScroll Hook
 *
 * Detects scroll position for header transparency/opacity changes
 * Optimized with passive listener and requestAnimationFrame
 */

import { useEffect, useState } from 'react';

interface UseHeaderScrollOptions {
  threshold?: number;
  enabled?: boolean;
}

export default function useHeaderScroll({
  threshold = 40,
  enabled = true,
}: UseHeaderScrollOptions = {}): boolean {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > threshold;
          setIsScrolled(scrolled);
          ticking = false;
        });
        ticking = true;
      }
    };

    // Initial check
    handleScroll();

    // Add scroll listener with passive flag for better performance
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [threshold, enabled]);

  return isScrolled;
}
