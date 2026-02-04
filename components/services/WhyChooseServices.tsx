'use client';

import { motion } from 'framer-motion';

// Inline SVG icon components
const AwardIcon = () => (
  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const RocketIcon = () => (
  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
  </svg>
);

const BrainIcon = () => (
  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
  </svg>
);

const SearchEngineIcon = () => (
  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
  </svg>
);

const HeadsetIcon = () => (
  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
    <path d="M7 8a3 3 0 100-6 3 3 0 000 6zm7.5-1h-2.71a3.99 3.99 0 01-5.58 0H3.5A2.5 2.5 0 001 9.5v2a2.5 2.5 0 002.5 2.5h.293A6.963 6.963 0 007 16v-1a1 1 0 011-1h4a1 1 0 011 1v1a6.963 6.963 0 003.207-2h.293A2.5 2.5 0 0019 11.5v-2A2.5 2.5 0 0016.5 7z" />
  </svg>
);

const ShieldIcon = () => (
  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

interface Feature {
  icon: React.ComponentType;
  title: string;
  description: string;
  gradient: string;
}

export default function WhyChooseServices() {
  const features: Feature[] = [
    {
      icon: AwardIcon,
      title: '10+ Years Expertise',
      description: 'Proven track record delivering exceptional digital solutions across UAE',
      gradient: 'from-amber-500 to-orange-500',
    },
    {
      icon: RocketIcon,
      title: 'Dubai-level Quality',
      description: 'World-class standards that match the luxury and excellence of Dubai',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: BrainIcon,
      title: 'AI-powered Enhancements',
      description: 'Cutting-edge AI integration for smarter, more efficient solutions',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: SearchEngineIcon,
      title: 'SEO-first Development',
      description: 'Built for search engines from the ground up to maximize visibility',
      gradient: 'from-green-500 to-teal-500',
    },
    {
      icon: HeadsetIcon,
      title: '24/7 UAE Support',
      description: 'Local team available around the clock to assist you anytime',
      gradient: 'from-indigo-500 to-purple-500',
    },
    {
      icon: ShieldIcon,
      title: 'Money-back Guarantee',
      description: '100% satisfaction guaranteed or your investment returned',
      gradient: 'from-red-500 to-pink-500',
    },
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-br from-gray-50 via-white to-primary-50">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-20 right-10 w-72 h-72 bg-primary-200/30 rounded-full mix-blend-multiply filter blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-72 h-72 bg-accent-200/30 rounded-full mix-blend-multiply filter blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2.5 }}
        />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section title */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-4"
          >
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 font-semibold text-sm">
              ✨ Premium Services
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
          >
            Why Choose{' '}
            <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
              Our Services
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Experience the difference of working with Dubai's premier digital solutions provider
          </motion.p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const Icon = feature.icon;

  return (
    <motion.div
      className="group relative"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: 'easeOut' }}
      whileHover={{ y: -8 }}
    >
      <div className="relative h-full p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-lg hover:shadow-2xl transition-all duration-500">
        {/* Gradient overlay on hover */}
        <div
          className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
          style={{
            background: `linear-gradient(135deg, ${feature.gradient.replace('from-', '').replace(' to-', ', ')})`,
            filter: 'blur(30px)',
            transform: 'scale(0.95)',
          }}
        />

        {/* Icon with pulse animation */}
        <motion.div
          className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-lg`}
          whileHover={{ scale: 1.1, rotate: 5 }}
          animate={{ y: [-2, 2, -2] }}
          transition={{ y: { duration: 3, repeat: Infinity, ease: 'easeInOut' } }}
        >
          <div className="text-white w-8 h-8">
            <Icon />
          </div>

          {/* Glow effect */}
          <div
            className="absolute inset-0 rounded-2xl opacity-50 group-hover:opacity-80 transition-opacity duration-500"
            style={{
              background: `linear-gradient(135deg, ${feature.gradient.replace('from-', '').replace(' to-', ', ')})`,
              filter: 'blur(12px)',
              transform: 'scale(1.2)',
            }}
          />
        </motion.div>

        {/* Content */}
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-950 transition-colors">
          {feature.title}
        </h3>

        <p className="text-gray-600 leading-relaxed">
          {feature.description}
        </p>

        {/* Decorative corner accent */}
        <div
          className={`absolute top-4 right-4 w-20 h-20 bg-gradient-to-br ${feature.gradient} opacity-5 rounded-full group-hover:opacity-10 transition-opacity duration-500`}
        />
      </div>
    </motion.div>
  );
}
