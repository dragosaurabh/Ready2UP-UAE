import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ready2UP - Premium Web Solutions for UAE Businesses',
  description: 'Professional website design, development, SEO services, and AI automation for UAE businesses. Starting at just 999 AED.',
  keywords: 'website design UAE, web development Dubai, SEO services, AI automation, Ready2UP',
  authors: [{ name: 'Ready2UP' }],
  openGraph: {
    title: 'Ready2UP - Premium Web Solutions for UAE Businesses',
    description: 'Professional website design, development, SEO services, and AI automation for UAE businesses. Starting at just 999 AED.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {/*
          Note: Header is integrated within each page component for now
          to allow locale-specific configuration. In a full i18n setup,
          you could use a context provider here to manage global locale state.
        */}
        {children}
      </body>
    </html>
  );
}
