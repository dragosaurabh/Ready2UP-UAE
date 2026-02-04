import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PremiumPricingHero from '@/components/pricing/PremiumPricingHero';
import PremiumPricingCard from '@/components/pricing/PremiumPricingCard';
import PremiumCompare from '@/components/pricing/PremiumCompare';
import PremiumTrust from '@/components/pricing/PremiumTrust';
import Addons from '@/components/pricing/Addons';
import FAQAccordion from '@/components/pricing/FAQAccordion';
import PremiumCTABanner from '@/components/pricing/PremiumCTABanner';
import pricingTranslations from '@/locales/ar/pricing.json';
import commonTranslations from '@/locales/ar/common.json';

// SEO Metadata
export const metadata: Metadata = {
  title: pricingTranslations.meta.title,
  description: pricingTranslations.meta.description,
  openGraph: {
    title: pricingTranslations.meta.title,
    description: pricingTranslations.meta.description,
    url: 'https://ready2up.ae/ar/pricing',
    siteName: 'Ready2UP',
    locale: 'ar_AE',
    type: 'website',
    images: [
      {
        url: '/og-pricing-ar.png',
        width: 1200,
        height: 630,
        alt: 'Ready2UP التسعير - مواقع احترافية تبدأ من 999 درهم',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: pricingTranslations.meta.title,
    description: pricingTranslations.meta.description,
    images: ['/og-pricing-ar.png'],
  },
  alternates: {
    canonical: 'https://ready2up.ae/ar/pricing',
    languages: {
      'en-AE': 'https://ready2up.ae/pricing',
      'ar-AE': 'https://ready2up.ae/ar/pricing',
    },
  },
};

export default function ArabicPricingPage() {
  const locale = 'ar';

  // JSON-LD Structured Data for SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'باقات المواقع من Ready2UP',
    description: 'باقات مواقع احترافية للشركات في الإمارات',
    provider: {
      '@type': 'Organization',
      name: 'Ready2UP',
      url: 'https://ready2up.ae',
      logo: 'https://ready2up.ae/logo.png',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'AE',
        addressRegion: 'Dubai',
      },
    },
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: pricingTranslations.plans.starter.name,
          description: pricingTranslations.plans.starter.tagline,
        },
        price: pricingTranslations.plans.starter.priceMonthly,
        priceCurrency: 'AED',
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: pricingTranslations.plans.business.name,
          description: pricingTranslations.plans.business.tagline,
        },
        price: pricingTranslations.plans.business.priceMonthly,
        priceCurrency: 'AED',
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: pricingTranslations.plans.premium.name,
          description: pricingTranslations.plans.premium.tagline,
        },
        price: pricingTranslations.plans.premium.priceMonthly,
        priceCurrency: 'AED',
      },
    ],
  };

  return (
    <div dir="rtl">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header locale={locale} translations={commonTranslations} />

      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <PremiumPricingHero translations={pricingTranslations} locale={locale} />

        {/* Pricing Cards Grid - No Monthly/Yearly Toggle */}
        <section className="py-20 bg-gradient-to-b from-white via-gray-50 to-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              <PremiumPricingCard
                planKey="starter"
                plan={pricingTranslations.plans.starter}
                featured={false}
                index={0}
                locale={locale}
              />
              <PremiumPricingCard
                planKey="business"
                plan={pricingTranslations.plans.business}
                featured={true}
                index={1}
                locale={locale}
              />
              <PremiumPricingCard
                planKey="premium"
                plan={pricingTranslations.plans.premium}
                featured={false}
                index={2}
                locale={locale}
              />
            </div>
          </div>
        </section>

        {/* Compare Plans Section */}
        <PremiumCompare translations={pricingTranslations} locale={locale} />

        {/* Trust Indicators / Social Proof */}
        <PremiumTrust translations={pricingTranslations} locale={locale} />

        {/* Add-ons & Customization */}
        <Addons translations={pricingTranslations} locale={locale} />

        {/* FAQ Section */}
        <FAQAccordion translations={pricingTranslations} locale={locale} />

        {/* Final CTA Banner */}
        <PremiumCTABanner translations={pricingTranslations} locale={locale} />
      </main>

      <Footer locale={locale} translations={commonTranslations} />
    </div>
  );
}

// Enable static generation
export const revalidate = 3600; // Revalidate every hour
