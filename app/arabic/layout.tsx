import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ready2UP - حلول ويب متميزة للشركات في الإمارات',
  description: 'تصميم مواقع احترافي، تطوير، خدمات SEO، وأتمتة بالذكاء الاصطناعي للشركات في الإمارات. ابتداءً من 999 درهم فقط.',
  keywords: 'تصميم مواقع الإمارات, تطوير ويب دبي, خدمات SEO, أتمتة AI, Ready2UP',
};

export default function ArabicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
