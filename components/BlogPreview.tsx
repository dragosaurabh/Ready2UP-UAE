'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface BlogPreviewProps {
  translations: any;
  locale: 'en' | 'ar';
}

export default function BlogPreview({ translations, locale }: BlogPreviewProps) {
  const baseUrl = locale === 'ar' ? '/arabic' : '';

  const posts = [
    {
      id: 1,
      slug: 'why-your-business-needs-website-2024',
      title: 'Why Every UAE Business Needs a Website in 2024',
      excerpt: 'Discover the importance of having a professional online presence for your business in the UAE market.',
      category: 'Business',
      gradient: 'from-blue-500 to-cyan-500',
      date: '2024-01-15',
      readTime: 5,
    },
    {
      id: 2,
      slug: 'seo-tips-uae-businesses',
      title: 'Top 10 SEO Tips for UAE Businesses',
      excerpt: 'Learn the best SEO strategies to rank higher on Google and attract more customers in the UAE.',
      category: 'SEO',
      gradient: 'from-purple-500 to-pink-500',
      date: '2024-01-10',
      readTime: 8,
    },
    {
      id: 3,
      slug: 'ai-automation-small-business',
      title: 'How AI Automation Can Transform Your Small Business',
      excerpt: 'Explore the ways artificial intelligence can streamline your business processes and boost productivity.',
      category: 'Technology',
      gradient: 'from-orange-500 to-red-500',
      date: '2024-01-05',
      readTime: 6,
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header - More compact */}
        <div className="text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-navy-900 mb-3"
          >
            {translations.blog.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-navy-600"
          >
            {translations.blog.subtitle}
          </motion.p>
        </div>

        {/* Blog Cards - Modern, compact */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-premium transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col">
                {/* Image with gradient */}
                <div className={`relative h-44 bg-gradient-to-br ${post.gradient} overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center text-white/20">
                    <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/95 backdrop-blur-sm text-navy-900 px-3 py-1 rounded-full text-xs font-bold shadow-md">
                      {post.category}
                    </span>
                  </div>

                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
                </div>

                {/* Content - More compact */}
                <div className="p-5 flex flex-col flex-grow">
                  {/* Meta */}
                  <div className="flex items-center gap-3 text-xs text-navy-500 mb-3">
                    <span>{new Date(post.date).toLocaleDateString(locale === 'ar' ? 'ar-AE' : 'en-US')}</span>
                    <span>•</span>
                    <span>{post.readTime} {translations.blog.readTime}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-navy-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2 flex-grow">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-sm text-navy-600 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  {/* Read More Link */}
                  <Link
                    href={`${baseUrl}/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-primary-600 font-semibold hover:gap-2.5 transition-all text-sm"
                  >
                    <span>{translations.cta.readMore}</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={locale === 'ar' ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"} />
                    </svg>
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All Button - More compact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link
            href={`${baseUrl}/blog`}
            className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-navy-900 px-7 py-3.5 rounded-xl font-bold border-2 border-gray-200 hover:border-primary-500 transition-all text-sm"
          >
            View All Articles
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
