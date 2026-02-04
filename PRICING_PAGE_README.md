# Ready2UP Pricing Page - Production Guide

## Overview

This is a **production-ready, premium pricing page** for Ready2UP (UAE) with full bilingual support (English + Arabic RTL), optimized for conversion, accessibility, SEO, and Vercel deployment.

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Getting Started](#getting-started)
5. [Configuration](#configuration)
6. [Deployment](#deployment)
7. [Customization Guide](#customization-guide)
8. [Accessibility](#accessibility)
9. [Performance](#performance)
10. [Testing](#testing)

---

## Features

✅ **Bilingual Support**: English (default) + Arabic (RTL)
✅ **Premium Design**: Dubai-inspired gradient design with blue/purple accents
✅ **Fully Responsive**: Mobile-first, tablet, desktop
✅ **Conversion Optimized**: Sticky mobile CTA, featured plan highlighting, trust indicators
✅ **Accessible**: WCAG AA compliant, keyboard navigation, screen reader support
✅ **SEO Optimized**: JSON-LD structured data, meta tags, hreflang
✅ **Performance**: SSG, lazy loading, optimized animations
✅ **Vercel Ready**: Static generation with revalidation

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion (micro-interactions)
- **Icons**: React Icons
- **Images**: next/image

**GSAP Note**: GSAP is available for advanced animations but must be lazy-loaded. See [GSAP Lazy Loading](#gsap-lazy-loading).

---

## Project Structure

```
Ready2UP-AE/
├── app/
│   ├── pricing/
│   │   └── page.tsx              # English pricing page
│   └── arabic/pricing/
│       └── page.tsx               # Arabic pricing page (RTL)
├── components/pricing/
│   ├── types.ts                   # TypeScript interfaces
│   ├── PricingContext.tsx         # State management
│   ├── useReducedMotion.ts        # Accessibility hook
│   ├── PricingHero.tsx
│   ├── PricingToggle.tsx          # Monthly/Yearly toggle
│   ├── PricingCard.tsx
│   ├── PricingCompare.tsx         # Expandable comparison table
│   ├── Addons.tsx
│   ├── TrustStrip.tsx
│   ├── FAQAccordion.tsx           # Keyboard accessible
│   ├── StickyQuoteBar.tsx         # Mobile sticky CTA
│   └── PricingCTASection.tsx
├── locales/
│   ├── en/pricing.json            # English translations
│   └── ar/pricing.json            # Arabic translations
├── public/illustrations/
│   └── pricing-hero-placeholder.svg
├── tailwind.config.ts             # Design tokens
├── DESIGN_TOKENS.md               # Design system docs
└── PRICING_PAGE_README.md         # This file
```

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Git

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd Ready2UP-AE

# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
open http://localhost:3000/pricing
```

### Pages

- **English**: `http://localhost:3000/pricing`
- **Arabic**: `http://localhost:3000/arabic/pricing`

---

## Configuration

### 1. Update Prices

Edit the pricing in locale files:

**`locales/en/pricing.json`**:

```json
{
  "plans": {
    "starter": {
      "priceMonthly": 999,
      "priceYearly": 9990
    }
  }
}
```

**`locales/ar/pricing.json`**: Update the same fields.

### 2. Update Plan Features

In the same locale files:

```json
{
  "plans": {
    "starter": {
      "features": [
        "5-Page Website",
        "Mobile Responsive Design",
        ...
      ]
    }
  }
}
```

### 3. Change WhatsApp Number

Update the WhatsApp link in:

**`components/pricing/PricingCTASection.tsx`**:

```tsx
href="https://wa.me/971501234567"  // Replace with your number
```

### 4. Update URLs

Update the canonical and domain URLs:

- `app/pricing/page.tsx` (metadata)
- `app/arabic/pricing/page.tsx` (metadata)

Replace `https://ready2up.ae` with your actual domain.

---

## Deployment

### Vercel Deployment (Recommended)

1. **Connect Repository**:

```bash
vercel
```

2. **Environment Variables** (if needed):

   No environment variables required for the pricing page.

3. **Build Command**:

```bash
npm run build
```

4. **Verify Static Generation**:

   The pricing pages use `revalidate: 3600`, enabling Incremental Static Regeneration (ISR).

### Manual Build

```bash
npm run build
npm start
```

### Vercel Deployment Tips

- ✅ SSG is enabled (static generation)
- ✅ No server actions or runtime dependencies
- ✅ Images are optimized with next/image
- ✅ Lazy loading for heavy components

---

## Customization Guide

### Changing Colors

Edit `tailwind.config.ts`:

```ts
colors: {
  primary: {
    500: '#6366f1',  // Main brand blue
    600: '#4e46e5',
  },
  accent: {
    500: '#a855f7',  // Accent purple
  }
}
```

See `DESIGN_TOKENS.md` for full color palette.

### Replacing Illustrations

1. Replace `public/illustrations/pricing-hero-placeholder.svg` with your image
2. Or use next/image:

```tsx
<Image
  src="/illustrations/pricing-hero.png"
  alt="Pricing"
  width={600}
  height={400}
  priority
/>
```

### Adding a New Plan

1. **Update locale JSON**:

```json
{
  "plans": {
    "enterprise": {
      "name": "Enterprise",
      "priceMonthly": 4999,
      "features": ["..."]
    }
  }
}
```

2. **Add to comparison table** values in `compare.values.enterprise`.

3. **Add PricingCard** in `app/pricing/page.tsx`:

```tsx
<PricingCard
  planKey="enterprise"
  plan={pricingTranslations.plans.enterprise}
  index={3}
  locale={locale}
/>
```

### GSAP Lazy Loading

To add GSAP animations:

1. **Install** (already installed):

```bash
npm install gsap
```

2. **Lazy load in component**:

```tsx
'use client';

import dynamic from 'next/dynamic';

const AnimatedHero = dynamic(
  () => import('./AnimatedHeroWithGSAP'),
  { ssr: false }
);
```

3. **Component with GSAP**:

```tsx
'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function AnimatedHeroWithGSAP() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.from(ref.current, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power3.out',
    });
  }, []);

  return <div ref={ref}>{/* Content */}</div>;
}
```

4. **Respect prefers-reduced-motion**:

```tsx
import { useReducedMotion } from '@/components/pricing/useReducedMotion';

const prefersReducedMotion = useReducedMotion();

if (!prefersReducedMotion) {
  // Run GSAP animation
}
```

---

## Accessibility

### WCAG AA Compliance

✅ **Color Contrast**: All text meets 4.5:1 minimum
✅ **Keyboard Navigation**: Full keyboard support for toggle, accordion, compare table
✅ **Screen Readers**: ARIA labels, aria-live announcements
✅ **Focus States**: Visible focus rings on all interactive elements
✅ **Reduced Motion**: Respects `prefers-reduced-motion`

### Testing Accessibility

1. **Keyboard Navigation**:

   - Tab through all interactive elements
   - Enter/Space to activate
   - Arrow keys in FAQ accordion

2. **Screen Reader** (macOS VoiceOver):

```bash
Cmd+F5 to enable VoiceOver
```

3. **Automated Testing**:

```bash
npm install -D @axe-core/react
```

4. **Manual Checklist**: See `ACCESSIBILITY_CHECKLIST.md`

---

## Performance

### Lighthouse Targets

- **Desktop**: >= 90
- **Mobile**: >= 75

### Optimization Strategies

✅ **Static Generation**: Pages pre-rendered at build time
✅ **Lazy Loading**: Heavy components dynamically imported
✅ **Image Optimization**: next/image with proper sizing
✅ **Code Splitting**: Automatic with Next.js
✅ **Animation Optimization**: Framer Motion with reduced motion support

### Performance Testing

```bash
# Build production bundle
npm run build

# Analyze bundle
npm install -g @next/bundle-analyzer
ANALYZE=true npm run build
```

### Lighthouse Audit

```bash
lighthouse http://localhost:3000/pricing --view
```

---

## Testing

### Unit Testing (Optional)

```bash
npm install -D @testing-library/react @testing-library/jest-dom jest
```

### Visual Regression Testing

```bash
npm install -D playwright
npx playwright test
```

### Manual QA Checklist

See `QA_CHECKLIST.md` for:

- [ ] Desktop: 3 pricing cards visible in a row
- [ ] Mobile: Stacked pricing cards
- [ ] Sticky CTA bar appears on scroll (mobile only)
- [ ] Monthly/Yearly toggle updates prices
- [ ] Compare table expands/collapses
- [ ] FAQ accordion keyboard accessible
- [ ] English and Arabic pages render correctly
- [ ] RTL layout works in Arabic
- [ ] All links functional

---

## Troubleshooting

### Build Errors

**Issue**: JSON import error

```
Cannot find module '@/locales/en/pricing.json'
```

**Fix**: Ensure `resolveJsonModule: true` in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "resolveJsonModule": true
  }
}
```

---

**Issue**: Framer Motion hydration mismatch

**Fix**: Wrap in `'use client'` directive at the top of the component.

---

### Deployment Issues

**Issue**: Vercel build fails

**Fix**: Check build logs. Common causes:

- Missing dependencies
- TypeScript errors
- Image optimization issues

```bash
# Test build locally first
npm run build
```

---

## Support & Contact

For questions or issues:

- **GitHub Issues**: [your-repo]/issues
- **Email**: dev@ready2up.ae
- **Docs**: See `DESIGN_TOKENS.md`, `ACCESSIBILITY_CHECKLIST.md`

---

## License

Proprietary - Ready2UP © 2025

---

## Changelog

### v1.0.0 (2025-01-XX)

- ✅ Initial production-ready pricing page
- ✅ English + Arabic bilingual support
- ✅ Full accessibility compliance
- ✅ SEO optimization with JSON-LD
- ✅ Vercel deployment ready
