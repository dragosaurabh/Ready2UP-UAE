'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState, useEffect, Suspense, lazy } from 'react';

interface HeroProps {
  translations: any;
  locale: 'en' | 'ar';
  enable3D?: boolean;
}

// Dynamically import 3D components
const ThreeHeroWrapper = lazy(() => import('./hero/ThreeHeroWrapper'));
const ThreeHeroStatic = lazy(() => import('./hero/ThreeHeroStatic'));

export default function Hero({ translations, locale, enable3D = true }: HeroProps) {
  const baseUrl = locale === 'ar' ? '/arabic' : '';
  const [isMobile, setIsMobile] = useState(false);
  const [show3D, setShow3D] = useState(false);

  useEffect(() => {
    // Detect mobile devices
    const checkMobile = () => {
      const mobile = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
      setIsMobile(mobile);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Delay 3D loading slightly for better LCP
    const timer = setTimeout(() => {
      setShow3D(true);
    }, 100);

    return () => {
      window.removeEventListener('resize', checkMobile);
      clearTimeout(timer);
    };
  }, []);

  return (
    <section className="hero-section relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-primary-50/30">
      {/* Premium Background Elements - Subtle */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-200 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content - More compact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* UAE Offer Badge - Smaller */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold mb-5 shadow-lg"
            >
              <span>🔥</span>
              <span>{translations.offer.title}</span>
            </motion.div>

            {/* Main Heading - More compact, stronger */}
            <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold text-navy-900 mb-5 leading-tight">
              {translations.hero.title}
            </h1>

            {/* Subtitle - More compact */}
            <p className="text-lg sm:text-xl text-navy-700 mb-3 font-semibold">
              {translations.hero.subtitle}
            </p>

            {/* Description - More compact */}
            <p className="text-base text-navy-600 mb-6 max-w-xl">
              {translations.hero.description}
            </p>

            {/* CTA Buttons Row - More compact */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <Link
                href={`${baseUrl}/pricing`}
                className="inline-flex items-center justify-center gap-2 bg-gradient-primary text-white px-7 py-3.5 rounded-xl font-bold hover:shadow-premium-lg transition-all transform hover:scale-105 text-sm"
              >
                {translations.cta.getStarted}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>

              <Link
                href={`${baseUrl}/services`}
                className="inline-flex items-center justify-center gap-2 bg-white text-navy-900 px-7 py-3.5 rounded-xl font-bold border-2 border-gray-200 hover:border-primary-500 hover:text-primary-600 transition-all text-sm"
              >
                {translations.cta.viewProjects}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>

            {/* Trust Indicators - More compact */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-navy-600">
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-medium">No credit card</span>
              </div>
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-medium">7-day delivery</span>
              </div>
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-medium">UAE support</span>
              </div>
            </div>
          </motion.div>

          {/* Right Visual - 3D Hero or Static Fallback */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative h-[400px] md:h-[480px] lg:h-[560px]"
          >
            {/* 3D Scene - Desktop only by default, Static on mobile */}
            {show3D && enable3D && !isMobile ? (
              <Suspense
                fallback={
                  <div className="w-full h-full bg-gradient-to-br from-primary-100 via-accent-50 to-primary-50 rounded-2xl animate-pulse" />
                }
              >
                <ThreeHeroWrapper
                  enable3D={true}
                  className="w-full h-full"
                />
              </Suspense>
            ) : (
              <Suspense
                fallback={
                  <div className="w-full h-full bg-gradient-to-br from-primary-100 via-accent-50 to-primary-50 rounded-2xl animate-pulse" />
                }
              >
                <ThreeHeroStatic className="w-full h-full" />
              </Suspense>
            )}

            {/* Floating Stats Cards - Overlay on 3D */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -left-4 bg-white/95 backdrop-blur-md rounded-xl shadow-premium p-3 z-20"
            >
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Success</p>
                  <p className="text-base font-bold text-navy-900">99.9%</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -right-4 bg-white/95 backdrop-blur-md rounded-xl shadow-premium p-3 z-20"
            >
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Clients</p>
                  <p className="text-base font-bold text-navy-900">500+</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
