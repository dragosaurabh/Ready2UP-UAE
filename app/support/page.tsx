'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import enTranslations from '@/locales/en/common.json';
import { useState } from 'react';

export default function SupportPage() {
  const locale = 'en';
  const translations = enTranslations;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Form submitted! In a real implementation, this would send the data to a backend.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const faqs = [
    {
      question: 'How long does it take to build a website?',
      answer: 'Our standard turnaround time is 7 days for the Starter package. Business and Premium packages may take 2-3 weeks depending on complexity.',
    },
    {
      question: 'Do you provide hosting?',
      answer: 'Yes! All our packages include free hosting for the first month, with options to extend at competitive rates.',
    },
    {
      question: 'Can I update the website myself after launch?',
      answer: 'Absolutely! We can provide training or integrate a CMS (Content Management System) for easy updates.',
    },
    {
      question: 'Do you offer SEO services?',
      answer: 'Yes, all packages include basic SEO setup. Our Business and Premium packages include comprehensive SEO optimization.',
    },
  ];

  return (
    <>
      <Header locale={locale} translations={translations} />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 bg-gradient-to-br from-primary-50 to-purple-50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                {translations.contact.title}
              </h1>
              <p className="text-xl text-gray-600">
                {translations.contact.subtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* Contact Form */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      {translations.contact.name}
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={translations.contact.namePlaceholder}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      {translations.contact.email}
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={translations.contact.emailPlaceholder}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      {translations.contact.phone}
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={translations.contact.phonePlaceholder}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      {translations.contact.message}
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={translations.contact.messagePlaceholder}
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:outline-none resize-none"
                      required
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-primary text-white px-6 py-4 rounded-lg font-semibold hover:shadow-xl transition-all"
                  >
                    {translations.cta.send}
                  </button>
                </form>
              </div>

              {/* Contact Info */}
              <div>
                <div className="bg-gradient-primary text-white rounded-2xl p-8 mb-8">
                  <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <svg className="w-6 h-6 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <div>
                        <p className="font-semibold mb-1">{translations.footer.address}</p>
                        <p className="text-blue-100">{translations.footer.addressText}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <svg className="w-6 h-6 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <div>
                        <p className="font-semibold mb-1">{translations.footer.email}</p>
                        <a href={`mailto:${translations.footer.emailText}`} className="text-blue-100 hover:text-white">
                          {translations.footer.emailText}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <svg className="w-6 h-6 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <div>
                        <p className="font-semibold mb-1">{translations.footer.phone}</p>
                        <a href={`tel:${translations.footer.phoneText.replace(/\s/g, '')}`} className="text-blue-100 hover:text-white">
                          {translations.footer.phoneText}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Business Hours</h3>
                  <div className="space-y-3 text-gray-700">
                    <div className="flex justify-between">
                      <span>Monday - Friday:</span>
                      <span className="font-semibold">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday:</span>
                      <span className="font-semibold">10:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday:</span>
                      <span className="font-semibold">Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {translations.faq.title}
                </h2>
                <p className="text-xl text-gray-600">
                  {translations.faq.subtitle}
                </p>
              </div>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <details key={index} className="bg-white rounded-lg p-6 shadow-md group">
                    <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                      {faq.question}
                      <svg className="w-5 h-5 text-primary-600 transform group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>
                    <p className="mt-4 text-gray-600">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} translations={translations} />
    </>
  );
}
