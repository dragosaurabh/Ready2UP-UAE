'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface ServicesProps {
  translations: any;
  locale: 'en' | 'ar';
}

const services = [
  {
    key: 'webDev',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    gradient: 'from-blue-500 via-blue-600 to-cyan-500',
    bgGradient: 'from-blue-50 to-cyan-50',
  },
  {
    key: 'seo',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
      </svg>
    ),
    gradient: 'from-purple-500 via-purple-600 to-pink-500',
    bgGradient: 'from-purple-50 to-pink-50',
  },
  {
    key: 'ai',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    gradient: 'from-orange-500 via-orange-600 to-red-500',
    bgGradient: 'from-orange-50 to-red-50',
  },
];

export default function Services({ translations, locale }: ServicesProps) {
  const baseUrl = locale === 'ar' ? '/arabic' : '';

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header - More compact */}
        <div className="text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-navy-900 mb-3"
          >
            {translations.services.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-navy-600 max-w-2xl mx-auto"
          >
            {translations.services.subtitle}
          </motion.p>
        </div>

        {/* Services Grid - More compact cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className={`relative bg-gradient-to-br ${service.bgGradient} rounded-xl p-6 hover:shadow-premium-lg transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 h-full`}>
                {/* Icon - More compact, vibrant */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                  {service.icon}
                </div>

                {/* Title - More compact */}
                <h3 className="text-lg font-bold text-navy-900 mb-2">
                  {translations.services[service.key].title}
                </h3>

                {/* Description - More compact */}
                <p className="text-sm text-navy-600 mb-4 leading-relaxed">
                  {translations.services[service.key].description}
                </p>

                {/* Learn More Link */}
                <Link
                  href={`${baseUrl}/services#${service.key}`}
                  className="inline-flex items-center gap-1.5 text-primary-600 font-semibold hover:gap-2.5 transition-all text-sm group"
                >
                  <span>{translations.cta.learnMore}</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={locale === 'ar' ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"} />
                  </svg>
                </Link>

                {/* Decorative gradient blob */}
                <div className={`absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br ${service.gradient} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`}></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button - More compact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link
            href={`${baseUrl}/services`}
            className="inline-flex items-center gap-2 bg-gradient-primary text-white px-7 py-3.5 rounded-xl font-bold hover:shadow-premium-lg transition-all transform hover:scale-105 text-sm"
          >
            {translations.cta.viewProjects}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
