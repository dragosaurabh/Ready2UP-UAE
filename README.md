# Ready2UP - UAE Corporate Website

A modern, fully bilingual (English/Arabic) corporate website built for UAE businesses, offering Website Design & Development, SEO Services, and AI Automation.

## Features

- ✅ **Fully Responsive** - Works perfectly on all devices and screen sizes
- ✅ **Bilingual Support** - English (LTR) and Arabic (RTL) with seamless language switching
- ✅ **Modern Tech Stack** - Built with Next.js 14, TypeScript, and TailwindCSS
- ✅ **Lightweight** - Optimized for Vercel deployment with zero external dependencies except essentials
- ✅ **SEO Optimized** - Built with SEO best practices
- ✅ **Premium Design** - Clean, modern, professional UI suitable for UAE businesses
- ✅ **Smooth Animations** - Subtle animations using Framer Motion
- ✅ **UAE Special Offer** - Prominent 999 AED offer throughout the site

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **Animations:** Framer Motion
- **Deployment:** Vercel-ready

## Project Structure

```
Ready2UP-AE/
├── app/                          # Next.js app directory
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # English homepage
│   ├── arabic/                  # Arabic pages
│   │   ├── layout.tsx          # Arabic-specific layout (RTL)
│   │   ├── page.tsx            # Arabic homepage
│   │   ├── services/
│   │   ├── features/
│   │   ├── why-us/
│   │   ├── pricing/
│   │   ├── support/
│   │   └── blog/
│   ├── services/                # English services page
│   ├── features/                # English features page
│   ├── why-us/                  # English why-us page
│   ├── pricing/                 # English pricing page
│   ├── support/                 # English support page
│   ├── blog/                    # English blog pages
│   │   ├── page.tsx            # Blog list
│   │   └── [slug]/page.tsx     # Blog post
│   └── globals.css              # Global styles
├── components/                   # React components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── LanguageSwitcher.tsx
│   ├── Hero.tsx
│   ├── Services.tsx
│   ├── Features.tsx
│   ├── WhyUs.tsx
│   ├── Stats.tsx
│   ├── TestimonialSlider.tsx
│   ├── PricingTable.tsx
│   ├── BlogPreview.tsx
│   └── CTASection.tsx
├── locales/                     # Translation files
│   ├── en/
│   │   └── common.json
│   └── ar/
│       └── common.json
├── lib/                         # Utilities
│   └── useTranslation.ts
└── public/                      # Static assets

```

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit `http://localhost:3000` to see the English version.
Visit `http://localhost:3000/arabic` to see the Arabic version.

## Pages

### English Pages
- `/` - Homepage
- `/services` - Services overview
- `/features` - Features & benefits
- `/why-us` - Why choose us
- `/pricing` - Pricing plans
- `/support` - Contact & support
- `/blog` - Blog listing
- `/blog/[slug]` - Individual blog posts

### Arabic Pages (RTL)
- `/arabic` - Homepage (Arabic)
- `/arabic/services` - Services (Arabic)
- `/arabic/features` - Features (Arabic)
- `/arabic/why-us` - Why choose us (Arabic)
- `/arabic/pricing` - Pricing (Arabic)
- `/arabic/support` - Contact & support (Arabic)
- `/arabic/blog` - Blog listing (Arabic)
- `/arabic/blog/[slug]` - Individual blog posts (Arabic)

## Key Features

### UAE Special Offer
The **999 AED Website Package** is prominently featured throughout the site:
- Header CTA button
- Hero section badge
- Pricing page (highlighted as "Most Popular")
- Footer offer badge
- CTA sections

### Language Switching
Users can seamlessly switch between English and Arabic using the language switcher in the header. The site automatically adjusts:
- Text direction (LTR/RTL)
- Navigation
- Content
- Fonts

### Contact Form
The Support page includes a fully functional contact form (client-side only, no backend). In a production environment, you would integrate this with your backend API or email service.

## Deployment

### Deploy to Vercel

The easiest way to deploy this Next.js app is to use Vercel:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Environment Variables

No environment variables are required for the basic setup. If you integrate additional services (email, CMS, etc.), add them to `.env.local`:

```env
# Add your environment variables here
# NEXT_PUBLIC_API_URL=your_api_url
```

## Customization

### Translations
Edit the JSON files in `/locales/en/` and `/locales/ar/` to customize all text content.

### Colors
Modify the color scheme in `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    // Your custom colors
  },
}
```

### Components
All components are modular and can be easily customized or replaced.

## Performance

This website is built with performance in mind:
- Static generation where possible
- Optimized images (placeholders used in this demo)
- Minimal JavaScript
- Efficient CSS with TailwindCSS
- No heavy dependencies

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is created for Ready2UP.

## Support

For support or inquiries, contact:
- Email: info@ready2up.ae
- Phone: +971 50 123 4567
- Location: Dubai, UAE
