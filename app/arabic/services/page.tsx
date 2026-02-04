'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PremiumHero from '@/components/services/PremiumHero';
import PremiumServiceCard from '@/components/services/PremiumServiceCard';
import WhyChooseServices from '@/components/services/WhyChooseServices';
import PremiumCTABanner from '@/components/services/PremiumCTABanner';
import SmoothScrollProvider from '@/components/services/SmoothScrollProvider';
import arTranslations from '@/locales/ar/common.json';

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

export default function ArabicServicesPage() {
  const locale = 'ar';
  const translations = arTranslations;

  const services = [
    {
      id: 'web-dev',
      key: 'webDev',
      icon: GlobeIcon,
      gradient: 'from-blue-500 to-cyan-500',
      features: [
        'تصميم متجاوب مخصص',
        'تقنيات حديثة (React، Next.js)',
        'محسّن للأداء',
        'متوافق مع جميع المتصفحات',
        'أفضل ممارسات الأمان',
      ],
    },
    {
      id: 'landing',
      key: 'landing',
      icon: FileIcon,
      gradient: 'from-green-500 to-teal-500',
      features: [
        'تركيز عالي على التحويل',
        'جاهز لاختبار A/B',
        'سرعة تحميل فائقة',
        'نهج الموبايل أولاً',
        'نماذج جذب العملاء',
      ],
    },
    {
      id: 'ecommerce',
      key: 'ecommerce',
      icon: CartIcon,
      gradient: 'from-purple-500 to-pink-500',
      features: [
        'تكامل بوابة الدفع',
        'إدارة المخزون',
        'نظام تتبع الطلبات',
        'دعم العملات المتعددة',
        'حسابات العملاء',
      ],
    },
    {
      id: 'seo',
      key: 'seo',
      icon: SearchIcon,
      gradient: 'from-orange-500 to-red-500',
      features: [
        'بحث وتحسين الكلمات المفتاحية',
        'تحسين محركات البحث الداخلية',
        'تدقيق SEO التقني',
        'بناء الروابط',
        'تقارير شهرية',
      ],
    },
    {
      id: 'chatbot',
      key: 'chatbot',
      icon: RobotIcon,
      gradient: 'from-indigo-500 to-purple-500',
      features: [
        'معالجة اللغة الطبيعية',
        'دعم متعدد اللغات',
        'متاح على مدار الساعة',
        'تكامل سهل',
        'تدريب مخصص',
      ],
    },
    {
      id: 'ai',
      key: 'ai',
      icon: BoltIcon,
      gradient: 'from-yellow-500 to-orange-500',
      features: [
        'أتمتة العمليات',
        'سير عمل مدعوم بالذكاء الاصطناعي',
        'تحليل البيانات',
        'تكاملات مخصصة',
        'تحسين التكلفة',
      ],
    },
  ];

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-white" dir="rtl">
        <Header locale={locale} translations={translations} />

        <main className="overflow-hidden">
          {/* Premium Hero Section */}
          <PremiumHero
            title={translations.services.title}
            subtitle={translations.services.subtitle}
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
                  حلول رقمية{' '}
                  <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                    متميزة
                  </span>
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  حوّل عملك مع مجموعتنا الشاملة من الخدمات المتطورة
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
                    ctaLink="/arabic/support"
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
                      +500
                    </div>
                    <div className="text-gray-600 font-medium">مشروع منجز</div>
                  </div>
                  <div className="p-6">
                    <div className="text-4xl md:text-5xl font-bold text-accent-600 mb-2">
                      98%
                    </div>
                    <div className="text-gray-600 font-medium">رضا العملاء</div>
                  </div>
                  <div className="p-6">
                    <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">
                      +10
                    </div>
                    <div className="text-gray-600 font-medium">سنوات خبرة</div>
                  </div>
                  <div className="p-6">
                    <div className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">
                      24/7
                    </div>
                    <div className="text-gray-600 font-medium">دعم الإمارات</div>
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
