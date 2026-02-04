# Header & Hero Spacing System

Complete guide for proper spacing between the fixed header and hero sections across all pages.

---

## 📏 Problem Solved

**Before:** Inconsistent spacing, gaps between header and hero backgrounds, manual padding calculations

**After:** Unified spacing system with CSS utilities, seamless backgrounds, responsive and RTL-compatible

---

## 🎯 Spacing Tokens

All spacing is now controlled via CSS variables in `app/globals.css`:

### Header Heights

```css
--header-height-desktop: 120px;  /* Fixed header total height */
--header-height-tablet: 104px;    /* Tablet breakpoint */
--header-height-mobile: 96px;     /* Mobile breakpoint */
```

### Hero Spacing (Breathing Room)

```css
--hero-spacing-2xl: 96px;    /* Extra extra large */
--hero-spacing-xl: 80px;     /* Extra large */
--hero-spacing-lg: 64px;     /* Large (desktop default) */
--hero-spacing-md: 48px;     /* Medium (tablet) */
--hero-spacing-sm: 40px;     /* Small (mobile) */
--hero-spacing-xs: 32px;     /* Extra small */
```

### Calculated Hero Offsets

```css
--hero-offset-desktop: calc(var(--header-height-desktop) + var(--hero-spacing-lg));  /* 184px */
--hero-offset-tablet: calc(var(--header-height-tablet) + var(--hero-spacing-md));    /* 152px */
--hero-offset-mobile: calc(var(--header-height-mobile) + var(--hero-spacing-sm));    /* 136px */
```

---

## 🛠️ CSS Utility Classes

### 1. `.hero-section` (Standard Hero)

Use for standard hero sections with normal spacing.

```tsx
<section className="hero-section relative overflow-hidden bg-gradient-to-br from-gray-50 to-white">
  {/* Hero content */}
</section>
```

**Behavior:**
- Desktop: `184px` top padding
- Tablet: `152px` top padding
- Mobile: `136px` top padding
- Min-height: `100vh`

---

### 2. `.hero-section-seamless` (Seamless Background)

Use for main heroes where you want the background to extend behind the transparent header.

```tsx
<section className="hero-section-seamless relative overflow-hidden bg-gradient-to-br from-primary-50 to-accent-50">
  {/* Hero content */}
</section>
```

**Behavior:**
- Negative top margin to pull background behind header
- Same spacing as `.hero-section` but background extends upward
- Creates seamless visual connection between header and hero
- **Best for:** Home page, landing pages

**Responsive:**
```css
/* Desktop */
padding-top: 184px;
margin-top: -120px;
padding-bottom: 8rem;

/* Tablet */
padding-top: 152px;
margin-top: -104px;
padding-bottom: 6rem;

/* Mobile */
padding-top: 136px;
margin-top: -96px;
padding-bottom: 4rem;
```

---

### 3. `.hero-section-compact` (Compact for Sub-pages)

Use for compact hero sections on sub-pages (Contact, About, etc.).

```tsx
<section className="hero-section-compact relative overflow-hidden bg-gradient-to-br from-gray-50 to-white">
  {/* Compact hero content */}
</section>
```

**Behavior:**
- Less vertical spacing than standard hero
- **Best for:** Contact, About, Sub-pages

**Responsive:**
```css
/* Desktop */
padding-top: calc(120px + 48px);  /* 168px */
padding-bottom: 4rem;

/* Tablet */
padding-top: calc(104px + 40px);  /* 144px */
padding-bottom: 3rem;

/* Mobile */
padding-top: calc(96px + 32px);   /* 128px */
padding-bottom: 2rem;
```

---

## 📋 Usage Guidelines

### Home Page / Main Landing

```tsx
<section className="hero-section-seamless relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50">
  {/* Background decorations */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Gradient blobs, grid patterns, etc. */}
  </div>

  {/* Hero content */}
  <div className="container mx-auto px-4 relative z-10">
    {/* Content here */}
  </div>
</section>
```

### Services / Why Us / Pricing (Standard Hero)

```tsx
<section className="hero-section relative overflow-hidden bg-gradient-to-b from-primary-600 to-accent-600">
  {/* Hero content */}
</section>
```

### Contact / About / Sub-pages (Compact Hero)

```tsx
<section className="hero-section-compact relative overflow-hidden bg-gradient-to-br from-gray-50 to-white">
  {/* Compact hero content */}
</section>
```

---

## ✅ Checklist for Developers

When creating or updating a hero section:

