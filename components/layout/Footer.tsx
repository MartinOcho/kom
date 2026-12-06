import OchoKOMLogo from '@/components/ui/OchoKOMLogo';
import SocialLinks from '@/components/ui/SocialLinks';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="shrink-0">
            <div className="mb-4">
              <OchoKOMLogo size={36} className="mono text-blue-500" aria-hidden={true} />
            </div>
          </div>
          <p className="max-w-2xl text-sm text-gray-400">
            OchoKOM, activité indépendante de Martin Ocho dédiée à la conception et au développement de produits numériques.
          </p>
          <div>
            <h2 className="mb-3 text-sm font-semibold">Réseaux sociaux</h2>
            <SocialLinks />
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {currentYear} Martin Ocho · OchoKOM</p>
        </div>
      </div>
    </footer>
  );
}
