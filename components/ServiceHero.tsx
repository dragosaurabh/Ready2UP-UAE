'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { ReactNode, Suspense, lazy } from 'react';
import Image from 'next/image';

// Dynamic imports for heavy components
const HeroVisualR3F = lazy(() => import('./HeroVisualR3F'));
const HeroVisualLottie = lazy(() => import('./HeroVisualLottie'));

interface ServiceHeroBullet {
  icon: ReactNode;
  text: string;
}

interface ServiceHeroProps {
  title?: string;
  subtitle?: string;
  bullets?: ServiceHeroBullet[];
  primaryCTA?: { text: string; href: string; ariaLabel?: string };
  secondaryCTA?: { text: string; href: string; ariaLabel?: string };
  visual?: 'r3f' | 'lottie' | 'image';
  locale?: 'en' | 'ar';
  imageSrc?: string;
  className?: string;
}

/**
 * ServiceHero Component
 * Premium, compact, conversion-focused hero for Services page
 * Features: Two-column layout, animations, RTL support, accessible, performance-optimized
 */
export default function ServiceHero({
  title = 'Premium Web Solutions for UAE Businesses',
  subtitle = 'Website Design, Development & AI Automation — starting at 999 AED',
  bullets = [],
  primaryCTA = { text: 'Get Website @ 999 AED', href: '/pricing', ariaLabel: 'Get Website plan - 999 AED' },
  secondaryCTA = { text: 'Request a Quote', href: '/support', ariaLabel: 'Request a custom quote' },
  visual = 'image',
  locale = 'en',
  imageSrc = '/images/hero-poster.png',
  className = '',
}: ServiceHeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const isRTL = locale === 'ar';

  // Default bullets if none provided
  const defaultBullets: ServiceHeroBullet[] = [
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
        </svg>
      ),
      text: 'Fast Delivery (7-14 days)',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
        </svg>
      ),
      text: 'UAE-Based Support',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
      ),
      text: 'Money-Back Guarantee',
    },
  ];

  const displayBullets = bullets.length > 0 ? bullets : defaultBullets;

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: shouldReduceMotion ? 0 : 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0.01 : 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section
      className={`hero-section relative bg-gradient-to-b from-gray-50 via-white to-gray-50 overflow-hidden ${className}`}
      aria-label="Services hero section"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-20 left-0 w-72 h-72 bg-primary-100/40 rounded-full mix-blend-multiply filter blur-3xl" />
        <div className="absolute bottom-20 right-0 w-96 h-96 bg-accent-100/30 rounded-full mix-blend-multiply filter blur-3xl" />
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <motion.div
          className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
            isRTL ? 'lg:flex-row-reverse' : ''
          }`}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >

          {/* Left Column - Content */}
          <motion.div
            className={`space-y-6 ${isRTL ? 'lg:order-2 text-right' : 'lg:order-1'}`}
            variants={itemVariants}
          >
            {/* Headline */}
            <motion.h1
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 leading-tight"
              variants={itemVariants}
            >
              {title.split(' ').map((word, index) => {
                // Highlight certain words
                const highlightWords = ['Premium', 'UAE', 'مميزة', 'الإمارات'];
                const isHighlight = highlightWords.includes(word);

                return (
                  <motion.span
                    key={index}
                    className={isHighlight ? 'bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent' : ''}
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: shouldReduceMotion ? 0 : index * 0.05 }}
                  >
                    {word}{' '}
                  </motion.span>
                );
              })}
            </motion.h1>

            {/* Subheading */}
            <motion.p
              className="text-base sm:text-lg text-navy-600 max-w-xl"
              variants={itemVariants}
            >
              {subtitle}
            </motion.p>

            {/* Benefit Bullets */}
            <motion.div
              className="flex flex-wrap gap-4"
              variants={itemVariants}
            >
              {displayBullets.map((bullet, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-2 text-sm text-navy-700"
                  variants={itemVariants}
                  whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <span className="text-primary-600 flex-shrink-0" aria-hidden="true">
                    {bullet.icon}
                  </span>
                  <span className="font-medium">{bullet.text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Group */}
            <motion.div
              className={`flex flex-wrap gap-4 pt-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              variants={itemVariants}
            >
              <motion.div
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              >
                <Link
                  href={primaryCTA.href}
                  className="inline-flex items-center gap-2 bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold shadow-premium hover:shadow-premium-lg transition-all text-sm sm:text-base"
                  aria-label={primaryCTA.ariaLabel || primaryCTA.text}
                >
                  {primaryCTA.text}
                  <svg
                    className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </motion.div>

              <motion.div
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              >
                <Link
                  href={secondaryCTA.href}
                  className="inline-flex items-center gap-2 bg-white border-2 border-primary-600 text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-all text-sm sm:text-base"
                  aria-label={secondaryCTA.ariaLabel || secondaryCTA.text}
                >
                  {secondaryCTA.text}
                </Link>
              </motion.div>
            </motion.div>

            {/* Trust Chips */}
            <motion.div
              className={`flex flex-wrap gap-4 pt-4 items-center text-sm ${isRTL ? 'flex-row-reverse' : ''}`}
              variants={itemVariants}
            >
              <div className="flex items-center gap-1.5 text-amber-600">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="font-semibold">5-Star Rated</span>
              </div>
              <div className="flex items-center gap-1.5 text-green-600">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-semibold">Trusted by 500+ Clients</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Visual */}
          <motion.div
            className={`relative ${isRTL ? 'lg:order-1' : 'lg:order-2'}`}
            variants={itemVariants}
          >
            <VisualCard visual={visual} imageSrc={imageSrc} shouldReduceMotion={shouldReduceMotion} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Visual Card Component
 * Displays the hero visual with glassmorphism effect and floating badge
 */
