import Link from 'next/link';
import OchoKOMLogo from '@/components/ui/OchoKOMLogo';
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
              <OchoKOMLogo size={36} />
            </div>
            <p className="text-gray-400 text-sm">
              Créateur de solutions digitales de qualité pour transformer et propulser votre entreprise vers le succès.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-white transition">Accueil</Link></li>
              <li><Link href="/about" className="hover:text-white transition">À Propos</Link></li>
              <li><Link href="/features" className="hover:text-white transition">Fonctionnalités</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition">Tarifs</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="#" className="hover:text-white transition">Développement Web</Link></li>
              <li><Link href="#" className="hover:text-white transition">Applications Mobile</Link></li>
              <li><Link href="#" className="hover:text-white transition">Conseil IT</Link></li>
              <li><Link href="#" className="hover:text-white transition">Cloud Solutions</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <Mail size={16} />
                <a href="mailto:contact@ochokom.com" className="hover:text-white transition">
                  contact@ochokom.com
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} />
                <a href="tel:+1234567890" className="hover:text-white transition">
                  +243 859 528 579
                </a>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin size={16} className="mt-1" />
                <span>Kinshasa, RDC</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {currentYear} OchoKOM. Tous droits réservés.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition">Politique de Confidentialité</Link>
            <Link href="#" className="hover:text-white transition">Conditions d'Utilisation</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
