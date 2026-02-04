'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface ValueCardsProps {
  translations: any;
  locale: string;
}

export default function ValueCards({ translations, locale }: ValueCardsProps) {
  const shouldReduceMotion = useReducedMotion();
  const t = translations;
  const isRTL = locale === 'ar';

  const iconMap: { [key: string]: JSX.Element } = {
    location: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    rocket: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    brain: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    search: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    shield: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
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
            {t.valueCards.title}
          </h2>
          <p className="text-lg text-navy-600 max-w-2xl mx-auto">
            {t.valueCards.subtitle}
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.valueCards.cards.map((card: any, index: number) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: shouldReduceMotion ? 0 : index * 0.1, duration: 0.5 }}
              whileHover={{
                y: shouldReduceMotion ? 0 : -8,
                boxShadow: shouldReduceMotion ? undefined : '0 20px 40px rgba(99, 102, 241, 0.2)'
              }}
              className="group"
            >
              <div className="relative h-full bg-white rounded-2xl p-8 shadow-md hover:shadow-premium transition-all duration-300 border border-gray-100 overflow-hidden">
                {/* Gradient background on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-accent-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Glow effect */}
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary-500/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className={`relative ${isRTL ? 'text-right' : ''}`}>
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: shouldReduceMotion ? 0 : [0, -10, 10, -10, 0], scale: shouldReduceMotion ? 1 : 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-100 to-accent-100 rounded-xl mb-6 text-primary-600"
                  >
                    {iconMap[card.icon]}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-navy-900 mb-3">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="text-navy-600 leading-relaxed">
                    {card.description}
                  </p>

                  {/* Decorative corner accent */}
                  <div className="absolute bottom-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl from-primary-500/10 to-transparent rounded-tl-full" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
