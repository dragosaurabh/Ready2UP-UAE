'use client';

/**
 * PricingContext
 *
 * Context provider for managing pricing state across components
 * Handles billing period toggle and accessibility announcements
 */

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { BillingPeriod, PricingContextValue } from './types';

const PricingContext = createContext<PricingContextValue | undefined>(undefined);

interface PricingProviderProps {
  children: React.ReactNode;
  locale: string;
  defaultPeriod?: BillingPeriod;
}

export function PricingProvider({
  children,
  locale,
  defaultPeriod = 'monthly'
}: PricingProviderProps) {
  const [billingPeriod, setBillingPeriodState] = useState<BillingPeriod>(defaultPeriod);
  const isRTL = locale === 'ar';

  // Announce price changes for screen readers
  const setBillingPeriod = useCallback((period: BillingPeriod) => {
    setBillingPeriodState(period);

    // Announce the change
    const announcement = period === 'yearly'
      ? 'Switched to yearly billing. Prices updated.'
      : 'Switched to monthly billing. Prices updated.';

    // Create an aria-live region announcement
    const liveRegion = document.getElementById('pricing-announcer');
    if (liveRegion) {
      liveRegion.textContent = announcement;
    }
  }, []);

  return (
    <PricingContext.Provider
      value={{
        billingPeriod,
        setBillingPeriod,
        locale,
        isRTL,
      }}
    >
      {children}
      {/* Screen reader announcer */}
      <div
        id="pricing-announcer"
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      />
    </PricingContext.Provider>
  );
}

export function usePricing() {
  const context = useContext(PricingContext);
  if (context === undefined) {
    throw new Error('usePricing must be used within a PricingProvider');
  }
  return context;
}
