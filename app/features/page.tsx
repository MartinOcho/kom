import { SectionTitle, Card } from '@/components/ui';
import {
  Code2,
  Smartphone,
  Cloud,
  Database,
  Zap,
  Shield,
  Lock,
  Headphones,
  BarChart3,
  Workflow,
  Settings,
  GitBranch,
} from 'lucide-react';

export const metadata = {
  title: 'Fonctionnalités - OchoKOM',
  description: 'Découvrez toutes les fonctionnalités et services proposés par OchoKOM.',
};

const features = [
  {
    icon: Code2,
    title: 'Développement Web',
    description: 'Applications web modernes utilisant les dernières technologies : React, Next.js, Vue.js, Angular.',
    details: ['Responsive design', 'Progressive Web Apps', 'Performance optimisée', 'SEO ready'],
  },
  {
    icon: Smartphone,
    title: 'Applications Mobile',
    description: 'Solutions mobiles natives et cross-platform pour iOS et Android.',
    details: ['React Native', 'Flutter', 'Interfaces intuitives', 'Offline support'],
  },
  {
    icon: Cloud,
    title: 'Infrastructure Cloud',
    description: 'Déploiement et gestion d\'infrastructure cloud scalable et sécurisée.',
    details: ['AWS', 'Google Cloud', 'Azure', 'Kubernetes'],
  },
  {
    icon: Database,
    title: 'Gestion de Données',
    description: 'Solutions de stockage et d\'analyse de données optimisées.',
    details: ['PostgreSQL', 'MongoDB', 'Big Data', 'Analytics'],
  },
  {
    icon: Zap,
    title: 'Optimisation Performance',
    description: 'Amélioration continue des performances de vos applications.',
    details: ['Caching', 'CDN', 'Code splitting', 'Compression'],
  },
  {
    icon: Shield,
    title: 'Sécurité & Conformité',
    description: 'Protocoles de sécurité avancés et conformité aux normes.',
    details: ['SSL/TLS', 'GDPR compliant', 'Audit security', 'Backup automatisé'],
  },
  {
    icon: Headphones,
    title: 'Support Technique',
    description: 'Support et maintenance continue pour vos applications.',
    details: ['Support 24/7', 'Monitoring', 'Updates réguliers', 'Bug fixes'],
  },
  {
    icon: GitBranch,
    title: 'DevOps & CI/CD',
    description: 'Pipeline d\'intégration et de déploiement continu.',
    details: ['GitHub Actions', 'GitLab CI', 'Automated testing', 'Deployment automation'],
  },
  {
    icon: BarChart3,
    title: 'Analytics & Monitoring',
    description: 'Suivi en temps réel de vos applications et utilisateurs.',
    details: ['Real-time monitoring', 'User analytics', 'Error tracking', 'Performance metrics'],
  },
  {
    icon: Settings,
    title: 'Consultation IT',
    description: 'Conseils d\'experts pour votre stratégie technologique.',
    details: ['Architecture design', 'Technology stack', 'Best practices', 'Roadmap planning'],
  },
  {
    icon: Workflow,
    title: 'Automatisation Processus',
    description: 'Automatisation de vos processus métier.',
    details: ['Workflow automation', 'API integration', 'Custom scripts', 'RPA solutions'],
  },
  {
    icon: Lock,
    title: 'Cyber Sécurité',
    description: 'Protection complète contre les menaces cyber.',
    details: ['Penetration testing', 'Vulnerability scanning', 'Incident response', 'Security training'],
  },
];

export default function Features() {
  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center bg-gradient-to-br from-white to-blue-50 dark:from-dark dark:to-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4 text-gradient">Nos Fonctionnalités</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Découvrez l'ensemble de nos services et solutions pour répondre à vos besoins.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white dark:bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="group hover:border-primary border-2 border-transparent">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{feature.description}</p>
                  <ul className="space-y-2">
                    {feature.details.map((detail, i) => (
                      <li key={i} className="flex items-center space-x-2 text-sm text-gray-700 dark:text-gray-300">
                        <span className="w-2 h-2 bg-primary rounded-full"></span>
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
