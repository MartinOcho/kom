'use client';

import { useEffect, useState } from 'react';
import { Button, Card } from '@/components/ui';

type Project = {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  logoUrl: string | null;
  projectUrl: string | null;
  technologies: string[];
  isPublished: boolean;
};

const emptyForm = {
  title: '',
  description: '',
  imageUrl: '',
  logoUrl: '',
  projectUrl: '',
  technologies: '',
  isPublished: true,
};

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;

    fetch('/api/admin/projects')
      .then(async (response) => {
        const data: { projects?: Project[]; error?: string } = await response.json();
        if (!response.ok) throw new Error(data.error || 'Impossible de charger les projets.');
        return data.projects ?? [];
      })
      .then((items) => {
        if (active) setProjects(items);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : 'Erreur de chargement.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');

    try {
      const response = await fetch('/api/admin/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          technologies: form.technologies.split(',').map((technology) => technology.trim()).filter(Boolean),
        }),
      });
      const data: { project?: Project; error?: string } = await response.json();
      if (!response.ok) throw new Error(data.error || 'Impossible d’ajouter le projet.');
      const project = data.project;
      if (!project) throw new Error('Le serveur n’a pas confirmé la création du projet.');

      setForm(emptyForm);
      setProjects((current) => [project, ...current]);
      setMessage('Projet ajouté.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Erreur lors de l’ajout du projet.');
    } finally {
      setSaving(false);
    }
  };

  const deleteProject = async (id: string) => {
    setError('');
    setMessage('');
    try {
      const response = await fetch(`/api/admin/projects?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
      const data: { error?: string } = await response.json();
      if (!response.ok) throw new Error(data.error || 'Impossible de supprimer le projet.');
      setProjects((current) => current.filter((project) => project.id !== id));
      setMessage('Projet supprimé.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Erreur lors de la suppression du projet.');
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <header className="mb-10">
        <p className="mb-3 text-sm uppercase tracking-[0.2em] text-primary">Administration privée</p>
        <h1 className="mb-3 text-4xl font-semibold text-primary">Projets du portfolio</h1>
        <p className="max-w-2xl text-gray-600 dark:text-gray-400">
          Ajoutez les projets que vous souhaitez présenter. Seuls les projets publiés apparaissent sur le site.
        </p>
      </header>

      {message && <p className="mb-5 rounded-lg bg-green-100 px-4 py-3 text-green-800" role="status">{message}</p>}
      {error && <p className="mb-5 rounded-lg bg-red-100 px-4 py-3 text-red-800" role="alert">{error}</p>}

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <h2 className="mb-6 text-2xl font-semibold">Ajouter un projet</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="project-title" className="mb-2 block text-sm font-medium">Titre</label>
              <input
                id="project-title"
                value={form.title}
                onChange={(event) => setForm({ ...form, title: event.target.value })}
                className="w-full rounded-lg border px-4 py-2 dark:bg-gray-800"
                maxLength={120}
                required
              />
            </div>
            <div>
              <label htmlFor="project-description" className="mb-2 block text-sm font-medium">Description</label>
              <textarea
                id="project-description"
                value={form.description}
                onChange={(event) => setForm({ ...form, description: event.target.value })}
                className="w-full rounded-lg border px-4 py-2 dark:bg-gray-800"
                rows={5}
                maxLength={2000}
                required
              />
            </div>
            <div>
              <label htmlFor="project-image" className="mb-2 block text-sm font-medium">
                Image du projet (URL https:// ou chemin /...)
              </label>
              <input
                id="project-image"
                type="text"
                value={form.imageUrl}
                onChange={(event) => setForm({ ...form, imageUrl: event.target.value })}
                className="w-full rounded-lg border px-4 py-2 dark:bg-gray-800"
                maxLength={500}
              />
            </div>
            <div>
              <label htmlFor="project-logo" className="mb-2 block text-sm font-medium">
                Logo du projet (URL https:// ou chemin /...)
              </label>
              <input
                id="project-logo"
                type="text"
                value={form.logoUrl}
                onChange={(event) => setForm({ ...form, logoUrl: event.target.value })}
                className="w-full rounded-lg border px-4 py-2 dark:bg-gray-800"
                maxLength={500}
              />
            </div>
            <div>
              <label htmlFor="project-url" className="mb-2 block text-sm font-medium">Lien du projet (optionnel)</label>
              <input
                id="project-url"
                type="url"
                value={form.projectUrl}
                onChange={(event) => setForm({ ...form, projectUrl: event.target.value })}
                className="w-full rounded-lg border px-4 py-2 dark:bg-gray-800"
                placeholder="https://"
              />
            </div>
            <div>
              <label htmlFor="project-technologies" className="mb-2 block text-sm font-medium">
                Technologies, séparées par des virgules
              </label>
              <input
                id="project-technologies"
                value={form.technologies}
                onChange={(event) => setForm({ ...form, technologies: event.target.value })}
                className="w-full rounded-lg border px-4 py-2 dark:bg-gray-800"
                placeholder="Next.js, TypeScript"
              />
            </div>
            <label className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(event) => setForm({ ...form, isPublished: event.target.checked })}
              />
              Publier sur le portfolio
            </label>
            <Button type="submit" disabled={saving}>
              {saving ? 'Ajout en cours…' : 'Ajouter le projet'}
            </Button>
          </form>
        </Card>

        <Card>
          <h2 className="mb-6 text-2xl font-semibold">Projets enregistrés</h2>
          {loading ? (
            <p role="status">Chargement…</p>
          ) : projects.length === 0 ? (
            <p className="text-gray-600 dark:text-gray-400">Aucun projet enregistré.</p>
          ) : (
            <ul className="space-y-4">
              {projects.map((project) => (
                <li key={project.id} className="rounded-lg border p-4 dark:border-gray-700">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold">{project.title}</h3>
                      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                        {project.isPublished ? 'Publié' : 'Brouillon'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteProject(project.id)}
                      className="text-sm text-red-700 hover:underline dark:text-red-300"
                      aria-label={`Supprimer ${project.title}`}
                    >
                      Supprimer
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
