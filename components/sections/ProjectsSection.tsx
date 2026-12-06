import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Card, SectionTitle } from '@/components/ui';
import prisma from '@/lib/prisma';

type Project = {
  id: string;
  slug: string;
  title: string;
  description: string;
  imageUrl: string | null;
  logoUrl: string | null;
  projectUrl: string | null;
  technologies: string[];
};

export default async function ProjectsSection() {
  let projects: Project[] = [];
  let hasError = false;

  try {
    projects = await prisma.project.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        slug: true,
        title: true,
        description: true,
        imageUrl: true,
        logoUrl: true,
        projectUrl: true,
        technologies: true,
      },
    });
  } catch (error) {
    console.error('Impossible de charger les projets publiés.', error);
    hasError = true;
  }

  return (
    <section id="projects" className="bg-gray-50 py-20 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Réalisations" subtitle="Une sélection de projets présentés par Martin Ocho." />

        {hasError && (
          <p className="text-center text-red-700 dark:text-red-300" role="alert">
            Les projets ne peuvent pas être chargés pour le moment.
          </p>
        )}
        {!hasError && projects.length === 0 && (
          <p className="text-center text-gray-600 dark:text-gray-400">
            Aucun projet n’est publié pour le moment.
          </p>
        )}

        {!hasError && projects.length > 0 && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Card key={project.id} className="flex h-full flex-col">
                {project.imageUrl && (
                  <Image
                    src={project.imageUrl}
                    alt={`Image du projet ${project.title}`}
                    width={1200}
                    height={675}
                    className="mb-5 aspect-video w-full rounded-md object-cover"
                  />
                )}
                {project.logoUrl && (
                  <Image
                    src={project.logoUrl}
                    alt={`Logo de ${project.title}`}
                    width={48}
                    height={48}
                    className="mb-4 h-12 w-12 rounded-md object-contain"
                  />
                )}
                <h3 className="mb-3 text-xl font-semibold">{project.title}</h3>
                <p className="flex-1 text-gray-600 dark:text-gray-400">{project.description}</p>
                {project.technologies.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                    {project.technologies.map((technology, index) => (
                      <li key={`${project.id}-${index}`} className="rounded-full bg-gray-100 px-3 py-1 text-sm dark:bg-gray-700">
                        {technology}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto flex flex-wrap items-center gap-4 pt-6">
                  <Link
                    href={`/projets/${project.slug}`}
                    className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                  >
                    Aperçu du projet
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  {project.projectUrl && (
                    <a
                      href={project.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-primary hover:underline dark:text-gray-400 dark:hover:text-primary"
                    >
                      Visiter le site
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
