'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';

interface AwardsPartnersProps {
  translations: any;
  locale: string;
}

export default function AwardsPartners({ translations, locale }: AwardsPartnersProps) {
  const shouldReduceMotion = useReducedMotion();
  const t = translations;
  const isRTL = locale === 'ar';
  const [currentIndex, setCurrentIndex] = useState(0);

  const itemsPerView = 4;
  const totalSlides = Math.ceil(t.awards.items.length / itemsPerView);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-primary-50/30 border-y border-gray-100">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-center mb-12 ${isRTL ? 'text-right' : ''}`}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-2">
            {t.awards.title}
          </h2>
          <p className="text-navy-600">
            {t.awards.subtitle}
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          {totalSlides > 1 && (
            <>
              <button
                onClick={prevSlide}
                className={`absolute ${isRTL ? 'right-0' : 'left-0'} top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-primary-600 hover:bg-primary-50 transition-colors ${isRTL ? 'rotate-180' : ''}`}
                aria-label="Previous"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                onClick={nextSlide}
                className={`absolute ${isRTL ? 'left-0' : 'right-0'} top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-primary-600 hover:bg-primary-50 transition-colors ${isRTL ? 'rotate-180' : ''}`}
                aria-label="Next"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          {/* Awards/Partners Grid */}
          <div className="overflow-hidden">
            <motion.div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(${isRTL ? currentIndex * 100 : -currentIndex * 100}%)` }}
            >
              {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                <div key={slideIndex} className="flex-shrink-0 w-full">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-2">
                    {t.awards.items
                      .slice(slideIndex * itemsPerView, (slideIndex + 1) * itemsPerView)
                      .map((item: any, index: number) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: shouldReduceMotion ? 0 : index * 0.1, duration: 0.3 }}
                          whileHover={{ scale: shouldReduceMotion ? 1 : 1.05, y: shouldReduceMotion ? 0 : -4 }}
                          className="group"
                        >
                          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 flex flex-col items-center justify-center h-32">
                            {/* Logo placeholder */}
                            <div className="w-full h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center mb-2 grayscale group-hover:grayscale-0 opacity-60 group-hover:opacity-100 transition-all">
                              <span className="text-gray-600 font-bold text-xs text-center px-2">
                                {item.name}
                              </span>
                            </div>

                            {/* Alt text below */}
                            <p className="text-xs text-navy-500 text-center font-medium">
                              {item.name}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Dots Indicator */}
          {totalSlides > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentIndex === index
                      ? 'bg-primary-600 w-6'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
