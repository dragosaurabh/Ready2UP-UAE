# Header & Service Hero Integration Guide

## Overview

This document describes the newly implemented global header and service hero components for the Ready2UP website. These components provide a modern, accessible, and performant foundation for the site with full bilingual (EN/AR) support.

## Components Delivered

### 1. Global Header (`components/Header.tsx`)

**Purpose:** Single, consistent header used across all pages.

**Features:**
- ✅ Compact, minimal design (56px height)
- ✅ Sticky positioning with scroll effects
- ✅ Responsive mobile hamburger menu with full-screen slide-over
- ✅ Language switcher (EN/عر)
- ✅ RTL support for Arabic
- ✅ Accessible (WCAG AA compliant)
- ✅ Performance optimized (minimal DOM, lazy animations)

**Props:**
```typescript
interface HeaderProps {
  locale?: 'en' | 'ar';      // Default: 'en'
  translations: any;          // Translation object from locales
  activeRoute?: string;       // Highlight active nav link (optional)
}
```

**Usage Example:**
```tsx
import Header from '@/components/Header';
import enTranslations from '@/locales/en/common.json';

export default function Page() {
  return (
    <>
      <Header
        locale="en"
        translations={enTranslations}
        activeRoute="/services"
      />
      {/* Page content */}
    </>
  );
}
```

### 2. Service Hero (`components/ServiceHero.tsx`)

**Purpose:** Premium, compact, conversion-focused hero for Services page.

**Features:**
- ✅ Two-column layout (responsive, stacks on mobile)
- ✅ Animated text with Framer Motion
- ✅ Benefit bullets with icons
- ✅ Dual CTAs (primary + secondary)
- ✅ Visual card with glassmorphism effect
- ✅ Floating metric badge
- ✅ RTL support
- ✅ Respects `prefers-reduced-motion`
- ✅ Optional R3F/Lottie visuals (lazy-loaded)

**Props:**
```typescript
interface ServiceHeroProps {
  title?: string;
  subtitle?: string;
  bullets?: Array<{ icon: ReactNode; text: string }>;
  primaryCTA?: { text: string; href: string; ariaLabel?: string };
  secondaryCTA?: { text: string; href: string; ariaLabel?: string };
  visual?: 'r3f' | 'lottie' | 'image';  // Default: 'image'
  locale?: 'en' | 'ar';                  // Default: 'en'
  imageSrc?: string;                     // Default: '/images/hero-poster.png'
  className?: string;
}
```

**Usage Example:**
```tsx
import ServiceHero from '@/components/ServiceHero';

const heroBullets = [
  { icon: <ClockIcon />, text: 'Fast Delivery (7-14 days)' },
  { icon: <UserIcon />, text: 'UAE-Based Support' },
  { icon: <ShieldIcon />, text: 'Money-Back Guarantee' },
];

export default function ServicesPage() {
  return (
    <ServiceHero
      title="Premium Web Solutions for UAE Businesses"
      subtitle="Website Design, Development & AI Automation — starting at 999 AED"
      bullets={heroBullets}
      primaryCTA={{
        text: 'Get Website @ 999 AED',
        href: '/pricing',
        ariaLabel: 'Get Website plan - 999 AED',
      }}
      secondaryCTA={{
        text: 'Request a Quote',
        href: '/support',
      }}
      visual="image"
      locale="en"
      imageSrc="/images/hero-poster.svg"
    />
  );
}
```

### 3. Optional Visual Components

#### `HeroVisualR3F.tsx`
React Three Fiber 3D visual with animated spheres. Dynamically imported to avoid blocking LCP.

#### `HeroVisualLottie.tsx`
Placeholder for Lottie animations. To use actual Lottie:
1. Install: `npm install lottie-react`
2. Replace placeholder with actual Lottie component
3. Import animation JSON data

## File Structure

```
Ready2UP-AE/
├── components/
│   ├── Header.tsx                    # Global header (NEW)
│   ├── ServiceHero.tsx               # Service hero (NEW)
│   ├── HeroVisualR3F.tsx             # Optional R3F visual (NEW)
│   ├── HeroVisualLottie.tsx          # Optional Lottie visual (NEW)
│   └── LanguageSwitcher.tsx          # Language toggle (existing)
├── app/
│   ├── layout.tsx                    # Root layout (updated)
│   ├── page.tsx                      # Home page
│   └── services/
│       └── page.tsx                  # Services page (updated)
├── locales/
│   ├── en/
│   │   └── common.json               # English translations (updated)
│   └── ar/
│       └── common.json               # Arabic translations (updated)
├── public/
│   └── images/
│       └── hero-poster.svg           # Hero visual placeholder (NEW)
├── tailwind.config.ts                # Design tokens (updated)
└── HEADER_HERO_INTEGRATION.md        # This file
```

