# Accessibility Checklist - Ready2UP Pricing Page

## Overview

This checklist ensures WCAG 2.1 Level AA compliance for the Ready2UP pricing page.

---

## ✅ Perceivable

### Text Alternatives

- [ ] All images have alt text
- [ ] Decorative images have `aria-hidden="true"`
- [ ] Icons used for information have accessible labels
- [ ] SVG illustrations have title/desc elements

### Color & Contrast

- [ ] Text contrast ratio >= 4.5:1 for normal text
- [ ] Text contrast ratio >= 3:1 for large text (18pt+)
- [ ] UI component contrast >= 3:1
- [ ] Information not conveyed by color alone
- [ ] Focus indicators have >= 3:1 contrast

**Test Tools**:
- WebAIM Contrast Checker: https://webaim.org/resources/contrastchecker/
- Browser DevTools: Inspect > Accessibility > Contrast

### Adaptable Content

- [ ] Proper heading hierarchy (h1 → h2 → h3)
- [ ] Semantic HTML elements used
- [ ] Content order makes sense when CSS disabled
- [ ] RTL layout works correctly for Arabic
- [ ] Content reflows at 400% zoom without horizontal scroll

### Distinguishable

- [ ] Text resizable to 200% without loss of content
- [ ] No text in images (except logos)
- [ ] Audio/video has controls
- [ ] Autoplay disabled or user-controlled

---

## ✅ Operable

### Keyboard Accessible

- [ ] All interactive elements reachable via keyboard
- [ ] Tab order is logical
- [ ] No keyboard traps
- [ ] Skip to main content link (if applicable)
- [ ] Modal/accordion keyboard controls:
  - Enter/Space to activate
  - Escape to close
  - Arrow keys for navigation

**Keyboard Test**:

```
1. Tab through entire page
2. Shift+Tab to go backwards
3. Enter/Space on buttons
4. Arrow keys in FAQ accordion
5. Escape to close modals
```

### Focus Visible

- [ ] Focus indicator visible on all elements
- [ ] Focus indicator has >= 3:1 contrast
- [ ] Focus not hidden by other elements
- [ ] Custom focus styles meet requirements

### Navigation

- [ ] Multiple ways to access pages (menu, links, etc.)
- [ ] Page title describes purpose
- [ ] Link purpose clear from text
- [ ] Breadcrumbs or clear navigation

### Input Modalities

- [ ] Click targets >= 44×44px (mobile)
- [ ] Click targets >= 24×24px (desktop)
- [ ] Sufficient spacing between interactive elements
- [ ] Pointer gestures have keyboard alternative

---

## ✅ Understandable

### Readable

- [ ] Page language set (`lang="en"` or `lang="ar"`)
- [ ] Language changes marked (`lang` attribute)
- [ ] Unusual words/jargon explained
- [ ] Abbreviations expanded on first use

### Predictable

- [ ] Navigation consistent across pages
- [ ] Components behave predictably
- [ ] No surprise navigation changes
- [ ] Forms don't auto-submit on focus

### Input Assistance

- [ ] Form labels visible and associated
- [ ] Error messages clear and helpful
- [ ] Error prevention for critical actions
- [ ] Success feedback provided

---

## ✅ Robust

### Compatible

- [ ] Valid HTML (no errors)
- [ ] ARIA used correctly
- [ ] Elements have unique IDs
- [ ] Works in multiple browsers
- [ ] Works with assistive technologies

**Test Browsers**:
- Chrome + NVDA (Windows)
- Safari + VoiceOver (macOS)
- Firefox + JAWS (Windows)
- Mobile Safari + VoiceOver (iOS)

---

## Component-Specific Checks

### PricingToggle

- [ ] `aria-pressed` on toggle buttons
- [ ] `aria-live` region announces changes
- [ ] Keyboard: Tab to toggle, Enter/Space to activate

### PricingCard

- [ ] CTA buttons have descriptive `aria-label`
- [ ] Price changes announced to screen readers
- [ ] Card contents readable in logical order

### PricingCompare

- [ ] Table has proper headers
- [ ] `aria-expanded` on expand button
- [ ] `aria-controls` links button to content
- [ ] Table scrollable on mobile (not cut off)

### FAQAccordion

- [ ] `aria-expanded` on buttons
- [ ] `aria-controls` links button to panel
- [ ] Keyboard navigation (Up/Down arrows)
- [ ] Home/End keys jump to first/last

### StickyQuoteBar

- [ ] Close button has `aria-label`
- [ ] Bar doesn't trap focus
- [ ] Dismissal persists (localStorage)
- [ ] Screen reader announces appearance

