'use client';

/**
 * AnimatedCard Component
 *
 * Card with hover interactions:
 * - Lift effect (translateY + shadow)
 * - Scale on hover
 * - Border glow
 * - Optional tilt effect
 */

import { motion, HTMLMotionProps } from 'framer-motion';
import { useReducedMotion } from '@/hooks';

interface AnimatedCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: React.ReactNode;
  hoverEffect?: 'lift' | 'scale' | 'glow' | 'none';
  glowColor?: 'primary' | 'accent' | 'none';
  className?: string;
}

export function AnimatedCard({
  children,
  hoverEffect = 'lift',
  glowColor = 'none',
  className = '',
  ...props
}: AnimatedCardProps) {
  const prefersReducedMotion = useReducedMotion();

  const hoverVariants = {
    lift: {
      y: -8,
      boxShadow: '0 20px 40px rgba(11, 12, 30, 0.12)',
      transition: { duration: 0.22, ease: [0.22, 0.9, 0.26, 1] },
    },
    scale: {
      scale: 1.03,
      boxShadow: '0 12px 24px rgba(11, 12, 30, 0.08)',
      transition: { duration: 0.22, ease: [0.22, 0.9, 0.26, 1] },
    },
    glow: {
      boxShadow:
        glowColor === 'primary'
          ? '0 0 20px rgba(99, 102, 241, 0.4), 0 8px 24px rgba(11, 12, 30, 0.08)'
          : glowColor === 'accent'
          ? '0 0 20px rgba(168, 85, 247, 0.4), 0 8px 24px rgba(11, 12, 30, 0.08)'
          : '0 12px 24px rgba(11, 12, 30, 0.08)',
      transition: { duration: 0.22, ease: [0.22, 0.9, 0.26, 1] },
    },
    none: {},
  };

  const motionProps = prefersReducedMotion
    ? {}
    : {
        whileHover: hoverVariants[hoverEffect],
        transition: { duration: 0.22, ease: [0.22, 0.9, 0.26, 1] },
      };

  return (
    <motion.div
      className={`relative rounded-2xl bg-white p-6 shadow-soft transition-shadow ${className}`}
      {...motionProps}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * FeatureCard Component
 *
 * Special card for feature sections with icon animation
 */
interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

export function FeatureCard({
  icon,
  title,
  description,
  className = '',
}: FeatureCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatedCard hoverEffect="lift" className={className}>
      <motion.div
        className="mb-4 w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white shadow-lg"
        whileHover={
          !prefersReducedMotion
            ? {
                scale: 1.1,
                rotate: 5,
                transition: { duration: 0.2 },
              }
            : {}
        }
      >
        {icon}
      </motion.div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </AnimatedCard>
  );
}

/**
 * PricingCard Component
 *
 * Special card for pricing with pulse highlight effect
 */
interface PricingCardProps {
  plan: string;
  price: string | number;
  currency?: string;
  period?: string;
  features: string[];
  highlighted?: boolean;
  className?: string;
  onSelect?: () => void;
}

export function PricingCard({
  plan,
  price,
  currency = 'AED',
  period = '/month',
  features,
  highlighted = false,
  className = '',
  onSelect,
}: PricingCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={`relative rounded-2xl p-8 ${
        highlighted
          ? 'bg-gradient-to-br from-primary-600 to-accent-600 text-white shadow-premium'
          : 'bg-white text-gray-900 shadow-soft'
      } ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: [0.22, 0.9, 0.26, 1] }}
      whileHover={
        !prefersReducedMotion
          ? {
              y: -8,
              boxShadow: highlighted
                ? '0 30px 60px rgba(99, 102, 241, 0.3)'
                : '0 20px 40px rgba(11, 12, 30, 0.12)',
            }
          : {}
      }
    >
      {highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full text-white text-sm font-bold shadow-md">
          Most Popular
        </div>
      )}

      <div className="mb-6">
        <h3
          className={`text-2xl font-bold mb-2 ${
            highlighted ? 'text-white' : 'text-gray-900'
          }`}
        >
          {plan}
        </h3>
        <div className="flex items-baseline gap-1">
          <span
            className={`text-4xl font-bold ${
              highlighted ? 'text-white' : 'text-primary-600'
            }`}
          >
            {price}
          </span>
          <span
            className={`text-lg ${
              highlighted ? 'text-white/80' : 'text-gray-600'
            }`}
          >
            {currency}
          </span>
          <span
            className={`text-sm ${
              highlighted ? 'text-white/70' : 'text-gray-500'
            }`}
          >
            {period}
          </span>
        </div>
      </div>

      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <motion.li
            key={index}
            className="flex items-start gap-2"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
          >
            <svg
              className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                highlighted ? 'text-white' : 'text-primary-600'
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span
              className={highlighted ? 'text-white/90' : 'text-gray-600'}
            >
              {feature}
            </span>
          </motion.li>
        ))}
      </ul>

      <motion.button
        className={`w-full py-3 px-6 rounded-xl font-semibold transition-all ${
          highlighted
            ? 'bg-white text-primary-600 hover:shadow-lg'
            : 'bg-gradient-to-r from-primary-600 to-accent-600 text-white hover:shadow-premium'
        }`}
        whileHover={!prefersReducedMotion ? { scale: 1.02 } : {}}
        whileTap={!prefersReducedMotion ? { scale: 0.98 } : {}}
        onClick={onSelect}
      >
        Get Started
      </motion.button>
    </motion.div>
  );
}
