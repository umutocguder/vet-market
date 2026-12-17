/**
 * Created by 11Hopem
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://11hopem.com'),
  title: '11 Vet Market — Yeni Nesil Veteriner Platformu',
  description: 'Veteriner klinikleri için akıllı web sitesi, randevu ve B2B tedarik platformu. 11Hopem tarafından geliştirilmiştir.',
  keywords: ['11 vet market', 'veteriner kliniği', 'veteriner randevu sistemi', 'veteriner yazılımı', 'pet eczanesi', 'vet market', 'hayvan kliniği web sitesi'],
  authors: [{ name: '11Hopem', url: 'https://11hopem.com' }],
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon.svg',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://11hopem.com',
    title: '11 Vet Market — Yeni Nesil Veteriner Platformu',
    description: 'Veteriner klinikleri için akıllı web sitesi, randevu ve B2B tedarik platformu.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: '11 Vet Market Logo' }],
    siteName: '11 Vet Market',
    locale: 'tr_TR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '11 Vet Market — Yeni Nesil Veteriner Platformu',
    description: 'Veteriner klinikleri için akıllı web sitesi, randevu ve B2B tedarik platformu.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'gDRdDHSSNPNIurjTAFlvg4R4-66AzqbBPH0dDWSJ5xc',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: '11 Vet Market',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, iOS, Android',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'TRY',
    },
    description: 'Veteriner klinikleri için akıllı web sitesi, randevu ve hasta vitrin platformu.',
    publisher: {
      '@type': 'Organization',
      name: '11Hopem',
      url: 'https://11hopem.com',
    },
  };

  return (
    <html lang="tr">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 antialiased text-slate-900">
        {children}
      </body>
    </html>
  );
}

