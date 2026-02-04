# 🎬 Animation Implementation Examples

Complete, copy-paste examples for implementing animations across the Ready2UP website.

## Table of Contents

1. [Hero Section Entrance](#hero-section-entrance)
2. [Header Scroll Compact](#header-scroll-compact)
3. [Feature Cards Grid](#feature-cards-grid)
4. [Pricing Toggle & Cards](#pricing-toggle--cards)
5. [FAQ Accordion](#faq-accordion)
6. [Contact Form with Validation](#contact-form-with-validation)
7. [Language Switcher RTL](#language-switcher-rtl)
8. [Stats Counter](#stats-counter)
9. [Floating Hero Illustration](#floating-hero-illustration)
10. [Service Cards with Parallax](#service-cards-with-parallax)

---

## Hero Section Entrance

Staggered headline reveal + floating illustration + CTA buttons.

```tsx
'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { CTAButton } from '@/components/animation';
import { gsap } from '@/lib/gsapUtils';
import { useReducedMotion } from '@/hooks';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!heroRef.current || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Animate headline lines with stagger
      gsap.from('.hero-line', {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: 'power3.out',
        delay: 0.2,
      });

      // Animate subtext
      gsap.from('.hero-subtext', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        delay: 0.6,
      });

      // Animate CTAs
      gsap.from('.hero-cta', {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.5,
        delay: 0.9,
      });

      // Floating illustration loop
      gsap.to('.hero-illustration', {
        y: -12,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        duration: 3,
      });
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section ref={heroRef} className="hero-section min-h-screen flex items-center">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 overflow-hidden">
              <div className="hero-line">Professional Websites</div>
              <div className="hero-line">Starting at</div>
              <div className="hero-line bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                999 AED
              </div>
            </h1>

            <p className="hero-subtext text-xl text-gray-600 mb-8">
              Launch your business online with a premium website designed and
              developed for UAE businesses.
            </p>

            <div className="flex flex-wrap gap-4">
              <CTAButton variant="primary" size="lg" className="hero-cta">
                Get Your Website
              </CTAButton>

              <CTAButton
                variant="outline"
                size="lg"
                showArrow={false}
                className="hero-cta"
              >
                View Pricing
              </CTAButton>
            </div>
          </div>

          {/* Illustration */}
          <div className="hero-illustration">
            {/* Your illustration/image here */}
            <div className="w-full aspect-square bg-gradient-to-br from-primary-100 to-accent-100 rounded-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

## Header Scroll Compact

Header that compacts on scroll with backdrop blur.

```tsx
'use client';

import { motion } from 'framer-motion';
import { useScrollTrigger, useReducedMotion } from '@/hooks';
import Link from 'next/link';

export default function Header() {
  const { isScrolled } = useScrollTrigger({ threshold: 40 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-2' : 'py-4'
      }`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: prefersReducedMotion ? 0.01 : 0.6 }}
    >
      <div className="container mx-auto px-4">
        <motion.div
          className={`rounded-2xl transition-all duration-300 ${
            isScrolled
              ? 'bg-white/96 backdrop-blur-xl shadow-premium'
              : 'bg-white/10 backdrop-blur-md'
          }`}
          animate={{
            scale: isScrolled ? 1 : 1.02,
          }}
          transition={{ duration: 0.3 }}
        >
          <div className={`flex items-center justify-between px-6 ${
            isScrolled ? 'h-16' : 'h-20'
          } transition-all`}>
            {/* Logo */}
            <Link href="/" className="font-bold text-xl">
              Ready2UP
            </Link>

            {/* Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/services" className="hover:text-primary-600 transition">
                Services
              </Link>
              <Link href="/pricing" className="hover:text-primary-600 transition">
                Pricing
              </Link>
              <Link href="/contact" className="hover:text-primary-600 transition">
                Contact
              </Link>
            </nav>

            {/* CTA */}
            <motion.button
              className="px-6 py-2 rounded-full bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold"
              whileHover={!prefersReducedMotion ? { scale: 1.05, y: -2 } : {}}
              whileTap={!prefersReducedMotion ? { scale: 0.98 } : {}}
            >
              Get Started
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
}
```

---

## Feature Cards Grid

Cards that fade in with stagger on scroll.

```tsx
'use client';

import { useEffect } from 'react';
import { FeatureCard } from '@/components/animation';
import { batchScrollTrigger } from '@/lib/gsapUtils';

export default function Features() {
  useEffect(() => {
    batchScrollTrigger('.feature-card', {
      batchMax: 3,
      start: 'top 80%',
      once: true,
    });
  }, []);

  const features = [
    {
      icon: '🚀',
      title: 'Fast Performance',
      description: 'Lightning-fast websites optimized for speed and SEO',
    },
    {
      icon: '📱',
      title: 'Mobile Responsive',
      description: 'Perfect experience on all devices and screen sizes',
    },
    {
      icon: '🎨',
      title: 'Modern Design',
      description: 'Beautiful, professional designs that convert visitors',
    },
    {
      icon: '🔒',
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security and 99.9% uptime',
    },
    {
      icon: '⚡',
      title: 'Quick Delivery',
      description: 'Get your website live in just 7-10 business days',
    },
    {
      icon: '💬',
      title: '24/7 Support',
      description: 'Always here to help with any questions or issues',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Why Choose Ready2UP</h2>
          <p className="text-xl text-gray-600">
            Everything you need to succeed online
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <FeatureCard
                icon={<span className="text-3xl">{feature.icon}</span>}
                title={feature.title}
                description={feature.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

---

## Pricing Toggle & Cards

Animated pricing toggle with number transitions.

```tsx
'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { PricingCard } from '@/components/animation';
import { animateNumber } from '@/lib/gsapUtils';
import { useReducedMotion } from '@/hooks';

export default function Pricing() {
  const [period, setPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const prefersReducedMotion = useReducedMotion();

  const handleToggle = (newPeriod: 'monthly' | 'yearly') => {
    setPeriod(newPeriod);

    // Animate price numbers (optional, for existing prices on page)
    document.querySelectorAll('.price-number').forEach((el) => {
      const from = parseInt(el.textContent || '0');
      const to = newPeriod === 'yearly' ? from * 10 : from / 10;

      animateNumber(el, {
        from,
        to,
        duration: 0.6,
        formatter: (val) => Math.round(val).toString(),
      });
    });
  };

  const plans = [
    {
      plan: 'Starter',
      price: period === 'monthly' ? 999 : 9990,
      features: [
        '5 Page Website',
        'Mobile Responsive',
        'Basic SEO',
        'Contact Form',
        '30 Days Support',
      ],
    },
    {
      plan: 'Professional',
      price: period === 'monthly' ? 1999 : 19990,
      features: [
        '10 Page Website',
        'Advanced SEO',
        'Blog Section',
        'Social Media Integration',
        '90 Days Support',
      ],
      highlighted: true,
    },
    {
      plan: 'Enterprise',
      price: period === 'monthly' ? 3999 : 39990,
      features: [
        'Unlimited Pages',
        'E-commerce Ready',
        'Advanced Analytics',
        'Custom Features',
        'Priority Support',
      ],
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">
          Simple, Transparent Pricing
        </h2>

        {/* Toggle */}
        <div className="flex justify-center mb-16">
          <div className="relative bg-gray-100 rounded-full p-1 inline-flex">
            <motion.div
              className="absolute top-1 bottom-1 bg-white rounded-full shadow-md"
              animate={{
                left: period === 'monthly' ? 4 : '50%',
                right: period === 'yearly' ? 4 : '50%',
              }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30,
              }}
            />

            <button
              onClick={() => handleToggle('monthly')}
              className={`relative z-10 px-8 py-3 rounded-full font-semibold transition-colors ${
                period === 'monthly'
                  ? 'text-primary-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => handleToggle('yearly')}
              className={`relative z-10 px-8 py-3 rounded-full font-semibold transition-colors ${
                period === 'yearly'
                  ? 'text-primary-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Yearly
              <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <PricingCard
              key={plan.plan}
              {...plan}
              period={period === 'monthly' ? '/month' : '/year'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
```

---

## FAQ Accordion

Smooth expanding accordion for FAQs.

```tsx
'use client';

import { SimpleFAQAccordion } from '@/components/animation';
import { FadeInView } from '@/components/animation';

export default function FAQ() {
  const faqs = [
    {
      question: 'What is included in the website package?',
      answer:
        'Our packages include professional design, development, mobile responsiveness, basic SEO optimization, contact forms, and 30 days of support. Additional features can be added as needed.',
    },
    {
      question: 'How long does it take to build a website?',
      answer:
        'Typically, a website takes 7-10 business days from project start to launch. This timeline may vary based on content availability and revisions.',
    },
    {
      question: 'Do you provide website hosting?',
      answer:
        'Yes, we offer reliable hosting solutions optimized for performance and security. Hosting is available as an add-on service.',
    },
    {
      question: 'Can I update the website content myself?',
      answer:
        'Absolutely! We build websites with user-friendly content management systems (CMS) that allow you to easily update text, images, and other content.',
    },
    {
      question: 'Do you offer support after the website is launched?',
      answer:
        'Yes, all packages include 30 days of post-launch support. Extended support and maintenance plans are also available.',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <FadeInView>
          <h2 className="text-4xl font-bold text-center mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Got questions? We've got answers
          </p>
        </FadeInView>

        <FadeInView delay={0.2}>
          <SimpleFAQAccordion faqs={faqs} />
        </FadeInView>
      </div>
    </section>
  );
}
```

---

## Contact Form with Validation

Form with animated inputs and validation states.

```tsx
'use client';

import { useState } from 'react';
import { AnimatedInput, AnimatedTextarea, AnimatedButton } from '@/components/animation';
import { motion } from 'framer-motion';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setSuccess(true);

    // Reset form
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', message: '' });
      setSuccess(false);
    }, 3000);
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 max-w-2xl">
        <h2 className="text-4xl font-bold text-center mb-12">Get In Touch</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <AnimatedInput
            label="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            error={errors.name}
            floatingLabel
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            }
          />

          <AnimatedInput
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            error={errors.email}
            floatingLabel
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            }
          />

          <AnimatedInput
            label="Phone Number (Optional)"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            floatingLabel
          />

          <AnimatedTextarea
            label="Your Message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            error={errors.message}
            floatingLabel
            rows={5}
          />

          <AnimatedButton
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            disabled={success}
          >
            {success ? (
              <>
                <motion.svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </motion.svg>
                Message Sent!
              </>
            ) : (
              'Send Message'
            )}
          </AnimatedButton>
        </form>
      </div>
    </section>
  );
}
```

---

## Language Switcher RTL

Language toggle with smooth RTL transition.

```tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks';

export default function LanguageSwitcher() {
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleLanguageSwitch = async (newLang: 'en' | 'ar') => {
    if (language === newLang || isTransitioning) return;

    setIsTransitioning(true);

    // Set transitioning state on html
    document.documentElement.setAttribute('data-lang', 'switching');

    // Fade out
    await new Promise((resolve) => setTimeout(resolve, 150));

    // Switch language and direction
    document.documentElement.setAttribute('dir', newLang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', newLang);
    setLanguage(newLang);

    // Fade back in
    await new Promise((resolve) => setTimeout(resolve, 100));

    document.documentElement.removeAttribute('data-lang');
    setIsTransitioning(false);
  };

  return (
    <div className="relative inline-flex bg-gray-100 rounded-full p-1">
      {/* Slider */}
      <motion.div
        className="absolute top-1 bottom-1 w-12 bg-white rounded-full shadow-md"
        animate={{
          left: language === 'en' ? 4 : 'calc(100% - 52px)',
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 30,
        }}
      />

      {/* EN Button */}
      <button
        onClick={() => handleLanguageSwitch('en')}
        className={`relative z-10 w-12 h-10 rounded-full font-semibold transition-colors ${
          language === 'en'
            ? 'text-primary-600'
            : 'text-gray-600 hover:text-gray-900'
        }`}
        disabled={isTransitioning}
      >
        EN
      </button>

      {/* AR Button */}
      <button
        onClick={() => handleLanguageSwitch('ar')}
        className={`relative z-10 w-12 h-10 rounded-full font-semibold transition-colors ${
          language === 'ar'
            ? 'text-primary-600'
            : 'text-gray-600 hover:text-gray-900'
        }`}
        disabled={isTransitioning}
      >
        AR
      </button>
    </div>
  );
}
```

---

## Stats Counter

Animated number counters for statistics.

```tsx
'use client';

import { useEffect, useRef } from 'react';
import { animateNumber } from '@/lib/gsapUtils';
import { useIntersection } from '@/hooks';

export default function Stats() {
  const [ref, isIntersecting] = useIntersection({ threshold: 0.3, triggerOnce: true });
  const hasAnimated = useRef(false);

  const stats = [
    { value: 500, suffix: '+', label: 'Websites Delivered' },
    { value: 98, suffix: '%', label: 'Client Satisfaction' },
    { value: 24, suffix: '/7', label: 'Support Available' },
    { value: 10, suffix: ' Days', label: 'Average Delivery' },
  ];

  useEffect(() => {
    if (!isIntersecting || hasAnimated.current) return;

    hasAnimated.current = true;

    stats.forEach((stat, index) => {
      const element = document.getElementById(`stat-${index}`);
      if (element) {
        animateNumber(element, {
          from: 0,
          to: stat.value,
          duration: 2,
          formatter: (val) => Math.round(val) + (stat.suffix || ''),
        });
      }
    });
  }, [isIntersecting]);

  return (
    <section ref={ref} className="py-20 bg-gradient-to-r from-primary-600 to-accent-600">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {stats.map((stat, index) => (
            <div key={index}>
              <div
                id={`stat-${index}`}
                className="text-5xl font-bold mb-2"
              >
                0{stat.suffix}
              </div>
              <div className="text-white/80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

---

## Floating Hero Illustration

Continuous floating animation for hero visuals.

```tsx
'use client';

import { useEffect, useRef } from 'react';
import { floatAnimation } from '@/lib/gsapUtils';

export default function HeroIllustration() {
  const illustrationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!illustrationRef.current) return;

    const animation = floatAnimation(illustrationRef.current, {
      y: -15,
      duration: 4,
    });

    return () => {
      animation.kill();
    };
  }, []);

  return (
    <div ref={illustrationRef} className="relative">
      <img
        src="/hero-illustration.png"
        alt="Hero illustration"
        className="w-full"
      />

      {/* Glow effect */}
      <div className="absolute -inset-4 bg-gradient-to-r from-primary-400/20 to-accent-400/20 blur-3xl -z-10 animate-pulse-slow" />
    </div>
  );
}
```

---

## Service Cards with Parallax

Cards with subtle parallax scrolling effect.

```tsx
'use client';

import { useEffect } from 'react';
import { AnimatedCard } from '@/components/animation';
import { parallax } from '@/lib/gsapUtils';

export default function Services() {
  useEffect(() => {
    // Apply parallax to cards
    document.querySelectorAll('.service-card').forEach((card, index) => {
      parallax(card, {
        yPercent: -10 * (index % 2 === 0 ? 1 : -1), // Alternate directions
      });
    });
  }, []);

  const services = [
    {
      title: 'Web Design',
      description: 'Beautiful, modern designs that captivate your audience',
      icon: '🎨',
    },
    {
      title: 'Development',
      description: 'Clean, efficient code built with modern technologies',
      icon: '💻',
    },
    {
      title: 'SEO Optimization',
      description: 'Rank higher on Google and attract more customers',
      icon: '🚀',
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <AnimatedCard
              key={index}
              className="service-card"
              hoverEffect="lift"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
```

---

## Best Practices

1. **Always cleanup** GSAP animations in `useEffect` return
2. **Check `useReducedMotion`** for all decorative animations
3. **Use `triggerOnce`** for entrance animations to improve performance
4. **Batch animations** with `batchScrollTrigger` for multiple elements
5. **Test RTL** mode to ensure animations flip correctly
6. **Debounce scroll** handlers to avoid jank
7. **Use hardware acceleration** for smooth 60fps animations

---

For more details, see:
- Main documentation: `docs/ANIMATION_SYSTEM.md`
- QA checklist: `docs/ANIMATION_QA_CHECKLIST.md`
