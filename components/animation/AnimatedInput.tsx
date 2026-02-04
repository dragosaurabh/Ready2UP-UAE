'use client';

/**
 * AnimatedInput Component
 *
 * Form input with micro-interactions:
 * - Focus ring with glow
 * - Floating label animation
 * - Error shake animation
 * - Success checkmark
 */

import { motion, AnimatePresence } from 'framer-motion';
import { useState, forwardRef, InputHTMLAttributes } from 'react';
import { useReducedMotion } from '@/hooks';

interface AnimatedInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  success?: boolean;
  floatingLabel?: boolean;
  icon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export const AnimatedInput = forwardRef<HTMLInputElement, AnimatedInputProps>(
  function AnimatedInput(
    {
      label,
      error,
      success = false,
      floatingLabel = true,
      icon,
      size = 'md',
      className = '',
      id,
      ...props
    },
    ref
  ) {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(false);
    const prefersReducedMotion = useReducedMotion();

    const inputId = id || `input-${label?.replace(/\s+/g, '-').toLowerCase()}`;

    const sizeClasses = {
      sm: 'h-10 text-sm px-3',
      md: 'h-12 text-base px-4',
      lg: 'h-14 text-lg px-5',
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setHasValue(e.target.value.length > 0);
      if (props.onChange) {
        props.onChange(e);
      }
    };

    return (
      <div className={`relative ${className}`}>
        {/* Input Container */}
        <motion.div
          className="relative"
          animate={
            error && !prefersReducedMotion
              ? {
                  x: [0, -4, 4, -4, 4, 0],
                  transition: { duration: 0.4 },
                }
              : {}
          }
        >
          {/* Icon */}
          {icon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              {icon}
            </div>
          )}

          {/* Input Field */}
          <input
            ref={ref}
            id={inputId}
            className={`
              w-full ${sizeClasses[size]} ${icon ? 'pl-12' : ''}
              rounded-xl border-2 transition-all duration-200
              bg-white text-gray-900
              placeholder-gray-400
              focus:outline-none
              ${
                error
                  ? 'border-red-500 focus:border-red-600 focus:ring-4 focus:ring-red-100'
                  : success
                  ? 'border-green-500 focus:border-green-600 focus:ring-4 focus:ring-green-100'
                  : 'border-gray-300 focus:border-primary-600 focus:ring-4 focus:ring-primary-100'
              }
              disabled:bg-gray-100 disabled:cursor-not-allowed
            `}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChange={handleChange}
            {...props}
          />

          {/* Floating Label */}
          {label && floatingLabel && (
            <motion.label
              htmlFor={inputId}
              className={`
                absolute left-4 pointer-events-none transition-all duration-200
                ${
                  error
                    ? 'text-red-600'
                    : success
                    ? 'text-green-600'
                    : isFocused
                    ? 'text-primary-600'
                    : 'text-gray-500'
                }
              `}
              animate={
                isFocused || hasValue
                  ? {
                      y: -32,
                      scale: 0.85,
                      x: -4,
                    }
                  : {
                      y: size === 'sm' ? -20 : size === 'lg' ? -28 : -24,
                      scale: 1,
                      x: icon ? 32 : 0,
                    }
              }
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.18,
                ease: [0.22, 0.9, 0.26, 1],
              }}
            >
              <span className="bg-white px-2 font-medium">{label}</span>
            </motion.label>
          )}

          {/* Non-floating label */}
          {label && !floatingLabel && (
            <label
              htmlFor={inputId}
              className={`block mb-2 font-medium ${
                error
                  ? 'text-red-600'
                  : success
                  ? 'text-green-600'
                  : 'text-gray-700'
              }`}
            >
              {label}
            </label>
          )}

          {/* Success Checkmark */}
          <AnimatePresence>
            {success && (
              <motion.div
                className="absolute right-4 top-1/2 -translate-y-1/2"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 180 }}
                transition={{ duration: 0.3, ease: 'backOut' }}
              >
                <svg
                  className="w-5 h-5 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.p
              className="mt-2 text-sm text-red-600 flex items-center gap-1"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

/**
 * AnimatedTextarea Component
 */
interface AnimatedTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  floatingLabel?: boolean;
}

export const AnimatedTextarea = forwardRef<HTMLTextAreaElement, AnimatedTextareaProps>(
  function AnimatedTextarea(
    {
      label,
      error,
      floatingLabel = true,
      className = '',
      id,
      ...props
    },
    ref
  ) {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(false);
    const prefersReducedMotion = useReducedMotion();

    const inputId = id || `textarea-${label?.replace(/\s+/g, '-').toLowerCase()}`;

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setHasValue(e.target.value.length > 0);
      if (props.onChange) {
        props.onChange(e);
      }
    };

    return (
      <div className={`relative ${className}`}>
        <motion.div
          className="relative"
          animate={
            error && !prefersReducedMotion
              ? {
                  x: [0, -4, 4, -4, 4, 0],
                  transition: { duration: 0.4 },
                }
              : {}
          }
        >
          <textarea
            ref={ref}
            id={inputId}
            className={`
              w-full min-h-[120px] px-4 py-3
              rounded-xl border-2 transition-all duration-200
              bg-white text-gray-900
              placeholder-gray-400
              focus:outline-none
              ${
                error
                  ? 'border-red-500 focus:border-red-600 focus:ring-4 focus:ring-red-100'
                  : 'border-gray-300 focus:border-primary-600 focus:ring-4 focus:ring-primary-100'
              }
              disabled:bg-gray-100 disabled:cursor-not-allowed
              resize-y
            `}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChange={handleChange}
            {...props}
          />

          {label && floatingLabel && (
            <motion.label
              htmlFor={inputId}
              className={`
                absolute left-4 top-3 pointer-events-none transition-all duration-200
                ${
                  error
                    ? 'text-red-600'
                    : isFocused
                    ? 'text-primary-600'
                    : 'text-gray-500'
                }
              `}
              animate={
                isFocused || hasValue
                  ? { y: -32, scale: 0.85, x: -4 }
                  : { y: 0, scale: 1, x: 0 }
              }
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.18,
                ease: [0.22, 0.9, 0.26, 1],
              }}
            >
              <span className="bg-white px-2 font-medium">{label}</span>
            </motion.label>
          )}
        </motion.div>

        <AnimatePresence>
          {error && (
            <motion.p
              className="mt-2 text-sm text-red-600 flex items-center gap-1"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  }
);
