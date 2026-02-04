# 🚀 Animation System Quick Start

Get up and running with the Ready2UP animation system in 5 minutes.

---

## 1️⃣ Installation (Already Done ✅)

The following packages are already installed:

```bash
npm install framer-motion gsap lottie-web
```

---

## 2️⃣ Initialize (One-Time Setup)

### Option A: Add to Root Layout

Update `app/layout.tsx`:

```tsx
'use client';

import { useEffect } from 'react';
import { initGSAP } from '@/lib/gsapUtils';
import { initializeMotionPreference } from '@/hooks';
import './globals.css';

export default function RootLayout({ children }) {
  useEffect(() => {
    // Initialize motion preference detection
    initializeMotionPreference();

    // Initialize GSAP with ScrollTrigger
    initGSAP();
  }, []);

  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

### Option B: Create Initialization Component

Create `components/AnimationInit.tsx`:

```tsx
'use client';

import { useEffect } from 'react';
import { initGSAP } from '@/lib/gsapUtils';
import { initializeMotionPreference } from '@/hooks';

export function AnimationInit() {
  useEffect(() => {
    initializeMotionPreference();
    initGSAP();
  }, []);

  return null;
}
```

Then add to your layout:

```tsx
import { AnimationInit } from '@/components/AnimationInit';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AnimationInit />
        {children}
      </body>
    </html>
  );
}
```

---

## 3️⃣ Use Animation Components

### Basic Fade In

```tsx
import { FadeInView } from '@/components/animation';

<FadeInView direction="up">
  <h1>Welcome to Ready2UP</h1>
</FadeInView>
```

### Animated Button

```tsx
import { CTAButton } from '@/components/animation';

<CTAButton variant="primary" size="lg">
  Get Started @ 999 AED
</CTAButton>
```

### Feature Cards

```tsx
import { StaggerContainer, StaggerItem, FeatureCard } from '@/components/animation';

<StaggerContainer staggerDelay={0.1}>
  {features.map(feature => (
    <StaggerItem key={feature.id}>
      <FeatureCard
        icon={feature.icon}
        title={feature.title}
        description={feature.description}
      />
    </StaggerItem>
  ))}
</StaggerContainer>
```

### FAQ Accordion

```tsx
import { SimpleFAQAccordion } from '@/components/animation';

<SimpleFAQAccordion
  faqs={[
    { question: 'Question 1?', answer: 'Answer 1' },
    { question: 'Question 2?', answer: 'Answer 2' },
  ]}
/>
```

### Form with Animated Inputs

```tsx
import { AnimatedInput, AnimatedButton } from '@/components/animation';

<form>
  <AnimatedInput
    label="Your Name"
    floatingLabel
    error={errors.name}
  />

  <AnimatedInput
    label="Email"
    type="email"
    floatingLabel
  />

  <AnimatedButton type="submit" variant="primary">
    Submit
  </AnimatedButton>
</form>
```

---

## 4️⃣ Use GSAP Scroll Animations

For scroll-triggered animations on multiple elements:

```tsx
'use client';

import { useEffect } from 'react';
import { fadeInStagger } from '@/lib/gsapUtils';

export default function Features() {
  useEffect(() => {
    // Animate all elements with class "feature-card"
    fadeInStagger('.feature-card', {
      stagger: 0.1,
      y: 30,
      start: 'top 80%',
    });
  }, []);

  return (
    <section>
      <div className="feature-card">Feature 1</div>
      <div className="feature-card">Feature 2</div>
      <div className="feature-card">Feature 3</div>
    </section>
  );
}
```

---

## 5️⃣ Use CSS Utility Classes

Add pre-built animation classes directly:

```html
<!-- Hover lift effect -->
<div class="hover-lift p-6 bg-white rounded-xl">
  Card content
</div>

<!-- Floating animation -->
<div class="float-animation">
  Floating element
</div>

<!-- Fade in on load -->
<div class="fade-in">
  Fading content
</div>

<!-- GPU acceleration for smooth animations -->
<div class="gpu-accelerate">
  Smooth animation
</div>
```

---

## 6️⃣ Use Motion Tokens in CSS

Reference motion tokens in your custom CSS:

```css
.my-button {
  transition: transform var(--m-base) var(--e-ease),
              box-shadow var(--m-base) var(--e-ease);
}

