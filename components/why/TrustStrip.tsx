'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface TrustStripProps {
  translations: any;
  locale: string;
}

export default function TrustStrip({ translations, locale }: TrustStripProps) {
  const shouldReduceMotion = useReducedMotion();
  const t = translations;
  const isRTL = locale === 'ar';

  const logos = [
    { id: 1, name: 'Google Partner' },
    { id: 2, name: 'Meta Partner' },
    { id: 3, name: 'Microsoft' },
    { id: 4, name: 'AWS Partner' }
  ];

  return (
    <section className="py-12 bg-white border-y border-gray-100">
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-center text-navy-600 mb-8 font-semibold text-sm ${isRTL ? 'text-right' : ''}`}
        >
          {t.trustStrip.heading}
        </motion.p>

        {/* Logos and Rating Container */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Partner Logos */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center flex-1">
            {logos.map((logo, i) => (
              <motion.div
                key={logo.id}
                initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: shouldReduceMotion ? 0 : i * 0.1, duration: 0.3 }}
                whileHover={{ scale: shouldReduceMotion ? 1 : 1.05, opacity: 1 }}
                className="grayscale hover:grayscale-0 opacity-40 hover:opacity-70 transition-all duration-300 cursor-pointer"
              >
                <div className="w-full h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center shadow-sm">
                  <span className="text-gray-600 font-bold text-xs text-center px-2">
                    {logo.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Rating & Stats */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : (isRTL ? -20 : 20) }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-2 min-w-[200px] p-6 bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl border border-primary-100"
          >
            {/* Stars */}
            <div className="flex items-center gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <motion.svg
                  key={star}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: shouldReduceMotion ? 0 : star * 0.05 }}
                  className="w-6 h-6 text-yellow-400 fill-current"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </motion.svg>
              ))}
            </div>

            {/* Rating Text */}
            <div className="text-center">
              <div className="text-2xl font-bold text-navy-900">{t.trustStrip.rating}</div>
              <div className="text-sm text-navy-600">{t.trustStrip.reviewCount}</div>
            </div>

            {/* Client Count */}
            <div className="text-xs text-navy-500 mt-2 font-medium">
              {t.trustStrip.clientCount}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
