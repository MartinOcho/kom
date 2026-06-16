import { SectionTitle, Card, Button } from '@/components/ui';
import Link from 'next/link';
import { Check } from 'lucide-react';

export const metadata = {
  title: 'Tarifs & Plans - Martin Ocho',
  description: 'Découvrez les tarifs et plans flexibles pour vos projets de développement.',
};

const plans = [
  {
    name: 'Consultation',
    price: '$50',
    period: '/h',
    description: 'Pour discuter de votre projet et trouver les meilleures solutions',
    features: [
      { name: 'Consultation stratégique', included: true },
      { name: 'Tech stack analysis', included: true },
      { name: 'Architecture design', included: true },
      { name: 'Durée : 1 heure', included: true },
      { name: 'Suivi illimité', included: false },
      { name: 'Support prioritaire', included: false },
    ],
    highlighted: false,
  },
  {
    name: 'Projet Standard',
    price: 'À partir de',
    period: '$2,500',
    description: 'Pour les petits à moyens projets avec livrables définis',
    features: [
      { name: 'Développement complet', included: true },
      { name: 'Design UI/UX', included: true },
      { name: 'Responsive design', included: true },
      { name: 'Tests et optimisation', included: true },
      { name: 'Déploiement', included: true },
      { name: 'Support post-lancement', included: true },
    ],
    highlighted: true,
  },
  {
    name: 'Projet Custom',
    price: 'Sur Devis',
    period: '',
    description: 'Pour les projets complexes avec besoins spécifiques',
    features: [
      { name: 'Développement entièrement personnalisé', included: true },
      { name: 'DevOps et infrastructure', included: true },
      { name: 'Scalabilité et performance', included: true },
      { name: 'Support technique continu', included: true },
      { name: 'Maintenance et évolution', included: true },
      { name: 'SLA et garanties', included: true },
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center bg-gradient-to-br from-white to-blue-50 dark:from-dark dark:to-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4 text-gradient">Tarification Flexible</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Des plans adaptés à la taille et la complexité de votre projet.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-white dark:bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative transition-all ${
                  plan.highlighted
                    ? 'ring-2 ring-primary md:scale-105 md:shadow-2xl'
                    : ''
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-primary to-secondary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Populaire
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">{plan.description}</p>

                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-gray-600 dark:text-gray-400 ml-2">{plan.period}</span>}
                </div>

                <Link href="/contact" className="block mb-8">
                  <Button size="lg" className="w-full" variant={plan.highlighted ? 'primary' : 'outline'}>
                    Démarrer
                  </Button>
                </Link>

                <div className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      {feature.included ? (
                        <Check size={20} className="text-green-500 flex-shrink-0" />
                      ) : (
                        <div className="w-5 h-5 text-gray-300">✗</div>
                      )}
                      <span
                        className={
                          feature.included
                            ? 'text-gray-700 dark:text-gray-300'
                            : 'text-gray-500 dark:text-gray-500 line-through'
                        }
                      >
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Questions Fréquentes"
            subtitle="Trouvez réponse à vos questions sur nos tarifs"
          />

          <div className="space-y-8">
            {[
              {
                q: 'Puis-je changer de plan ?',
                a: 'Oui, vous pouvez upgrader ou downgrader votre plan à tout moment.',
              },
              {
                q: 'Proposez-vous des contrats annuels ?',
                a: 'Oui, nous offrons une remise de 15% pour les contrats annuels.',
              },
              {
                q: 'Y a-t-il une période d\'essai gratuit ?',
                a: 'Nous proposons une consultation gratuite de 30 minutes pour discuter de vos besoins.',
              },
              {
                q: 'Que se passe-t-il après l\'expiration de mon plan ?',
                a: 'Vous pouvez renouveler votre plan ou le modifier à tout moment.',
              },
            ].map((item, index) => (
              <div key={index}>
                <h4 className="text-lg font-semibold mb-2">{item.q}</h4>
                <p className="text-gray-600 dark:text-gray-400">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
