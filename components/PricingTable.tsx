'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface PricingTableProps {
  translations: any;
  locale: 'en' | 'ar';
}

export default function PricingTable({ translations, locale }: PricingTableProps) {
  const baseUrl = locale === 'ar' ? '/arabic' : '';

  const plans = [
    {
      key: 'starter',
      popular: true,
      gradient: 'from-primary-600 via-primary-500 to-accent-500',
      iconGradient: 'from-amber-500 to-orange-500',
    },
    {
      key: 'business',
      popular: false,
      gradient: 'from-purple-500 to-pink-500',
      iconGradient: 'from-purple-500 to-pink-500',
    },
    {
      key: 'premium',
      popular: false,
      gradient: 'from-cyan-500 to-blue-500',
      iconGradient: 'from-cyan-500 to-blue-500',
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header - More compact */}
        <div className="text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-navy-900 mb-3"
          >
            {translations.pricing.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-navy-600"
          >
            {translations.pricing.subtitle}
          </motion.p>
        </div>

        {/* Pricing Cards - Responsive grid: 1 col mobile, 2 tablet, 3 desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative ${plan.popular ? 'lg:-translate-y-2' : ''
                }`}
            >
              <div className={`relative bg-white rounded-2xl shadow-premium overflow-hidden h-full border-2 ${plan.popular ? 'border-primary-500 shadow-glow' : 'border-gray-100'
                }`}>
                {/* Popular Badge - Prominent for 999 AED */}
                {plan.popular && (
                  <div className={`bg-gradient-to-r ${plan.iconGradient} text-white text-center py-2.5 text-sm font-bold flex items-center justify-center gap-2`}>
                    <span>🔥</span>
                    <span>{translations.pricing.starter.popular}</span>
                  </div>
                )}

                <div className={`p-4 sm:p-6 ${plan.popular ? '' : 'pt-6 sm:pt-8'}`}>
                  {/* Plan Name - More compact */}
                  <h3 className="text-xl font-bold text-navy-900 mb-2">
                    {translations.pricing[plan.key].name}
                  </h3>

                  {/* Price - Larger for 999 AED */}
                  <div className="mb-5">
                    <span className={`${plan.popular ? 'text-4xl sm:text-5xl' : 'text-3xl sm:text-4xl'} font-extrabold bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}>
                      {translations.pricing[plan.key].price}
                    </span>
                  </div>

                  {/* Features List - Responsive spacing */}
                  <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                    {translations.pricing[plan.key].features.map((feature: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <svg
                          className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.popular ? 'text-primary-600' : 'text-green-500'}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-xs sm:text-sm text-navy-600 leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button - Responsive sizing */}
                  <Link
                    href={`${baseUrl}/support`}
                    className={`block w-full text-center py-3 sm:py-3.5 rounded-xl font-bold transition-all transform hover:scale-105 text-xs sm:text-sm ${plan.popular
                        ? `bg-gradient-to-r ${plan.gradient} text-white shadow-premium hover:shadow-premium-lg`
                        : 'bg-gray-100 text-navy-900 hover:bg-gray-200 border-2 border-gray-200'
                      }`}
                  >
                    {translations.cta.getQuote}
                  </Link>
                </div>

                {/* Decorative gradient for popular plan */}
                {plan.popular && (
                  <div className={`absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br ${plan.gradient} opacity-10 rounded-full blur-3xl pointer-events-none`}></div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info - More compact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-8 text-sm text-navy-600"
        >
          <p>All plans include SSL certificate, responsive design, and UAE support</p>
        </motion.div>
      </div>
    </section>
  );
}