---

## Motion & Animation

### Reduced Motion

- [ ] `prefers-reduced-motion` respected
- [ ] Essential animations still functional
- [ ] No vestibular motion triggers
- [ ] Animations disable-able

**Test**:

```bash
# macOS
System Preferences > Accessibility > Display > Reduce motion

# Windows
Settings > Ease of Access > Display > Show animations
```

---

## Screen Reader Testing

### Test Scenarios

1. **Navigate with headings**:

   - VoiceOver: `Ctrl+Option+Cmd+H`
   - NVDA: `H`

2. **Navigate with landmarks**:

   - VoiceOver: `Ctrl+Option+U` → Landmarks
   - NVDA: `D`

3. **Navigate with buttons**:

   - VoiceOver: `Ctrl+Option+Cmd+J`
   - NVDA: `B`

4. **Read all content**:

   - VoiceOver: `Ctrl+Option+A`
   - NVDA: `Insert+Down Arrow`

5. **Announce price changes**:

   - Toggle monthly/yearly and listen for announcement

### Expected Screen Reader Output

**PricingCard**:

```
"Get Starter plan — 999 AED one-time, button"
```

**PricingToggle**:

```
"Monthly billing, button, pressed"
"Yearly billing, button, not pressed"
[Switch to yearly]
"Switched to yearly billing. Prices updated."
```

**FAQAccordion**:

```
"How long until my website is live?, button, collapsed"
[Activate]
"Starter plan websites are typically delivered within 7–10 days..."
```

---

## Automated Testing

### Tools

1. **axe DevTools** (Chrome extension):

```bash
https://chrome.google.com/webstore/detail/axe-devtools
```

2. **WAVE** (Web Accessibility Evaluation Tool):

```bash
https://wave.webaim.org/
```

3. **Lighthouse** (Chrome DevTools):

```bash
DevTools > Lighthouse > Accessibility
```

4. **Pa11y**:

```bash
npm install -g pa11y
pa11y http://localhost:3000/pricing
```

### Running Tests

```bash
# Run Lighthouse
npm run build
npm start
# Open Chrome DevTools > Lighthouse > Accessibility

# Run axe
# Install axe-core
npm install -D @axe-core/react
# Add to _app.tsx in development
```

---

## Manual Testing Checklist

### Desktop (1920×1080)

- [ ] Tab through all elements
- [ ] All focus states visible
- [ ] Toggle switches prices
- [ ] Compare table expands/collapses
- [ ] FAQ accordion works with keyboard
- [ ] Links open correctly

### Tablet (768×1024)

- [ ] Pricing cards stack properly
- [ ] Tables scroll horizontally
- [ ] Touch targets sufficient size
- [ ] No horizontal scroll

### Mobile (375×667)

- [ ] Single column layout
- [ ] Sticky CTA bar appears on scroll
- [ ] All content readable
- [ ] Forms usable
- [ ] Touch targets >= 44×44px

### RTL (Arabic)

- [ ] Text aligns right
- [ ] Layout mirrors correctly
- [ ] Icons flip appropriately
- [ ] Reading order correct

---

## Common Issues & Fixes

### Issue: Missing Focus Indicator

**Fix**:

```tsx
className="focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
```

### Issue: Low Contrast

**Fix**: Use design tokens from `DESIGN_TOKENS.md` that meet contrast requirements.

### Issue: Screen Reader Not Announcing Changes

**Fix**: Add aria-live region:

```tsx
<div id="announcer" role="status" aria-live="polite" aria-atomic="true" className="sr-only">
  {announcement}
</div>
```

### Issue: Keyboard Trap in Modal

**Fix**: Trap focus within modal:

```tsx
// First focusable element
firstElement?.focus();

// On Tab from last element
if (e.key === 'Tab' && !e.shiftKey && document.activeElement === lastElement) {
  e.preventDefault();
  firstElement?.focus();
}
```

---

## Resources

- **WCAG 2.1 Guidelines**: https://www.w3.org/WAI/WCAG21/quickref/
- **WebAIM**: https://webaim.org/
- **A11y Project**: https://www.a11yproject.com/
- **MDN Accessibility**: https://developer.mozilla.org/en-US/docs/Web/Accessibility
- **Inclusive Components**: https://inclusive-components.design/

---

## Sign-Off

- [ ] All automated tests pass
- [ ] Manual keyboard testing complete
- [ ] Screen reader testing complete
- [ ] Color contrast verified
- [ ] Responsive testing complete
- [ ] RTL testing complete
- [ ] Motion preferences respected

**Tested By**: ________________
**Date**: ________________
**Notes**: ________________
