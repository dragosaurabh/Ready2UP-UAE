'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface ProcessStepsProps {
  translations: any;
  locale: string;
}

export default function ProcessSteps({ translations, locale }: ProcessStepsProps) {
  const shouldReduceMotion = useReducedMotion();
  const t = translations;
  const isRTL = locale === 'ar';
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Auto-cycle through steps
            const interval = setInterval(() => {
              setActiveStep((prev) => (prev + 1) % t.process.steps.length);
            }, 3000);

            return () => clearInterval(interval);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [shouldReduceMotion, t.process.steps.length]);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-navy-900 via-primary-900 to-navy-900 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-500 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-center mb-16 ${isRTL ? 'text-right' : ''}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            {t.process.title}
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            {t.process.subtitle}
          </p>
        </motion.div>

        {/* Steps - Desktop: Horizontal, Mobile: Vertical */}
        <div className="relative">
          {/* Connecting line - Desktop */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-white/20">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 2, ease: 'easeInOut' }}
              className="h-full bg-gradient-to-r from-primary-400 to-accent-400"
            />
          </div>

          {/* Steps Grid */}
          <div className="grid lg:grid-cols-4 gap-8 lg:gap-4">
            {t.process.steps.map((step: any, index: number) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: shouldReduceMotion ? 0 : index * 0.2, duration: 0.5 }}
                onMouseEnter={() => setActiveStep(index)}
                className="relative"
              >
                {/* Connecting line - Mobile */}
                {index < t.process.steps.length - 1 && (
                  <div className="lg:hidden absolute top-24 left-10 w-0.5 h-full bg-white/20">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: '100%' }}
                      viewport={{ once: true }}
                      transition={{ delay: shouldReduceMotion ? 0 : index * 0.2 + 0.5, duration: shouldReduceMotion ? 0.01 : 0.5 }}
                      className="w-full bg-gradient-to-b from-primary-400 to-accent-400"
                    />
                  </div>
                )}

                <div
                  className={`relative bg-white/5 backdrop-blur-md rounded-2xl p-6 border transition-all duration-300 ${
                    activeStep === index
                      ? 'border-primary-400 shadow-premium-lg scale-105'
                      : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  {/* Number Badge */}
                  <div className={`relative inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 ${
                    activeStep === index
                      ? 'bg-gradient-to-br from-primary-500 to-accent-500'
                      : 'bg-white/10'
                  } transition-all duration-300`}>
                    <span className="text-2xl font-bold text-white">{step.number}</span>

                    {/* Pulse animation for active step */}
                    {activeStep === index && !shouldReduceMotion && (
                      <motion.div
                        className="absolute inset-0 rounded-full bg-primary-500"
                        initial={{ scale: 1, opacity: 0.5 }}
                        animate={{ scale: 1.5, opacity: 0 }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className={isRTL ? 'text-right' : ''}>
                    <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-white/70 mb-4 leading-relaxed text-sm">
                      {step.description}
                    </p>

                    {/* Timeline */}
                    <div className="flex items-center gap-2 text-primary-300 text-sm font-semibold">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{step.timeline}</span>
                    </div>
                  </div>

                  {/* Step indicator arrow */}
                  {index < t.process.steps.length - 1 && (
                    <div className={`hidden lg:block absolute top-20 ${isRTL ? 'left-0' : 'right-0'} transform ${isRTL ? 'translate-x-1/2 rotate-180' : '-translate-x-1/2'} text-primary-400`}>
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Progress indicator dots */}
        <div className="flex justify-center gap-3 mt-12">
          {t.process.steps.map((_: any, index: number) => (
            <button
              key={index}
              onClick={() => setActiveStep(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeStep === index
                  ? 'bg-primary-400 w-8'
                  : 'bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to step ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
