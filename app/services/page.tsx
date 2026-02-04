'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceHero from '@/components/ServiceHero';
import PremiumServiceCard from '@/components/services/PremiumServiceCard';
import WhyChooseServices from '@/components/services/WhyChooseServices';
import PremiumCTABanner from '@/components/services/PremiumCTABanner';
import SmoothScrollProvider from '@/components/services/SmoothScrollProvider';
import enTranslations from '@/locales/en/common.json';

// Inline SVG icon components
const GlobeIcon = () => (
  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd" />
  </svg>
);

const FileIcon = () => (
  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
  </svg>
);

const CartIcon = () => (
  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
    <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
  </svg>
);

const SearchIcon = () => (
  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
  </svg>
);

const RobotIcon = () => (
  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
    <path d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.715-5.349L11 6.477V16h2a1 1 0 110 2H7a1 1 0 110-2h2V6.477L6.237 7.582l1.715 5.349a1 1 0 01-.285 1.05A3.989 3.989 0 015 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L9 4.323V3a1 1 0 011-1z" />
  </svg>
);

const BoltIcon = () => (
  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
  </svg>
);

export default function ServicesPage() {
  const locale = 'en';
  const translations = enTranslations;

  // Service hero bullets
  const heroBullets = [
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
        </svg>
      ),
      text: (translations.serviceHero as any).bullets.fastDelivery,
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
        </svg>
      ),
      text: (translations.serviceHero as any).bullets.uaeSupport,
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
      ),
      text: (translations.serviceHero as any).bullets.guarantee,
    },
  ];

  const services = [
    {
      id: 'web-dev',
      key: 'webDev',
      icon: GlobeIcon,
      gradient: 'from-blue-500 to-cyan-500',
      features: [
        'Custom responsive design',
        'Modern tech stack (React, Next.js)',
        'Performance optimized',
        'Cross-browser compatible',
        'Security best practices',
      ],
    },
    {
      id: 'landing',
      key: 'landing',
      icon: FileIcon,
      gradient: 'from-green-500 to-teal-500',
      features: [
        'High conversion focus',
        'A/B testing ready',
        'Fast loading speed',
        'Mobile-first approach',
        'Lead capture forms',
      ],
    },
    {
      id: 'ecommerce',
      key: 'ecommerce',
      icon: CartIcon,
      gradient: 'from-purple-500 to-pink-500',
      features: [
        'Payment gateway integration',
        'Inventory management',
        'Order tracking system',
        'Multi-currency support',
        'Customer accounts',
      ],
    },
    {
      id: 'seo',
      key: 'seo',
      icon: SearchIcon,
      gradient: 'from-orange-500 to-red-500',
      features: [
        'Keyword research & optimization',
        'On-page SEO',
        'Technical SEO audit',
        'Link building',
        'Monthly reporting',
      ],
    },
    {
      id: 'chatbot',
      key: 'chatbot',
      icon: RobotIcon,
      gradient: 'from-indigo-500 to-purple-500',
      features: [
        'Natural language processing',
        'Multi-language support',
        '24/7 availability',
        'Easy integration',
        'Custom training',
      ],
    },
    {
      id: 'ai',
      key: 'ai',
      icon: BoltIcon,
      gradient: 'from-yellow-500 to-orange-500',
      features: [
        'Process automation',
        'AI-powered workflows',
        'Data analysis',
        'Custom integrations',
        'Cost optimization',
      ],
    },
  ];

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-white">
        <Header locale={locale} translations={translations} />

        <main className="overflow-hidden">
          {/* Service Hero Section - New Compact Design */}
          <ServiceHero
            title={(translations.serviceHero as any).title}
            subtitle={(translations.serviceHero as any).subtitle}
            bullets={heroBullets}
            primaryCTA={{
              text: (translations.serviceHero as any).primaryCTA,
              href: '/pricing',
              ariaLabel: 'Get Website plan - 999 AED',
            }}
            secondaryCTA={{
              text: (translations.serviceHero as any).secondaryCTA,
              href: '/contact',
              ariaLabel: 'Request a custom quote',
            }}
            visual="image"
            locale={locale}
            imageSrc="/images/hero-poster.svg"
          />

          {/* Services Grid Section */}
          <section className="relative py-32 bg-gradient-to-b from-white via-gray-50 to-white">
            {/* Background decoration */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary-100/30 rounded-full mix-blend-multiply filter blur-3xl" />
              <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent-100/30 rounded-full mix-blend-multiply filter blur-3xl" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
              {/* Section header */}
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Premium{' '}
                  <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                    Digital Solutions
                  </span>
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Transform your business with our comprehensive suite of cutting-edge services
                </p>
              </div>

              {/* Services grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {services.map((service, index) => (
                  <PremiumServiceCard
                    key={service.id}
                    icon={service.icon}
                    title={(translations.services as any)[service.key].title}
                    description={(translations.services as any)[service.key].description}
                    gradient={service.gradient}
                    features={service.features}
                    ctaText={translations.cta.getQuote}
                    ctaLink="/contact"
                    delay={index * 0.1}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Why Choose Our Services Section */}
          <WhyChooseServices />

          {/* Premium CTA Banner */}
          <PremiumCTABanner translations={translations} />

          {/* Additional trust section */}
          <section className="py-20 bg-gradient-to-b from-white to-gray-50">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-4 gap-8 text-center">
                  <div className="p-6">
                    <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                      500+
                    </div>
                    <div className="text-gray-600 font-medium">Projects Delivered</div>
                  </div>
                  <div className="p-6">
                    <div className="text-4xl md:text-5xl font-bold text-accent-600 mb-2">
                      98%
                    </div>
                    <div className="text-gray-600 font-medium">Client Satisfaction</div>
                  </div>
                  <div className="p-6">
                    <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">
                      10+
                    </div>
                    <div className="text-gray-600 font-medium">Years Experience</div>
                  </div>
                  <div className="p-6">
                    <div className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">
                      24/7
                    </div>
                    <div className="text-gray-600 font-medium">UAE Support</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer locale={locale} translations={translations} />
      </div>
    </SmoothScrollProvider>
  );
}
