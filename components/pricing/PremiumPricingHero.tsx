'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { ReactNode } from 'react';

interface HeroBullet {
  icon: ReactNode;
  text: string;
}

interface PremiumPricingHeroProps {
  translations: any;
  locale: string;
}

/**
 * PremiumPricingHero Component
 * Premium hero matching Services page style for Pricing page
 */
export default function PremiumPricingHero({ translations, locale }: PremiumPricingHeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const isRTL = locale === 'ar';
  const { hero } = translations;

  const heroBullets: HeroBullet[] = [
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
      ),
      text: hero.trustChips.guarantee,
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
        </svg>
      ),
      text: hero.trustChips.delivery,
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
        </svg>
      ),
      text: hero.trustChips.support,
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: shouldReduceMotion ? 0 : 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0.01 : 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section
      className="hero-section relative bg-gradient-to-b from-gray-50 via-white to-gray-50 overflow-hidden"
      aria-label="Pricing hero section"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-20 left-0 w-72 h-72 bg-primary-100/40 rounded-full mix-blend-multiply filter blur-3xl" />
        <div className="absolute bottom-20 right-0 w-96 h-96 bg-accent-100/30 rounded-full mix-blend-multiply filter blur-3xl" />
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <motion.div
          className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
            isRTL ? 'lg:flex-row-reverse' : ''
          }`}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Column - Content */}
          <motion.div
            className={`space-y-6 ${isRTL ? 'lg:order-2 text-right' : 'lg:order-1'}`}
            variants={itemVariants}
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="inline-flex">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 border border-primary-200 rounded-full">
                <svg className="w-4 h-4 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-semibold text-primary-700">TRANSPARENT PRICING</span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 leading-tight"
              variants={itemVariants}
            >
              {hero.title}
              <br />
              <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                {hero.subtitle}
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              className="text-base sm:text-lg text-navy-600 max-w-xl"
              variants={itemVariants}
            >
              {hero.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className={`flex flex-wrap gap-4 pt-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              variants={itemVariants}
            >
              <motion.div
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              >
                <Link
                  href={`${locale === 'ar' ? '/ar' : ''}/contact`}
                  className="inline-flex items-center gap-2 bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold shadow-premium hover:shadow-premium-lg transition-all text-sm sm:text-base"
                  aria-label={hero.ctaPrimary}
                >
                  {hero.ctaPrimary}
                  <svg
                    className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </motion.div>

              <motion.div
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              >
                <Link
                  href={`${locale === 'ar' ? '/ar' : ''}/contact`}
                  className="inline-flex items-center gap-2 bg-white border-2 border-primary-600 text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-all text-sm sm:text-base"
                  aria-label={hero.ctaSecondary}
                >
                  {hero.ctaSecondary}
                </Link>
              </motion.div>
            </motion.div>

            {/* Benefit Bullets */}
            <motion.div
              className="flex flex-wrap gap-4 pt-4"
              variants={itemVariants}
            >
              {heroBullets.map((bullet, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-2 text-sm text-navy-700"
                  variants={itemVariants}
                  whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <span className="text-primary-600 flex-shrink-0" aria-hidden="true">
                    {bullet.icon}
                  </span>
                  <span className="font-medium">{bullet.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Visual Card */}
          <motion.div
            className={`relative ${isRTL ? 'lg:order-1' : 'lg:order-2'}`}
            variants={itemVariants}
          >
            <div className="relative">
              {/* Main Card */}
              <motion.div
                className="relative bg-white/70 backdrop-blur-md rounded-premium-lg shadow-glass overflow-hidden border border-white/20"
                whileHover={shouldReduceMotion ? {} : { y: -5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div className="aspect-[4/3] relative bg-gradient-to-br from-primary-100 via-accent-50 to-primary-50 flex items-center justify-center p-8">
                  <div className="text-center">
                    <motion.div
                      className="text-6xl mb-4"
                      animate={shouldReduceMotion ? {} : { scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      💎
                    </motion.div>
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-premium">
                      <div className="text-5xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent mb-2">
                        999 AED
                      </div>
                      <div className="text-lg text-gray-700 font-semibold">Starting Price</div>
                    </div>
                  </div>

                  {/* Decorative gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" aria-hidden="true" />
                </div>
              </motion.div>

              {/* Floating Metric Badge */}
              <motion.div
                className="absolute -top-4 -right-4 bg-white rounded-xl shadow-premium-lg p-4 border border-primary-100"
                initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">500+</div>
                  <div className="text-xs text-gray-600 font-medium">Happy Clients</div>
                </div>
              </motion.div>

              {/* Floating decorative blobs */}
              {!shouldReduceMotion && (
                <>
                  <motion.div
                    className="absolute -bottom-6 -left-6 w-24 h-24 bg-accent-200/40 rounded-full filter blur-2xl"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    aria-hidden="true"
                  />
                  <motion.div
                    className="absolute -top-6 -right-6 w-32 h-32 bg-primary-200/40 rounded-full filter blur-2xl"
                    animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                    aria-hidden="true"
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
