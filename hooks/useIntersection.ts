'use client';

/**
 * useIntersection Hook
 *
 * Detects when an element enters the viewport using IntersectionObserver
 * Useful for triggering scroll-based animations
 *
 * @param options - IntersectionObserver options
 * @returns [ref, isIntersecting] - Ref to attach to element and intersection state
 */

import { useEffect, useRef, useState } from 'react';

interface UseIntersectionOptions {
  threshold?: number | number[];
  root?: Element | null;
  rootMargin?: string;
  triggerOnce?: boolean; // Only trigger once when element enters viewport
}

export function useIntersection<T extends HTMLElement = HTMLElement>(
  options: UseIntersectionOptions = {}
): [React.RefObject<T>, boolean] {
  const {
    threshold = 0.1,
    root = null,
    rootMargin = '0px',
    triggerOnce = true,
  } = options;

  const ref = useRef<T>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Skip if already triggered and triggerOnce is true
    if (triggerOnce && hasTriggered) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isElementIntersecting = entry.isIntersecting;

        if (isElementIntersecting) {
          setIsIntersecting(true);
          if (triggerOnce) {
            setHasTriggered(true);
          }
        } else if (!triggerOnce) {
          setIsIntersecting(false);
        }
      },
      {
        threshold,
        root,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, root, rootMargin, triggerOnce, hasTriggered]);

  return [ref, isIntersecting];
}

/**
 * Alternative: useIntersectionMultiple
 *
 * For observing multiple elements at once
 * Returns a map of element IDs to their intersection states
 */
export function useIntersectionMultiple<T extends HTMLElement = HTMLElement>(
  options: UseIntersectionOptions = {}
) {
  const {
    threshold = 0.1,
    root = null,
    rootMargin = '0px',
  } = options;

  const [entries, setEntries] = useState<Map<Element, boolean>>(new Map());
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (observedEntries) => {
        setEntries((prev) => {
          const newMap = new Map(prev);
          observedEntries.forEach((entry) => {
            newMap.set(entry.target, entry.isIntersecting);
          });
          return newMap;
        });
      },
      {
        threshold,
        root,
        rootMargin,
      }
    );

    return () => {
      observerRef.current?.disconnect();
    };
  }, [threshold, root, rootMargin]);

  const observe = (element: T | null) => {
    if (element && observerRef.current) {
      observerRef.current.observe(element);
    }
  };

  const unobserve = (element: T | null) => {
    if (element && observerRef.current) {
      observerRef.current.unobserve(element);
    }
  };

  return { entries, observe, unobserve };
}
