'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';

interface PremiumCTABannerProps {
  translations: any;
  locale: string;
}

export default function PremiumCTABanner({ translations, locale }: PremiumCTABannerProps) {
  const shouldReduceMotion = useReducedMotion();
  const isRTL = locale === 'ar';
  const { footerCTA } = translations;

  return (
    <section className="py-20 bg-gradient-to-br from-navy-900 via-primary-900 to-accent-900 relative overflow-hidden">
      {/* Animated background patterns */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: shouldReduceMotion ? 1 : [1, 1.2, 1],
            opacity: shouldReduceMotion ? 0.3 : [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 8,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute -top-20 -left-20 w-96 h-96 bg-primary-500 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: shouldReduceMotion ? 1 : [1, 1.3, 1],
            opacity: shouldReduceMotion ? 0.3 : [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2
          }}
          className="absolute -bottom-20 -right-20 w-96 h-96 bg-accent-500 rounded-full blur-3xl"
        />

        {/* Floating geometric shapes */}
        {!shouldReduceMotion && (
          <>
            <motion.div
              className="absolute top-20 left-10 w-20 h-20 border-2 border-primary-400/30 rounded-2xl rotate-12"
              animate={{ y: [-10, 10, -10], x: [-5, 5, -5], rotate: [12, 22, 12] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute bottom-32 right-20 w-16 h-16 border-2 border-accent-400/30 rounded-full"
              animate={{ y: [-15, 15, -15], x: [-8, 8, -8] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            />
          </>
        )}

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/10 shadow-premium-lg"
        >
          <div className={`text-center ${isRTL ? 'text-right' : ''}`}>
            {/* Badge */}
            <motion.div
              initial={{ scale: shouldReduceMotion ? 1 : 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full mb-6"
            >
              <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-white font-semibold text-sm">
                {locale === 'ar' ? 'ابدأ اليوم' : 'GET STARTED TODAY'}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
            >
              {footerCTA.title}
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-white/90 mb-8"
            >
              {footerCTA.subtitle}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className={`flex flex-col sm:flex-row gap-4 justify-center mb-8 ${isRTL ? 'sm:flex-row-reverse' : ''}`}
            >
              <motion.div
                whileHover={{ scale: shouldReduceMotion ? 1 : 1.05, boxShadow: '0 20px 40px rgba(255, 255, 255, 0.2)' }}
                whileTap={{ scale: shouldReduceMotion ? 1 : 0.95 }}
              >
                <Link
                  href={`${locale === 'ar' ? '/ar' : ''}/contact`}
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 font-bold rounded-xl shadow-lg hover:shadow-xl transition-all group"
                >
                  <span>{footerCTA.cta}</span>
                  <svg
                    className={`w-5 h-5 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'} group-hover:${isRTL ? 'mr-3' : 'ml-3'} transition-all`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: shouldReduceMotion ? 1 : 1.05 }}
                whileTap={{ scale: shouldReduceMotion ? 1 : 0.95 }}
              >
                <Link
                  href={`${locale === 'ar' ? '/ar' : ''}/contact`}
                  className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-md text-white font-semibold rounded-xl border-2 border-white/30 hover:bg-white/20 transition-all"
                >
                  <span>{footerCTA.ctaSecondary}</span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className={`flex flex-wrap items-center justify-center gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}
            >
              {['No Hidden Fees', '30-Day Money Back', '7-Day Delivery'].map((badge, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-white/80"
                >
                  <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-medium">{badge}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-br-full" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-tl-full" />
        </motion.div>
      </div>
    </section>
  );
}
