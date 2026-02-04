/**
 * Pricing Types and Interfaces
 *
 * Type definitions for the pricing page components
 */

export type BillingPeriod = 'monthly' | 'yearly';

export interface PricingTranslations {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    title: string;
    subtitle: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustChips: {
      guarantee: string;
      delivery: string;
      support: string;
    };
  };
  toggle: {
    monthly: string;
    yearly: string;
    saveLabel: string;
    monthsFree: string;
  };
  plans: {
    [key: string]: PlanData;
  };
  compare: {
    title: string;
    subtitle: string;
    expand: string;
    collapse: string;
    features: {
      [key: string]: string;
    };
    values: {
      [planKey: string]: {
        [featureKey: string]: string;
      };
    };
  };
  addons: {
    title: string;
    subtitle: string;
    items: AddonItem[];
  };
  trust: {
    title: string;
    subtitle: string;
    stats: StatItem[];
    badges: string[];
  };
  faq: {
    title: string;
    subtitle: string;
    items: FAQItem[];
  };
  footerCTA: {
    title: string;
    subtitle: string;
    cta: string;
    ctaSecondary: string;
  };
  stickyBar: {
    text: string;
    price: string;
    cta: string;
    close: string;
  };
}

export interface PlanData {
  name: string;
  tagline: string;
  priceMonthly: number;
  priceYearly: number;
  currency: string;
  period: string;
  periodYearly: string;
  badge?: string;
  features: string[];
  delivery: string;
  support: string;
  cta: string;
  ctaLabel: string;
}

export interface AddonItem {
  name: string;
  description: string;
  price: string;
  currency: string;
  period: string;
  cta: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface PricingContextValue {
  billingPeriod: BillingPeriod;
  setBillingPeriod: (period: BillingPeriod) => void;
  locale: string;
  isRTL: boolean;
}