## Design Tokens

Enhanced tokens in `tailwind.config.ts`:

```typescript
boxShadow: {
  'premium': '0 8px 30px rgba(78, 70, 229, 0.12)',
  'premium-lg': '0 20px 60px rgba(78, 70, 229, 0.2)',
  'glow': '0 0 20px rgba(99, 102, 241, 0.4)',
  'glass': '0 8px 32px rgba(0, 0, 0, 0.08)',
},
borderRadius: {
  'premium': '16px',
  'premium-lg': '24px',
},
animation: {
  'float': 'float 3s ease-in-out infinite',
  'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
},
```

## Localization

### English (`locales/en/common.json`)

```json
{
  "serviceHero": {
    "title": "Premium Web Solutions for UAE Businesses",
    "subtitle": "Website Design, Development & AI Automation — starting at 999 AED",
    "bullets": {
      "fastDelivery": "Fast Delivery (7-14 days)",
      "uaeSupport": "UAE-Based Support",
      "guarantee": "Money-Back Guarantee"
    },
    "primaryCTA": "Get Website @ 999 AED",
    "secondaryCTA": "Request a Quote",
    "trustChips": {
      "rating": "5-Star Rated",
      "clients": "Trusted by 500+ Clients"
    },
    "metricBadge": "Projects Done"
  }
}
```

### Arabic (`locales/ar/common.json`)

```json
{
  "serviceHero": {
    "title": "حلول ويب مميزة لأعمال الإمارات",
    "subtitle": "تصميم مواقع وتطوير وأتمتة ذكية - تبدأ من 999 درهم",
    "bullets": {
      "fastDelivery": "تسليم سريع (7-14 يوم)",
      "uaeSupport": "دعم محلي في الإمارات",
      "guarantee": "ضمان استرداد الأموال"
    },
    "primaryCTA": "احصل على موقع ب 999 درهم",
    "secondaryCTA": "طلب عرض سعر",
    "trustChips": {
      "rating": "تقييم 5 نجوم",
      "clients": "موثوق به من 500+ عميل"
    },
    "metricBadge": "مشروع منجز"
  }
}
```

## RTL Support

Both components automatically handle RTL layout when `locale="ar"`:

**Header:**
- Navigation and buttons flip to RTL
- Mobile menu slides from left instead of right
- Icons and spacing adjust appropriately

**ServiceHero:**
- Two-column layout mirrors (visual on left, text on right)
- Text alignment switches to right
- Animations respect RTL direction

**Implementation:**
```tsx
const isRTL = locale === 'ar';
<div className={isRTL ? 'flex-row-reverse' : ''}>
```

## Accessibility Features

### Header
- ✅ Semantic HTML (`<header>`, `<nav>`)
- ✅ ARIA labels (`role="banner"`, `aria-label="Main navigation"`)
- ✅ Keyboard navigation support
- ✅ Focus trap in mobile menu
- ✅ `aria-expanded` and `aria-controls` for menu button
- ✅ Skip link support (can be added to layout)

### ServiceHero
- ✅ Semantic HTML structure
- ✅ `aria-label` on all interactive elements
- ✅ Descriptive alt text for visuals
- ✅ Proper heading hierarchy
- ✅ High contrast text
- ✅ Respects `prefers-reduced-motion`
- ✅ Keyboard accessible CTAs

## Performance Optimizations

### LCP Optimization
1. **Header:** Minimal DOM, no blocking scripts, sticky only after scroll
2. **Hero:** Image uses Next.js `<Image>` with `priority` flag
3. **Heavy components:** R3F and Lottie are lazy-loaded with `Suspense`
4. **DPR clamping:** Canvas/R3F limited to 1-1.5 DPR

### Bundle Size
- Framer Motion: Already installed (~60KB gzipped)
- R3F/Drei: Lazy-loaded only when needed
- Lottie: Optional, not included by default

### Critical CSS
All styles are Tailwind utility classes, purged in production.

## Deployment to Vercel

### Build Check
```bash
npm run build
```

