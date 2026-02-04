'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface GuaranteeCardsProps {
  translations: any;
  locale: string;
}

export default function GuaranteeCards({ translations, locale }: GuaranteeCardsProps) {
  const shouldReduceMotion = useReducedMotion();
  const t = translations;
  const isRTL = locale === 'ar';

  const iconMap: { [key: string]: JSX.Element } = {
    'shield-check': (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    clock: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    headset: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636a9 9 0 010 12.728m0 0l-2.829-2.829m2.829 2.829L21 21M15.536 8.464a5 5 0 010 7.072m0 0l-2.829-2.829m-4.243 2.829a4.978 4.978 0 01-1.414-2.83m-1.414 5.658a9 9 0 01-2.167-9.238m7.824 2.167a1 1 0 111.414 1.414m-1.414-1.414L3 3m8.293 8.293l1.414 1.414" />
      </svg>
    )
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-center mb-16 ${isRTL ? 'text-right' : ''}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-3">
            {t.guarantees.title}
          </h2>
          <p className="text-lg text-navy-600 max-w-2xl mx-auto">
            {t.guarantees.subtitle}
          </p>
        </motion.div>

        {/* Guarantee Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {t.guarantees.cards.map((card: any, index: number) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: shouldReduceMotion ? 0 : index * 0.1, duration: 0.5 }}
              whileHover={{ y: shouldReduceMotion ? 0 : -8 }}
              className="group"
            >
              <div className="relative h-full bg-gradient-to-br from-white to-primary-50/30 rounded-2xl p-8 shadow-md hover:shadow-premium transition-all duration-300 border-2 border-primary-100 hover:border-primary-300 overflow-hidden">
                {/* Background pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-600">
                    <circle cx="50" cy="50" r="40" fill="currentColor" />
                  </svg>
                </div>

                {/* Glow effect */}
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className={`relative ${isRTL ? 'text-right' : ''}`}>
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: shouldReduceMotion ? 0 : [0, -5, 5, -5, 0], scale: shouldReduceMotion ? 1 : 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl mb-6 text-white shadow-lg"
                  >
                    {iconMap[card.icon]}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-navy-900 mb-3">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="text-navy-600 leading-relaxed mb-4">
                    {card.description}
                  </p>

                  {/* CTA Link */}
                  <a
                    href={card.linkUrl}
                    className={`inline-flex items-center gap-2 text-primary-600 font-semibold text-sm hover:gap-3 transition-all ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <span>{card.link}</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isRTL ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'} />
                    </svg>
                  </a>
                </div>

                {/* Check badge */}
                <div className="absolute bottom-4 right-4 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
