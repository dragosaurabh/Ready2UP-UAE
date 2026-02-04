'use client';

/**
 * LottiePlayer Component
 *
 * Wrapper for lottie-web with proper controls and reduced motion support
 * Loads Lottie animations from JSON files
 */

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks';

interface LottiePlayerProps {
  animationData: any; // Lottie JSON data
  loop?: boolean;
  autoplay?: boolean;
  playOnIntersection?: boolean; // Play when element enters viewport
  speed?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function LottiePlayer({
  animationData,
  loop = true,
  autoplay = true,
  playOnIntersection = true,
  speed = 1,
  className = '',
  style = {},
}: LottiePlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<any>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Set up intersection observer
  useEffect(() => {
    const element = containerRef.current;
    if (!element || !playOnIntersection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [playOnIntersection]);

  useEffect(() => {
    if (!containerRef.current || !animationData) return;

    // Dynamic import to reduce bundle size
    import('lottie-web').then((lottie) => {
      if (!containerRef.current) return;

      // Load animation
      animationRef.current = lottie.default.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop: prefersReducedMotion ? false : loop,
        autoplay: prefersReducedMotion ? false : (playOnIntersection ? false : autoplay),
        animationData,
      });

      // Set speed
      if (animationRef.current) {
        animationRef.current.setSpeed(prefersReducedMotion ? 0 : speed);
      }

      setIsLoaded(true);
    });

    return () => {
      if (animationRef.current) {
        animationRef.current.destroy();
      }
    };
  }, [animationData, loop, autoplay, speed, prefersReducedMotion, playOnIntersection]);

  // Handle intersection-based playback
  useEffect(() => {
    if (!animationRef.current || !isLoaded || !playOnIntersection || prefersReducedMotion) return;

    if (isIntersecting) {
      animationRef.current.play();
    } else {
      animationRef.current.pause();
    }
  }, [isIntersecting, isLoaded, playOnIntersection, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={style}
      aria-label="Animation"
    />
  );
}

/**
 * LottieIcon Component
 *
 * Small Lottie animation for icons with hover trigger
 */
interface LottieIconProps {
  animationData: any;
  size?: number;
  playOnHover?: boolean;
  className?: string;
}

export function LottieIcon({
  animationData,
  size = 64,
  playOnHover = true,
  className = '',
}: LottieIconProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<any>(null);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!containerRef.current || !animationData) return;

    import('lottie-web').then((lottie) => {
      if (!containerRef.current) return;

      animationRef.current = lottie.default.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop: false,
        autoplay: false,
        animationData,
      });
    });

    return () => {
      if (animationRef.current) {
        animationRef.current.destroy();
      }
    };
  }, [animationData]);

  useEffect(() => {
    if (!animationRef.current || prefersReducedMotion) return;

    if (isHovered && playOnHover) {
      animationRef.current.goToAndPlay(0);
    }
  }, [isHovered, playOnHover, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className={`inline-block ${className}`}
      style={{ width: size, height: size }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="Animated icon"
    />
  );
}

/**
 * LottieBackground Component
 *
 * Lottie animation for background/hero sections
 * Includes scroll-based control
 */
interface LottieBackgroundProps {
  animationData: any;
  scrollSync?: boolean; // Sync animation progress with scroll
  className?: string;
}

export function LottieBackground({
  animationData,
  scrollSync = false,
  className = '',
}: LottieBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<any>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!containerRef.current || !animationData) return;

    import('lottie-web').then((lottie) => {
      if (!containerRef.current) return;

      animationRef.current = lottie.default.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop: !scrollSync,
        autoplay: !scrollSync && !prefersReducedMotion,
        animationData,
      });
    });

    return () => {
      if (animationRef.current) {
        animationRef.current.destroy();
      }
    };
  }, [animationData, scrollSync, prefersReducedMotion]);

  // Scroll-sync effect
  useEffect(() => {
    if (!scrollSync || !animationRef.current || prefersReducedMotion) return;

    const handleScroll = () => {
      if (!animationRef.current) return;

      const scrollPercent =
        window.scrollY /
        (document.documentElement.scrollHeight - window.innerHeight);

      const frame =
        scrollPercent * (animationRef.current.totalFrames - 1);

      animationRef.current.goToAndStop(frame, true);
    };

    handleScroll(); // Initial position
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrollSync, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
}
