import { SectionTitle, Card, Button } from '@/components/ui';
import Link from 'next/link';
import { Check } from 'lucide-react';

export const metadata = {
  title: 'Tarifs - OchoKOM',
  description: 'Découvrez nos plans de tarification flexibles et adaptés à vos besoins.',
};

const plans = [
  {
    name: 'Starter',
    price: '990',
    period: 'CHF',
    description: 'Parfait pour les petits projets',
    features: [
      { name: 'Développement web', included: true },
      { name: 'Responsive design', included: true },
      { name: 'Hosting basique', included: true },
      { name: 'Support email', included: true },
      { name: 'Monitoring', included: false },
      { name: 'Support 24/7', included: false },
    ],
    highlighted: false,
  },
  {
    name: 'Professional',
    price: '2490',
    period: 'CHF',
    description: 'Pour les projets d\'envergure moyenne',
    features: [
      { name: 'Développement web avancé', included: true },
      { name: 'Applications mobile', included: true },
      { name: 'Infrastructure cloud', included: true },
      { name: 'Support 24/7', included: true },
      { name: 'Monitoring et analytics', included: true },
      { name: 'Consulting inclus', included: false },
    ],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Sur Devis',
    period: '',
    description: 'Solutions sur mesure et à grande échelle',
    features: [
      { name: 'Solutions entièrement personnalisées', included: true },
      { name: 'DevOps et CI/CD', included: true },
      { name: 'Cybersécurité avancée', included: true },
      { name: 'Support prioritaire 24/7', included: true },
      { name: 'Consulting stratégique', included: true },
      { name: 'SLA garantis', included: true },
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
            <h1 className="text-5xl font-bold mb-4 text-gradient">Nos Tarifs</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Plans flexibles adaptés à tous les budgets et besoins.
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
                  {!plan.period && <span className="text-gray-600 dark:text-gray-400 ml-2">/mois</span>}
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
