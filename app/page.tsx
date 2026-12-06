import Image from 'next/image';
import { Button } from '@/components/ui';
import ProjectsSection from '@/components/sections/ProjectsSection';

export const metadata = {
  title: { absolute: 'Martin Ocho' },
  description: 'Découvrez le parcours et les réalisations de Martin Ocho, développeur web indépendant.',
};

export default function Home() {
  return (
    <>
      <section className="bg-white py-20 dark:bg-dark md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div className="space-y-7">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Portfolio professionnel
            </p>
            <div>
              <h1 className="text-4xl font-semibold leading-tight text-primary md:text-5xl">
                Martin Ocho
              </h1>
              <p className="mt-3 text-xl font-medium text-gray-700 dark:text-gray-300">
                Développeur web indépendant
              </p>
            </div>
            <p className="max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-400">
              Je conçois et développe des produits numériques en accordant une attention particulière
              à la clarté des interfaces, à la qualité technique et aux besoins des utilisateurs.
              Ce portfolio présente une sélection de mes réalisations.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="#projects" size="lg">Découvrir mes projets</Button>
              <Button href="/about" variant="outline" size="lg">À propos d’OchoKOM</Button>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[28rem] overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/martin-ocho.webp"
              alt="Portrait de Martin Ocho"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </section>
      <ProjectsSection />
    </>
  );
}
