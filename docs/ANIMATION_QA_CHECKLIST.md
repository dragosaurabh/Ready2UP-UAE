# ✅ Animation System QA Checklist

Complete quality assurance checklist for testing animations and micro-interactions on the Ready2UP website.

---

## 🎯 Testing Overview

### Testing Environments

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

### Screen Sizes

- [ ] Mobile (320px - 767px)
- [ ] Tablet (768px - 1023px)
- [ ] Desktop (1024px+)
- [ ] Large Desktop (1920px+)

---

## 1. Motion Tokens & CSS Variables

### CSS Variables Loaded

- [ ] Motion duration tokens (`--m-fast`, `--m-base`, etc.) are defined
- [ ] Easing tokens (`--e-ease`, `--e-soft`, etc.) are defined
- [ ] Scale tokens (`--scale-hover`, `--scale-press`) are defined
- [ ] Shadow tokens are defined and render correctly
- [ ] All tokens work in both light and dark contexts

### Utility Classes

- [ ] `.hover-lift` applies correct hover effect
- [ ] `.hover-scale` scales element on hover
- [ ] `.fade-in` animation plays on page load
- [ ] `.float-animation` loops continuously
- [ ] `.gpu-accelerate` class doesn't cause visual glitches

---

## 2. Accessibility (Critical)

### Prefers Reduced Motion

**How to test:**
- macOS: System Preferences > Accessibility > Display > Reduce motion
- Windows: Settings > Ease of Access > Display > Show animations
- DevTools: Chrome DevTools > Rendering > Emulate CSS media feature prefers-reduced-motion

- [ ] Animations are disabled or reduced when user prefers reduced motion
- [ ] Page remains functional with reduced motion enabled
- [ ] No jarring instant transitions (opacity transitions still allowed)
- [ ] GSAP animations respect reduced motion setting
- [ ] Framer Motion animations respect reduced motion setting
- [ ] CSS animations respect `@media (prefers-reduced-motion: reduce)`

### Keyboard Navigation

- [ ] All interactive elements are keyboard accessible (Tab navigation)
- [ ] Focus indicators are visible and clear
- [ ] Focus order is logical and predictable
- [ ] Animations don't interfere with focus
- [ ] Accordion/FAQ can be toggled with Enter/Space
- [ ] Form inputs can be navigated with Tab

### Screen Readers

**Test with:** VoiceOver (Mac), NVDA (Windows), or TalkBack (Android)

- [ ] Animated content is announced correctly
- [ ] `aria-expanded` states work on accordions
- [ ] `aria-controls` attributes are present and correct
- [ ] Animations don't cause screen reader confusion
- [ ] Loading/transition states are announced

---

## 3. Performance

### Page Load Performance

**Test with:** Chrome DevTools > Lighthouse, PageSpeed Insights

- [ ] First Contentful Paint (FCP) < 1.8s
- [ ] Largest Contentful Paint (LCP) < 2.5s
- [ ] Cumulative Layout Shift (CLS) < 0.1
- [ ] Time to Interactive (TTI) < 3.8s
- [ ] No animation-related long tasks (> 50ms)

### Animation Performance

**Test with:** Chrome DevTools > Performance tab

- [ ] Animations run at consistent 60fps
- [ ] No frame drops during scroll
- [ ] CPU usage stays reasonable during animations
- [ ] No memory leaks from GSAP/Framer Motion
- [ ] `will-change` is removed after animations complete
- [ ] No excessive layer compositing

### Scroll Performance

- [ ] Smooth scrolling with no jank
- [ ] ScrollTrigger animations don't cause lag
- [ ] Debounced scroll handlers work correctly
- [ ] Page doesn't freeze during heavy scroll
- [ ] Parallax effects are smooth

### Bundle Size

- [ ] Lottie animations are lazy-loaded (not in initial bundle)
- [ ] GSAP ScrollTrigger is only loaded when needed
- [ ] Animation components are tree-shakeable
- [ ] No unnecessary animation libraries loaded

---

## 4. Component Animations

### FadeInView Component

- [ ] Fades in when entering viewport
- [ ] Direction prop works (`up`, `down`, `left`, `right`)
- [ ] Threshold prop controls when animation triggers
- [ ] `triggerOnce` prop prevents re-animation on scroll out
- [ ] Works in StaggerContainer for sequential animations

### AnimatedButton

- [ ] Hover: lifts and shows shadow (desktop only)
- [ ] Tap/Press: scales down slightly
- [ ] Focus: shows visible ring
- [ ] Disabled state: no hover/tap effects
- [ ] Shine effect plays on hover (primary variant)
- [ ] Arrow animates in CTAButton

### AnimatedCard

