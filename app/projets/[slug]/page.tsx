import { cache } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

const getPublishedProject = cache((slug: string) =>
  prisma.project.findFirst({
    where: { isPublished: true, OR: [{ slug }, { id: slug }] },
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
  }),
);

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProject(slug);

  if (!project) {
    return {
      title: 'Projet introuvable',
      robots: { index: false, follow: false },
    };
  }

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: `/projets/${project.slug}`,
    },
    openGraph: {
      title: project.title,
      description: project.description,
      images: project.imageUrl ? [project.imageUrl] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getPublishedProject(slug);

  if (!project) notFound();

  return (
    <article className="bg-white py-12 dark:bg-dark md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#projects"
          className="mb-8 inline-flex items-center gap-2 rounded-md text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Retour aux réalisations
        </Link>

        {project.imageUrl && (
          <div className="relative mb-10 aspect-video overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800">
            <Image
              src={project.imageUrl}
              alt={`Aperçu du projet ${project.title}`}
              width={1200}
              height={675}
              priority
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        )}

        {project.projectUrl && (
          <section className="mb-10" aria-labelledby="project-preview-heading">
            <h2 id="project-preview-heading" className="mb-4 text-xl font-semibold">
              Aperçu du site
            </h2>
            <div className="aspect-video max-sm:aspect-square overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 dark:border-gray-700 dark:bg-gray-800">
              <iframe
                src={project.projectUrl}
                title={`Aperçu du site ${project.title}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                sandbox="allow-forms allow-popups allow-scripts allow-same-origin"
                className="h-full w-full border-0"
              />
            </div>
          </section>
        )}

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              Réalisation de Martin Ocho
            </p>
            <div className="mb-5 flex items-center gap-4">
              {project.logoUrl && (
                <Image
                  src={project.logoUrl}
                  alt={`Logo de ${project.title}`}
                  width={64}
                  height={64}
                  className="h-16 w-16 rounded-lg bg-gray-50 object-contain p-1 dark:bg-gray-800"
                />
              )}
              <h1 className="text-3xl font-semibold text-primary md:text-5xl">{project.title}</h1>
            </div>
            <p className="max-w-3xl whitespace-pre-line text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              {project.description}
            </p>
          </div>

          <aside className="rounded-xl border border-gray-200 bg-gray-50 p-6 dark:border-gray-700 dark:bg-gray-900">
            <h2 className="mb-4 text-lg font-semibold">Détails du projet</h2>
            {project.technologies.length > 0 && (
              <div>
                <h3 className="mb-3 text-sm font-medium text-gray-600 dark:text-gray-400">Technologies</h3>
                <ul className="flex flex-wrap gap-2">
                  {project.technologies.map((technology, index) => (
                    <li
                      key={`${project.id}-${index}`}
                      className="rounded-full bg-white px-3 py-1.5 text-sm text-gray-700 dark:bg-gray-800 dark:text-gray-200"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {project.projectUrl && (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 font-medium text-white hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Consulter le projet
                <ExternalLink size={17} aria-hidden="true" />
              </a>
            )}
          </aside>
        </div>
      </div>
    </article>
  );
}
