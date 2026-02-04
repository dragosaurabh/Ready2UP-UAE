/**
 * GSAP Utilities
 *
 * Helper functions for GSAP animations
 * Includes ScrollTrigger setup, common animations, and performance utilities
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Check if reduced motion is preferred
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;

  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const dataAttr = document.documentElement.getAttribute('data-motion');

  return mediaQuery.matches || dataAttr === 'reduced';
}

/**
 * Initialize GSAP with reduced motion support
 */
export function initGSAP() {
  if (typeof window === 'undefined') return;

  // Set default ease
  gsap.defaults({
    ease: 'power2.out',
    duration: 0.6,
  });

  // Disable animations if reduced motion is preferred
  if (prefersReducedMotion()) {
    gsap.globalTimeline.timeScale(100); // Speed up to essentially instant
  }

  // Refresh ScrollTrigger on resize (debounced)
  let resizeTimeout: NodeJS.Timeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);
  });
}

/**
 * Fade In with Stagger
 *
 * Animates elements with fade + slide up, with optional stagger
 */
export function fadeInStagger(
  selector: string | Element | Element[],
  options: {
    stagger?: number;
    duration?: number;
    y?: number;
    delay?: number;
    trigger?: string | Element;
    start?: string;
    once?: boolean;
  } = {}
) {
  const {
    stagger = 0.08,
    duration = 0.6,
    y = 24,
    delay = 0,
    trigger = selector,
    start = 'top 80%',
    once = true,
  } = options;

  if (prefersReducedMotion()) {
    return gsap.set(selector, { opacity: 1, y: 0 });
  }

  return gsap.from(selector, {
    y,
    opacity: 0,
    stagger,
    duration,
    delay,
    ease: 'power3.out',
    scrollTrigger: {
      trigger,
      start,
      once,
      toggleActions: 'play none none none',
    },
  });
}

/**
 * Float Animation
 *
 * Creates a subtle floating animation (yoyo loop)
 */
export function floatAnimation(
  selector: string | Element,
  options: {
    y?: number;
    duration?: number;
    ease?: string;
  } = {}
) {
  const { y = -12, duration = 3, ease = 'sine.inOut' } = options;

  if (prefersReducedMotion()) {
    return gsap.timeline();
  }

  return gsap.to(selector, {
    y,
    repeat: -1,
    yoyo: true,
    ease,
    duration,
  });
}

/**
 * Scale In Animation
 *
 * Scales element from small to normal size with fade
 */
export function scaleIn(
  selector: string | Element | Element[],
  options: {
    scale?: number;
    duration?: number;
    delay?: number;
    trigger?: string | Element;
    start?: string;
  } = {}
) {
  const {
    scale = 0.9,
    duration = 0.5,
    delay = 0,
    trigger = selector,
    start = 'top 80%',
  } = options;

  if (prefersReducedMotion()) {
    return gsap.set(selector, { opacity: 1, scale: 1 });
  }

  return gsap.from(selector, {
    scale,
    opacity: 0,
    duration,
    delay,
    ease: 'back.out(1.2)',
    scrollTrigger: {
      trigger,
      start,
      once: true,
    },
  });
}

/**
 * Parallax Effect
 *
 * Creates a parallax scroll effect on an element
 */
export function parallax(
  selector: string | Element,
  options: {
    yPercent?: number;
    trigger?: string | Element;
    start?: string;
    end?: string;
    scrub?: boolean | number;
  } = {}
) {
  const {
    yPercent = -20,
    trigger = selector,
    start = 'top bottom',
    end = 'bottom top',
    scrub = true,
  } = options;

  if (prefersReducedMotion()) {
    return gsap.timeline();
  }

  return gsap.to(selector, {
    yPercent,
    ease: 'none',
    scrollTrigger: {
      trigger,
      start,
      end,
      scrub,
    },
  });
}

/**
 * Number Counter Animation
 *
 * Animates a number from start to end with custom formatter
 */
export function animateNumber(
  element: Element | null,
  options: {
    from?: number;
    to: number;
    duration?: number;
    formatter?: (value: number) => string;
    onUpdate?: (value: number) => void;
  }
) {
  if (!element) return gsap.timeline();

  const {
    from = 0,
    to,
    duration = 1.5,
    formatter = (val) => Math.round(val).toString(),
    onUpdate,
  } = options;

  if (prefersReducedMotion()) {
    element.textContent = formatter(to);
    return gsap.timeline();
  }

  const obj = { value: from };

  return gsap.to(obj, {
    value: to,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      if (element) {
        element.textContent = formatter(obj.value);
      }
      if (onUpdate) {
        onUpdate(obj.value);
      }
    },
  });
}

/**
 * Split Text Lines Animation
 *
 * Animates text lines with stagger (requires text to be split into lines)
 */
export function splitTextAnimation(
  selector: string | Element,
  options: {
    stagger?: number;
    duration?: number;
    y?: number;
    delay?: number;
  } = {}
) {
  const { stagger = 0.08, duration = 0.7, y = 30, delay = 0 } = options;

  if (prefersReducedMotion()) {
    return gsap.set(`${selector} .line`, { opacity: 1, y: 0 });
  }

  return gsap.from(`${selector} .line`, {
    y,
    opacity: 0,
    stagger,
    duration,
    delay,
    ease: 'power3.out',
  });
}

/**
 * Cleanup GSAP
 *
 * Kill all GSAP animations and ScrollTriggers
 * Call this in cleanup functions (useEffect return)
 */
export function cleanupGSAP() {
  gsap.killTweensOf('*');
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}

/**
 * Batch ScrollTrigger for multiple elements
 *
 * More performant way to animate many elements with ScrollTrigger
 */
export function batchScrollTrigger(
  selector: string,
  options: {
    batchMax?: number;
    onEnter?: (batch: Element[]) => void;
    start?: string;
    once?: boolean;
  } = {}
) {
  const { batchMax = 3, onEnter, start = 'top 80%', once = true } = options;

  if (prefersReducedMotion() && onEnter) {
    const elements = document.querySelectorAll(selector);
    onEnter(Array.from(elements));
    return;
  }

  ScrollTrigger.batch(selector, {
    batchMax,
    onEnter: onEnter || ((batch) => {
      gsap.from(batch, {
        y: 24,
        opacity: 0,
        stagger: 0.06,
        duration: 0.6,
        ease: 'power3.out',
      });
    }),
    start,
    once,
  });
}

export { gsap, ScrollTrigger };
