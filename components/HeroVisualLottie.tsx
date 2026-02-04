'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * HeroVisualLottie Component
 * Optional Lottie animation visual for ServiceHero
 * Dynamically imported to avoid blocking LCP
 *
 * Note: This is a placeholder. To use actual Lottie animations:
 * 1. Install: npm install lottie-react
 * 2. Import the Lottie component
 * 3. Replace the placeholder with actual animation data
 */
export default function HeroVisualLottie() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Placeholder for Lottie initialization
    // In production, you would:
    // import Lottie from 'lottie-react';
    // import animationData from '@/public/animations/hero.json';

    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 via-accent-50 to-primary-50"
    >
      {/* Placeholder animation - replace with actual Lottie component */}
      <div className="relative w-64 h-64">
        {/* Animated circles as placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-full h-full">
            {/* Circle 1 */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary-400/30 rounded-full animate-ping" />
            {/* Circle 2 */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-accent-400/40 rounded-full animate-pulse"
              style={{ animationDelay: '0.5s' }}
            />
            {/* Center icon */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center shadow-premium">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Instructions overlay for developers */}
      {!isLoaded && (
        <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 text-xs text-gray-600">
          <p className="font-semibold mb-1">Lottie Animation Placeholder</p>
          <p>Replace with actual Lottie animation data in production.</p>
        </div>
      )}
    </div>
  );
}
