import { SectionTitle, Card, Button } from '@/components/ui';
import Link from 'next/link';
import Image from 'next/image';
import { Code, Smartphone, Database, Zap, Layers, Shield } from 'lucide-react';

export const metadata = {
  title: 'À Propos - Martin Ocho | Développeur Indépendant',
  description: 'Martin Ocho, développeur indépendant. Je crée des applications innovantes, des interfaces modernes et des solutions technologiques à impact réel.',
};

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center bg-gradient-to-br from-white to-blue-50 dark:from-dark dark:to-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4 text-gradient">Martin Ocho</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Développeur indépendant passionné par la création d'applications et la résolution de problèmes grâce à la technologie.
            </p>
          </div>
        </div>
      </section>

      {/* Main Story */}
      <section className="py-20 bg-white dark:bg-dark">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-primary">Qui suis-je ?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                  <p>
                    Je conçois des solutions numériques allant des applications mobiles aux plateformes web, avec un intérêt particulier pour le développement complet d'un produit : de l'idée initiale jusqu'à sa mise en ligne. J'aime transformer des concepts en expériences concrètes, utiles et accessibles.
                  </p>
                  <p>
                    Au-delà du code, je m'intéresse à la manière dont la technologie peut répondre à de vrais besoins, créer de la valeur et évoluer vers des projets durables. Chaque projet représente pour moi une occasion d'apprendre, d'expérimenter et d'améliorer constamment la qualité de ce que je construis.
                  </p>
                </div>
                <div className="flex justify-center">
                  <Image
                    src="/martin-ocho.jpg"
                    alt="Martin Ocho"
                    width={420}
                    height={420}
                    className="rounded-2xl shadow-lg w-full max-w-sm object-cover"
                    priority
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-12">
              <h2 className="text-3xl font-bold mb-6 text-primary">OchoKOM</h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                <strong>OchoKOM est un studio indépendant de création numérique</strong> spécialisé dans le développement d'applications et de solutions technologiques innovantes. Notre mission est de transformer des idées en produits fiables, élégants et utiles, en mettant l'accent sur la qualité, la simplicité et l'innovation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Areas of Expertise */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Domaines d'Expertise"
            subtitle="Les technologies et services que je maîtrise"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center text-white mb-4">
                <Smartphone size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Applications Mobiles</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Développement d'applications Android et solutions mobiles natives performantes et intuitives.
              </p>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-gradient-to-r from-secondary to-accent rounded-lg flex items-center justify-center text-white mb-4">
                <Code size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Développement Web</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Création de plateformes web modernes avec les dernières technologies et frameworks.
              </p>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-gradient-to-r from-accent to-primary rounded-lg flex items-center justify-center text-white mb-4">
                <Layers size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Conception d'Interfaces</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Design d'interfaces modernes, intuitives et accessibles centrées sur l'expérience utilisateur.
              </p>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center text-white mb-4">
                <Database size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Backend & Bases de Données</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Architecture backend robuste, gestion de bases de données et optimisation des performances.
              </p>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-gradient-to-r from-secondary to-accent rounded-lg flex items-center justify-center text-white mb-4">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Intégration d'APIs</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Intégration d'APIs et de services en temps réel, synchronisation de données et webhooks.
              </p>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-gradient-to-r from-accent to-primary rounded-lg flex items-center justify-center text-white mb-4">
                <Shield size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Solutions Innovantes</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Recherche de solutions techniques innovantes et performantes adaptées à vos besoins.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 bg-white dark:bg-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 rounded-2xl p-8 md:p-12 border border-primary/20">
            <h2 className="text-3xl font-bold mb-6 text-primary">Ma Philosophie</h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>
                Je crois que le développement logiciel doit être pensé holistiquement. Ce n'est pas seulement écrire du code, c'est créer des expériences qui résolvent de vrais problèmes et apportent de la valeur.
              </p>
              <p>
                Chaque pixel, chaque fonction, chaque interaction doit être intentionnel et servir un objectif. C'est pourquoi je m'implique profondément dans chaque étape du projet : de la conception à la mise en production, en passant par les tests et l'amélioration continue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">Parlons de votre projet</h2>
          <p className="text-xl opacity-90 mb-8">
            Je serais ravi de discuter de vos idées et explorer comment je peux vous aider à les concrétiser.
          </p>
          <Link href="/contact">
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
              Me Contacter
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
