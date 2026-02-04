'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { motion } from 'framer-motion';

interface LanguageSwitcherProps {
  currentLang: 'en' | 'ar';
  variant?: 'default' | 'minimal' | 'pill';
}

export default function LanguageSwitcher({
  currentLang,
  variant = 'default'
}: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  const isRTL = currentLang === 'ar';

  // Sync dir and lang attributes with current language
  useEffect(() => {
    const root = document.documentElement;
    root.lang = currentLang;
    root.dir = isRTL ? 'rtl' : 'ltr';

    // Apply appropriate font family
    if (isRTL) {
      root.style.fontFamily = "'Cairo', 'Tajawal', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    } else {
      root.style.fontFamily = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    }

    // Store preference
    localStorage.setItem('preferred-language', currentLang);
  }, [currentLang, isRTL]);

  const switchLanguage = () => {
    if (currentLang === 'en') {
      // Switch to Arabic
      const newPath = pathname === '/' ? '/arabic' : `/arabic${pathname}`;
      router.push(newPath);
    } else {
      // Switch to English
      const newPath = pathname.replace('/arabic', '') || '/';
      router.push(newPath);
    }
  };

  // Variant: Minimal (icon only)
  if (variant === 'minimal') {
    return (
      <motion.button
        onClick={switchLanguage}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="p-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        aria-label={`Switch to ${currentLang === 'en' ? 'Arabic' : 'English'}`}
      >
        <svg
          className="w-5 h-5 text-gray-700 dark:text-gray-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
          />
        </svg>
      </motion.button>
    );
  }

  // Variant: Pill (compact with label)
  if (variant === 'pill') {
    return (
      <motion.button
        onClick={switchLanguage}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary-50 to-accent-50 hover:from-primary-100 hover:to-accent-100 border border-primary-200/50 transition-all text-sm font-semibold text-gray-800"
        aria-label={`Switch to ${currentLang === 'en' ? 'Arabic' : 'English'}`}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
        </svg>
        <span className="text-xs">{currentLang === 'en' ? 'عربي' : 'EN'}</span>
      </motion.button>
    );
  }

  // Variant: Default
  return (
    <motion.button
      onClick={switchLanguage}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 transition-all text-sm font-medium"
      aria-label={`Switch to ${currentLang === 'en' ? 'Arabic' : 'English'}`}
    >
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
        />
      </svg>
      <span>{currentLang === 'en' ? 'عربي' : 'English'}</span>
    </motion.button>
  );
}
