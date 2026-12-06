'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Card, SectionTitle } from '@/components/ui';

type Project = {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  logoUrl: string | null;
  projectUrl: string | null;
  technologies: string[];
};

export default function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let active = true;

    fetch('/api/projects')
      .then(async (response) => {
        if (!response.ok) throw new Error('Impossible de charger les projets.');
        return response.json();
      })
      .then((data: { projects: Project[] }) => {
        if (!active) return;
        setProjects(data.projects);
        setStatus('ready');
      })
      .catch(() => {
        if (active) setStatus('error');
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="projects" className="bg-gray-50 py-20 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Réalisations" subtitle="Une sélection de projets présentés par Martin Ocho." />

        {status === 'loading' && (
          <p className="text-center text-gray-600 dark:text-gray-400" role="status">Chargement des projets…</p>
        )}
        {status === 'error' && (
          <p className="text-center text-red-700 dark:text-red-300" role="alert">
            Les projets ne peuvent pas être chargés pour le moment.
          </p>
        )}
        {status === 'ready' && projects.length === 0 && (
          <p className="text-center text-gray-600 dark:text-gray-400">
            Aucun projet n’est publié pour le moment.
          </p>
        )}

        {status === 'ready' && projects.length > 0 && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Card key={project.id} className="flex h-full flex-col">
                {project.imageUrl && (
                  <img
                    src={project.imageUrl}
                    alt={`Image du projet ${project.title}`}
                    loading="lazy"
                    className="mb-5 aspect-video w-full rounded-md object-cover"
                  />
                )}
                {project.logoUrl && (
                  <img
                    src={project.logoUrl}
                    alt={`Logo de ${project.title}`}
                    loading="lazy"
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
                    href={`/projets/${project.id}`}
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
