'use client';

import Link from 'next/link';
import { ArrowRight, Code, Smartphone, Zap, Shield, Rocket } from 'lucide-react';
import { Button, Badge } from '@/components/ui';

export default function HeroSection() {
  return (
    <section className="min-h-[70vh] flex items-center bg-white dark:bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div>
              <Badge variant="primary">Développeur Indépendant</Badge>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-snug">
              Je crée des applications
              <span className="text-primary"> utiles et innovantes</span>
            </h1>

            <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
              Bonjour, je suis Martin Ocho. Je transforme des idées en solutions numériques concrètes : applications mobiles, plateformes web, et interfaces modernes qui répondent à de vrais besoins.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg">
                  Parlons de votre projet
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg">
                  En savoir plus sur moi
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200 dark:border-gray-700">
              <div>
                <p className="text-3xl font-bold text-primary">15+</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Projets Complétés</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-secondary">10+</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Clients Satisfaits</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-accent">6+</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Années d'Expérience</p>
              </div>
            </div>
          </div>

          {/* Right Visual — simplified */}
          <div className="relative h-72 lg:h-full hidden lg:flex items-center justify-center">
            <div className="relative bg-white/60 dark:bg-gray-800/60 rounded-2xl p-6 text-gray-900 dark:text-white shadow-sm w-full max-w-md">
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-md flex items-center justify-center">
                    <Zap size={20} />
                  </div>
                  <div>
                    <p className="font-semibold">Performances</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Vitesse et stabilité</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-md flex items-center justify-center">
                    <Shield size={20} />
                  </div>
                  <div>
                    <p className="font-semibold">Sécurité</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Protection des données</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-md flex items-center justify-center">
                    <Rocket size={20} />
                  </div>
                  <div>
                    <p className="font-semibold">Scalabilité</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Croissance maîtrisée</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
