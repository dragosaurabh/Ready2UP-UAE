# QA Checklist - Ready2UP Pricing Page

## Pre-Deployment Testing Checklist

---

## 1. Visual & Layout Testing

### Desktop (1920×1080)

#### Hero Section
- [ ] Hero text left-aligned
- [ ] Illustration visible on right
- [ ] CTAs visible above fold
- [ ] Trust chips display correctly
- [ ] Background gradient renders

#### Pricing Cards
- [ ] Three cards in one row
- [ ] Starter card visually emphasized (gradient border)
- [ ] "Most Popular" badge visible
- [ ] Cards equal height
- [ ] All features listed
- [ ] CTAs clearly visible

#### Other Sections
- [ ] Toggle switches between monthly/yearly
- [ ] Compare table expands smoothly
- [ ] Trust strip displays badges
- [ ] Add-ons grid layout correct
- [ ] FAQ accordion works
- [ ] Footer CTA visible

### Tablet (768×1024)

- [ ] Pricing cards: 2 columns
- [ ] Hero stacks vertically
- [ ] Compare table scrollable
- [ ] All sections responsive
- [ ] No layout breaks

### Mobile (375×667)

- [ ] Single column layout
- [ ] Pricing cards stack
- [ ] Sticky CTA bar appears on scroll
- [ ] Toggle easily tappable
- [ ] FAQ readable
- [ ] No horizontal scroll

---

## 2. Functionality Testing

### Pricing Toggle

- [ ] Default: Monthly selected
- [ ] Click Yearly: prices update
- [ ] Click Monthly: prices revert
- [ ] Savings badge shows on Yearly
- [ ] Aria-live announcement (screen reader)
- [ ] Keyboard: Tab + Enter/Space works

### Pricing Cards

- [ ] Prices display correctly
- [ ] Features list complete
- [ ] CTA buttons link to contact page
- [ ] Hover states work
- [ ] Featured card scales on hover (desktop)

### Comparison Table

- [ ] "Compare Plans" button toggles
- [ ] Table expands with animation
- [ ] All rows visible
- [ ] Checkmarks/crosses render
- [ ] Sticky left column (desktop)
- [ ] Horizontal scroll works (mobile)
- [ ] Keyboard: Tab + Enter works

### Add-ons

- [ ] All 6 add-ons display
- [ ] Prices correct
- [ ] CTA links to contact with addon param
- [ ] Hover animation works

### Trust Strip

- [ ] Stats display (500+, 98%, 5.0)
- [ ] Badges show (Google Partner, etc.)
- [ ] Icons render
- [ ] 5-star rating visible

### FAQ Accordion

- [ ] All 6 questions display
- [ ] Click question: answer expands
- [ ] Click again: answer collapses
- [ ] Only one open at a time
- [ ] Keyboard navigation:
  - [ ] Tab to question
  - [ ] Enter/Space to expand
  - [ ] Arrow Up/Down to navigate
  - [ ] Home/End jumps to first/last

### Sticky Mobile Bar

- [ ] Hidden initially
- [ ] Appears after scrolling 300px
- [ ] Displays featured plan price
- [ ] CTA button works
- [ ] Close button dismisses
- [ ] Dismissal persists (localStorage)
- [ ] Desktop: Hidden

### Footer CTA

- [ ] Gradient background displays
- [ ] Text readable
- [ ] Both CTAs work
- [ ] WhatsApp link opens in new tab
- [ ] Trust indicators visible

---

## 3. Internationalization (i18n)

### English Page (`/pricing`)

- [ ] All text in English
- [ ] LTR layout
- [ ] Metadata correct
- [ ] JSON-LD in English
- [ ] Hreflang tags present
- [ ] Canonical URL correct

### Arabic Page (`/arabic/pricing`)

- [ ] All text in Arabic
- [ ] RTL layout (`dir="rtl"`)
- [ ] Text aligns right
- [ ] Icons flip correctly
- [ ] Numerals display correctly
- [ ] Metadata in Arabic
- [ ] JSON-LD in Arabic
- [ ] Hreflang tags present

### Language Switching

- [ ] Links between EN/AR work
- [ ] Layout changes correctly
- [ ] No content missing
- [ ] All components RTL-aware

---

## 4. SEO Testing

### Meta Tags

- [ ] `<title>` descriptive and unique
- [ ] Meta description present
- [ ] Open Graph tags:
  - [ ] og:title
  - [ ] og:description
  - [ ] og:url
  - [ ] og:image
  - [ ] og:locale
- [ ] Twitter Card tags
- [ ] Canonical tag correct
- [ ] Hreflang for EN/AR

### Structured Data

- [ ] JSON-LD script present
- [ ] Type: OfferCatalog
- [ ] All 3 plans listed
- [ ] Prices correct
- [ ] Organization info complete

**Test**: Google Structured Data Testing Tool
```
https://search.google.com/test/rich-results
```

### Performance

- [ ] Lighthouse Desktop >= 90
- [ ] Lighthouse Mobile >= 75
- [ ] First Contentful Paint < 1.8s
- [ ] Largest Contentful Paint < 2.5s
- [ ] Cumulative Layout Shift < 0.1
- [ ] Images optimized
- [ ] Lazy loading working

---

## 5. Accessibility

See `ACCESSIBILITY_CHECKLIST.md` for detailed tests.

### Quick Checks

- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] ARIA labels present
- [ ] Color contrast >= 4.5:1
- [ ] Screen reader announces changes
- [ ] Reduced motion respected

---

## 6. Browser Compatibility

### Desktop Browsers

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

