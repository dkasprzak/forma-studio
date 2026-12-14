import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { site } from '@/data/site';
import './globals.css';

const kurier = localFont({
  src: [
    {
      path: '../fonts/forma-kurier-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/forma-kurier-medium.woff2',
      weight: '500',
      style: 'normal',
    },
  ],
  variable: '--font-kurier',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'FORMA Studio. Architektura i wnętrza w Małopolsce',
    template: '%s | FORMA Studio',
  },
  description:
    'Projekt koncepcyjny pracowni architektonicznej. Domy, wnętrza, budynki usługowe i adaptacje w Małopolsce, na Podhalu i Orawie.',
};

export const viewport: Viewport = { themeColor: '#edefeb' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pl" className={kurier.variable}>
      <body>
        <a
          href="#tresc"
          className="fixed top-3 left-3 z-50 -translate-y-24 bg-ziemia px-5 py-3 text-mgla focus:translate-y-0"
        >
          Przejdź do treści
        </a>
        <SiteHeader />
        <main id="tresc" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
