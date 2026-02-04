'use client';

/**
 * FadeInView Component
 *
 * Wraps children with a fade-in animation that triggers when the element enters the viewport
 * Uses IntersectionObserver for performance
 */

import { motion, useAnimation, Variants } from 'framer-motion';
import { useEffect } from 'react';
import { useIntersection, useReducedMotion } from '@/hooks';

interface FadeInViewProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  delay?: number;
  duration?: number;
  distance?: number;
  threshold?: number;
  className?: string;
  triggerOnce?: boolean;
  as?: keyof typeof motion;
}

export function FadeInView({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.6,
  distance = 24,
  threshold = 0.1,
  className,
  triggerOnce = true,
  as = 'div',
}: FadeInViewProps) {
  const controls = useAnimation();
  const [ref, isIntersecting] = useIntersection<HTMLDivElement>({
    threshold,
    triggerOnce,
  });
  const prefersReducedMotion = useReducedMotion();

  const variants: Variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? distance : direction === 'down' ? -distance : 0,
      x: direction === 'left' ? distance : direction === 'right' ? -distance : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: prefersReducedMotion ? 0.01 : duration,
        delay: prefersReducedMotion ? 0 : delay,
        ease: [0.22, 0.9, 0.26, 1], // var(--e-ease)
      },
    },
  };

  useEffect(() => {
    if (isIntersecting) {
      controls.start('visible');
    } else if (!triggerOnce) {
      controls.start('hidden');
    }
  }, [isIntersecting, controls, triggerOnce]);

  const MotionComponent = motion[as] as typeof motion.div;

  return (
    <MotionComponent
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={variants}
      className={className}
    >
      {children}
    </MotionComponent>
  );
}

/**
 * StaggerContainer Component
 *
 * Wraps multiple children with staggered fade-in animations
 */
interface StaggerContainerProps {
  children: React.ReactNode;
  staggerDelay?: number;
  className?: string;
  threshold?: number;
}

export function StaggerContainer({
  children,
  staggerDelay = 0.08,
  className,
  threshold = 0.1,
}: StaggerContainerProps) {
  const controls = useAnimation();
  const [ref, isIntersecting] = useIntersection<HTMLDivElement>({ threshold });
  const prefersReducedMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : staggerDelay,
      },
    },
  };

  useEffect(() => {
    if (isIntersecting) {
      controls.start('visible');
    }
  }, [isIntersecting, controls]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={containerVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * StaggerItem Component
 *
 * Individual item to be used inside StaggerContainer
 */
interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
  distance?: number;
  as?: keyof typeof motion;
}

export function StaggerItem({
  children,
  className,
  direction = 'up',
  distance = 20,
  as = 'div',
}: StaggerItemProps) {
  const prefersReducedMotion = useReducedMotion();

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? distance : direction === 'down' ? -distance : 0,
      x: direction === 'left' ? distance : direction === 'right' ? -distance : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: prefersReducedMotion ? 0.01 : 0.5,
        ease: [0.22, 0.9, 0.26, 1],
      },
    },
  };

  const MotionComponent = motion[as] as typeof motion.div;

  return (
    <MotionComponent variants={itemVariants} className={className}>
      {children}
    </MotionComponent>
  );
}
