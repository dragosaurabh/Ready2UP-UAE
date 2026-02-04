import { useState, useEffect } from 'react';
import enTranslations from '@/locales/en/common.json';
import arTranslations from '@/locales/ar/common.json';

type Translations = typeof enTranslations;

export function useTranslation(locale: 'en' | 'ar' = 'en') {
  const [translations, setTranslations] = useState<Translations>(enTranslations);

  useEffect(() => {
    setTranslations(locale === 'ar' ? arTranslations : enTranslations);
  }, [locale]);

  const t = (key: string): any => {
    const keys = key.split('.');
    let value: any = translations;

    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) return key;
    }

    return value;
  };

  return { t, locale };
}
