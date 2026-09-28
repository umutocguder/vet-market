/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://vet-market.vercel.app'),
  title: 'VetClinic Studio — Yeni Nesil Veteriner Platformu',
  description: 'Veteriner klinikleri için akıllı web sitesi, randevu ve hasta vitrin platformu. 11hopem tarafından geliştirilmiştir.',
  keywords: ['veteriner kliniği', 'veteriner randevu sistemi', 'veteriner yazılımı', 'pet eczanesi', 'vet market', 'hayvan kliniği web sitesi'],
  authors: [{ name: '11hopem Software Ltd. Şti.', url: 'https://11hopem.com' }],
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
    url: 'https://vet-market.vercel.app',
    title: 'VetClinic Studio — Yeni Nesil Veteriner Platformu',
    description: 'Veteriner klinikleri için akıllı web sitesi, randevu ve hasta vitrin platformu.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'VetClinic Studio Logo' }],
    siteName: 'VetClinic Studio',
    locale: 'tr_TR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VetClinic Studio — Yeni Nesil Veteriner Platformu',
    description: 'Veteriner klinikleri için akıllı web sitesi, randevu ve hasta vitrin platformu.',
    images: ['/og-image.png'],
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
    name: 'VetClinic Studio',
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
      name: '11hopem Software Ltd. Şti.',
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