### Mobile Browsers

- [ ] Safari iOS (latest)
- [ ] Chrome Android (latest)
- [ ] Samsung Internet

### Features to Test

- [ ] CSS Grid
- [ ] Flexbox
- [ ] Gradients
- [ ] Animations (Framer Motion)
- [ ] SVG rendering
- [ ] LocalStorage

---

## 7. Performance Testing

### Build & Bundle

```bash
npm run build
```

- [ ] Build succeeds
- [ ] No TypeScript errors
- [ ] No ESLint errors
- [ ] Bundle size reasonable
- [ ] No unused dependencies

### Production Mode

```bash
npm start
```

- [ ] Page loads < 2s
- [ ] Images load progressively
- [ ] Animations smooth (60fps)
- [ ] No console errors
- [ ] No network errors

### Lighthouse Audit

```bash
lighthouse http://localhost:3000/pricing --view
```

**Targets**:
- Performance: >= 90 (desktop), >= 75 (mobile)
- Accessibility: 100
- Best Practices: >= 90
- SEO: 100

---

## 8. Links & CTAs

### All Links

- [ ] "Get Website @ 999 AED" → `/contact?plan=starter`
- [ ] "Request Quote" → `/contact`
- [ ] Starter CTA → `/contact?plan=starter`
- [ ] Business CTA → `/contact?plan=business`
- [ ] Premium CTA → `/contact?plan=premium`
- [ ] Add-on CTAs → `/contact?addon={name}`
- [ ] WhatsApp → `https://wa.me/971501234567`
- [ ] FAQ CTA → `/contact`

### External Links

- [ ] WhatsApp opens in new tab
- [ ] `rel="noopener noreferrer"` on external links

---

## 9. Data & Content

### Pricing Accuracy

- [ ] Starter: 999 AED (monthly), 9990 AED (yearly)
- [ ] Business: 1999 AED (monthly), 19990 AED (yearly)
- [ ] Premium: 2999 AED (monthly), 29990 AED (yearly)
- [ ] Add-on prices correct
- [ ] Currency: AED
- [ ] All features accurate

### Copywriting

- [ ] No typos
- [ ] Consistent voice
- [ ] CTAs compelling
- [ ] Benefits clear
- [ ] FAQs comprehensive

---

## 10. Edge Cases

### Long Content

- [ ] Plan with 20+ features renders correctly
- [ ] FAQ with long answer doesn't break layout

### Small Screens (320px)

- [ ] Content readable
- [ ] No horizontal scroll
- [ ] Buttons tappable

### Large Screens (2560px)

- [ ] Content max-width applied
- [ ] Centered properly
- [ ] No excessive white space

### Slow Network

- [ ] Skeleton/loading states (if applicable)
- [ ] Images load progressively
- [ ] No layout shift

---

## 11. Vercel Deployment

### Pre-Deployment

- [ ] All tests pass locally
- [ ] Build succeeds
- [ ] Environment variables set (if any)
- [ ] Domain configured

### Post-Deployment

- [ ] Production URL loads
- [ ] SSL certificate active (HTTPS)
- [ ] All pages accessible
- [ ] API routes work (if any)
- [ ] Analytics connected (if any)

### Vercel-Specific

- [ ] Static generation working (SSG)
- [ ] Revalidation working (ISR)
- [ ] Edge functions working (if any)
- [ ] Image optimization working

---

## 12. Security

- [ ] No sensitive data in client code
- [ ] No API keys exposed
- [ ] HTTPS enforced
- [ ] Content Security Policy (if applicable)
- [ ] No XSS vulnerabilities

---

## 13. Analytics & Tracking (Optional)

- [ ] Google Analytics tracking code
- [ ] Event tracking on CTAs
- [ ] Conversion tracking
- [ ] Heatmap tools (if applicable)

---

## 14. Final Checks

- [ ] README.md up to date
- [ ] CHANGELOG.md updated
- [ ] Version number bumped
- [ ] Git commit messages clear
- [ ] All files committed
- [ ] Branch pushed to remote

---

## Sign-Off Checklist

- [ ] **Visual**: All layouts correct on all devices
- [ ] **Functional**: All interactions work
- [ ] **i18n**: English & Arabic complete
- [ ] **SEO**: Meta tags & structured data correct
- [ ] **Accessibility**: WCAG AA compliant
- [ ] **Performance**: Lighthouse scores meet targets
- [ ] **Browser**: Tested on all major browsers
- [ ] **Links**: All CTAs functional
- [ ] **Content**: Accurate & proofread
- [ ] **Deployment**: Vercel build succeeds

**Tested By**: ________________
**Date**: ________________
**Environment**: ☐ Development ☐ Staging ☐ Production
**Browser(s)**: ________________
**Device(s)**: ________________

**Issues Found**: ________________
**Status**: ☐ Pass ☐ Fail ☐ Conditional Pass

---

## Regression Testing (After Updates)

If pricing, features, or components change, re-test:

1. [ ] Updated sections
2. [ ] Pricing accuracy
3. [ ] Translation updates
4. [ ] Build & deployment
5. [ ] Lighthouse scores

---

## Tools & Resources

- **Lighthouse**: Chrome DevTools
- **axe DevTools**: https://www.deque.com/axe/devtools/
- **WAVE**: https://wave.webaim.org/
- **BrowserStack**: https://www.browserstack.com/ (cross-browser testing)
- **Google Rich Results Test**: https://search.google.com/test/rich-results
- **PageSpeed Insights**: https://pagespeed.web.dev/

---

**End of QA Checklist**
