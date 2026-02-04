'use client';

/**
 * AnimatedButton Component
 *
 * Button with tasteful micro-interactions:
 * - Hover: lift + shadow + subtle scale
 * - Tap: scale down
 * - Focus: visible ring
 * - Shine effect on hover
 *
 * Respects prefers-reduced-motion
 */

import { motion, HTMLMotionProps } from 'framer-motion';
import { useReducedMotion } from '@/hooks';
import { forwardRef } from 'react';

interface AnimatedButtonProps extends Omit<HTMLMotionProps<'button'>, 'type'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  shine?: boolean;
  children: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
}

export const AnimatedButton = forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  function AnimatedButton(
    {
      variant = 'primary',
      size = 'md',
      shine = true,
      children,
      className = '',
      disabled = false,
      type = 'button',
      ...props
    },
    ref
  ) {
    const prefersReducedMotion = useReducedMotion();

    // Variant styles
    const variantClasses = {
      primary:
        'bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg hover:shadow-premium border-none',
      secondary:
        'bg-white text-gray-700 border-2 border-gray-300 hover:border-primary-600 hover:text-primary-600',
      outline:
        'bg-transparent text-primary-600 border-2 border-primary-600 hover:bg-primary-50',
      ghost:
        'bg-transparent text-gray-700 hover:bg-gray-100 border-none',
    };

    // Size styles
    const sizeClasses = {
      sm: 'px-4 py-2 text-sm rounded-lg',
      md: 'px-6 py-3 text-base rounded-xl',
      lg: 'px-8 py-4 text-lg rounded-2xl',
    };

    const baseClasses =
      'relative font-semibold overflow-hidden transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const motionProps = prefersReducedMotion
      ? {}
      : {
          whileHover: disabled
            ? {}
            : {
                y: -6,
                scale: 1.02,
                transition: { duration: 0.18, ease: [0.22, 0.9, 0.26, 1] },
              },
          whileTap: disabled
            ? {}
            : {
                scale: 0.98,
                y: 0,
                transition: { duration: 0.08, ease: [0.4, 0, 0.2, 1] },
              },
        };

    return (
      <motion.button
        ref={ref}
        type={type}
        className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
        disabled={disabled}
        {...motionProps}
        {...props}
      >
        {/* Shine effect overlay */}
        {shine && variant === 'primary' && !disabled && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            initial={{ x: '-100%' }}
            whileHover={{
              x: '100%',
              transition: { duration: 0.6, ease: 'easeInOut' },
            }}
            style={{ pointerEvents: 'none' }}
          />
        )}

        {/* Button content */}
        <span className="relative z-10 flex items-center justify-center gap-2">
          {children}
        </span>
      </motion.button>
    );
  }
);

/**
 * CTAButton Component
 *
 * Special CTA button with arrow and enhanced animations
 */
interface CTAButtonProps extends AnimatedButtonProps {
  showArrow?: boolean;
  arrowAnimation?: boolean;
}

export function CTAButton({
  children,
  showArrow = true,
  arrowAnimation = true,
  ...props
}: CTAButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatedButton {...props}>
      {children}
      {showArrow && (
        <motion.span
          animate={
            !prefersReducedMotion && arrowAnimation
              ? { x: [0, 4, 0] }
              : {}
          }
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          →
        </motion.span>
      )}
    </AnimatedButton>
  );
}

/**
 * IconButton Component
 *
 * Circular button for icons with rotation/scale effects
 */
interface IconButtonProps extends HTMLMotionProps<'button'> {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  rotateOnHover?: boolean;
}

export function IconButton({
  children,
  size = 'md',
  rotateOnHover = false,
  className = '',
  ...props
}: IconButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  const sizeClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
  };

  return (
    <motion.button
      className={`rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${sizeClasses[size]} ${className}`}
      whileHover={
        !prefersReducedMotion
          ? {
              scale: 1.1,
              rotate: rotateOnHover ? 15 : 0,
              transition: { duration: 0.2 },
            }
          : {}
      }
      whileTap={!prefersReducedMotion ? { scale: 0.95 } : {}}
      {...props}
    >
      {children}
    </motion.button>
  );
}
