import Link from 'next/link';
import { Button } from '@/components/ui';

export const metadata = {
  title: 'Page introuvable',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center bg-white dark:bg-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">404 - Page introuvable</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
          Oups - la page que vous cherchez n&apos;existe pas ou a été déplacée.
        </p>

        <div className="flex justify-center gap-3 mb-8">
          <Link href="/">
            <Button size="md" className="bg-primary text-white">Portfolio</Button>
          </Link>
        </div>

        <nav aria-label="Liens rapides" className="text-sm text-gray-600 dark:text-gray-400">
          <p className="mb-2">Découvrir :</p>
          <ul className="flex flex-wrap justify-center gap-4">
            <li><Link href="/about" className="hover:underline">OchoKOM</Link></li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