.my-button:hover {
  transform: translateY(var(--translate-y-hover));
  box-shadow: var(--shadow-strong);
}
```

Available tokens:

**Duration:** `--m-instant`, `--m-fast`, `--m-base`, `--m-slow`, `--m-long`

**Easing:** `--e-ease`, `--e-soft`, `--e-bounce`, `--e-spring`, `--e-sharp`

**Scale:** `--scale-hover`, `--scale-press`

**Shadows:** `--shadow-soft`, `--shadow-strong`

---

## 7️⃣ Common Patterns

### Hero Section with Stagger

```tsx
'use client';

import { useEffect } from 'react';
import { gsap } from '@/lib/gsapUtils';
import { CTAButton } from '@/components/animation';

export default function Hero() {
  useEffect(() => {
    gsap.from('.hero-line', {
      y: 30,
      opacity: 0,
      stagger: 0.1,
      duration: 0.7,
      delay: 0.2,
    });
  }, []);

  return (
    <section className="hero-section">
      <h1>
        <div className="hero-line">Professional Websites</div>
        <div className="hero-line">Starting at 999 AED</div>
      </h1>
      <CTAButton>Get Started</CTAButton>
    </section>
  );
}
```

### Scroll-Triggered Section

```tsx
'use client';

import { useEffect } from 'react';
import { batchScrollTrigger } from '@/lib/gsapUtils';

export default function Services() {
  useEffect(() => {
    batchScrollTrigger('.service-card', {
      batchMax: 3,
      start: 'top 80%',
    });
  }, []);

  return (
    <section>
      <div className="service-card">Service 1</div>
      <div className="service-card">Service 2</div>
      <div className="service-card">Service 3</div>
    </section>
  );
}
```

### Animated Stats Counter

```tsx
'use client';

import { useEffect, useRef } from 'react';
import { animateNumber } from '@/lib/gsapUtils';
import { useIntersection } from '@/hooks';

export default function Stats() {
  const counterRef = useRef<HTMLSpanElement>(null);
  const [ref, isIntersecting] = useIntersection();

  useEffect(() => {
    if (!isIntersecting) return;

    animateNumber(counterRef.current, {
      from: 0,
      to: 500,
      duration: 2,
      formatter: (val) => Math.round(val) + '+',
    });
  }, [isIntersecting]);

  return (
    <div ref={ref}>
      <span ref={counterRef}>0</span>
      <p>Projects Completed</p>
    </div>
  );
}
```

---

## 8️⃣ Accessibility

All components automatically respect `prefers-reduced-motion`. To manually test:

### macOS
System Preferences → Accessibility → Display → Reduce motion

### Windows
Settings → Ease of Access → Display → Show animations (OFF)

### Chrome DevTools
Rendering panel → Emulate CSS media feature `prefers-reduced-motion: reduce`

---

## 9️⃣ Performance Tips

✅ **DO:**
- Use `triggerOnce: true` for entrance animations
- Batch scroll animations with `batchScrollTrigger`
- Cleanup GSAP animations in `useEffect` return
- Use CSS transforms (not width/height/top/left)

❌ **DON'T:**
- Animate too many elements at once
- Use `will-change` on everything (only when animating)
- Create infinite scroll-triggered animations
- Forget to remove event listeners

---

## 🔟 Troubleshooting

### Animations not playing?

1. Check if GSAP is initialized (`initGSAP()` in root layout)
2. Verify `prefers-reduced-motion` is not enabled
3. Check browser console for errors

### Performance issues?

1. Limit animated elements (use `batchMax`)
2. Remove `will-change` after animation completes
3. Use `triggerOnce: true` for scroll animations

### TypeScript errors?

```tsx
// Import types explicitly
import { HTMLMotionProps } from 'framer-motion';
import type { AnimationControls } from 'framer-motion';
```

---

## 📚 More Resources

- **Full Documentation:** `docs/ANIMATION_SYSTEM.md`
- **Examples:** `docs/ANIMATION_EXAMPLES.md`
- **QA Checklist:** `docs/ANIMATION_QA_CHECKLIST.md`

---

## 🎯 Next Steps

1. ✅ Initialize animation system in root layout
2. ✅ Add `FadeInView` to hero section
3. ✅ Replace buttons with `AnimatedButton`/`CTAButton`
4. ✅ Add scroll animations to feature sections
5. ✅ Implement FAQ with `AnimatedAccordion`
6. ✅ Test with `prefers-reduced-motion`
7. ✅ Run Lighthouse audit
8. ✅ Deploy and celebrate! 🎉

---

**Ready to animate?** Start by adding a simple `FadeInView` to your hero section and build from there!
