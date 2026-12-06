'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ImageIcon, Link as LinkIcon, Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import { Button, Card } from '@/components/ui';
import { getAvailableProjectSlug } from '@/lib/project-slug';

type Project = {
  id: string;
  slug: string;
  title: string;
  description: string;
  imageUrl: string | null;
  logoUrl: string | null;
  projectUrl: string | null;
  technologies: string[];
  isPublished: boolean;
};

type ProjectForm = {
  title: string;
  description: string;
  imageUrl: string;
  logoUrl: string;
  projectUrl: string;
  technologies: string;
  isPublished: boolean;
};

type ProjectsResponse = {
  projects?: Project[];
  error?: string;
};

const emptyForm: ProjectForm = {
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
  const [form, setForm] = useState<ProjectForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const editedProject = projects.find((project) => project.id === editingId);
  const slugPreview = form.title.trim()
    ? editingId && editedProject?.title === form.title
      ? editedProject.slug
      : getAvailableProjectSlug(form.title, projects.map((project) => project.slug), editedProject?.slug)
    : '';

  useEffect(() => {
    let active = true;

    fetch('/api/admin/projects')
      .then(async (response) => {
        const data: ProjectsResponse = await response.json();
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

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const startEditing = (project: Project) => {
    setForm({
      title: project.title,
      description: project.description,
      imageUrl: project.imageUrl ?? '',
      logoUrl: project.logoUrl ?? '',
      projectUrl: project.projectUrl ?? '',
      technologies: project.technologies.join(', '),
      isPublished: project.isPublished,
    });
    setEditingId(project.id);
    setConfirmDeleteId(null);
    setMessage('');
    setError('');
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLInputElement>('#project-title')?.focus());
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');

    try {
      const payload = {
        ...form,
        technologies: form.technologies.split(',').map((technology) => technology.trim()).filter(Boolean),
      };
      const response = await fetch('/api/admin/projects', {
        method: editingId ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingId ? { ...payload, id: editingId } : payload),
      });
      const data: { project?: Project; error?: string } = await response.json();
      if (!response.ok) throw new Error(data.error || 'Impossible d’enregistrer le projet.');
      const savedProject = data.project;
      if (!savedProject) throw new Error('Le serveur n’a pas confirmé l’enregistrement du projet.');

      setProjects((current) =>
        editingId
          ? current.map((project) => (project.id === editingId ? savedProject : project))
          : [savedProject, ...current],
      );
      resetForm();
      setMessage(editingId ? 'Modifications enregistrées.' : 'Projet ajouté.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Erreur lors de l’enregistrement du projet.');
    } finally {
      setSaving(false);
    }
  };

  const deleteProject = async (id: string) => {
    setDeletingId(id);
    setError('');
    setMessage('');
    try {
      const response = await fetch(`/api/admin/projects?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
      const data: { error?: string } = await response.json();
      if (!response.ok) throw new Error(data.error || 'Impossible de supprimer le projet.');
      setProjects((current) => current.filter((project) => project.id !== id));
      if (editingId === id) resetForm();
      setConfirmDeleteId(null);
      setMessage('Projet supprimé.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Erreur lors de la suppression du projet.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="mb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Administration privée</p>
        <h1 className="mb-3 text-3xl font-semibold text-primary sm:text-4xl">Projets du portfolio</h1>
        <p className="max-w-2xl leading-relaxed text-gray-600 dark:text-gray-400">
          Gérez les projets présentés sur le portfolio de Martin Ocho. Les brouillons restent privés jusqu’à leur publication.
        </p>
      </header>

      {message && <p className="mb-5 rounded-lg bg-green-100 px-4 py-3 text-green-800" role="status">{message}</p>}
      {error && <p className="mb-5 rounded-lg bg-red-100 px-4 py-3 text-red-800" role="alert">{error}</p>}

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)]">
        <Card>
          <div className="mb-6 flex items-center gap-3">
            {editingId ? <Pencil size={20} aria-hidden="true" /> : <Plus size={20} aria-hidden="true" />}
            <h2 className="text-xl font-semibold">
              {editingId ? 'Modifier le projet' : 'Ajouter un projet'}
            </h2>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <fieldset className="space-y-4">
              <legend className="mb-3 text-sm font-semibold text-gray-600 dark:text-gray-300">Informations du projet</legend>
              <div>
                <label htmlFor="project-title" className="mb-2 block text-sm font-medium">Titre</label>
                <input
                  id="project-title"
                  value={form.title}
                  onChange={(event) => setForm({ ...form, title: event.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-gray-600 dark:bg-gray-800"
                  maxLength={120}
                  required
                />
                {slugPreview && (
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400" aria-live="polite">
                    Slug : <code className="text-primary">{slugPreview}</code>
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="project-description" className="mb-2 block text-sm font-medium">Description</label>
                <textarea
                  id="project-description"
                  value={form.description}
                  onChange={(event) => setForm({ ...form, description: event.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-gray-600 dark:bg-gray-800"
                  rows={4}
                  maxLength={2000}
                  required
                />
              </div>
            </fieldset>

            <fieldset className="grid gap-4 sm:grid-cols-2">
              <legend className="mb-3 text-sm font-semibold text-gray-600 dark:text-gray-300">Visuels et liens</legend>
              <div>
                <label htmlFor="project-image" className="mb-2 flex items-center gap-2 text-sm font-medium">
                  <ImageIcon size={16} aria-hidden="true" /> Image du projet
                </label>
                <input
                  id="project-image"
                  type="text"
                  value={form.imageUrl}
                  onChange={(event) => setForm({ ...form, imageUrl: event.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-gray-600 dark:bg-gray-800"
                  placeholder="/projets/image.webp ou https://…"
                  maxLength={500}
                />
              </div>
              <div>
                <label htmlFor="project-logo" className="mb-2 flex items-center gap-2 text-sm font-medium">
                  <ImageIcon size={16} aria-hidden="true" /> Logo du projet
                </label>
                <input
                  id="project-logo"
                  type="text"
                  value={form.logoUrl}
                  onChange={(event) => setForm({ ...form, logoUrl: event.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-gray-600 dark:bg-gray-800"
                  placeholder="/projets/logo.svg ou https://…"
                  maxLength={500}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="project-url" className="mb-2 flex items-center gap-2 text-sm font-medium">
                  <LinkIcon size={16} aria-hidden="true" /> Lien du projet (facultatif)
                </label>
                <input
                  id="project-url"
                  type="url"
                  value={form.projectUrl}
                  onChange={(event) => setForm({ ...form, projectUrl: event.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-gray-600 dark:bg-gray-800"
                  placeholder="https://exemple.com"
                />
              </div>
            </fieldset>

            <div>
              <label htmlFor="project-technologies" className="mb-2 block text-sm font-medium">
                Technologies, séparées par des virgules
              </label>
              <input
                id="project-technologies"
                value={form.technologies}
                onChange={(event) => setForm({ ...form, technologies: event.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-gray-600 dark:bg-gray-800"
                placeholder="Next.js, TypeScript"
              />
            </div>

            <label className="flex items-center gap-3 rounded-lg bg-gray-50 p-3 text-sm dark:bg-gray-700/50">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(event) => setForm({ ...form, isPublished: event.target.checked })}
                className="h-4 w-4 accent-primary"
              />
              Publier sur le portfolio
            </label>

            <div className="flex flex-wrap gap-3">
              <Button type="submit" disabled={saving}>
                <Save size={16} className="mr-2" aria-hidden="true" />
                {saving ? 'Enregistrement…' : editingId ? 'Enregistrer les modifications' : 'Ajouter le projet'}
              </Button>
              {editingId && (
                <Button type="button" variant="outline" onClick={resetForm} disabled={saving}>
                  <X size={16} className="mr-2" aria-hidden="true" />
                  Annuler
                </Button>
              )}
            </div>
          </form>
        </Card>

        <Card>
          <h2 className="mb-6 text-xl font-semibold">Projets enregistrés</h2>
          {loading ? (
            <p className="text-sm text-gray-600 dark:text-gray-400" role="status">Chargement des projets…</p>
          ) : projects.length === 0 ? (
            <p className="rounded-lg border border-dashed p-5 text-sm text-gray-600 dark:border-gray-600 dark:text-gray-400">
              Aucun projet pour le moment. Utilisez le formulaire pour en ajouter un.
            </p>
          ) : (
            <ul className="space-y-3">
              {projects.map((project) => (
                <li
                  key={project.id}
                  className={`rounded-lg border p-4 dark:border-gray-700 ${editingId === project.id ? 'border-primary ring-1 ring-primary' : ''}`}
                >
                  <div className="flex items-start gap-3">
                    {project.logoUrl || project.imageUrl ? (
                      <Image
                        src={project.logoUrl || project.imageUrl || ''}
                        alt=""
                        aria-hidden="true"
                        width={48}
                        height={48}
                        className="h-12 w-12 shrink-0 rounded-md bg-gray-100 object-contain dark:bg-gray-700"
                      />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-gray-100 text-gray-500 dark:bg-gray-700">
                        <ImageIcon size={20} aria-hidden="true" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-semibold">{project.title}</h3>
                      <span className={`mt-1 inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${project.isPublished ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}`}>
                        {project.isPublished ? 'Publié' : 'Brouillon'}
                      </span>
                    </div>
                  </div>

                  {confirmDeleteId === project.id ? (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-md bg-red-50 px-3 py-2 dark:bg-red-950/30">
                      <span className="text-sm text-red-800 dark:text-red-200">Supprimer ce projet ?</span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => deleteProject(project.id)}
                          disabled={deletingId === project.id}
                          className="inline-flex items-center gap-1 rounded px-2 py-1 text-sm font-medium text-red-800 hover:bg-red-100 disabled:opacity-60 dark:text-red-200 dark:hover:bg-red-900"
                        >
                          <Trash2 size={15} aria-hidden="true" />
                          {deletingId === project.id ? 'Suppression…' : 'Confirmer'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          disabled={deletingId === project.id}
                          className="inline-flex items-center gap-1 rounded px-2 py-1 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                        >
                          <X size={15} aria-hidden="true" /> Annuler
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => startEditing(project)}
                        className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <Pencil size={15} aria-hidden="true" /> Modifier
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(project.id)}
                        className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 dark:text-red-300 dark:hover:bg-red-950/30"
                      >
                        <Trash2 size={15} aria-hidden="true" /> Supprimer
                      </button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
