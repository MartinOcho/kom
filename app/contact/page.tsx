 import ContactForm from '@/components/contact/ContactForm';
import SocialLinks from '@/components/ui/SocialLinks';

export const metadata = {
  title: 'Contactez Martin Ocho | Projet web et application',
  description: 'Contactez Martin Ocho pour un projet de développement web, d’application ou de design UX/UI avec une approche claire et concrète.',
};

export default function Contact() {
  return (
    <div>
      <section className="min-h-[50vh] flex items-center bg-white dark:bg-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 text-primary">Parlons de votre projet</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Avez-vous une idée de projet ? Une question ? Je serais ravi de vous entendre.
            </p>
          </div>
        </div>
      </section>

      <ContactForm />

      <section className="py-16 bg-white dark:bg-dark">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4 text-primary">Retrouvez-moi en ligne</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Suivez mes projets et mes actualités sur mes réseaux sociaux.
          </p>
          <SocialLinks className="justify-center" />
        </div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Après votre message</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-10 h-10 bg-neutral-100 dark:bg-gray-700 rounded-md flex items-center justify-center text-primary mx-auto mb-4 text-lg font-bold">
                1
              </div>
              <h3 className="font-bold mb-2">Réponse rapide</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Je vous répondrai dans les 24 heures
              </p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-neutral-100 dark:bg-gray-700 rounded-md flex items-center justify-center text-primary mx-auto mb-4 text-lg font-bold">
                2
              </div>
              <h3 className="font-bold mb-2">Consultation Gratuite</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Discutons de vos idées et de la meilleure approche
              </p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-neutral-100 dark:bg-gray-700 rounded-md flex items-center justify-center text-primary mx-auto mb-4 text-lg font-bold">
                3
              </div>
              <h3 className="font-bold mb-2">Devis Détaillé</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Recevez un devis personnalisé pour votre projet
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
