'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';

interface PremiumPricingCardProps {
  planKey: string;
  plan: any;
  featured?: boolean;
  index?: number;
  locale: string;
}

export default function PremiumPricingCard({
  planKey,
  plan,
  featured = false,
  index = 0,
  locale,
}: PremiumPricingCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const isRTL = locale === 'ar';

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={`relative h-full ${featured ? 'lg:scale-105' : ''}`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Card Container */}
      <motion.div
        className={`
          relative h-full flex flex-col
          bg-white rounded-3xl overflow-hidden
          transition-all duration-300
          ${featured
            ? 'shadow-premium-lg border-2 border-transparent'
            : 'shadow-premium hover:shadow-premium-lg border border-gray-200'
          }
        `}
        whileHover={shouldReduceMotion ? {} : { y: -5 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {/* Gradient glow for featured */}
        {featured && (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500 via-accent-500 to-purple-500 opacity-20 rounded-3xl" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500 via-accent-500 to-purple-500 opacity-0 hover:opacity-10 transition-opacity duration-300 rounded-3xl" />
            {/* Animated border glow */}
            <motion.div
              className="absolute inset-0 rounded-3xl"
              style={{
                background: 'linear-gradient(135deg, #4e46e5 0%, #a855f7 50%, #8b5cf6 100%)',
                filter: 'blur(20px)',
                transform: 'scale(1.02)',
                zIndex: -1,
              }}
              animate={shouldReduceMotion ? {} : { opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
          </>
        )}

        {/* Badge */}
        {featured && (
          <div className="absolute top-6 right-6 bg-gradient-premium text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg z-10">
            <span>MOST POPULAR</span>
          </div>
        )}

        {/* Card Content */}
        <div className="p-5 sm:p-6 md:p-8 flex flex-col flex-grow relative z-10">
          {/* Plan Name & Tagline */}
          <div className="mb-4 sm:mb-6">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-navy-900 mb-1 sm:mb-2">{plan.name}</h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-600">{plan.tagline}</p>
          </div>

          {/* Price Block */}
          <div className="mb-5 sm:mb-8">
            <div className="flex items-baseline gap-1 sm:gap-2">
              <span className={`text-4xl sm:text-5xl md:text-6xl font-bold ${featured ? 'bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent' : 'text-navy-900'}`}>
                {plan.priceMonthly.toLocaleString()}
              </span>
              <div className="flex flex-col">
                <span className="text-base sm:text-lg md:text-xl font-semibold text-gray-600">{plan.currency}</span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 sm:mt-2 font-medium">{plan.period}</p>
          </div>

          {/* Features List */}
          <ul className="space-y-2 sm:space-y-3 md:space-y-4 mb-5 sm:mb-8 flex-grow">
            {plan.features.map((feature: string, idx: number) => (
              <li key={idx} className="flex items-start gap-2 sm:gap-3">
                <svg
                  className={`w-4 h-4 sm:w-5 sm:h-5 mt-0.5 flex-shrink-0 ${featured ? 'text-primary-600' : 'text-green-500'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>

          {/* Delivery & Support Info */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4 mb-4 sm:mb-6 pb-4 sm:pb-6 border-t border-gray-200 pt-4 sm:pt-6">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">{plan.delivery}</span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              <span className="font-medium">{plan.support}</span>
            </div>
          </div>

          {/* CTA Button */}
          <Link
            href={`${locale === 'ar' ? '/ar' : ''}/contact?plan=${planKey}`}
            className={`
              block w-full py-3 sm:py-4 px-4 sm:px-6 text-center font-semibold rounded-xl text-sm sm:text-base
              transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
              ${featured
                ? 'bg-gradient-premium text-white hover:shadow-premium-lg hover:scale-105'
                : 'bg-primary-600 text-white hover:bg-primary-700 hover:shadow-md hover:scale-105'
              }
            `}
            aria-label={plan.ctaLabel}
          >
            {plan.cta}
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
