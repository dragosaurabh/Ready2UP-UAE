'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';

interface TeamHighlightsProps {
  translations: any;
  locale: string;
}

export default function TeamHighlights({ translations, locale }: TeamHighlightsProps) {
  const shouldReduceMotion = useReducedMotion();
  const t = translations;
  const isRTL = locale === 'ar';

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-center mb-12 ${isRTL ? 'text-right' : ''}`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-full mb-4">
            <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
            </svg>
            <span className="text-primary-600 font-semibold text-sm">{t.team.badge}</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-3">
            {t.team.title}
          </h2>
          <p className="text-lg text-navy-600 max-w-2xl mx-auto">
            {t.team.subtitle}
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.team.members.map((member: any, index: number) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: shouldReduceMotion ? 0 : index * 0.1, duration: 0.5 }}
              whileHover={{ y: shouldReduceMotion ? 0 : -8 }}
              className="group"
            >
              <div className="relative bg-gradient-to-br from-gray-50 to-primary-50/30 rounded-2xl p-6 shadow-md hover:shadow-premium transition-all duration-300 border border-gray-100 overflow-hidden">
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className={`relative ${isRTL ? 'text-right' : ''}`}>
                  {/* Avatar */}
                  <div className="relative w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden bg-gradient-to-br from-primary-200 to-accent-200 group-hover:scale-110 transition-transform duration-300">
                    <div className="w-full h-full flex items-center justify-center">
                      {/* Placeholder avatar icon */}
                      <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>

                  {/* Name */}
                  <h3 className="text-lg font-bold text-navy-900 mb-1 text-center">
                    {member.name}
                  </h3>

                  {/* Role */}
                  <div className="text-primary-600 font-semibold text-sm mb-3 text-center">
                    {member.role}
                  </div>

                  {/* Bio */}
                  <p className="text-navy-600 text-sm leading-relaxed text-center">
                    {member.bio}
                  </p>

                  {/* Highlight for UAE Account Manager */}
                  {member.role.toLowerCase().includes('account manager') && (
                    <div className="mt-4 flex items-center justify-center gap-2 px-3 py-1.5 bg-primary-100 rounded-lg">
                      <svg className="w-4 h-4 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-primary-700 text-xs font-semibold">
                        {locale === 'ar' ? 'جهة اتصال محلية' : 'Local Contact'}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
