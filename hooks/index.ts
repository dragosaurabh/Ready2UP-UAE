/**
 * Animation & Motion Hooks
 *
 * Collection of React hooks for handling animations, scroll detection,
 * intersection observers, and motion preferences
 */

export {
  useReducedMotion,
  useMotionPreference,
  initializeMotionPreference,
} from './useReducedMotion';

export {
  useIntersection,
  useIntersectionMultiple,
} from './useIntersection';

export {
  useScrollTrigger,
  useScrollProgress,
  useElementScrollProgress,
} from './useScrollTrigger';

// Re-export existing hooks
export { default as useLanguage } from './useLanguage';
export { default as useHeaderScroll } from './useHeaderScroll';
