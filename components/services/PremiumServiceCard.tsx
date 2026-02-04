'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface PremiumServiceCardProps {
  icon: React.ComponentType;
  title: string;
  description: string;
  gradient: string;
  features?: string[];
  ctaText: string;
  ctaLink: string;
  delay?: number;
}

export default function PremiumServiceCard({
  icon: Icon,
  title,
  description,
  gradient,
  features,
  ctaText,
  ctaLink,
  delay = 0,
}: PremiumServiceCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative h-full group"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -5 }}
    >
      {/* Card container with glassmorphism */}
      <div
        className="relative h-full overflow-hidden rounded-3xl p-8 backdrop-blur-xl bg-white/90 border border-gray-200 shadow-premium hover:shadow-premium-lg transition-all duration-500"
      >
        {/* Gradient border glow */}
        <motion.div
          className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
          style={{
            background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
            filter: 'blur(20px)',
            transform: 'scale(1.05)',
          }}
          animate={isHovered ? { opacity: 0.3 } : { opacity: 0 }}
        />

        {/* Animated gradient background */}
        <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
        </div>

        {/* Icon container with animation */}
        <motion.div
          className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-6 shadow-lg`}
          animate={{
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{
            duration: 0.3,
            ease: 'easeInOut',
          }}
        >
          <div className="text-white w-10 h-10">
            <Icon />
          </div>

          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
              filter: 'blur(16px)',
              transform: 'scale(1.2)',
            }}
            animate={{ opacity: isHovered ? 0.6 : 0 }}
          />
        </motion.div>

        {/* Content */}
        <div className="relative z-10">
          <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-gray-950 transition-colors">
            {title}
          </h3>

          <p className="text-gray-700 text-base leading-relaxed mb-6">
            {description}
          </p>

          {/* Expandable features */}
          {features && features.length > 0 && (
            <motion.div
              initial={false}
              animate={{ height: isExpanded ? 'auto' : 0 }}
              className="overflow-hidden mb-6"
            >
              <ul className="space-y-2 text-sm text-gray-600">
                {features.map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isExpanded ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-2"
                  >
                    <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${gradient}`} />
                    {feature}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* CTA Button */}
          <motion.a
            href={ctaLink}
            className={`inline-flex items-center justify-center px-6 py-3 rounded-xl bg-gradient-to-r ${gradient} text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group/btn`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.6 }}
            />

            <span className="relative z-10">{ctaText}</span>

            <motion.span
              className="ml-2 relative z-10"
              animate={{ x: isHovered ? 5 : 0 }}
              transition={{ duration: 0.3 }}
            >
              →
            </motion.span>
          </motion.a>

          {/* Show more/less for features */}
          {features && features.length > 0 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-4 text-sm text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-1"
            >
              {isExpanded ? 'Show less' : 'Show more'}
              <motion.span
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                ↓
              </motion.span>
            </button>
          )}
        </div>

        {/* Floating particles */}
        {isHovered && (
          <>
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className={`absolute w-1 h-1 rounded-full bg-gradient-to-br ${gradient}`}
                initial={{
                  x: Math.random() * 100 + '%',
                  y: Math.random() * 100 + '%',
                  opacity: 0,
                }}
                animate={{
                  y: [null, Math.random() * -50 - 20],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </>
        )}
      </div>
    </motion.div>
  );
}
