# Header Spacing & RTL Support - Complete Migration Guide

## 🎯 Overview

This guide covers the complete overhaul of header-to-hero spacing, RTL (Arabic) support, and language switching behavior. The implementation provides production-ready code with robust accessibility, responsive design, and performance optimizations.

---

## ✅ What's New

### 1. **Comprehensive CSS Tokens**

All spacing is now controlled via CSS custom properties:

```css
:root {
  /* Header heights by breakpoint */
  --header-height-desktop: 84px;
  --header-height-tablet: 72px;
  --header-height-mobile: 64px;

  /* Hero offsets (header height + breathing space) */
  --hero-offset-desktop: calc(var(--header-height-desktop) + 32px); /* 116px */
  --hero-offset-tablet: calc(var(--header-height-tablet) + 20px);   /* 92px */
  --hero-offset-mobile: calc(var(--header-height-mobile) + 16px);   /* 80px */

  /* Header backdrop opacity */
  --header-backdrop-opacity-over-hero: 0.06;
  --header-backdrop-opacity-scrolled: 0.96;

  /* Scroll offset for anchor links */
  --scroll-offset: var(--header-height-desktop);
}
```

### 2. **Hero Section Spacing**

The `.hero-section` class now automatically applies proper top padding:

```tsx
<section className="hero-section relative pb-32 overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50">
  {/* Hero content automatically has proper breathing space below header */}
</section>
```

**Responsive behavior:**
- **Desktop** (>1024px): 116px top padding (84px header + 32px breathing)
- **Tablet** (640px-1024px): 92px top padding (72px header + 20px breathing)
- **Mobile** (<640px): 80px top padding (64px header + 16px breathing)

### 3. **Anchor Link Compensation**

All sections automatically account for the fixed header:

```css
section,
section[id],
.section-anchor,
h1[id],
h2[id] {
  scroll-margin-top: calc(var(--scroll-offset) + 12px);
}
```

**Test it:**
```html
<a href="#features">Jump to Features</a>

<!-- This section will scroll to the correct position -->
<section id="features" className="py-20">
  <h2>Features</h2>
</section>
```

### 4. **Complete RTL Support**

#### Automatic Dir/Lang Switching

The `LanguageSwitcher` component now automatically:
- Sets `dir="rtl"` or `dir="ltr"` on `<html>`
- Changes `lang` attribute
- Updates font-family for Arabic (Cairo/Tajawal)
- Applies 1.03× font scaling for Arabic readability
- Stores preference in localStorage

#### RTL Utilities

```css
/* Text alignment mirroring */
:root[dir="rtl"] .text-left { text-align: right; }
:root[dir="rtl"] .text-right { text-align: left; }

/* Flex direction reversal */
:root[dir="rtl"] .flex-row { flex-direction: row-reverse; }

/* Icon flipping (arrows, etc.) */
:root[dir="rtl"] .icon-arrow,
:root[dir="rtl"] .rtl-flip {
  transform: scaleX(-1);
}

/* Arabic typography scaling */
:root[dir="rtl"] body {
  font-size: 103%;
  letter-spacing: 0.01em;
}
```

### 5. **Custom Hooks**

#### `useHeaderScroll`

Detects scroll position for header state changes:

```tsx
import useHeaderScroll from '@/hooks/useHeaderScroll';

function MyComponent() {
  const isScrolled = useHeaderScroll({ threshold: 40 });

  return (
    <header className={isScrolled ? 'scrolled' : 'transparent'}>
      {/* Header content */}
    </header>
  );
}
```

**Options:**
```typescript
interface UseHeaderScrollOptions {
  threshold?: number;  // default: 40 (pixels)
  enabled?: boolean;   // default: true
}
```

#### `useLanguage` (Optional Hook)

For client-side language management without Next.js routing:

```tsx
import useLanguage from '@/hooks/useLanguage';

function App() {
  const { language, setLanguage, isRTL, toggleLanguage } = useLanguage();

  return (
    <div>
      <p>Current language: {language}</p>
      <p>Is RTL: {isRTL ? 'Yes' : 'No'}</p>
      <button onClick={toggleLanguage}>Toggle Language</button>
    </div>
  );
}
```

### 6. **Enhanced LanguageSwitcher**

Three variants for different contexts:

```tsx
// Default: Full button with icon and label
<LanguageSwitcher currentLang={locale} variant="default" />

// Pill: Compact for header
<LanguageSwitcher currentLang={locale} variant="pill" />

// Minimal: Icon only
<LanguageSwitcher currentLang={locale} variant="minimal" />
```

