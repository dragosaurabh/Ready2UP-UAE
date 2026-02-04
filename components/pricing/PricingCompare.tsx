'use client';

/**
 * PricingCompare Component
 *
 * Expandable comparison table with:
 * - Expand/collapse functionality
 * - Responsive horizontal scrolling on mobile
 * - Sticky left column on desktop
 * - Keyboard accessible
 * - Staggered animation on reveal
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaChevronUp, FaCheck, FaTimes } from 'react-icons/fa';
import type { PricingTranslations } from './types';

interface PricingCompareProps {
  translations: PricingTranslations;
  locale: string;
}

export default function PricingCompare({ translations, locale }: PricingCompareProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { compare, plans } = translations;
  const isRTL = locale === 'ar';

  const planKeys = ['starter', 'business', 'premium'];

  // Toggle expand/collapse
  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: 'auto',
      transition: {
        duration: 0.4,
        ease: 'easeOut',
        staggerChildren: 0.05,
      },
    },
    exit: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: 'easeIn',
      },
    },
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3 },
    },
  };

  // Helper to render cell value
  const renderCellValue = (value: string) => {
    if (value.toLowerCase() === 'included' || value.toLowerCase() === 'مشمول') {
      return <FaCheck className="text-green-500 mx-auto" aria-label="Included" />;
    }
    if (value.toLowerCase().includes('not included') || value.toLowerCase().includes('غير مشمول')) {
      return <FaTimes className="text-gray-300 mx-auto" aria-label="Not included" />;
    }
    return <span className="text-sm text-gray-700">{value}</span>;
  };

  return (
    <section className="py-16 bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
            {compare.title}
          </h2>
          <p className="text-lg text-gray-600 mb-6">{compare.subtitle}</p>

          {/* Expand/Collapse Button */}
          <button
            type="button"
            onClick={handleToggle}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-primary-600 text-primary-600 font-semibold rounded-premium hover:bg-primary-50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            aria-expanded={isExpanded}
            aria-controls="comparison-table"
          >
            <span>{isExpanded ? compare.collapse : compare.expand}</span>
            {isExpanded ? (
              <FaChevronUp aria-hidden="true" />
            ) : (
              <FaChevronDown aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Comparison Table */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              id="comparison-table"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="overflow-hidden"
            >
              <div className="bg-white rounded-premium-lg shadow-premium overflow-x-auto">
                <table className="w-full min-w-[640px]">
                  {/* Table Header */}
                  <thead>
                    <tr className="border-b-2 border-gray-200 bg-gray-50">
                      <th className="sticky left-0 z-10 bg-gray-50 px-6 py-4 text-left font-semibold text-navy-900">
                        Feature
                      </th>
                      {planKeys.map((key) => (
                        <th
                          key={key}
                          className="px-6 py-4 text-center font-semibold text-navy-900"
                        >
                          {plans[key].name}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  {/* Table Body */}
                  <tbody>
                    {Object.entries(compare.features).map(([featureKey, featureName], index) => (
                      <motion.tr
                        key={featureKey}
                        variants={rowVariants}
                        className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                      >
                        <td className="sticky left-0 z-10 bg-white px-6 py-4 font-medium text-gray-900">
                          {featureName}
                        </td>
                        {planKeys.map((planKey) => (
                          <td key={`${planKey}-${featureKey}`} className="px-6 py-4 text-center">
                            {renderCellValue(compare.values[planKey][featureKey])}
                          </td>
                        ))}
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Scroll Hint */}
              <div className="md:hidden text-center mt-4">
                <p className="text-sm text-gray-500">← Scroll horizontally to see all plans →</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
