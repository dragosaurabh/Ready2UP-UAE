'use client';

import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';

interface FAQAccordionProps {
  translations: any;
  locale: string;
}

export default function FAQAccordion({ translations, locale }: FAQAccordionProps) {
  const shouldReduceMotion = useReducedMotion();
  const t = translations;
  const isRTL = locale === 'ar';
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    const lastIndex = t.faq.items.length - 1;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        const nextIndex = index === lastIndex ? 0 : index + 1;
        document.getElementById(`faq-button-${nextIndex}`)?.focus();
        break;
      case 'ArrowUp':
        e.preventDefault();
        const prevIndex = index === 0 ? lastIndex : index - 1;
        document.getElementById(`faq-button-${prevIndex}`)?.focus();
        break;
      case 'Home':
        e.preventDefault();
        document.getElementById(`faq-button-0`)?.focus();
        break;
      case 'End':
        e.preventDefault();
        document.getElementById(`faq-button-${lastIndex}`)?.focus();
        break;
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-center mb-16 ${isRTL ? 'text-right' : ''}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-3">
            {t.faq.title}
          </h2>
          <p className="text-lg text-navy-600">
            {t.faq.subtitle}
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-4">
          {t.faq.items.map((item: any, index: number) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: shouldReduceMotion ? 0 : index * 0.05, duration: 0.3 }}
                className="group"
              >
                <div
                  className={`bg-gradient-to-br from-white to-gray-50 rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'border-primary-300 shadow-premium'
                      : 'border-gray-200 hover:border-gray-300 shadow-sm'
                  }`}
                >
                  {/* Question Button */}
                  <button
                    id={`faq-button-${index}`}
                    onClick={() => toggleAccordion(index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-content-${index}`}
                    className={`w-full px-6 py-5 flex items-start justify-between gap-4 text-left hover:bg-primary-50/50 transition-colors ${isRTL ? 'text-right flex-row-reverse' : ''}`}
                  >
                    {/* Icon */}
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center text-primary-600 group-hover:bg-primary-200 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>

                    {/* Question Text */}
                    <span className="flex-1 text-lg font-bold text-navy-900 group-hover:text-primary-600 transition-colors">
                      {item.question}
                    </span>

                    {/* Expand/Collapse Icon */}
                    <motion.div
                      animate={{ rotate: isOpen ? (shouldReduceMotion ? 0 : 180) : 0 }}
                      transition={{ duration: shouldReduceMotion ? 0.01 : 0.3 }}
                      className="flex-shrink-0 w-6 h-6 text-primary-600"
                    >
                      <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </motion.div>
                  </button>

                  {/* Answer Content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-content-${index}`}
                        role="region"
                        aria-labelledby={`faq-button-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: shouldReduceMotion ? 0.01 : 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className={`px-6 pb-6 ${isRTL ? 'text-right pr-20' : 'pl-20'}`}>
                          <p className="text-navy-600 leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Still have questions CTA */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-navy-600 mb-4">
            {locale === 'ar' ? 'لا تزال لديك أسئلة؟' : 'Still have questions?'}
          </p>
          <motion.a
            href="https://wa.me/971501234567"
            whileHover={{ scale: shouldReduceMotion ? 1 : 1.05 }}
            whileTap={{ scale: shouldReduceMotion ? 1 : 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <span>{locale === 'ar' ? 'تحدث معنا على واتساب' : 'Chat with us on WhatsApp'}</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
