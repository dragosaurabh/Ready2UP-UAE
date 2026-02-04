'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';

interface PremiumCompareProps {
  translations: any;
  locale: string;
}

export default function PremiumCompare({ translations, locale }: PremiumCompareProps) {
  const shouldReduceMotion = useReducedMotion();
  const isRTL = locale === 'ar';
  const { compare } = translations;

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Icon */}
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 mb-6 bg-gradient-to-br from-primary-100 to-accent-100 rounded-2xl"
            whileHover={shouldReduceMotion ? {} : { scale: 1.05, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          >
            <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          </motion.div>

          {/* Title */}
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
            {compare.title}
          </h2>

          {/* Subtitle */}
          <p className="text-lg text-gray-600 mb-8">
            {compare.subtitle}
          </p>

          {/* CTA Button */}
          <motion.div
            whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
          >
            <Link
              href="#comparison-table"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white border-2 border-primary-600 text-primary-600 font-semibold rounded-xl hover:bg-primary-50 transition-all shadow-md hover:shadow-lg"
            >
              <span>{compare.expand}</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