---

## 🚀 Migration Steps

### Step 1: No Changes Needed! 🎉

If you're using the existing codebase, everything is already integrated:
- ✅ CSS tokens are in `app/globals.css`
- ✅ Hero sections already use `.hero-section` class
- ✅ Header component updated
- ✅ LanguageSwitcher enhanced
- ✅ Hooks available in `/hooks` directory

### Step 2: Test Language Switching

1. Open your site in a browser
2. Click the language switcher (pill button in header)
3. Verify:
   - ✅ Page navigates to `/arabic` route
   - ✅ `dir="rtl"` applied to `<html>`
   - ✅ Font changes to Arabic font
   - ✅ Layout mirrors correctly
   - ✅ Text reads right-to-left

### Step 3: Test Anchor Links

1. Add an anchor link: `<a href="#section-id">Jump</a>`
2. Click it
3. Verify the target section is visible below the header (not hidden)

### Step 4: Test Responsive Spacing

1. Open DevTools
2. Switch between breakpoints:
   - Desktop (1440px): Hero has 116px top padding
   - Tablet (768px): Hero has 92px top padding
   - Mobile (375px): Hero has 80px top padding
3. Verify header height adjusts accordingly

---

## 🎨 Customization Guide

### Adjust Hero Breathing Space

Edit `app/globals.css`:

```css
:root {
  /* Increase breathing space from 32px to 48px for more separation */
  --hero-offset-desktop: calc(var(--header-height-desktop) + 48px);
  --hero-offset-tablet: calc(var(--header-height-tablet) + 28px);
  --hero-offset-mobile: calc(var(--header-height-mobile) + 20px);
}
```

**Result:** More visual space between header and hero content.

### Adjust Header Transparency

Edit `app/globals.css`:

```css
:root {
  /* More transparent (lighter) */
  --header-backdrop-opacity-over-hero: 0.04;

  /* More opaque (darker) when scrolled */
  --header-backdrop-opacity-scrolled: 0.98;
}
```

Then update `Header.tsx` to use these variables:

```tsx
className={`... ${
  isScrolled
    ? 'bg-white/[0.96] backdrop-blur-xl'  // Use --header-backdrop-opacity-scrolled
    : 'bg-white/[0.06] backdrop-blur-md'  // Use --header-backdrop-opacity-over-hero
}`}
```

### Adjust Scroll Threshold

Edit `Header.tsx` line ~28:

```tsx
setIsScrolled(window.scrollY > 80); // More scroll needed before header becomes opaque
```

**Recommended values:**
- `20px` - Header becomes opaque quickly
- `40px` - Balanced (current default)
- `80px` - Stays transparent longer (good for tall heroes)

### Adjust Header Heights

Edit `app/globals.css`:

```css
:root {
  --header-height-desktop: 96px;  /* Taller header */
  --header-height-tablet: 80px;
  --header-height-mobile: 68px;
}
```

**Important:** Hero offsets will automatically recalculate!

### Customize Arabic Font

Edit `app/globals.css`:

```css
:root {
  --font-arabic: 'Amiri', 'Cairo', 'Tajawal', sans-serif;
}

html[dir="rtl"] body {
  font-family: var(--font-arabic);
}
```

Or dynamically in `LanguageSwitcher.tsx`:

```tsx
if (isRTL) {
  root.style.fontFamily = "'Amiri', 'Cairo', 'Tajawal', sans-serif";
}
```

### Adjust Arabic Font Scaling

Edit `app/globals.css`:

```css
:root[dir="rtl"] body {
  font-size: 105%; /* Increased from 103% */
  letter-spacing: 0.02em; /* Increased spacing */
}
```

---

## 🧪 Testing Checklist

### Visual Tests

- [ ] **No white gap** between header and hero
- [ ] **Header transparent** on page load at top
- [ ] **Header becomes opaque** smoothly after scrolling 40px
- [ ] **Proper breathing space** (32px on desktop) between header bottom and hero content
- [ ] **Logo scales** to 0.9× when scrolled
- [ ] **Text shadows** visible on transparent header for readability
- [ ] **Mobile drawer** respects dir attribute

### Spacing Tests

- [ ] **Hero top padding** matches token values:
  - Desktop: 116px (84 + 32)
  - Tablet: 92px (72 + 20)
  - Mobile: 80px (64 + 16)
- [ ] **Anchor links** scroll to correct position (not hidden)
- [ ] **Scroll margin** applied to all section[id] elements

