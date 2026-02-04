'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface CaseStudyTeaserProps {
  translations: any;
  locale: string;
}

export default function CaseStudyTeaser({ translations, locale }: CaseStudyTeaserProps) {
  const shouldReduceMotion = useReducedMotion();
  const t = translations;
  const isRTL = locale === 'ar';

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-primary-50/30">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-center mb-16 ${isRTL ? 'text-right' : ''}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-3">
            {t.caseStudies.title}
          </h2>
          <p className="text-lg text-navy-600 max-w-2xl mx-auto">
            {t.caseStudies.subtitle}
          </p>
        </motion.div>

        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.caseStudies.cases.map((caseStudy: any, index: number) => (
            <motion.a
              key={caseStudy.id}
              href={caseStudy.link}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: shouldReduceMotion ? 0 : index * 0.1, duration: 0.5 }}
              whileHover={{ y: shouldReduceMotion ? 0 : -8 }}
              className="group block"
            >
              <div className="relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-premium transition-all duration-300 border border-gray-100">
                {/* Image/Thumbnail */}
                <div className="relative h-56 bg-gradient-to-br from-primary-500 via-primary-600 to-accent-500 overflow-hidden">
                  {/* Placeholder pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      <pattern id={`pattern-${caseStudy.id}`} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                        <circle cx="10" cy="10" r="1" fill="white" />
                      </pattern>
                      <rect width="100" height="100" fill={`url(#pattern-${caseStudy.id})`} />
                    </svg>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full">
                    <span className="text-primary-600 font-semibold text-xs">
                      {caseStudy.category}
                    </span>
                  </div>

                  {/* Metric Badge */}
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: shouldReduceMotion ? 0 : 0.3 }}
                    className="absolute bottom-4 right-4 px-4 py-2 bg-white rounded-xl shadow-lg"
                  >
                    <div className="text-2xl font-bold text-primary-600">
                      {caseStudy.metric}
                    </div>
                  </motion.div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Parallax effect on hover */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    whileHover={{ scale: shouldReduceMotion ? 1 : 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <svg className="w-24 h-24 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className={isRTL ? 'text-right' : ''}>
                    {/* Title */}
                    <h3 className="text-xl font-bold text-navy-900 mb-3 group-hover:text-primary-600 transition-colors">
                      {caseStudy.title}
                    </h3>

                    {/* Problem → Result */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-start gap-2">
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-red-100 flex items-center justify-center mt-0.5">
                          <span className="text-red-600 text-xs font-bold">×</span>
                        </div>
                        <p className="text-sm text-navy-600">{caseStudy.problem}</p>
                      </div>

                      <div className="flex items-start gap-2">
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                          <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <p className="text-sm font-semibold text-green-600">{caseStudy.result}</p>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className={`inline-flex items-center gap-2 text-primary-600 font-semibold text-sm group-hover:gap-3 transition-all ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span>{t.caseStudies.ctaText}</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isRTL ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'} />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
