# 🎨 Ready2UP Animation System

Complete animation and micro-interaction system for the Ready2UP website. This system provides tasteful, performant animations that enhance UX while respecting accessibility preferences.

## 📋 Table of Contents

- [Overview](#overview)
- [Motion Tokens](#motion-tokens)
- [Animation Components](#animation-components)
- [Hooks](#hooks)
- [GSAP Utilities](#gsap-utilities)
- [Accessibility](#accessibility)
- [Performance](#performance)
- [Integration Guide](#integration-guide)

---

## Overview

The animation system is built on three pillars:

1. **Motion Tokens** - CSS variables for consistent timing, easing, and effects
2. **React Components** - Reusable components with built-in animations (Framer Motion)
3. **GSAP Utilities** - Scroll-triggered animations and complex sequences

### Key Features

✅ **Accessibility-first** - Full support for `prefers-reduced-motion`
✅ **RTL-compatible** - All animations work in both LTR and RTL layouts
✅ **Performance-optimized** - Hardware-accelerated, debounced scroll handlers
✅ **Type-safe** - Full TypeScript support
✅ **Modular** - Use only what you need

---

## Motion Tokens

Motion tokens are defined in `app/globals.css` and can be used in both CSS and JavaScript.

### Duration Tokens

```css
--m-instant: 80ms;    /* Instant feedback */
--m-fast: 120ms;      /* Quick transitions */
--m-base: 220ms;      /* Standard animations */
--m-slow: 400ms;      /* Slower, more dramatic */
--m-long: 700ms;      /* Long sequences */
```

### Easing Tokens

```css
--e-ease: cubic-bezier(0.22, 0.9, 0.26, 1);     /* Smooth, general use */
--e-soft: cubic-bezier(0.3, 0.1, 0.25, 1);      /* Subtle movements */
--e-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55); /* Playful bounce */
--e-spring: cubic-bezier(0.34, 1.56, 0.64, 1);  /* Spring-like */
--e-sharp: cubic-bezier(0.4, 0, 0.2, 1);        /* Material sharp */
```

### Transform Tokens

```css
--scale-hover: 1.02;         /* Subtle hover scale */
--scale-press: 0.98;         /* Press feedback */
--translate-y-hover: -6px;   /* Card lift distance */
```

### Shadow & Glow Tokens

```css
--shadow-soft: 0 6px 18px rgba(11, 12, 30, 0.06);
--shadow-strong: 0 20px 40px rgba(11, 12, 30, 0.12);
--glow-primary: 0 0 20px rgba(99, 102, 241, 0.4);
```

### Usage in CSS

```css
.my-element {
  transition: transform var(--m-base) var(--e-ease),
              box-shadow var(--m-base) var(--e-ease);
}

.my-element:hover {
  transform: translateY(var(--translate-y-hover)) scale(var(--scale-hover));
  box-shadow: var(--shadow-strong);
}
```

### Usage in Framer Motion

```tsx
<motion.div
  whileHover={{
    y: 'var(--translate-y-hover)',
    transition: { duration: 0.22, ease: [0.22, 0.9, 0.26, 1] }
  }}
>
  Content
</motion.div>
```

---

## Animation Components

Located in `components/animation/`. All components are client-side and respect `prefers-reduced-motion`.

### FadeInView

Fade in elements when they enter the viewport.

```tsx
import { FadeInView } from '@/components/animation';

<FadeInView direction="up" delay={0.2}>
  <h2>This fades in from below</h2>
</FadeInView>
```

**Props:**
- `direction`: `'up' | 'down' | 'left' | 'right' | 'none'` (default: `'up'`)
- `delay`: number (seconds)
- `duration`: number (seconds, default: 0.6)
- `distance`: number (pixels, default: 24)
- `threshold`: number (0-1, default: 0.1)
- `triggerOnce`: boolean (default: true)

### StaggerContainer & StaggerItem

Staggered animations for lists/grids.

```tsx
import { StaggerContainer, StaggerItem } from '@/components/animation';

<StaggerContainer staggerDelay={0.08}>
  {items.map(item => (
    <StaggerItem key={item.id}>
      <Card {...item} />
    </StaggerItem>
  ))}
</StaggerContainer>
```

### AnimatedButton & CTAButton

Buttons with hover/tap micro-interactions.

```tsx
import { AnimatedButton, CTAButton } from '@/components/animation';

// Standard button
<AnimatedButton variant="primary" size="md">
  Click Me
</AnimatedButton>

// CTA with arrow animation
<CTAButton variant="primary" shine showArrow>
  Get Started @ 999 AED
</CTAButton>
```

**Variants:** `'primary' | 'secondary' | 'outline' | 'ghost'`
**Sizes:** `'sm' | 'md' | 'lg'`

### AnimatedCard

Cards with hover effects (lift, scale, glow).

```tsx
import { AnimatedCard, FeatureCard } from '@/components/animation';

// Basic card
<AnimatedCard hoverEffect="lift">
  <h3>Title</h3>
  <p>Content</p>
</AnimatedCard>

// Feature card (icon + title + description)
<FeatureCard
  icon={<Icon />}
  title="Fast Performance"
  description="Lightning-fast websites optimized for speed"
/>
```

### AnimatedAccordion

FAQ accordion with smooth expand/collapse.

```tsx
import { SimpleFAQAccordion } from '@/components/animation';

<SimpleFAQAccordion
  faqs={[
    { question: 'What is included?', answer: 'Everything you need...' },
    { question: 'How long does it take?', answer: '7-10 business days' }
  ]}
/>
```

### AnimatedInput

Form inputs with focus effects and floating labels.

```tsx
import { AnimatedInput, AnimatedTextarea } from '@/components/animation';

<AnimatedInput
  label="Your Name"
  floatingLabel
  error={errors.name}
  success={!errors.name && touched.name}
  icon={<UserIcon />}
/>
```

### LottiePlayer

Lottie JSON animations with viewport detection.

```tsx
import { LottiePlayer } from '@/components/animation';
import animationData from './animation.json';

<LottiePlayer
  animationData={animationData}
  loop
  playOnIntersection
  className="w-full h-64"
/>
```

---

## Hooks

Located in `hooks/`.

### useReducedMotion

Detect user's motion preference.

```tsx
import { useReducedMotion } from '@/hooks';

const Component = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      animate={prefersReducedMotion ? {} : { y: [0, -10, 0] }}
    >
      Animated content
    </motion.div>
  );
};
```

### useIntersection

Detect when element enters viewport.

```tsx
import { useIntersection } from '@/hooks';

const Component = () => {
  const [ref, isIntersecting] = useIntersection({ threshold: 0.3 });

  return (
    <div ref={ref}>
      {isIntersecting && <AnimatedContent />}
    </div>
  );
};
```

### useScrollTrigger

Track scroll position and direction.

```tsx
import { useScrollTrigger } from '@/hooks';

const Component = () => {
  const { isScrolled, scrollDirection } = useScrollTrigger({ threshold: 100 });

  return (
    <header className={isScrolled ? 'compact' : 'expanded'}>
      Navigation
    </header>
  );
};
```

---

## GSAP Utilities

Located in `lib/gsapUtils.ts`.

### Initialize GSAP

Call this in your root layout or app component:

```tsx
'use client';

import { useEffect } from 'react';
import { initGSAP } from '@/lib/gsapUtils';

export default function Layout({ children }) {
  useEffect(() => {
    initGSAP();
  }, []);

  return children;
}
```

### fadeInStagger

Animate multiple elements with stagger on scroll:

```tsx
'use client';

import { useEffect } from 'react';
import { fadeInStagger } from '@/lib/gsapUtils';

export default function Features() {
  useEffect(() => {
    fadeInStagger('.feature-card', {
      stagger: 0.1,
      y: 30,
      trigger: '.features-section',
      start: 'top 80%'
    });
  }, []);

  return (
    <section className="features-section">
      <div className="feature-card">Feature 1</div>
      <div className="feature-card">Feature 2</div>
      <div className="feature-card">Feature 3</div>
    </section>
  );
}
```

### animateNumber

Animated counter for stats:

```tsx
import { useEffect, useRef } from 'react';
import { animateNumber } from '@/lib/gsapUtils';

export default function Stats() {
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    animateNumber(counterRef.current, {
      from: 0,
      to: 500,
      duration: 2,
      formatter: (val) => Math.round(val) + '+'
    });
  }, []);

  return <span ref={counterRef}>0</span>;
}
```

### Cleanup

Always cleanup GSAP animations in useEffect return:

```tsx
import { cleanupGSAP } from '@/lib/gsapUtils';

useEffect(() => {
  // Create animations...

  return () => cleanupGSAP();
}, []);
```

---

## Accessibility

### Prefers Reduced Motion

The system automatically respects `prefers-reduced-motion: reduce`:

- **Framer Motion**: All components check `useReducedMotion()` hook
- **GSAP**: `initGSAP()` speeds up global timeline to instant
- **CSS**: `@media (prefers-reduced-motion: reduce)` rules disable animations

### Manual Control

Users can manually toggle motion:

```tsx
// In your settings/preferences component
const toggleMotion = (enabled: boolean) => {
  document.documentElement.setAttribute('data-motion', enabled ? 'full' : 'reduced');
};
```

### Focus Indicators

All interactive components have visible focus rings:

```css
.my-button:focus-visible {
  outline: none;
  ring: 2px solid var(--primary-500);
  ring-offset: 2px;
}
```

---

## Performance

### Hardware Acceleration

Use GPU acceleration for smooth animations:

```css
.animated-element {
  transform: translateZ(0); /* Force GPU acceleration */
  backface-visibility: hidden;
  perspective: 1000px;
}
```

Or use the utility class:

```html
<div class="gpu-accelerate">...</div>
```

### Debounced Scroll

Scroll handlers are automatically debounced in hooks:

```tsx
// useScrollTrigger debounces by default (10ms)
const { scrollY } = useScrollTrigger({ debounce: 200 });
```

### Batch Animations

For many elements, use GSAP batch:

```tsx
import { batchScrollTrigger } from '@/lib/gsapUtils';

batchScrollTrigger('.feature-card', {
  batchMax: 5, // Process 5 at a time
  start: 'top 80%',
  once: true
});
```

### Lazy Loading

Lottie animations are dynamically imported:

```tsx
// LottiePlayer.tsx uses dynamic import internally
import('lottie-web').then(lottie => {
  // Load animation only when needed
});
```

---

## Integration Guide

### Step 1: Install Dependencies

Already installed:
- ✅ `framer-motion`
- ✅ `gsap`
- ✅ `lottie-web`

### Step 2: Initialize Motion System

In your root layout (`app/layout.tsx`):

```tsx
'use client';

import { useEffect } from 'react';
import { initGSAP } from '@/lib/gsapUtils';
import { initializeMotionPreference } from '@/hooks';

export default function RootLayout({ children }) {
  useEffect(() => {
    initializeMotionPreference();
    initGSAP();
  }, []);

  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
```

### Step 3: Use Components

```tsx
import { FadeInView, AnimatedButton, FeatureCard } from '@/components/animation';

export default function Page() {
  return (
    <>
      <FadeInView>
        <h1>Welcome</h1>
      </FadeInView>

      <AnimatedButton variant="primary">
        Get Started
      </AnimatedButton>

      <FeatureCard
        icon={<Icon />}
        title="Feature"
        description="Description"
      />
    </>
  );
}
```

### Step 4: Add GSAP Scroll Animations

```tsx
'use client';

import { useEffect } from 'react';
import { fadeInStagger } from '@/lib/gsapUtils';

export default function Features() {
  useEffect(() => {
    fadeInStagger('.card', {
      trigger: '.features',
      stagger: 0.1
    });
  }, []);

  return (
    <section className="features">
      <div className="card">Card 1</div>
      <div className="card">Card 2</div>
    </section>
  );
}
```

---

## RTL Support

All animations respect RTL layout:

```tsx
// Automatically flips directions in RTL
<FadeInView direction="left"> {/* Comes from right in RTL */}
  Content
</FadeInView>

// Mobile menu slides from correct side
<motion.div
  initial={{ x: isRTL ? '-100%' : '100%' }}
  animate={{ x: 0 }}
/>
```

---

## Examples

See `docs/ANIMATION_EXAMPLES.md` for complete implementation examples of:
- Hero entrance animations
- Feature grid scroll animations
- Pricing card interactions
- FAQ accordions
- Form validation with animations
- Language switcher micro-interactions

---

## Troubleshooting

### Animations not playing

1. Check if `prefers-reduced-motion` is enabled
2. Verify GSAP is initialized: `initGSAP()` in root layout
3. Ensure ScrollTrigger elements exist in DOM before animation

### Performance issues

1. Limit animated elements on screen at once
2. Use `will-change` sparingly (only when needed)
3. Batch scroll animations with `batchScrollTrigger`
4. Disable animations for non-visible elements

### TypeScript errors

Make sure to import types:

```tsx
import { HTMLMotionProps } from 'framer-motion';
import { gsap } from 'gsap';
```

---

## Support

For questions or issues:
- Check the QA checklist: `docs/ANIMATION_QA_CHECKLIST.md`
- Review examples: `docs/ANIMATION_EXAMPLES.md`
- Test accessibility: Use browser DevTools to simulate reduced motion

---

**Built with ❤️ for Ready2UP**