### RTL Tests

- [ ] Click language switcher
- [ ] Verify `dir="rtl"` on `<html>`
- [ ] Verify font changes to Arabic font
- [ ] Verify layout mirrors:
  - Logo position (check if using RTL logo placement)
  - Nav items order
  - Button placement
  - Arrow icons flip
- [ ] Verify typography:
  - 1.03× font scaling applied
  - Letter spacing increased
  - Text reads naturally in Arabic

### Functional Tests

- [ ] Language preference persists after reload
- [ ] Navigation between pages maintains language
- [ ] Anchor links work in both languages
- [ ] Header scroll behavior identical in both languages
- [ ] Mobile menu works in both directions

### Accessibility Tests

- [ ] `lang` attribute matches current language
- [ ] `aria-label` on language switcher
- [ ] Focus visible on all interactive elements
- [ ] Contrast meets WCAG AA in both header states
- [ ] Keyboard navigation works
- [ ] Screen reader announces language changes

### Performance Tests

- [ ] No layout shift when header height changes
- [ ] Smooth 60fps animations (check DevTools Performance)
- [ ] Scroll listener uses `passive: true`
- [ ] `requestAnimationFrame` used for scroll detection
- [ ] No memory leaks from event listeners

---

## 📋 Code Examples

### Example 1: Plain HTML/CSS Approach

For non-React projects:

```html
<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <style>
    :root {
      --header-height-desktop: 84px;
      --hero-offset-desktop: calc(var(--header-height-desktop) + 32px);
    }

    .header {
      position: sticky;
      top: 0;
      z-index: 60;
      background: rgba(255, 255, 255, 0.06);
      backdrop-filter: blur(6px);
      transition: background 0.18s, padding 0.18s, box-shadow 0.18s;
      padding: 1.25rem 1rem;
    }

    .header.scrolled {
      background: rgba(255, 255, 255, 0.96);
      box-shadow: 0 8px 30px rgba(12, 10, 30, 0.08);
      padding: 0.6rem 1rem;
    }

    .hero {
      padding-top: var(--hero-offset-desktop);
      margin-top: 0;
    }

    section[id] {
      scroll-margin-top: calc(var(--header-height-desktop) + 12px);
    }

    /* RTL */
    :root[dir="rtl"] .icon-arrow {
      transform: scaleX(-1);
    }
  </style>
</head>
<body>
  <header class="header" id="main-header">
    <nav><!-- Nav content --></nav>
  </header>

  <section class="hero">
    <h1>Hero Title</h1>
  </section>

  <script>
    // Scroll detection
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const header = document.getElementById('main-header');
          if (window.scrollY > 40) {
            header.classList.add('scrolled');
          } else {
            header.classList.remove('scrolled');
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    // Language switching
    function toggleLanguage() {
      const html = document.documentElement;
      const currentLang = html.lang;
      const newLang = currentLang === 'en' ? 'ar' : 'en';

      html.lang = newLang;
      html.dir = newLang === 'ar' ? 'rtl' : 'ltr';

      if (newLang === 'ar') {
        html.style.fontFamily = "'Cairo', 'Tajawal', sans-serif";
      } else {
        html.style.fontFamily = "'Inter', sans-serif";
      }

      localStorage.setItem('preferred-language', newLang);
    }
  </script>
</body>
</html>
```

### Example 2: Manual Hero Offset (No Class)

If you don't want to use `.hero-section`:

```tsx
<section
  className="relative pb-32 overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50"
  style={{
    paddingTop: 'var(--hero-offset-desktop)',
  }}
>
  {/* Hero content */}
</section>

{/* Or with Tailwind arbitrary values */}
<section className="pt-[var(--hero-offset-desktop)] md:pt-[var(--hero-offset-tablet)] sm:pt-[var(--hero-offset-mobile)]">
  {/* Hero content */}
</section>
```

### Example 3: Custom Anchor Smooth Scroll

For browsers without `scroll-behavior: smooth`:

```tsx
function smoothScrollTo(elementId: string) {
  const element = document.getElementById(elementId);
  if (!element) return;

  const headerOffset = parseInt(
    getComputedStyle(document.documentElement)
      .getPropertyValue('--header-height-desktop')
  );

  const elementPosition = element.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - headerOffset - 12;

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth'
  });
}

// Usage
<a onClick={() => smoothScrollTo('features')}>Jump to Features</a>
```

---

## 🐛 Troubleshooting

### Issue: Hero content still too close to header

**Solution:** Increase breathing space:

