'use client';

/**
 * AnimatedAccordion Component
 *
 * FAQ accordion with smooth height animations and chevron rotation
 * Uses Framer Motion for smooth expand/collapse
 */

import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useState } from 'react';
import { useReducedMotion } from '@/hooks';

interface AccordionItem {
  id: string;
  question: string;
  answer: string | React.ReactNode;
}

interface AnimatedAccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultOpen?: string[]; // Array of item IDs to open by default
  className?: string;
}

export function AnimatedAccordion({
  items,
  allowMultiple = false,
  defaultOpen = [],
  className = '',
}: AnimatedAccordionProps) {
  const [openItems, setOpenItems] = useState<Set<string>>(
    new Set(defaultOpen)
  );
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenItems((prev) => {
      const newSet = new Set(prev);

      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        if (!allowMultiple) {
          newSet.clear();
        }
        newSet.add(id);
      }

      return newSet;
    });
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          item={item}
          isOpen={openItems.has(item.id)}
          onToggle={() => toggleItem(item.id)}
          reducedMotion={prefersReducedMotion}
        />
      ))}
    </div>
  );
}

/**
 * AccordionItem Component
 */
interface AccordionItemProps {
  item: AccordionItem;
  isOpen: boolean;
  onToggle: () => void;
  reducedMotion: boolean;
}

function AccordionItem({
  item,
  isOpen,
  onToggle,
  reducedMotion,
}: AccordionItemProps) {
  const containerVariants: Variants = {
    closed: {
      borderColor: 'rgb(229, 231, 235)', // gray-200
    },
    open: {
      borderColor: 'rgb(99, 102, 241)', // primary-500
    },
  };

  return (
    <motion.div
      className="rounded-xl border-2 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow"
      variants={containerVariants}
      initial="closed"
      animate={isOpen ? 'open' : 'closed'}
      transition={{ duration: reducedMotion ? 0.01 : 0.2 }}
    >
      {/* Question Button */}
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-gray-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-inset"
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${item.id}`}
      >
        <span className="font-semibold text-lg text-gray-900">
          {item.question}
        </span>

        {/* Chevron Icon */}
        <motion.svg
          className="w-6 h-6 text-primary-600 flex-shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{
            duration: reducedMotion ? 0.01 : 0.28,
            ease: [0.22, 0.9, 0.26, 1],
          }}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </motion.svg>
      </button>

      {/* Answer Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`accordion-content-${item.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: {
                duration: reducedMotion ? 0.01 : 0.28,
                ease: [0.22, 0.9, 0.26, 1],
              },
              opacity: {
                duration: reducedMotion ? 0.01 : 0.18,
                ease: 'easeInOut',
              },
            }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-4 pt-2 text-gray-600 leading-relaxed border-t border-gray-100">
              {typeof item.answer === 'string' ? (
                <p>{item.answer}</p>
              ) : (
                item.answer
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/**
 * SimpleFAQAccordion Component
 *
 * Simplified version with preset styling for FAQ sections
 */
interface FAQAccordionProps {
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  className?: string;
}

export function SimpleFAQAccordion({
  faqs,
  className = '',
}: FAQAccordionProps) {
  const items: AccordionItem[] = faqs.map((faq, index) => ({
    id: `faq-${index}`,
    question: faq.question,
    answer: faq.answer,
  }));

  return (
    <AnimatedAccordion
      items={items}
      allowMultiple={false}
      className={className}
    />
  );
}

/**
 * ControlledAccordion Component
 *
 * Externally controlled accordion for advanced use cases
 */
interface ControlledAccordionProps {
  items: AccordionItem[];
  openItems: Set<string>;
  onToggle: (id: string) => void;
  className?: string;
}

export function ControlledAccordion({
  items,
  openItems,
  onToggle,
  className = '',
}: ControlledAccordionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={`space-y-4 ${className}`}>
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          item={item}
          isOpen={openItems.has(item.id)}
          onToggle={() => onToggle(item.id)}
          reducedMotion={prefersReducedMotion}
        />
      ))}
    </div>
  );
}
