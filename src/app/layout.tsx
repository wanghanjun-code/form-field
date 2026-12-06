import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { isDemoCatalog } from '@/lib/catalog';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Form & Field — Thoughtful tech. Your signature.',
    template: '%s | Form & Field',
  },
  description:
    'Explore custom NFC desktop stands, magnetic desk accessories and branded everyday tech. Preview your logo and request a tailored bulk quote.',
  robots: isDemoCatalog ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    title: 'Form & Field',
    description: 'Small objects. Lasting connections.',
    type: 'website',
    locale: 'en_US',
  },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <NextIntlClientProvider>
          <Header />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