```css
:root {
  --hero-offset-desktop: calc(var(--header-height-desktop) + 48px); /* +16px more */
}
```

### Issue: Header text not readable over hero

**Solution 1:** Increase header opacity:

```tsx
// In Header.tsx
bg-white/[0.12] backdrop-blur-lg  // Instead of bg-white/[0.06]
```

**Solution 2:** Add stronger text shadow:

```tsx
style={{ textShadow: '0 2px 4px rgba(255,255,255,0.95)' }}
```

### Issue: Anchor links still hide content

**Solution:** Increase scroll-margin-top:

```css
section[id] {
  scroll-margin-top: calc(var(--scroll-offset) + 24px); /* +12px more */
}
```

### Issue: Arabic font not loading

**Solution:** Add font imports in `layout.tsx`:

```tsx
import { Cairo, Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const cairo = Cairo({ subsets: ['arabic'], variable: '--font-cairo' });

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${cairo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

Then update CSS:

```css
:root {
  --font-sans: var(--font-inter), -apple-system, ...;
  --font-arabic: var(--font-cairo), -apple-system, ...;
}
```

### Issue: Layout jumps when changing language

**Solution:** Preload fonts and use `font-display: swap`:

```tsx
const cairo = Cairo({
  subsets: ['arabic'],
  display: 'swap',
  preload: true
});
```

---

## 📊 Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge | Fallback |
|---------|--------|---------|--------|------|----------|
| backdrop-filter | ✅ | ✅ | ✅ | ✅ | Solid bg |
| CSS Variables | ✅ | ✅ | ✅ | ✅ | - |
| scroll-padding | ✅ | ✅ | ✅ | ✅ | JS offset |
| dir attribute | ✅ | ✅ | ✅ | ✅ | - |
| Custom fonts | ✅ | ✅ | ✅ | ✅ | System fonts |

---

## 🎓 Best Practices

### 1. Always Use Hero Section Class

```tsx
✅ GOOD
<section className="hero-section relative pb-32 ...">

❌ BAD
<section className="relative pt-32 pb-32 ...">
```

### 2. Test Both Languages

Always test your layout in both English and Arabic:

```bash
# Test script
localStorage.setItem('preferred-language', 'ar');
location.reload();
```

### 3. Use Semantic HTML

```tsx
✅ GOOD
<header role="banner">
  <nav role="navigation" aria-label="Main navigation">

❌ BAD
<div class="header">
  <div class="nav">
```

### 4. Provide Proper ARIA Labels

```tsx
✅ GOOD
<button
  onClick={switchLanguage}
  aria-label={`Switch to ${currentLang === 'en' ? 'Arabic' : 'English'}`}
>

❌ BAD
<button onClick={switchLanguage}>
```

### 5. Test Anchor Link Behavior

Add this test to every page with sections:

```tsx
<a href="#test-section" className="text-primary-600">
  Jump to Test Section
</a>

{/* Later in the page */}
<section id="test-section" className="py-20">
  <h2>Test Section</h2>
  <p>This should be visible below the header, not hidden.</p>
</section>
```

---

## 📦 Summary of Files Changed

| File | Changes | Purpose |
|------|---------|---------|
| `app/globals.css` | Added CSS tokens, RTL utilities, hero spacing | Global styles and variables |
| `components/Header.tsx` | Updated LanguageSwitcher variant | Use pill variant for compact display |
| `components/LanguageSwitcher.tsx` | Added 3 variants, RTL sync | Enhanced language switching |
| `hooks/useLanguage.ts` | New file | Optional client-side language hook |
| `hooks/useHeaderScroll.ts` | New file | Optimized scroll detection hook |
| `app/page.tsx` | Already using `.hero-section` | No changes needed |
| `app/arabic/page.tsx` | Already using `.hero-section` | No changes needed |
| `app/why-us/page.tsx` | Already using `.hero-section` | No changes needed |
| `app/arabic/why-us/page.tsx` | Already using `.hero-section` | No changes needed |

---

## 🎉 Conclusion

Your header-to-hero spacing is now:
- ✅ **Visually consistent** across all breakpoints
- ✅ **Token-based** for easy customization
- ✅ **RTL-ready** with proper mirroring and typography
- ✅ **Accessible** with proper ARIA labels and focus states
- ✅ **Performant** with optimized scroll detection
- ✅ **Production-ready** with comprehensive browser support

**Questions or issues?** Check the [Troubleshooting](#🐛-troubleshooting) section or test using the provided code examples.
