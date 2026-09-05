import type { Metadata } from 'next';
import './layout.css';
import '../styles/globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Martin Ocho - Développeur Indépendant | OchoKOM',
  description: 'Martin Ocho, développeur indépendant. Je crée des applications innovantes, des plateformes web et des solutions technologiques à impact réel.',
  keywords: ['Martin Ocho', 'développeur indépendant', 'développement web', 'applications mobiles', 'design UX/UI', 'OchoKOM', 'freelance'],
  authors: [{ name: 'Martin Ocho' }],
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
    title: 'Martin Ocho - Développeur Indépendant | OchoKOM',
    description: 'Martin Ocho, développeur indépendant. Je crée des applications innovantes, des plateformes web et des solutions technologiques à impact réel.',
  },
};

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
      <body className="overflow-x-hidden">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
