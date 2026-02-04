'use client';

/**
 * StickyQuoteBar Component
 *
 * Mobile-only sticky CTA bar with:
 * - Appears on scroll down
 * - Shows featured plan price
 * - Dismissible with localStorage persistence
 * - Hidden on desktop
 * - Smooth slide-in animation
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import type { PricingTranslations } from './types';

interface StickyQuoteBarProps {
  translations: PricingTranslations;
  locale: string;
}

export default function StickyQuoteBar({ translations, locale }: StickyQuoteBarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const { stickyBar } = translations;
  const isRTL = locale === 'ar';

  useEffect(() => {
    // Check if user has dismissed the bar
    const dismissed = localStorage.getItem('pricing-sticky-bar-dismissed');
    if (dismissed === 'true') {
      setIsDismissed(true);
      return;
    }

    // Show bar on scroll
    let lastScrollY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;

          // Show bar when scrolled down past 300px
          if (currentScrollY > 300) {
            setIsVisible(true);
          } else {
            setIsVisible(false);
          }

          lastScrollY = currentScrollY;
          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDismiss = () => {
    setIsDismissed(true);
    localStorage.setItem('pricing-sticky-bar-dismissed', 'true');
  };

  if (isDismissed) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed bottom-0 left-0 right-0 z-50 lg:hidden"
          dir={isRTL ? 'rtl' : 'ltr'}
        >
          <div className="bg-gradient-premium text-white shadow-premium-lg">
            <div className="container mx-auto px-4 py-3">
              <div className="flex items-center justify-between gap-4">
                {/* Price Info */}
                <div className="flex items-center gap-3 flex-1">
                  <div>
                    <div className="text-xs opacity-90">{stickyBar.text}</div>
                    <div className="text-lg font-bold">{stickyBar.price}</div>
                  </div>
                </div>

                {/* CTA Button */}
                <a
                  href={`${locale === 'ar' ? '/ar' : ''}/contact?plan=starter`}
                  className="px-6 py-2 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200 whitespace-nowrap text-sm"
                  aria-label={`${stickyBar.cta} - ${stickyBar.price}`}
                >
                  {stickyBar.cta}
                </a>

                {/* Close Button */}
                <button
                  type="button"
                  onClick={handleDismiss}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200"
                  aria-label={stickyBar.close}
                >
                  <FaTimes className="text-white text-sm" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
