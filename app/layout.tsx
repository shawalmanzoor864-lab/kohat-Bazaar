import type { Metadata } from 'next';
import { Bricolage_Grotesque, JetBrains_Mono, Public_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { StoreProvider } from '../src/context/StoreContext.tsx';
import { AppShell } from '../src/components/AppShell.tsx';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-bricolage',
});

const publicSans = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-public-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
});

export const metadata: Metadata = {
  title: 'EasyBazaar — Simple Local Item Requests & Nearby Shop Matching',
  description:
    'Simple local item request and nearby shopkeeper matching platform with instant admin approval, WhatsApp channel sharing, and real-time order alerts.',
  openGraph: {
    title: 'EasyBazaar — Simple Local Item Requests & Nearby Shop Matching',
    description:
      'Simple local item request and nearby shopkeeper matching platform with instant admin approval, WhatsApp channel sharing, and real-time order alerts.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EasyBazaar — Simple Local Item Requests & Nearby Shop Matching',
    description:
      'Simple local item request and nearby shopkeeper matching platform with instant admin approval, WhatsApp channel sharing, and real-time order alerts.',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${publicSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#F7F6F2] text-stone-900 antialiased selection:bg-emerald-100 selection:text-emerald-950">
        <StoreProvider>
          <AppShell>{children}</AppShell>
        </StoreProvider>
      </body>
    </html>
  );
}
