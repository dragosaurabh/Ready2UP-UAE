'use client';

/**
 * Addons Component
 *
 * Display add-on services and customization options with:
 * - Grid layout (responsive)
 * - Hover animations
 * - Clear pricing
 * - CTA buttons
 */

import React from 'react';
import { motion } from 'framer-motion';
import { FaPlus } from 'react-icons/fa';
import type { PricingTranslations } from './types';

interface AddonsProps {
  translations: PricingTranslations;
  locale: string;
}

export default function Addons({ translations, locale }: AddonsProps) {
  const { addons } = translations;
  const isRTL = locale === 'ar';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section className="py-16 bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
            {addons.title}
          </h2>
          <p className="text-lg text-gray-600">{addons.subtitle}</p>
        </div>

        {/* Addons Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {addons.items.map((addon, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white border border-gray-200 rounded-premium p-6 hover:shadow-premium transition-all duration-300"
            >
              {/* Addon Header */}
              <div className="mb-4">
                <h3 className="text-xl font-bold text-navy-900 mb-2 flex items-center gap-2">
                  <FaPlus className="text-primary-600 text-sm" aria-hidden="true" />
                  {addon.name}
                </h3>
                <p className="text-sm text-gray-600">{addon.description}</p>
              </div>

              {/* Price */}
              <div className="mb-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-navy-900">
                    {addon.price}
                  </span>
                  <span className="text-lg font-semibold text-gray-600">
                    {addon.currency}
                  </span>
                </div>
                <p className="text-sm text-gray-500">{addon.period}</p>
              </div>

              {/* CTA Button */}
              <a
                href={`${locale === 'ar' ? '/ar' : ''}/contact?addon=${encodeURIComponent(addon.name)}`}
                className="block w-full py-3 px-4 text-center font-semibold text-primary-600 border-2 border-primary-600 rounded-lg hover:bg-primary-50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                aria-label={`${addon.cta} - ${addon.name}`}
              >
                {addon.cta}
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
