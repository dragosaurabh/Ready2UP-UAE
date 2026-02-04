'use client';

import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PremiumServiceCard from '@/components/services/PremiumServiceCard';
import WhyChooseServices from '@/components/services/WhyChooseServices';
import PremiumCTABanner from '@/components/services/PremiumCTABanner';
import arTranslations from '@/locales/ar/common.json';

// Inline SVG icon components
const GlobeIcon = () => (
  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd" />
  </svg>
);

const SearchIcon = () => (
  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
  </svg>
);

const BoltIcon = () => (
  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
  </svg>
);

export default function ArabicHomePage() {
  const locale = 'ar';
  const translations = arTranslations;

  const coreServices = [
    {
      id: 'web-dev',
      key: 'webDev',
      icon: GlobeIcon,
      gradient: 'from-blue-500 to-cyan-500',
      features: [
        'تصميم متجاوب مخصص',
        'تقنيات حديثة (React, Next.js)',
        'محسّن للأداء',
        'متوافق مع جميع المتصفحات',
        'أفضل ممارسات الأمان',
      ],
    },
    {
      id: 'seo',
      key: 'seo',
      icon: SearchIcon,
      gradient: 'from-orange-500 to-red-500',
      features: [
        'بحث وتحسين الكلمات المفتاحية',
        'تحسين محركات البحث الداخلي',
        'تدقيق تقني لتحسين محركات البحث',
        'بناء الروابط',
        'تقارير شهرية',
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
        'تحسين التكاليف',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <Header locale={locale} translations={translations} />

      <main className="overflow-hidden">
        {/* HERO SECTION - Premium UAE-Style */}
        <section className="hero-section relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50">
          {/* Background decoration */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div
              className="absolute top-20 left-10 w-96 h-96 bg-primary-200/30 rounded-full mix-blend-multiply filter blur-3xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute bottom-20 right-10 w-96 h-96 bg-accent-200/30 rounded-full mix-blend-multiply filter blur-3xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2.5 }}
            />
          </div>

          {/* Grid pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
              {/* Right Side - 3D Visual (reversed for RTL) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative hidden lg:block order-2 lg:order-1"
              >
                <div className="relative">
                  {/* Main Card */}
                  <div className="relative z-10 bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-gray-200">
                    <div className="space-y-4">
                      <div className="h-4 bg-gradient-to-r from-primary-400 to-accent-400 rounded-full w-3/4"></div>
                      <div className="h-4 bg-gray-200 rounded-full w-full"></div>
                      <div className="h-4 bg-gray-200 rounded-full w-5/6"></div>
                      <div className="grid grid-cols-2 gap-4 mt-6">
                        <div className="h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl"></div>
                        <div className="h-24 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl"></div>
                      </div>
                    </div>
                  </div>

                  {/* Floating Elements */}
                  <motion.div
                    className="absolute -top-6 -left-6 w-20 h-20 bg-gradient-to-br from-primary-400 to-accent-400 rounded-2xl shadow-lg"
                    animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <motion.div
                    className="absolute -bottom-4 -right-4 w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-400 rounded-full shadow-lg"
                    animate={{ y: [10, -10, 10] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </div>
              </motion.div>

              {/* Left Side - Content (reversed for RTL) */}
              <div className="order-1 lg:order-2">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="inline-block mb-4"
                >
                  <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 font-semibold text-sm">
                    ✨ حلول ويب متميزة
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight"
                >
                  حلول ويب متميزة{' '}
                  <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                    للشركات في الإمارات
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-xl text-gray-600 mb-8 leading-relaxed"
                >
                  تصميم وتطوير مواقع وحلول رقمية مدعومة بالذكاء الاصطناعي مصممة للنمو.
                </motion.p>

                {/* Badge Row */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="flex flex-wrap gap-4 mb-8"
                >
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium">تسليم سريع (3-7 أيام)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="font-medium">98% رضا العملاء</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-5 h-5 text-accent-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium">دعم من الإمارات</span>
                  </div>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <motion.a
                    href="/arabic/pricing"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
                  >
                    احصل على موقع ب 999 درهم
                    <svg className="w-5 h-5 rotate-180" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </motion.a>
                  <motion.a
                    href="/arabic/contact"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-primary-300 text-primary-700 rounded-xl font-bold text-lg hover:bg-primary-50 transition-all"
                  >
                    اطلب عرض سعر
                  </motion.a>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* CORE SERVICES - First Card Grid */}
        <section className="relative py-32 bg-gradient-to-b from-white via-gray-50 to-white">
          {/* Background decoration */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary-100/30 rounded-full mix-blend-multiply filter blur-3xl" />
            <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent-100/30 rounded-full mix-blend-multiply filter blur-3xl" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            {/* Section header */}
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="inline-block mb-4"
              >
                <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 font-semibold text-sm">
                  🚀 خدماتنا
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
              >
                خدماتنا{' '}
                <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                  الأساسية
                </span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-gray-600 max-w-2xl mx-auto"
              >
                حلول رقمية شاملة مصممة لتسريع نمو أعمالك
              </motion.p>
            </div>

            {/* Services grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {coreServices.map((service, index) => (
                <PremiumServiceCard
                  key={service.id}
                  icon={service.icon}
                  title={(translations.services as any)[service.key].title}
                  description={(translations.services as any)[service.key].description}
                  gradient={service.gradient}
                  features={service.features}
                  ctaText="اعرف المزيد"
                  ctaLink="/arabic/services"
                  delay={index * 0.1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US - Using the exact component from Services page */}
        <WhyChooseServices />

        {/* STATS ROW - Results Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-accent-600 to-purple-600">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="text-5xl md:text-6xl font-bold text-white mb-2">+500</div>
                <div className="text-white/90 font-medium">عميل سعيد</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="text-5xl md:text-6xl font-bold text-white mb-2">+1200</div>
                <div className="text-white/90 font-medium">مشروع مكتمل</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="text-5xl md:text-6xl font-bold text-white mb-2">%99</div>
                <div className="text-white/90 font-medium">معدل الرضا</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="text-5xl md:text-6xl font-bold text-white mb-2">+5</div>
                <div className="text-white/90 font-medium">سنوات خبرة</div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <section className="relative py-32 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
              >
                مشاريعنا{' '}
                <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                  المميزة
                </span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-lg text-gray-600 max-w-2xl mx-auto"
              >
                نتائج حقيقية لشركات حقيقية في جميع أنحاء الإمارات
              </motion.p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {[
                { title: 'منصة تجارة إلكترونية', category: 'التجارة الإلكترونية', gradient: 'from-blue-500 to-cyan-500' },
                { title: 'موقع شركة', category: 'تصميم ويب', gradient: 'from-purple-500 to-pink-500' },
                { title: 'لوحة تحكم SaaS', category: 'تطبيق ويب', gradient: 'from-orange-500 to-red-500' },
              ].map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group"
                >
                  <div className="relative h-full overflow-hidden rounded-3xl bg-white border border-gray-200 shadow-premium hover:shadow-premium-lg transition-all duration-500">
                    <div className={`relative aspect-video bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                      <div className="absolute inset-0 flex items-center justify-center text-white/20">
                        <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
                    </div>
                    <div className="p-6">
                      <div className="text-xs text-primary-600 font-bold mb-2">{project.category}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                      <p className="text-gray-600 mb-4">
                        حل حديث يقدم نتائج استثنائية وتجربة مستخدم رائعة
                      </p>
                      <a
                        href="#"
                        className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all"
                      >
                        عرض دراسة الحالة
                        <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIAL SECTION */}
        <section className="relative py-32 bg-gradient-to-b from-gray-50 via-white to-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
              >
                ماذا يقول{' '}
                <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                  عملاؤنا
                </span>
              </motion.h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto"
            >
              <div className="relative overflow-hidden rounded-3xl p-8 md:p-12 backdrop-blur-xl bg-white/90 border border-gray-200 shadow-premium">
                <div className="absolute top-8 right-8 text-primary-200">
                  <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
                <div className="relative z-10 text-center">
                  <p className="text-xl md:text-2xl text-gray-800 mb-8 leading-relaxed">
                    "قدمت Ready2UP موقعًا استثنائيًا تجاوز توقعاتنا. خبرة فريقهم في تقنيات الويب الحديثة واهتمامهم بالتفاصيل رائعة. نوصي بهم بشدة!"
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-accent-400"></div>
                    <div className="text-right">
                      <div className="font-bold text-gray-900">أحمد المنصوري</div>
                      <div className="text-sm text-gray-600">الرئيس التنفيذي، حلول دبي التقنية</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* PRICING PREVIEW */}
        <section className="relative py-32 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-block mb-4"
              >
                <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 font-semibold text-sm">
                  💰 أسعار شفافة
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
              >
                أسعار{' '}
                <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                  بسيطة وشفافة
                </span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg text-gray-600 max-w-2xl mx-auto"
              >
                اختر الخطة المثالية لاحتياجات عملك
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 max-w-6xl mx-auto">
              {[
                {
                  name: 'المبتدئ',
                  price: '999',
                  popular: true,
                  features: ['موقع 5 صفحات', 'تصميم متجاوب', 'SEO أساسي', 'نموذج اتصال', 'دعم شهر واحد'],
                },
                {
                  name: 'الأعمال',
                  price: '1,999',
                  popular: false,
                  features: ['موقع 10 صفحات', 'تصميم متقدم', 'تحسين SEO', 'جاهز للتجارة الإلكترونية', 'دعم 3 أشهر'],
                },
                {
                  name: 'المتميز',
                  price: '2,999',
                  popular: false,
                  features: ['صفحات غير محدودة', 'تصميم مخصص', 'حزمة SEO كاملة', 'تكامل AI', 'دعم 6 أشهر'],
                },
              ].map((plan, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className={`relative h-full overflow-hidden rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 backdrop-blur-xl border transition-all duration-500 ${plan.popular
                      ? 'bg-gradient-to-br from-primary-50 to-accent-50 border-primary-300 shadow-premium-lg'
                      : 'bg-white/90 border-gray-200 shadow-premium hover:shadow-premium-lg'
                    }`}
                >
                  {plan.popular && (
                    <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                      <span className="inline-flex items-center px-2 py-1 sm:px-3 sm:py-1 rounded-full bg-gradient-to-r from-primary-600 to-accent-600 text-white text-[10px] sm:text-xs font-bold">
                        الأكثر شعبية
                      </span>
                    </div>
                  )}

                  <div className="mb-4 sm:mb-6">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-1 sm:gap-2">
                      <span className="text-4xl sm:text-5xl font-bold text-gray-900">{plan.price}</span>
                      <span className="text-sm sm:text-base text-gray-600">درهم/شهر</span>
                    </div>
                  </div>

                  <ul className="space-y-2 sm:space-y-3 md:space-y-4 mb-5 sm:mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 sm:gap-3 text-gray-700">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-xs sm:text-sm md:text-base">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.a
                    href="/arabic/pricing"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`block w-full text-center px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl font-bold text-sm sm:text-base transition-all ${plan.popular
                        ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg hover:shadow-xl'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                      }`}
                  >
                    ابدأ الآن
                  </motion.a>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <a href="/arabic/pricing" className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all">
                عرض جميع خطط الأسعار
                <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>
          </div>
        </section>

        {/* MEGA CTA BANNER - Bottom Section */}
        <PremiumCTABanner translations={translations} />
      </main>

      <Footer locale={locale} translations={translations} />
    </div>
  );
}
