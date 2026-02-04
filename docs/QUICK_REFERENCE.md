# Quick Reference Guide - Spacing & RTL

## 🚀 Quick Start

### Hero Section Spacing

```tsx
// ✅ Automatic responsive spacing
<section className="hero-section relative pb-32 ...">
  <h1>Hero Title</h1>
</section>
```

**Result:**
- Desktop: 116px top padding (84px header + 32px breathing)
- Tablet: 92px top padding (72px header + 20px breathing)
- Mobile: 80px top padding (64px header + 16px breathing)

---

## 📐 CSS Tokens

```css
/* Copy-paste ready tokens */
--header-height-desktop: 84px;
--header-height-tablet: 72px;
--header-height-mobile: 64px;

--hero-offset-desktop: calc(var(--header-height-desktop) + 32px);
--hero-offset-tablet: calc(var(--header-height-tablet) + 20px);
--hero-offset-mobile: calc(var(--header-height-mobile) + 16px);
```

---

## 🌐 Language Switching

### In Next.js Components

```tsx
import LanguageSwitcher from '@/components/LanguageSwitcher';

// Default variant (full button)
<LanguageSwitcher currentLang={locale} variant="default" />

// Pill variant (compact)
<LanguageSwitcher currentLang={locale} variant="pill" />

// Minimal variant (icon only)
<LanguageSwitcher currentLang={locale} variant="minimal" />
```

### Using Custom Hook

```tsx
import useLanguage from '@/hooks/useLanguage';

function MyComponent() {
  const { language, isRTL, toggleLanguage } = useLanguage();

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'}>
      <button onClick={toggleLanguage}>
        Switch to {language === 'en' ? 'Arabic' : 'English'}
      </button>
    </div>
  );
}
```

---

## 📏 Adjust Spacing

### More Hero Breathing Space

```css
/* In globals.css */
:root {
  --hero-offset-desktop: calc(var(--header-height-desktop) + 48px); /* +16px */
}
```

### Less Hero Breathing Space

```css
:root {
  --hero-offset-desktop: calc(var(--header-height-desktop) + 20px); /* -12px */
}
```

---

## 🔄 RTL Utilities

### Flip Icons

```tsx
<svg className="rtl-flip w-5 h-5">
  {/* Arrow icon automatically flips in RTL */}
</svg>
```

### Manual RTL Check

```tsx
const isRTL = document.documentElement.dir === 'rtl';
```

---

## ⚓ Anchor Links

### Auto-compensating Sections

```tsx
<section id="features" className="py-20">
  {/* Automatically accounts for header height */}
</section>
```

### Custom Scroll

```tsx
function scrollToSection(id: string) {
  const element = document.getElementById(id);
  element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
```

---

## 🎨 Header Transparency

### Current Values

- **Over hero:** 6% opacity (`bg-white/[0.06]`)
- **Scrolled:** 96% opacity (`bg-white/[0.96]`)

### Adjust in Header.tsx

```tsx
className={`${
  isScrolled
    ? 'bg-white/[0.98]'  // More opaque
    : 'bg-white/[0.04]'  // More transparent
}`}
```

---

## 🧪 Testing Commands

### Test Arabic Layout

```javascript
// In browser console
localStorage.setItem('preferred-language', 'ar');
location.reload();
```

### Test English Layout

```javascript
localStorage.setItem('preferred-language', 'en');
location.reload();
```

### Check Current Language

```javascript
console.log(document.documentElement.lang);
console.log(document.documentElement.dir);
```

---

## 🐛 Common Issues

### Issue: Hero too close to header
**Fix:** Increase `--hero-offset-desktop` to `+ 48px`

### Issue: Text not readable
**Fix:** Increase header opacity to `bg-white/[0.12]`

### Issue: Anchor links hide content
**Fix:** Increase `scroll-margin-top` to `+ 24px`

### Issue: Arabic font not showing
**Fix:** Add Google Fonts import for Cairo/Tajawal

---

## 📱 Responsive Classes

```tsx
// Manual hero offsets if not using .hero-section
<section className="
  pt-[var(--hero-offset-mobile)]
  md:pt-[var(--hero-offset-tablet)]
  lg:pt-[var(--hero-offset-desktop)]
">
  {/* Content */}
</section>
```

---

## ⚡ Performance Tips

1. **Use passive scroll listeners**
   ```tsx
   window.addEventListener('scroll', handler, { passive: true });
   ```

2. **Use requestAnimationFrame**
   ```tsx
   window.requestAnimationFrame(() => {
     // Update scroll state
   });
   ```

3. **Preload Arabic fonts**
   ```tsx
   <link rel="preload" href="/fonts/Cairo.woff2" as="font" />
   ```

---

## 📚 Full Documentation

See **[SPACING_RTL_MIGRATION_GUIDE.md](./SPACING_RTL_MIGRATION_GUIDE.md)** for:
- Complete migration steps
- Advanced customization
- Troubleshooting guide
- Code examples
- Testing checklist

---

## 🎯 Key Files

| File | Purpose |
|------|---------|
| `app/globals.css` | CSS tokens & utilities |
| `components/Header.tsx` | Main header component |
| `components/LanguageSwitcher.tsx` | Language toggle |
| `hooks/useLanguage.ts` | Language state hook |
| `hooks/useHeaderScroll.ts` | Scroll detection hook |
