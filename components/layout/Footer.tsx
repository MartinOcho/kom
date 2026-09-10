import Link from 'next/link';
import OchoKOMLogo from '@/components/ui/OchoKOMLogo';
import SocialLinks from '@/components/ui/SocialLinks';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="mb-4">
              <OchoKOMLogo size={36} className="mono text-blue-500" aria-hidden={true} />
            </div>
            <p className="text-gray-400 text-sm">
              Martin Ocho, développeur indépendant créant des solutions numériques innovantes, utiles et accessibles.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-white transition">Accueil</Link></li>
              <li><Link href="/about" className="hover:text-white transition">À Propos</Link></li>
              <li><Link href="/features" className="hover:text-white transition">Services</Link></li>
              {/* Pricing removed temporarily */}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Expertise</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/features" className="hover:text-white transition">Développement web</Link></li>
              <li><Link href="/features" className="hover:text-white transition">Applications</Link></li>
              <li><Link href="/features" className="hover:text-white transition">UX/UI</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">Accompagnement</Link></li>
            </ul>
          </div>

          {/* Social links */}
          <div>
            <h4 className="font-semibold mb-4">Réseaux</h4>
            <SocialLinks />
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <Mail size={16} aria-hidden={true} />
                <a href="mailto:martin@ochokom.com" className="hover:text-white transition">
                  martin@ochokom.com
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} aria-hidden={true} />
                <a href="tel:+243859528579" className="hover:text-white transition">
                  +243 859 528 579
                </a>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin size={16} className="mt-1" aria-hidden={true} />
                <span>Disponible pour projets distants</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {currentYear} Martin Ocho - OchoKOM. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
