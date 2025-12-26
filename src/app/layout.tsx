import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'PropFirmGo - Discover Prop Firm Discounts & Compare Top Firms',
  description:
    'Save 20-90% on prop firm evaluations. Compare profit splits, funding amounts, and platforms like MT5. Find the best proprietary trading firms for funded accounts.',
  keywords: [
    'prop firm',
    'proprietary trading',
    'funded account',
    'discount codes',
    'FTMO',
    'The5ers',
    'Topstep',
    'MT5',
    'trading',
  ],
  openGraph: {
    title: 'PropFirmGo - Discover Prop Firm Discounts & Compare Top Firms',
    description:
      'Save 20-90% on prop firm evaluations. Compare profit splits, funding amounts, and platforms.',
    type: 'website',
    locale: 'en_US',
    siteName: 'PropFirmGo',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PropFirmGo - Prop Firm Discounts & Comparisons',
    description: 'Save 20-90% on prop firm evaluations.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
