'use client';

// Simplified provider - just renders children without smooth scroll library
// This keeps the component structure but removes external dependencies
export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