- [ ] Hover effects work (`lift`, `scale`, `glow`)
- [ ] Cards don't "jump" on hover
- [ ] Shadow transitions are smooth
- [ ] Works in grid layouts without issues
- [ ] FeatureCard icon animates on card hover

### AnimatedAccordion

- [ ] Opens smoothly with height animation
- [ ] Chevron rotates 180° when opening
- [ ] Closes smoothly with no visual glitches
- [ ] Content is fully visible when open (no cut-off)
- [ ] Multiple items can open if `allowMultiple` is true
- [ ] Border color changes on open

### AnimatedInput

- [ ] Floating label lifts on focus/value
- [ ] Focus ring appears with smooth transition
- [ ] Error shake animation plays (if error prop)
- [ ] Success checkmark appears and animates
- [ ] Error message fades in/out smoothly
- [ ] Icon is positioned correctly

### LottiePlayer

- [ ] Lottie animation loads and plays
- [ ] `playOnIntersection` pauses when out of view
- [ ] `loop` prop works correctly
- [ ] Animation is disabled with reduced motion
- [ ] No console errors from lottie-web

---

## 5. Page-Specific Animations

### Hero Section

- [ ] Headline lines stagger in on load
- [ ] Subtext fades in after headline
- [ ] CTA buttons animate with delay
- [ ] Illustration floats continuously
- [ ] Initial load doesn't cause layout shift
- [ ] Works on all screen sizes

### Header

- [ ] Compacts smoothly on scroll down
- [ ] Expands smoothly on scroll to top
- [ ] Backdrop blur increases when scrolled
- [ ] Logo scales subtly
- [ ] Active nav indicator slides smoothly
- [ ] Mobile menu slides from correct side (RTL aware)

### Feature Cards

- [ ] Grid of cards fade in with stagger on scroll
- [ ] Cards lift on hover
- [ ] Icon bubbles scale on hover
- [ ] Batch animation is smooth (not all at once)
- [ ] Works with 3, 6, 9+ cards

### Pricing Section

- [ ] Toggle slider animates smoothly
- [ ] Prices transition when toggling period
- [ ] "Most Popular" badge pulses subtly
- [ ] Cards lift on hover
- [ ] Feature list items stagger in
- [ ] "Get Started" button has hover effect

### FAQ Section

- [ ] Questions expand/collapse smoothly
- [ ] Only one open at a time (if `allowMultiple: false`)
- [ ] Chevron rotation is smooth
- [ ] Content doesn't cut off mid-animation
- [ ] Border highlights active question

### Contact Form

- [ ] Input labels float on focus
- [ ] Focus rings appear smoothly
- [ ] Validation errors shake input
- [ ] Error messages fade in with icon
- [ ] Success checkmark animates in
- [ ] Submit button shows loading/success state

### Language Switcher

- [ ] Toggle slider moves smoothly
- [ ] Direction changes correctly (LTR ↔ RTL)
- [ ] Content fades during language switch
- [ ] No layout jumping during transition
- [ ] Mobile menu slides from correct side after switch

---

## 6. GSAP Scroll Animations

### General GSAP

- [ ] GSAP is initialized (`initGSAP()` called)
- [ ] ScrollTrigger is registered
- [ ] No console errors from GSAP
- [ ] Animations are cleaned up on unmount
- [ ] Refresh works correctly on window resize

### fadeInStagger

- [ ] Elements fade in with stagger on scroll
- [ ] Trigger point (`start`) is correct
- [ ] Only triggers once (`once: true`)
- [ ] Works with different stagger delays

### animateNumber

- [ ] Numbers count up from 0 to target
- [ ] Formatter function works (adds suffix/prefix)
- [ ] Duration is correct
- [ ] Doesn't re-animate on every scroll

### floatAnimation

- [ ] Element floats up and down continuously
- [ ] Loop is smooth (no jumps)
- [ ] Yoyo effect works
- [ ] Doesn't interfere with page scroll

### parallax

- [ ] Elements move at different speeds while scrolling
- [ ] No jank or stuttering
- [ ] Scrub is smooth
- [ ] Works in both directions

---

## 7. RTL Support

### Layout & Direction

- [ ] All animations respect `dir="rtl"` attribute
- [ ] Slide-in animations come from correct side in RTL
- [ ] Horizontal movements are mirrored in RTL
- [ ] Icons flip correctly (arrows, chevrons)
- [ ] Mobile menu slides from correct side

### Text & Typography

- [ ] Text animates from correct side in RTL
- [ ] Stagger direction is correct in RTL
- [ ] Letter spacing/scale adjustments work

### Components

- [ ] FadeInView: `direction="left"` comes from right in RTL
- [ ] AnimatedButton: shine effect direction is correct
- [ ] AnimatedCard: hover effects work the same
- [ ] Language switcher: toggle moves correctly

