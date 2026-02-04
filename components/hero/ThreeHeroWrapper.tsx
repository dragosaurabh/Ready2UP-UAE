'use client';

import { Suspense, lazy } from 'react';
import ThreeHeroLoader from './ThreeHeroLoader';

// Lazy load the 3D component to avoid SSR issues and reduce initial bundle
const ThreeHero = lazy(() => import('./ThreeHero'));

interface ThreeHeroWrapperProps {
  enable3D?: boolean;
  className?: string;
}

/**
 * ThreeHeroWrapper
 *
 * Dynamically imports the R3F canvas to:
 * - Avoid SSR hydration issues
 * - Reduce initial bundle size
 * - Show loading state while 3D assets load
 * - Gracefully fallback on errors
 */
export default function ThreeHeroWrapper({
  enable3D = true,
  className = ''
}: ThreeHeroWrapperProps) {
  if (!enable3D) {
    return null;
  }

  return (
    <Suspense fallback={<ThreeHeroLoader className={className} />}>
      <ThreeHero enable3D={enable3D} className={className} />
    </Suspense>
  );
}
