# Design Tokens Documentation

## Overview
This document describes the design tokens used in the Ready2UP pricing page. All tokens are configured in `tailwind.config.ts`.

## Color Palette

### Brand Colors
```css
/* Primary Blue */
--primary-50: #f0f4ff
--primary-100: #e0e9ff
--primary-200: #c7d7fe
--primary-300: #a5b8fc
--primary-400: #8694f8
--primary-500: #6366f1  /* Main brand blue */
--primary-600: #4e46e5
--primary-700: #4338ca
--primary-800: #3730a3
--primary-900: #312e81
--primary-950: #1e1b4b

/* Accent Purple */
--accent-50: #faf5ff
--accent-100: #f3e8ff
--accent-200: #e9d5ff
--accent-300: #d8b4fe
--accent-400: #c084fc
--accent-500: #a855f7  /* Accent purple */
--accent-600: #9333ea
--accent-700: #7e22ce
--accent-800: #6b21a8
--accent-900: #581c87
--accent-950: #3b0764

/* Navy (for text) */
--navy-50: #f0f4f8
--navy-900: #0a0f29  /* Dark text */
--navy-950: #050914
```

### Gradients
```css
/* Premium gradient (used for CTAs and featured elements) */
bg-gradient-premium: linear-gradient(135deg, #1e40ff 0%, #a855f7 100%)

/* Alternative gradients */
bg-gradient-primary: linear-gradient(135deg, #4e46e5 0%, #6366f1 50%, #8b5cf6 100%)
bg-gradient-dubai: linear-gradient(135deg, #0a0f29 0%, #1e40ff 50%, #a855f7 100%)
```

## Typography

### Font Families
- **Sans (English)**: System font stack
- **Arabic**: Configured in layout for Arabic pages

### Font Sizes
Standard Tailwind scale is used:
- `text-xs`: 0.75rem (12px)
- `text-sm`: 0.875rem (14px)
- `text-base`: 1rem (16px)
- `text-lg`: 1.125rem (18px)
- `text-xl`: 1.25rem (20px)
- `text-2xl`: 1.5rem (24px)
- `text-3xl`: 1.875rem (30px)
- `text-4xl`: 2.25rem (36px)
- `text-5xl`: 3rem (48px)
- `text-6xl`: 3.75rem (60px)

## Spacing

### Custom Spacing
```css
spacing-18: 4.5rem (72px)
spacing-88: 22rem (352px)
spacing-100: 25rem (400px)
spacing-120: 30rem (480px)
```

Standard Tailwind spacing scale (0-96) is also available.

## Border Radius

### Custom Radii
```css
rounded-premium: 16px
rounded-premium-lg: 24px
```

Use these for cards and containers to maintain the premium feel.

## Shadows

### Premium Shadows
```css
/* Soft premium shadow */
shadow-premium: 0 8px 30px rgba(78, 70, 229, 0.12)

/* Large premium shadow */
shadow-premium-lg: 0 20px 60px rgba(78, 70, 229, 0.2)

/* Glow effect */
shadow-glow: 0 0 20px rgba(99, 102, 241, 0.4)

/* Glass effect */
shadow-glass: 0 8px 32px rgba(0, 0, 0, 0.08)
```

## Animations

### Custom Animations
```css
/* Floating animation (for decorative elements) */
animate-float: 3s ease-in-out infinite

/* Slower pulse */
animate-pulse-slow: 3s cubic-bezier(0.4, 0, 0.6, 1) infinite
```

## Usage Guidelines

### Primary CTA Buttons
```jsx
<button className="bg-gradient-premium text-white px-8 py-4 rounded-premium shadow-premium-lg hover:scale-105 transition-all">
  Get Started
</button>
```

### Featured Pricing Card
```jsx
<div className="bg-white border-2 border-transparent bg-gradient-to-br from-white via-white to-primary-50 rounded-premium-lg shadow-premium-lg">
  {/* Content */}
</div>
```

### Section Backgrounds
```jsx
/* Alternate sections */
<section className="bg-white py-16">...</section>
<section className="bg-gray-50 py-16">...</section>
<section className="bg-gradient-to-br from-primary-50 to-accent-50 py-16">...</section>
```

## Accessibility

### Color Contrast
All text colors meet WCAG AA standards:
- Navy-900 (#0a0f29) on white: 17.5:1 ✓
- Primary-600 (#4e46e5) on white: 7.2:1 ✓
- Gray-600 (#757575) on white: 4.6:1 ✓

### Focus States
All interactive elements should include:
```jsx
className="focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
```

## Responsive Breakpoints
Standard Tailwind breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## Dark Mode
Currently not implemented. The design uses a light theme optimized for conversion.