---

## 8. Edge Cases & Error Handling

### Browser Quirks

- [ ] Safari: backdrop-filter fallback works
- [ ] Firefox: animations don't lag
- [ ] Mobile Safari: no tap delay issues
- [ ] Android Chrome: smooth scrolling works

### Content Variations

- [ ] Long text in accordion doesn't break layout
- [ ] Short pricing cards still look good
- [ ] Many FAQ items don't cause performance issues
- [ ] Empty states are handled gracefully

### Network Conditions

**Test with:** Chrome DevTools > Network > Throttling

- [ ] Animations don't block page load
- [ ] Lottie files load progressively
- [ ] Page is usable before all animations load
- [ ] No broken animations with slow 3G

### JavaScript Disabled

- [ ] Page content is still accessible
- [ ] Forms still work
- [ ] Critical information is visible
- [ ] Graceful degradation

---

## 9. Motion Best Practices Compliance

- [ ] No motion on static content (e.g., body text)
- [ ] Animations have clear purpose (not gratuitous)
- [ ] Motion enhances hierarchy and guidance
- [ ] Duration is appropriate (not too fast/slow)
- [ ] Easing feels natural (not robotic)
- [ ] No motion sickness triggers (excessive parallax, rotation)
- [ ] Animations complete before next interaction

---

## 10. Developer Experience

### Code Quality

- [ ] TypeScript types are correct
- [ ] No TypeScript errors in IDE
- [ ] Props are well-documented
- [ ] Examples are copy-paste ready

### Documentation

- [ ] All components have usage examples
- [ ] Motion tokens are documented
- [ ] Hooks have clear descriptions
- [ ] GSAP utilities have code comments

### Integration

- [ ] Components can be imported from single index
- [ ] Hooks can be imported from single index
- [ ] No circular dependencies
- [ ] Tree-shaking works correctly

---

## Testing Tools

### Chrome DevTools

1. **Lighthouse** - Performance, Accessibility, Best Practices
2. **Performance** - Record during animation, check FPS
3. **Rendering** - Emulate prefers-reduced-motion
4. **Network** - Check bundle sizes, throttle connection

### Firefox DevTools

1. **Performance** - Record timeline
2. **Accessibility** - Check keyboard navigation

### Safari Web Inspector

1. **Timeline** - Check rendering performance
2. **Elements** - Verify backdrop-filter support

### External Tools

1. **PageSpeed Insights** - https://pagespeed.web.dev/
2. **WebPageTest** - https://www.webpagetest.org/
3. **axe DevTools** - Accessibility testing extension

---

## Automated Testing (Optional)

### Lighthouse CI

```bash
# Run Lighthouse in CI
npm install -g @lhci/cli
lhci autorun
```

### Playwright E2E Tests

```javascript
// Test accordion animation
test('FAQ accordion opens smoothly', async ({ page }) => {
  await page.goto('/');
  await page.click('text=What is included?');
  await expect(page.locator('.accordion-content')).toBeVisible();
});
```

### Visual Regression (Percy, Chromatic)

- [ ] Screenshot comparison for animations
- [ ] No unexpected visual changes

---

## Sign-Off Checklist

Before marking animations as production-ready:

- [ ] All critical checks passed
- [ ] Accessibility score > 95
- [ ] Performance score > 90
- [ ] Tested on 3+ browsers
- [ ] Tested on mobile devices
- [ ] RTL layout tested
- [ ] Reduced motion tested
- [ ] No console errors or warnings
- [ ] Client/stakeholder approval

---

## Issue Tracking Template

When reporting animation issues:

```markdown
### Issue: [Brief description]

**Component:** [Which animation component/page]
**Browser:** [Chrome 120 / Safari 17 / etc.]
**Device:** [Desktop / iPhone 14 / etc.]
**Screen Size:** [1920x1080 / 375x667 / etc.]

**Steps to Reproduce:**
1. Navigate to...
2. Hover over...
3. Observe...

**Expected Behavior:**
[What should happen]

**Actual Behavior:**
[What actually happens]

**Screenshots/Video:**
[Attach if possible]

**Console Errors:**
[Copy any error messages]
```

---

## Performance Benchmarks

Target metrics for Ready2UP website:

| Metric | Target | Critical |
|--------|--------|----------|
| FCP | < 1.2s | < 1.8s |
| LCP | < 1.8s | < 2.5s |
| TTI | < 2.5s | < 3.8s |
| CLS | < 0.05 | < 0.1 |
| FPS (animations) | 60fps | > 50fps |
| Lighthouse Performance | > 95 | > 90 |
| Lighthouse Accessibility | 100 | > 95 |

---

**Last Updated:** 2024
**Maintainer:** Ready2UP Development Team
