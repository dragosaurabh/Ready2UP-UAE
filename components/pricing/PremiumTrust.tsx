'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface PremiumTrustProps {
  translations: any;
  locale: string;
}

export default function PremiumTrust({ translations, locale }: PremiumTrustProps) {
  const shouldReduceMotion = useReducedMotion();
  const isRTL = locale === 'ar';
  const { trust } = translations;

  const stats = [
    { value: '500+', label: 'Happy Clients', color: 'text-primary-600' },
    { value: '98%', label: 'Satisfaction Rate', color: 'text-accent-600' },
    { value: '5.0', label: 'Avg Rating', color: 'text-purple-600' },
  ];

  const badges = [
    { name: 'Google Partner', icon: '🏆' },
    { name: 'Meta Partner', icon: '✨' },
    { name: 'UAE Certified', icon: '🇦🇪' },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
            <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
              Trusted by UAE Businesses
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join hundreds of successful companies who trust us with their digital presence
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={shouldReduceMotion ? {} : { y: -5 }}
                className="text-center p-6 bg-white rounded-2xl shadow-premium hover:shadow-premium-lg transition-all"
              >
                <div className={`text-5xl md:text-6xl font-bold ${stat.color} mb-2`}>
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Badges Row */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center items-center gap-6"
          >
            {badges.map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                className="flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-md border border-gray-100"
              >
                <span className="text-2xl">{badge.icon}</span>
                <span className="text-sm font-semibold text-gray-700">{badge.name}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* 5-Star Reviews */}
          <motion.div
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-50 to-orange-50 rounded-full border border-amber-200">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-6 h-6 text-amber-500 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="ml-2 text-lg font-bold text-gray-800">5-Star Reviews</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