function VisualCard({
  visual,
  imageSrc,
  shouldReduceMotion,
}: {
  visual: 'r3f' | 'lottie' | 'image';
  imageSrc: string;
  shouldReduceMotion: boolean | null;
}) {
  return (
    <div className="relative">
      {/* Main Card */}
      <motion.div
        className="relative bg-white/70 backdrop-blur-md rounded-premium-lg shadow-glass overflow-hidden border border-white/20"
        whileHover={shouldReduceMotion ? {} : { y: -5 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <div className="aspect-[4/3] relative bg-gradient-to-br from-primary-100 via-accent-50 to-primary-50">
          {/* Render visual based on type */}
          {visual === 'image' && (
            <div className="relative w-full h-full">
              <Image
                src={imageSrc}
                alt="Premium web solutions illustration"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          )}

          {visual === 'r3f' && (
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-accent-100">
                  <div className="animate-pulse text-primary-600">Loading 3D scene...</div>
                </div>
              }
            >
              <HeroVisualR3F />
            </Suspense>
          )}

          {visual === 'lottie' && (
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-accent-100">
                  <div className="animate-pulse text-primary-600">Loading animation...</div>
                </div>
              }
            >
              <HeroVisualLottie />
            </Suspense>
          )}

          {/* Decorative elements */}
          <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" aria-hidden="true" />
        </div>
      </motion.div>

      {/* Floating Metric Badge */}
      <motion.div
        className="absolute -top-4 -right-4 bg-white rounded-xl shadow-premium-lg p-4 border border-primary-100"
        initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
        whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
      >
        <div className="text-center">
          <div className="text-2xl font-bold text-primary-600">15K+</div>
          <div className="text-xs text-gray-600 font-medium">Projects Done</div>
        </div>
      </motion.div>

      {/* Floating decorative blobs */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            className="absolute -bottom-6 -left-6 w-24 h-24 bg-accent-200/40 rounded-full filter blur-2xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          />
          <motion.div
            className="absolute -top-6 -right-6 w-32 h-32 bg-primary-200/40 rounded-full filter blur-2xl"
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            aria-hidden="true"
          />
        </>
      )}
    </div>
  );
}
