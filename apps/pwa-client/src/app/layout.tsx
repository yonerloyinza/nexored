import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'NEXORED - Tu inventario en manos de toda la ciudad',
  description: 'Plataforma SaaS Multi-tenant y Red de Afiliados Locales para comerciantes, gestores, mensajeros y clientes.',
  keywords: ['SaaS', 'e-commerce', 'QR', 'delivery', 'marketplace', 'Cuba'],
  authors: [{ name: 'NEXORED' }],
  creator: 'NEXORED',
  publisher: 'NEXORED',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'es_CU',
    url: 'https://nexored.app',
    siteName: 'NEXORED',
    title: 'NEXORED - Tu inventario en manos de toda la ciudad',
    description: 'Conecta tu negocio con gestores y mensajeros. QR auditables, tracking en tiempo real, billeteras multi-divisa.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NEXORED Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NEXORED',
    description: 'Tu inventario en manos de toda la ciudad',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#16a34a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-gray-50">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}