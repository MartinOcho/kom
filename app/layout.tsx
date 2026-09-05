import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './layout.css';
import '../styles/globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://ochokom.com'),
  title: {
    default: 'Martin Ocho | Développeur web freelance & solutions numériques',
    template: '%s | Martin Ocho',
  },
  description: 'Développeur web freelance spécialisé dans les sites, applications et interfaces web fiables, utiles et conçus pour des projets concrets.',
  keywords: ['Martin Ocho', 'développeur web freelance', 'développement web', 'applications web', 'design UX/UI', 'OchoKOM', 'freelance', 'site vitrine', 'application web'],
  authors: [{ name: 'Martin Ocho' }],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://ochokom.com',
    title: 'Martin Ocho | Développeur indépendant & solutions web',
    description: 'Développeur indépendant spécialisé dans les applications web, la conception d’interfaces et la transformation digitale de projets concrets.',
    siteName: 'OchoKOM',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Martin Ocho | Développeur indépendant & solutions web',
    description: 'Développeur indépendant spécialisé dans les applications web, la conception d’interfaces et la transformation digitale de projets concrets.',
  },
};

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={`${inter.className} overflow-x-hidden`}>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 bg-white dark:bg-gray-900 px-3 py-2 rounded">
          Aller au contenu
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
