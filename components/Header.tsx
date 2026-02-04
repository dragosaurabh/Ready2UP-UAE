'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import LanguageSwitcher from './LanguageSwitcher';

interface HeaderProps {
  locale?: 'en' | 'ar';
  translations: any;
  activeRoute?: string;
}

/**
 * Premium Global Header Component
 * Floating glass-style navigation with Dubai-level design
 * Features: Sticky positioning, mobile blur drawer, premium animations, RTL support
 */
export default function Header({ locale = 'en', translations, activeRoute }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Handle scroll effect - increased threshold for better hero integration
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const baseUrl = locale === 'ar' ? '/arabic' : '';
  const isRTL = locale === 'ar';

  const navLinks = [
    { href: `${baseUrl}/`, label: translations.nav.home },
    { href: `${baseUrl}/services`, label: translations.nav.services },
    { href: `${baseUrl}/why-us`, label: translations.nav.whyUs },
    { href: `${baseUrl}/pricing`, label: translations.nav.pricing },
    { href: `${baseUrl}/contact`, label: translations.nav.contact || 'Contact' },
  ];

  const isActiveLink = (href: string) => {
    if (href === `${baseUrl}/`) {
      return pathname === '/' || pathname === '/arabic' || pathname === '/arabic/';
    }
    return pathname === href || pathname === `${href}/`;
  };

  return (
    <>
      {/* Premium Floating Header - Transparent over hero */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${isScrolled ? 'py-2' : 'py-5'
          }`}
        role="banner"
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className={`relative overflow-hidden rounded-2xl transition-all duration-300 ease-out transform-gpu ${isScrolled
                ? 'bg-white/98 backdrop-blur-xl shadow-lg border border-gray-200/80'
                : 'bg-white/85 backdrop-blur-lg shadow-md border border-white/50'
              }`}
            style={{ willChange: isScrolled ? 'auto' : 'transform' }}
          >
            {/* Subtle gradient overlay - consistent across states */}
            <div className={`absolute inset-0 bg-gradient-to-r from-primary-50/20 via-transparent to-accent-50/20 pointer-events-none transition-opacity duration-300 ${isScrolled ? 'opacity-100' : 'opacity-80'
              }`} />

            <div className={`relative flex items-center justify-between px-6 ${isScrolled ? 'h-16' : 'h-20'} transition-all duration-500 ${isRTL ? 'flex-row-reverse' : ''}`}>

              {/* Logo Section */}
              <Link
                href={baseUrl || '/'}
                className="flex items-center gap-3 group flex-shrink-0 relative z-10"
                aria-label="Ready2UP Home"
              >
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{ scale: isScrolled ? 0.9 : 1 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="w-11 h-11 bg-gradient-to-br from-primary-600 to-accent-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-premium transition-shadow duration-300"
                >
                  <span className="text-white font-bold text-lg">R2U</span>
                </motion.div>
                <span
                  className={`font-bold transition-all duration-300 ${isScrolled
                      ? 'text-base sm:text-lg text-gray-900'
                      : 'text-base sm:text-xl text-gray-900'
                    }`}
                >
                  Ready2UP
                </span>
              </Link>

              {/* Desktop Navigation - Center */}
              <nav
                className="hidden lg:flex items-center gap-1 xl:gap-2"
                role="navigation"
                aria-label="Main navigation"
              >
                {navLinks.map((link) => {
                  const active = isActiveLink(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="relative px-4 py-2 group"
                    >
                      <span
                        className={`relative z-10 font-semibold text-sm xl:text-base transition-all duration-300 ${active
                            ? 'text-primary-600'
                            : 'text-gray-700 group-hover:text-primary-600'
                          }`}
                      >
                        {link.label}
                      </span>

                      {/* Active indicator - pill underline */}
                      {active && (
                        <motion.div
                          layoutId="activeNav"
                          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-1 bg-gradient-to-r from-primary-600 to-accent-600 rounded-full"
                          style={{ boxShadow: '0 0 10px rgba(111, 66, 245, 0.5)' }}
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}

                      {/* Hover glow effect */}
                      <div className="absolute inset-0 bg-primary-50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
                    </Link>
                  );
                })}
              </nav>

              {/* Right Section - Action Buttons */}
              <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>

                {/* Secondary CTA - Request Quote */}
                <Link
                  href={`${baseUrl}/contact`}
                  className="hidden lg:inline-flex items-center gap-2 px-4 xl:px-5 py-2 xl:py-2.5 rounded-xl font-semibold text-gray-700 border-2 border-gray-300 hover:border-primary-600 hover:text-primary-600 transition-all duration-300 hover:shadow-md bg-white/50"
                >
                  <span className="text-xs xl:text-sm whitespace-nowrap">{translations.cta?.requestQuote || 'Request Quote'}</span>
                </Link>

                {/* Primary CTA - Get Website @ 999 AED */}
                <Link
                  href={`${baseUrl}/pricing`}
                  className="hidden md:inline-flex items-center gap-1.5 xl:gap-2 px-4 xl:px-6 py-2 xl:py-2.5 rounded-full bg-gradient-to-r from-primary-600 to-accent-600 text-white font-bold shadow-lg hover:shadow-premium transition-all duration-300 transform hover:scale-105 relative overflow-hidden group"
                  aria-label="Get Website plan - 999 AED"
                >
                  {/* Shine effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6 }}
                  />
                  <span className="relative z-10 text-xs xl:text-sm whitespace-nowrap">
                    {translations.cta?.getWebsite || 'Get Website @ 999 AED'}
                  </span>
                  <motion.span
                    className="relative z-10"
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </Link>

                {/* Language Switcher - Pill variant for compact display */}
                <div className="hidden md:block">
                  <LanguageSwitcher currentLang={locale} variant="pill" />
                </div>

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="lg:hidden p-2.5 rounded-xl hover:bg-gray-100 transition-all duration-300 relative group"
                  aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={isMobileMenuOpen}
                  aria-controls="mobile-menu"
                >
                  <div className="absolute inset-0 bg-primary-50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <svg
                    className="w-6 h-6 text-gray-900 relative z-10"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    {isMobileMenuOpen ? (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    ) : (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    )}
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Mobile Menu - Premium Blur Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop with blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-md z-40 lg:hidden"
              aria-hidden="true"
            />

            {/* Mobile Menu Panel - Slide from right */}
            <motion.div
              id="mobile-menu"
              initial={{ x: isRTL ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRTL ? '-100%' : '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className={`fixed top-0 ${isRTL ? 'left-0' : 'right-0'} h-full w-full max-w-sm bg-white/95 backdrop-blur-xl shadow-2xl z-50 lg:hidden overflow-y-auto border-l border-gray-200/50`}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 via-transparent to-accent-50/50 pointer-events-none" />

              <div className="relative p-6">
                {/* Mobile Menu Header */}
                <div className={`flex items-center justify-between mb-8 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-gradient-to-br from-primary-600 to-accent-600 rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-lg">R2U</span>
                    </div>
                    <span className="font-bold text-xl text-gray-900">Ready2UP</span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
                    aria-label="Close menu"
                  >
                    <svg
                      className="w-6 h-6 text-gray-900"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                {/* Mobile Navigation Links - Staggered animation */}
                <nav className="flex flex-col gap-2 mb-8" role="navigation">
                  {navLinks.map((link, index) => {
                    const active = isActiveLink(link.href);
                    return (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.08 }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`block py-4 px-5 rounded-xl font-semibold text-lg transition-all duration-300 ${active
                              ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-md'
                              : 'text-gray-700 hover:bg-primary-50 hover:text-primary-600'
                            }`}
                        >
                          {link.label}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>

                {/* Language Switcher Mobile */}
                <div className="mb-6 flex justify-center">
                  <LanguageSwitcher currentLang={locale} variant="default" />
                </div>

                {/* Mobile CTAs - Bottom of drawer */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="space-y-3 pt-6 border-t border-gray-200"
                >
                  {/* Primary CTA */}
                  <Link
                    href={`${baseUrl}/pricing`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block w-full px-6 py-4 rounded-full bg-gradient-to-r from-primary-600 to-accent-600 text-white font-bold text-center shadow-lg hover:shadow-premium transition-all"
                    aria-label="Get Website plan - 999 AED"
                  >
                    {translations.cta?.getWebsite || 'Get Website @ 999 AED'}
                  </Link>

                  {/* Secondary CTA */}
                  <Link
                    href={`${baseUrl}/contact`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block w-full px-6 py-4 rounded-full border-2 border-gray-300 text-gray-700 font-semibold text-center hover:border-primary-600 hover:text-primary-600 transition-all"
                  >
                    {translations.cta?.requestQuote || 'Request Quote'}
                  </Link>

                  {/* Trust badge */}
                  <div className="text-center pt-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-bold shadow-md">
                      <span role="img" aria-label="Fire">🔥</span>
                      <span>Limited Offer: 999 AED</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
