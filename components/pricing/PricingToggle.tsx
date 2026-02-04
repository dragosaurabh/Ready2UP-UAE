'use client';

/**
 * PricingToggle Component
 *
 * Monthly/Yearly billing toggle with:
 * - Accessible toggle switch
 * - Savings badge for yearly
 * - Updates pricing context
 * - Announces changes to screen readers
 */

import React from 'react';
import { motion } from 'framer-motion';
import { usePricing } from './PricingContext';
import type { PricingTranslations } from './types';

interface PricingToggleProps {
  translations: PricingTranslations;
}

export default function PricingToggle({ translations }: PricingToggleProps) {
  const { billingPeriod, setBillingPeriod, isRTL } = usePricing();
  const { toggle } = translations;

  const handleToggle = () => {
    const newPeriod = billingPeriod === 'monthly' ? 'yearly' : 'monthly';
    setBillingPeriod(newPeriod);
  };

  const isYearly = billingPeriod === 'yearly';

  return (
    <div className="flex flex-col items-center justify-center py-8" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Toggle Container */}
      <div className="flex items-center gap-4 bg-white rounded-premium p-2 shadow-md">
        {/* Monthly Button */}
        <button
          type="button"
          onClick={() => setBillingPeriod('monthly')}
          className={`
            relative px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-300
            ${
              !isYearly
                ? 'bg-gradient-premium text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            }
          `}
          aria-pressed={!isYearly}
          aria-label={`${toggle.monthly} billing`}
        >
          {toggle.monthly}
        </button>

        {/* Yearly Button with Badge */}
        <button
          type="button"
          onClick={() => setBillingPeriod('yearly')}
          className={`
            relative px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-300
            ${
              isYearly
                ? 'bg-gradient-premium text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            }
          `}
          aria-pressed={isYearly}
          aria-label={`${toggle.yearly} billing - ${toggle.saveLabel} ${toggle.monthsFree}`}
        >
          {toggle.yearly}
          {/* Savings Badge */}
          <span
            className={`
              absolute -top-2 ${isRTL ? '-left-2' : '-right-2'}
              bg-green-500 text-white text-xs px-2 py-1 rounded-full whitespace-nowrap
              ${isYearly ? 'opacity-100' : 'opacity-70'}
            `}
          >
            {toggle.saveLabel}
          </span>
        </button>
      </div>

      {/* Savings Message */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: isYearly ? 1 : 0, y: isYearly ? 0 : -10 }}
        transition={{ duration: 0.3 }}
        className="mt-4 text-center"
      >
        {isYearly && (
          <p className="text-sm font-medium text-green-600 flex items-center gap-2 justify-center">
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span>{toggle.monthsFree}</span>
          </p>
        )}
      </motion.div>
    </div>
  );
}
