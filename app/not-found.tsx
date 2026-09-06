import Link from 'next/link';
import { Button } from '@/components/ui';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center bg-white dark:bg-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">404 - Page introuvable</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
          Oups - la page que vous cherchez n'existe pas ou a été déplacée.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3 mb-8">
          <Link href="/">
            <Button size="md" className="bg-primary text-white">Accueil</Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" size="md">Contact</Button>
          </Link>
          <Link href="/features">
            <Button variant="ghost" size="md">Services</Button>
          </Link>
        </div>

        <nav aria-label="Liens rapides" className="text-sm text-gray-600 dark:text-gray-400">
          <p className="mb-2">Accéder directement :</p>
          <ul className="flex flex-wrap justify-center gap-4">
            <li><Link href="/about" className="hover:underline">À propos</Link></li>
            <li><Link href="/features" className="hover:underline">Services</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
