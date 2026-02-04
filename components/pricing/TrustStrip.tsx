'use client';

/**
 * TrustStrip Component
 *
 * Display trust indicators with:
 * - Stats (clients, satisfaction, rating)
 * - Partner badges
 * - Responsive grid layout
 * - Subtle animations
 */

import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaGoogle, FaFacebook, FaCertificate } from 'react-icons/fa';
import type { PricingTranslations } from './types';

interface TrustStripProps {
  translations: PricingTranslations;
  locale: string;
}

export default function TrustStrip({ translations, locale }: TrustStripProps) {
  const { trust } = translations;
  const isRTL = locale === 'ar';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  };

  // Map badges to icons
  const badgeIcons: { [key: string]: React.ElementType } = {
    'Google Partner': FaGoogle,
    'Meta Business Partner': FaFacebook,
    'UAE Certified': FaCertificate,
    'شريك Google': FaGoogle,
    'شريك أعمال Meta': FaFacebook,
    'معتمد في الإمارات': FaCertificate,
  };

  return (
    <section className="py-16 bg-gradient-to-br from-primary-50 to-accent-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
            {trust.title}
          </h2>
          <p className="text-lg text-gray-600">{trust.subtitle}</p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="max-w-5xl mx-auto"
        >
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {trust.stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-premium p-6 text-center shadow-premium"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-gray-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Badges Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trust.badges.map((badge, index) => {
              const Icon = badgeIcons[badge] || FaCertificate;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-white rounded-premium p-6 flex items-center justify-center gap-3 shadow-md hover:shadow-premium transition-all duration-300"
                >
                  <Icon className="text-2xl text-primary-600" aria-hidden="true" />
                  <span className="font-semibold text-navy-900">{badge}</span>
                </motion.div>
              );
            })}
          </div>

          {/* Rating Display */}
          <motion.div
            variants={itemVariants}
            className="mt-8 text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-md">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} className="text-yellow-400 text-lg" aria-hidden="true" />
                ))}
              </div>
              <span className="text-sm font-semibold text-gray-700">
                5.0 {locale === 'ar' ? 'تقييم من عملائنا' : 'from our clients'}
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
