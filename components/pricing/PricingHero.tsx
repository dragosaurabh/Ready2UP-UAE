'use client';

/**
 * PricingHero Component
 *
 * Premium hero section for pricing page with:
 * - Left-aligned text column
 * - Right-side illustration
 * - Trust chips
 * - Animated entrance with Framer Motion
 * - Respects prefers-reduced-motion
 */

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaCheckCircle, FaRocket, FaHeadset } from 'react-icons/fa';
import { useReducedMotion } from './useReducedMotion';
import type { PricingTranslations } from './types';

interface PricingHeroProps {
  translations: PricingTranslations;
  locale: string;
}

export default function PricingHero({ translations, locale }: PricingHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const isRTL = locale === 'ar';
  const { hero } = translations;

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
        delayChildren: prefersReducedMotion ? 0 : 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.5, ease: 'easeOut' },
    },
  };

  const trustChips = [
    { icon: FaCheckCircle, text: hero.trustChips.guarantee, color: 'text-green-600' },
    { icon: FaRocket, text: hero.trustChips.delivery, color: 'text-blue-600' },
    { icon: FaHeadset, text: hero.trustChips.support, color: 'text-purple-600' },
  ];

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50 pt-28 pb-16 md:pt-32 md:pb-20"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Column: Text Content */}
          <motion.div variants={itemVariants} className="text-center lg:text-left">
            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy-900 mb-4 leading-tight"
            >
              {hero.title}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-navy-700 mb-4 font-medium"
            >
              {hero.subtitle}
            </motion.p>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-base md:text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0"
            >
              {hero.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 mb-8 justify-center lg:justify-start"
            >
              <a
                href={`${locale === 'ar' ? '/ar' : ''}/contact`}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white rounded-premium bg-gradient-premium hover:shadow-premium-lg transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                aria-label={hero.ctaPrimary}
              >
                {hero.ctaPrimary}
              </a>
              <a
                href={`${locale === 'ar' ? '/ar' : ''}/contact`}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-primary-600 bg-white border-2 border-primary-600 rounded-premium hover:bg-primary-50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                aria-label={hero.ctaSecondary}
              >
                {hero.ctaSecondary}
              </a>
            </motion.div>

            {/* Trust Chips */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              {trustChips.map((chip, index) => {
                const Icon = chip.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md"
                  >
                    <Icon className={`text-lg ${chip.color}`} aria-hidden="true" />
                    <span className="text-sm font-medium text-gray-700">{chip.text}</span>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Column: Illustration */}
          <motion.div
            variants={itemVariants}
            className="relative hidden lg:block"
          >
            <div className="relative w-full h-[400px] rounded-premium-lg overflow-hidden shadow-premium-lg">
              {/* Placeholder illustration - will be replaced with actual image */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500 via-primary-600 to-accent-600 flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <div className="text-6xl mb-4">💰</div>
                  <h3 className="text-3xl font-bold mb-2">999 AED</h3>
                  <p className="text-lg opacity-90">Starting Price</p>
                </div>
              </div>

              {/* Floating elements for visual interest */}
              {!prefersReducedMotion && (
                <>
                  <motion.div
                    className="absolute top-8 right-8 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-lg"
                    animate={{
                      y: [0, -10, 0],
                      rotate: [0, 5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                  <motion.div
                    className="absolute bottom-12 left-8 w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full"
                    animate={{
                      y: [0, 10, 0],
                      x: [0, 5, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: 0.5,
                    }}
                  />
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
