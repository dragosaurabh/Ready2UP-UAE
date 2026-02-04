/**
 * useLanguage Hook
 *
 * Manages language state, dir attribute, and font-family switching
 * Supports seamless Arabic (RTL) and English (LTR) transitions
 */

import { useEffect, useState } from 'react';

export type Language = 'en' | 'ar';

interface UseLanguageReturn {
  language: Language;
  setLanguage: (lang: Language) => void;
  isRTL: boolean;
  toggleLanguage: () => void;
}

export default function useLanguage(): UseLanguageReturn {
  // Initialize from localStorage or default to 'en'
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    const stored = localStorage.getItem('preferred-language');
    return (stored === 'ar' || stored === 'en') ? stored : 'en';
  });

  const isRTL = language === 'ar';

  // Update document attributes when language changes
  useEffect(() => {
    const root = document.documentElement;

    // Set lang attribute
    root.lang = language;

    // Set dir attribute
    root.dir = isRTL ? 'rtl' : 'ltr';

    // Update font family for Arabic
    if (isRTL) {
      root.style.fontFamily = "'Cairo', 'Tajawal', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";
    } else {
      root.style.fontFamily = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif";
    }

    // Persist to localStorage
    localStorage.setItem('preferred-language', language);

    // Optional: Dispatch custom event for other components
    window.dispatchEvent(new CustomEvent('languagechange', { detail: { language, isRTL } }));
  }, [language, isRTL]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return {
    language,
    setLanguage,
    isRTL,
    toggleLanguage,
  };
}
