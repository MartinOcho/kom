import { SectionTitle, Card } from '@/components/ui';
import {
  Code2,
  Smartphone,
  Palette,
  Database,
  Zap,
  Shield,
  Headphones,
  GitBranch,
  Layers,
  Lightbulb,
  TrendingUp,
  Wrench,
} from 'lucide-react';

export const metadata = {
  title: 'Services & Expertise - Martin Ocho',
  description: 'Découvrez tous les services que je propose : développement web, applications mobiles, design UX/UI et plus.',
};

const features = [
  {
    icon: Code2,
    title: 'Développement Web',
    description: 'Créer des applications web modernes et performantes avec les meilleures pratiques.',
    details: ['Next.js & React', 'Full Stack JavaScript', 'API RESTful & GraphQL', 'Progressive Web Apps'],
  },
  {
    icon: Smartphone,
    title: 'Applications Mobiles',
    description: 'Développement d\'applications natives et cross-platform pour iOS et Android.',
    details: ['React Native', 'Architecture robuste', 'Interfaces intuitives', 'Offline support'],
  },
  {
    icon: Palette,
    title: 'Design UX/UI',
    description: 'Concevoir des interfaces modernes, accessibles et centrées sur l\'utilisateur.',
    details: ['Responsive Design', 'Prototypage Figma', 'Design System', 'User Research'],
  },
  {
    icon: Database,
    title: 'Backend & Données',
    description: 'Architecture backend robuste et gestion efficace des données.',
    details: ['PostgreSQL & MongoDB', 'API Design', 'Optimisation DB', 'Scalabilité'],
  },
  {
    icon: Zap,
    title: 'Performance & Optimisation',
    description: 'Améliorer les performances et l\'expérience utilisateur de vos applications.',
    details: ['Code splitting', 'Lazy loading', 'Caching strategies', 'Bundle optimization'],
  },
  {
    icon: Shield,
    title: 'Sécurité & Best Practices',
    description: 'Implémenter les meilleures pratiques de sécurité et de code.',
    details: ['HTTPS & SSL/TLS', 'Authentication', 'Input validation', 'Security audit'],
  },
  {
    icon: Headphones,
    title: 'Support & Maintenance',
    description: 'Support continu et maintenance de vos projets en production.',
    details: ['Bug fixes', 'Updates réguliers', 'Monitoring', 'Assistance rapide'],
  },
  {
    icon: GitBranch,
    title: 'DevOps & Déploiement',
    description: 'Automatisation du déploiement et gestion d\'infrastructure.',
    details: ['GitHub Actions', 'Docker & Kubernetes', 'CI/CD Pipeline', 'Cloud deployment'],
  },
  {
    icon: Layers,
    title: 'Intégration d\'APIs',
    description: 'Intégrer des services externes et créer des APIs robustes.',
    details: ['Third-party APIs', 'Webhook integration', 'Real-time data', 'API documentation'],
  },
  {
    icon: Lightbulb,
    title: 'Consulting & Stratégie',
    description: 'Conseils technologiques pour la réussite de vos projets.',
    details: ['Tech stack selection', 'Architecture design', 'Best practices', 'Project roadmap'],
  },
  {
    icon: TrendingUp,
    title: 'Scalabilité & Growth',
    description: 'Préparer vos applications pour la croissance et la montée en charge.',
    details: ['Load balancing', 'Microservices', 'Database optimization', 'Infrastructure growth'],
  },
  {
    icon: Wrench,
    title: 'Solution Personnalisée',
    description: 'Créer des solutions custom adaptées à vos besoins spécifiques.',
    details: ['Custom development', 'Unique requirements', 'Flexible approach', 'Agile methodology'],
  },
];

export default function Features() {
  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center bg-gradient-to-br from-white to-blue-50 dark:from-dark dark:to-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4 text-gradient\">Mes Services & Expertise</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto\">
              Découvrez l'ensemble des services que je propose pour transformer votre vision en réalité.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white dark:bg-dark\">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8\">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8\">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="group hover:border-primary border-2 border-transparent\">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform\">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-2\">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4\">{feature.description}</p>
                  <ul className="space-y-2\">
                    {feature.details.map((detail, i) => (
                      <li key={i} className="flex items-center space-x-2 text-sm text-gray-700 dark:text-gray-300\">
                        <span className="w-2 h-2 bg-primary rounded-full\"></span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
