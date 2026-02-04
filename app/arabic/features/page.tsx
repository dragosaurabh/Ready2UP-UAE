import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Features from '@/components/Features';
import CTASection from '@/components/CTASection';
import arTranslations from '@/locales/ar/common.json';

export default function ArabicFeaturesPage() {
  const locale = 'ar';
  const translations = arTranslations;

  return (
    <>
      <Header locale={locale} translations={translations} />
      <main>
        <section className="pt-32 pb-12 bg-gradient-to-br from-primary-50 to-purple-50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                {translations.features.title}
              </h1>
              <p className="text-xl text-gray-600">
                {translations.features.subtitle}
              </p>
            </div>
          </div>
        </section>
        <Features translations={translations} />
        <CTASection translations={translations} locale={locale} />
      </main>
      <Footer locale={locale} translations={translations} />
    </>
  );
}
