'use client';

/**
 * PricingCard Component
 *
 * Individual pricing plan card with:
 * - Featured variant with gradient border
 * - Animated price transitions
 * - Feature list with checkmarks
 * - Delivery and support info
 * - Accessible CTA button
 */

import React from 'react';
import { motion } from 'framer-motion';
import { FaCheck, FaClock, FaHeadset } from 'react-icons/fa';
import { usePricing } from './PricingContext';
import type { PlanData } from './types';

interface PricingCardProps {
  planKey: string;
  plan: PlanData;
  featured?: boolean;
  index?: number;
  locale: string;
}

export default function PricingCard({
  planKey,
  plan,
  featured = false,
  index = 0,
  locale,
}: PricingCardProps) {
  const { billingPeriod, isRTL } = usePricing();
  const isYearly = billingPeriod === 'yearly';

  // Calculate display price
  const price = isYearly ? plan.priceYearly : plan.priceMonthly;
  const period = isYearly ? plan.periodYearly : plan.period;

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.1,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={`
        relative h-full flex flex-col
        ${featured ? 'lg:scale-105 lg:-mt-4 lg:mb-4' : ''}
      `}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Card Container */}
      <div
        className={`
          relative h-full flex flex-col
          bg-white rounded-premium-lg overflow-hidden
          transition-all duration-300
          ${
            featured
              ? 'shadow-premium-lg border-2 border-transparent bg-gradient-to-br from-white via-white to-primary-50'
              : 'shadow-premium hover:shadow-premium-lg border border-gray-200'
          }
        `}
      >
        {/* Gradient Border for Featured */}
        {featured && (
          <div className="absolute inset-0 rounded-premium-lg p-[2px] bg-gradient-premium -z-10" />
        )}

        {/* Badge */}
        {plan.badge && (
          <div className="absolute top-4 right-4 bg-gradient-premium text-white px-3 py-1 rounded-full text-xs font-bold shadow-md z-10">
            {plan.badge}
          </div>
        )}

        {/* Card Content */}
        <div className="p-8 flex flex-col flex-grow">
          {/* Plan Name & Tagline */}
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-navy-900 mb-2">{plan.name}</h3>
            <p className="text-sm text-gray-600">{plan.tagline}</p>
          </div>

          {/* Price Block */}
          <div className="mb-8">
            <div className="flex items-baseline gap-2">
              <motion.span
                key={`${planKey}-${billingPeriod}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-5xl font-bold text-navy-900"
              >
                {price.toLocaleString()}
              </motion.span>
              <span className="text-xl font-semibold text-gray-600">{plan.currency}</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">{period}</p>
          </div>

          {/* Features List */}
          <ul className="space-y-4 mb-8 flex-grow">
            {plan.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <FaCheck
                  className={`
                    text-sm mt-1 flex-shrink-0
                    ${featured ? 'text-primary-600' : 'text-green-500'}
                  `}
                  aria-hidden="true"
                />
                <span className="text-sm text-gray-700">{feature}</span>
              </li>
            ))}
          </ul>

          {/* Delivery & Support Info */}
          <div className="flex items-center gap-4 mb-6 pb-6 border-t border-gray-200 pt-6">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FaClock className="text-primary-600" aria-hidden="true" />
              <span>{plan.delivery}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FaHeadset className="text-primary-600" aria-hidden="true" />
              <span>{plan.support}</span>
            </div>
          </div>

          {/* CTA Button */}
          <a
            href={`${locale === 'ar' ? '/ar' : ''}/contact?plan=${planKey}`}
            className={`
              block w-full py-4 px-6 text-center font-semibold rounded-premium
              transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
              ${
                featured
                  ? 'bg-gradient-premium text-white hover:shadow-premium-lg hover:scale-105'
                  : 'bg-primary-600 text-white hover:bg-primary-700 hover:shadow-md'
              }
            `}
            aria-label={plan.ctaLabel}
          >
            {plan.cta}
          </a>
        </div>
      </div>
    </motion.div>
  );
}
