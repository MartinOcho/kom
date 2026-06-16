'use client';

import Link from 'next/link';
import { ArrowRight, Code, Smartphone, Zap, Shield, Rocket } from 'lucide-react';
import { Button, Badge } from '@/components/ui';

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center bg-gradient-to-br from-white to-blue-50 dark:from-dark dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div>
              <Badge variant="primary">Développeur Indépendant</Badge>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Je crée des applications
              <span className="text-gradient"> utiles et innovantes</span>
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

          {/* Right Visual */}
          <div className="relative h-96 lg:h-full hidden lg:flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-20 rounded-3xl blur-3xl"></div>
            <div className="relative bg-gradient-to-br from-primary to-secondary rounded-3xl p-8 text-white shadow-2xl">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Zap size={24} />
                  </div>
                  <div>
                    <p className="font-semibold">Performances Optimales</p>
                    <p className="text-sm opacity-90">Vitesse et stabilité garanties</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Shield size={24} />
                  </div>
                  <div>
                    <p className="font-semibold">Sécurité Maximale</p>
                    <p className="text-sm opacity-90">Protection de vos données</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Rocket size={24} />
                  </div>
                  <div>
                    <p className="font-semibold">Scalabilité</p>
                    <p className="text-sm opacity-90">Croissance sans limites</p>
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
