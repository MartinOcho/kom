import { SectionTitle, Card } from '@/components/ui';
import { Code2, Smartphone, Cloud, Database, Zap, Shield } from 'lucide-react';

const features = [
  {
    icon: Code2,
    title: 'Développement Web',
    description: 'Applications web modernes et performantes avec les dernières technologies.',
  },
  {
    icon: Smartphone,
    title: 'Applications Mobile',
    description: 'Solutions mobiles natives et cross-platform pour iOS et Android.',
  },
  {
    icon: Cloud,
    title: 'Infrastructure Cloud',
    description: 'Déploiement et gestion d\'infrastructure cloud scalable et sécurisée.',
  },
  {
    icon: Database,
    title: 'Gestion de Données',
    description: 'Solutions de stockage et d\'analyse de données optimisées.',
  },
  {
    icon: Zap,
    title: 'Performance',
    description: 'Optimisation continue pour une performance maximum.',
  },
  {
    icon: Shield,
    title: 'Sécurité',
    description: 'Protocoles de sécurité avancés et conformité aux normes.',
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-white dark:bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Nos Services"
          subtitle="Découvrez l'ensemble de nos solutions pour propulser votre entreprise"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="group hover:border-primary border-2 border-transparent">
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
