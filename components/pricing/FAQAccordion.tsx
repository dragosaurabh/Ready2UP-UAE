'use client';

/**
 * FAQAccordion Component
 *
 * Accessible FAQ accordion with:
 * - Keyboard navigation (Enter/Space to toggle, Up/Down to navigate)
 * - ARIA attributes (aria-expanded, aria-controls)
 * - Smooth animations
 * - RTL support
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import type { PricingTranslations } from './types';

interface FAQAccordionProps {
  translations: PricingTranslations;
  locale: string;
}

export default function FAQAccordion({ translations, locale }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { faq } = translations;
  const isRTL = locale === 'ar';
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Toggle FAQ item
  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    const totalItems = faq.items.length;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        const nextIndex = (index + 1) % totalItems;
        itemRefs.current[nextIndex]?.focus();
        break;
      case 'ArrowUp':
        e.preventDefault();
        const prevIndex = (index - 1 + totalItems) % totalItems;
        itemRefs.current[prevIndex]?.focus();
        break;
      case 'Home':
        e.preventDefault();
        itemRefs.current[0]?.focus();
        break;
      case 'End':
        e.preventDefault();
        itemRefs.current[totalItems - 1]?.focus();
        break;
    }
  };

  return (
    <section className="py-16 bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
            {faq.title}
          </h2>
          <p className="text-lg text-gray-600">{faq.subtitle}</p>
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faq.items.map((item, index) => {
            const isOpen = openIndex === index;
            const itemId = `faq-item-${index}`;
            const contentId = `faq-content-${index}`;

            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-premium overflow-hidden hover:shadow-md transition-shadow duration-300"
              >
                {/* Question Button */}
                <button
                  ref={(el) => { itemRefs.current[index] = el; }}
                  type="button"
                  onClick={() => toggleItem(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset"
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  id={itemId}
                >
                  <span className="font-semibold text-navy-900 text-base md:text-lg">
                    {item.question}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <FaChevronDown
                      className={`text-primary-600 transition-colors ${
                        isOpen ? 'text-primary-700' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </motion.div>
                </button>

                {/* Answer Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={contentId}
                      role="region"
                      aria-labelledby={itemId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-2">
                        <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            {locale === 'ar' ? 'لديك المزيد من الأسئلة؟' : 'Have more questions?'}
          </p>
          <a
            href={`${locale === 'ar' ? '/ar' : ''}/contact`}
            className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-primary-600 rounded-premium hover:bg-primary-700 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            {locale === 'ar' ? 'اتصل بنا' : 'Contact Us'}
          </a>
        </div>
      </div>
    </section>
  );
}
