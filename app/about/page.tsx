import { SectionTitle, Card, Button } from '@/components/ui';
import Link from 'next/link';
import { Users, Target, Lightbulb } from 'lucide-react';

export const metadata = {
  title: 'À Propos - OchoKOM',
  description: 'En savoir plus sur OchoKOM, notre mission, vision et équipe.',
};

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center bg-gradient-to-br from-white to-blue-50 dark:from-dark dark:to-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4 text-gradient">À Propos d'OchoKOM</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Basée à Kinshasa depuis 2019, OchoKOM crée des solutions digitales de qualité pour transformer les entreprises.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white dark:bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Notre Histoire</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                OchoKOM est née à Kinshasa en 2019 avec une mission claire : créer des solutions digitales de qualité qui transforment les entreprises et propulsent les innovations.
              </p>
              <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                Partant d'une petite équipe passionnée, nous avons grandi pour devenir un partenaire de confiance de plus de 30 entreprises en Afrique et au-delà.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Notre expertise couvre le développement web, les applications mobiles, l'infrastructure cloud, la cybersécurité et le consulting IT.
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary to-secondary rounded-3xl p-8 text-white min-h-[400px] flex items-end">
              <div className="space-y-4">
                <div>
                  <p className="text-4xl font-bold mb-2">50+</p>
                  <p className="opacity-90">Projets Réussis</p>
                </div>
                <div>
                  <p className="text-4xl font-bold mb-2">30+</p>
                  <p className="opacity-90">Clients Satisfaits</p>
                </div>
                <div>
                  <p className="text-4xl font-bold mb-2">5+</p>
                  <p className="opacity-90">Années d'Expérience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Nos Valeurs"
            subtitle="Les principes qui guident notre travail"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center text-white mb-4">
                <Lightbulb size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Innovation</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Nous recherchons constamment les meilleures solutions technologiques pour nos clients.
              </p>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-gradient-to-r from-secondary to-accent rounded-lg flex items-center justify-center text-white mb-4">
                <Target size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Excellence</h3>
              <p className="text-gray-600 dark:text-gray-400">
                La qualité est au cœur de tout ce que nous faisons, sans compromis.
              </p>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-gradient-to-r from-accent to-primary rounded-lg flex items-center justify-center text-white mb-4">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Partenariat</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Nous travaillons en étroite collaboration avec nos clients pour leurs succès.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">Envie de Collaborer ?</h2>
          <p className="text-xl opacity-90 mb-8">
            Contactez-nous pour discuter de vos projets et explorer les possibilités.
          </p>
          <Link href="/contact">
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
              Nous Contacter
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
