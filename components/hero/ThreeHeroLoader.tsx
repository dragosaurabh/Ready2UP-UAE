'use client';

import { motion } from 'framer-motion';

interface ThreeHeroLoaderProps {
  className?: string;
}

/**
 * ThreeHeroLoader
 *
 * Displays while the 3D scene is loading
 * - Gradient shimmer effect
 * - Smooth pulsing animation
 * - Matches hero container dimensions
 */
export default function ThreeHeroLoader({ className = '' }: ThreeHeroLoaderProps) {
  return (
    <div
      className={`w-full h-full relative overflow-hidden rounded-2xl ${className}`}
      role="status"
      aria-label="Loading 3D visualization"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-accent-50 to-primary-100" />

      {/* Animated gradient orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-br from-primary-300 to-accent-300 rounded-full blur-3xl"
      />

      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.5,
        }}
        className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-gradient-to-br from-accent-300 to-primary-300 rounded-full blur-3xl"
      />

      {/* Center pulse */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{
            scale: [0.8, 1, 0.8],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 blur-xl"
        />
      </div>

      {/* Shimmer overlay */}
      <motion.div
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        style={{
          transform: 'skewX(-20deg)',
        }}
      />

      {/* Loading text (screen reader only) */}
      <span className="sr-only">Loading 3D visualization...</span>
    </div>
  );
}
