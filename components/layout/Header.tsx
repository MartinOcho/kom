'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { ExternalLink, Menu, X } from 'lucide-react';
import OchoKOMLogo from '@/components/ui/OchoKOMLogo';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const menu = mobileMenuRef.current;
    const firstLink = menu?.querySelector('a');
    (firstLink as HTMLElement | null)?.focus?.();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Esc') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isMenuOpen]);

  const navItems = [
    { href: '/', label: 'Accueil' },
    { href: '/about', label: 'À Propos' },
    { href: '/features', label: 'Services' },
    // Pricing page temporarily removed
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-dark border-b dark:border-gray-800 shadow-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center" aria-label="Accueil - OchoKOM">
            <OchoKOMLogo size={40} title="OchoKOM - Martin Ocho" className="color-primary" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8" role="navigation" aria-label="Navigation principale">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://ochoapp.ochokom.com/users/ocho_martin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors"
            >
              OchoApp
              <ExternalLink size={14} aria-hidden={true} />
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/contact"
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-opacity-95 transition-colors"
            >
              Commencer
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={(node) => {
              menuButtonRef.current = node;
            }}
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-controls="mobile-menu"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Fermer le menu mobile' : 'Ouvrir le menu mobile'}
          >
            {isMenuOpen ? <X size={24} aria-hidden={true} /> : <Menu size={24} aria-hidden={true} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div ref={mobileMenuRef} className="md:hidden pb-4 border-t" id="mobile-menu" aria-hidden={!isMenuOpen}>
            <nav className="flex flex-col space-y-2 pt-4" role="navigation" aria-label="Menu mobile">
              {navItems.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-900 rounded"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="https://ochoapp.ochokom.com/users/ocho_martin"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-900 rounded"
                onClick={() => setIsMenuOpen(false)}
              >
                OchoApp
                <ExternalLink size={14} aria-hidden={true} />
              </a>
              <Link
                href="/contact"
                className="px-4 py-2 bg-primary text-white rounded hover:bg-opacity-95 transition-colors text-sm font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Commencer
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