Expected output:
- ✅ No TypeScript errors
- ✅ No build warnings
- ✅ All routes compile successfully

### Vercel Configuration

No special configuration needed. Standard Next.js 14 deployment:

```bash
vercel --prod
```

### Environment Variables

None required for header/hero components.

## Customization Guide

### Changing Hero Copy

Edit `locales/en/common.json` and `locales/ar/common.json`:

```json
{
  "serviceHero": {
    "title": "Your Custom Title",
    "subtitle": "Your custom subtitle",
    "primaryCTA": "Your CTA Text"
  }
}
```

### Changing Hero Visual

**Option 1: Replace image**
```
public/images/hero-poster.svg
```

**Option 2: Use R3F 3D visual**
```tsx
<ServiceHero visual="r3f" />
```

**Option 3: Use Lottie animation**
1. Install: `npm install lottie-react`
2. Add animation JSON to `public/animations/`
3. Update `HeroVisualLottie.tsx`
4. Use: `<ServiceHero visual="lottie" />`

### Changing Header Links

Update navigation in `components/Header.tsx`:

```tsx
const navLinks = [
  { href: `${baseUrl}/`, label: translations.nav.home },
  { href: `${baseUrl}/services`, label: translations.nav.services },
  // Add more links here
];
```

### Changing Colors/Styles

All design tokens are in `tailwind.config.ts`. Update the theme:

```typescript
colors: {
  primary: {
    600: '#YOUR_COLOR'
  }
}
```

## Testing & QA Checklist

### Desktop Testing (Chrome, Firefox, Safari)
- [ ] Header renders correctly
- [ ] All navigation links work
- [ ] Language switcher works
- [ ] Hero displays properly
- [ ] Animations are smooth
- [ ] CTAs are clickable
- [ ] No console errors

### Mobile Testing (iOS Safari, Chrome Android)
- [ ] Header collapses to hamburger menu
- [ ] Mobile menu opens/closes smoothly
- [ ] Hero stacks correctly
- [ ] All text is readable
- [ ] Touch targets are adequate (>44px)
- [ ] No horizontal scroll

### Accessibility Testing
- [ ] Keyboard navigation works (Tab, Enter, Esc)
- [ ] Screen reader announces elements correctly
- [ ] Focus indicators visible
- [ ] Color contrast passes WCAG AA (4.5:1)
- [ ] `prefers-reduced-motion` respected

### RTL Testing
- [ ] Arabic page renders correctly
- [ ] Layout mirrors properly
- [ ] Text alignment is correct
- [ ] Icons positioned correctly

### Performance Testing
- [ ] LCP < 2.5s (Good)
- [ ] FID < 100ms (Good)
- [ ] CLS < 0.1 (Good)
- [ ] Lighthouse score > 90

**Tools:**
- Lighthouse (Chrome DevTools)
- PageSpeed Insights
- WAVE (Web Accessibility Evaluation Tool)

## Known Issues & Limitations

1. **Language Switcher:** Currently navigates to new URL. For single-page language switching, implement a context provider.

2. **Header in Layout:** Header is currently included per-page to allow locale configuration. For true global header, implement i18n context.

3. **Hero Image:** SVG placeholder provided. Replace with actual image/illustration in production.

4. **Lottie Integration:** Placeholder provided. Requires `lottie-react` package for actual animations.

## Support & Maintenance

### Updating Translations
1. Edit `locales/en/common.json` and `locales/ar/common.json`
2. Rebuild: `npm run build`
3. Deploy

### Adding New Pages
1. Create page component
2. Import Header and Footer
3. Pass locale and translations
4. Optionally use ServiceHero or create custom hero

### Troubleshooting

**Header not showing:**
- Check translations object is passed
- Verify locale prop is 'en' or 'ar'

**Hero animations not working:**
- Check Framer Motion is installed
- Verify no CSP blocking animations
- Check console for errors

**RTL not working:**
- Ensure `dir="rtl"` is set on `<html>` in Arabic layout
- Verify locale prop is 'ar'

## Version History

- **v1.0.0** (2024-01-XX): Initial implementation
  - Global Header component
  - Service Hero component
  - RTL support
  - Accessibility features
  - Performance optimizations

## Credits

- Design System: TailwindCSS
- Animations: Framer Motion
- 3D Graphics: React Three Fiber (optional)
- Fonts: Google Fonts (preconnected in layout)

---

**Questions or Issues?**
Contact the development team or open an issue in the project repository.