- [ ] Use one of the three hero utilities (`.hero-section`, `.hero-section-seamless`, `.hero-section-compact`)
- [ ] Do NOT use manual `pt-*` classes (e.g., `pt-24`, `pt-20`)
- [ ] Ensure `position: relative` is set
- [ ] Add `overflow-hidden` if using background animations
- [ ] Place background elements in `absolute` positioned container
- [ ] Place content in `container` with `relative z-10`

---

## 🌐 RTL Compatibility

All spacing utilities are RTL-safe. Spacing remains the same in both LTR and RTL modes.

```css
/* Spacing is symmetric */
:root[dir="rtl"] .hero-section,
:root[dir="rtl"] .hero-section-seamless,
:root[dir="rtl"] .hero-section-compact {
  /* Spacing remains identical */
}
```

---

## 📱 Responsive Behavior

All utilities automatically adjust for different screen sizes:

| Breakpoint | Header Height | Spacing | Total Top Padding |
|------------|---------------|---------|-------------------|
| Desktop (>1024px) | 120px | 64px | 184px |
| Tablet (640-1024px) | 104px | 48px | 152px |
| Mobile (<640px) | 96px | 40px | 136px |

---

## 🎨 Background Continuity

To ensure seamless background transitions between header and hero:

### Good ✅

```tsx
{/* Header has transparent background over hero */}
<Header /> {/* bg-white/6 when over hero */}

{/* Hero background extends behind header */}
<section className="hero-section-seamless bg-gradient-to-br from-primary-50 to-white">
  {/* Background elements span full height */}
</section>
```

### Bad ❌

```tsx
{/* Manual padding breaks responsive spacing */}
<section className="pt-24 md:pt-32 lg:pt-40">

{/* Missing relative positioning */}
<section className="hero-section">
  <div className="absolute inset-0">{/* Won't work! */}</div>

{/* Background doesn't extend behind header */}
<section className="hero-section bg-white">
  {/* Creates visible gap above hero */}
</section>
```

---

## 🔧 Customization

If you need custom spacing for a specific hero:

```tsx
<section
  className="relative overflow-hidden"
  style={{
    paddingTop: 'calc(var(--header-height-desktop) + var(--hero-spacing-xl))',
  }}
>
  {/* Custom spaced hero */}
</section>
```

Or create a new utility in `globals.css`:

```css
.hero-section-custom {
  padding-top: calc(var(--header-height-desktop) + var(--hero-spacing-2xl));
}

@media (max-width: 1024px) {
  .hero-section-custom {
    padding-top: calc(var(--header-height-tablet) + var(--hero-spacing-lg));
  }
}

@media (max-width: 640px) {
  .hero-section-custom {
    padding-top: calc(var(--header-height-mobile) + var(--hero-spacing-md));
  }
}
```

---

## 📊 Migration Guide

### Before (Old Code)

```tsx
// ❌ Manual, inconsistent spacing
<section className="pt-24 pb-12 md:pt-28 md:pb-16">
<section className="relative pt-20 pb-32">
<section className="pt-32 lg:pt-40">
```

### After (New Code)

```tsx
// ✅ Consistent, token-based spacing
<section className="hero-section-seamless">  {/* Home page */}
<section className="hero-section">           {/* Standard pages */}
<section className="hero-section-compact">   {/* Sub-pages */}
```

---

## 🐛 Troubleshooting

### Issue: Gap between header and hero

**Solution:** Use `.hero-section-seamless` and ensure background extends with `absolute inset-0`

### Issue: Hero too close to header

**Solution:** Check if you're using the correct utility. Use `.hero-section` instead of `.hero-section-compact`

### Issue: Different spacing on mobile

**Solution:** The utilities are already responsive. Remove any manual `pt-*` classes

### Issue: Background not showing behind header

**Solution:**
1. Ensure hero has `position: relative`
2. Background elements use `absolute inset-0`
3. Using `.hero-section-seamless` for seamless effect

---

## 📝 Summary

**Three main utilities:**

1. **`.hero-section`** - Standard hero with proper spacing
2. **`.hero-section-seamless`** - Background extends behind header
3. **`.hero-section-compact`** - Compact spacing for sub-pages

**Key benefits:**

- ✅ Consistent spacing across all pages
- ✅ Responsive (desktop, tablet, mobile)
- ✅ RTL-compatible
- ✅ Seamless background transitions
- ✅ Easy to maintain
- ✅ No manual calculations needed

---

**Last Updated:** 2025
**Maintainer:** Ready2UP Development Team
