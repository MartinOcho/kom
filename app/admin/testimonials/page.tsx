'use client';

import { useEffect, useState } from 'react';
import { Button, Card } from '@/components/ui';

const emptyForm = {
  name: '',
  company: '',
  role: '',
  content: '',
  rating: 5,
  isPublished: true,
};

type TestimonialInput = typeof emptyForm;

type Testimonial = {
  id: string;
  name: string;
  company?: string | null;
  role?: string | null;
  content: string;
  rating: number;
  isPublished?: boolean;
};

export default function AdminTestimonialsPage() {
  const [form, setForm] = useState<TestimonialInput>(emptyForm);
  const [status, setStatus] = useState<'idle' | 'success' | 'error' | 'loading'>('idle');
  const [message, setMessage] = useState('');
  const [items, setItems] = useState<Testimonial[]>([]);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const res = await fetch('/api/testimonials');
      const data = await res.json();
      setItems(data.testimonials ?? []);
    } catch {
      setItems([]);
    }
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = event.target;
    const isCheckbox = type === 'checkbox';

    setForm((prev) => ({
      ...prev,
      [name]: isCheckbox ? (event.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          rating: Number(form.rating),
        }),
      });

      const json = await response.json();

      if (!response.ok) {
        setStatus('error');
        setMessage(json?.error || 'Erreur lors de l’ajout du témoignage.');
        return;
      }

      setStatus('success');
      setMessage('Témoignage ajouté avec succès.');
      setForm(emptyForm);
      await fetchTestimonials();
    } catch {
      setStatus('error');
      setMessage('Impossible d’ajouter le témoignage pour le moment.');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-20">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3">Administration</p>
        <h1 className="text-4xl font-bold text-primary mb-3">Témoignages</h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
          Ajoutez uniquement des témoignages vérifiables, écrits par des personnes réelles et publiés uniquement avec leur consentement.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <h2 className="text-2xl font-bold mb-6">Ajouter un témoignage</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="testimonial-name" className="block text-sm font-medium mb-2">Nom</label>
              <input
                id="testimonial-name"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 dark:bg-gray-800"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="testimonial-company" className="block text-sm font-medium mb-2">Entreprise</label>
                <input
                  id="testimonial-company"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2 dark:bg-gray-800"
                  placeholder="Optionnel"
                />
              </div>

              <div>
                <label htmlFor="testimonial-role" className="block text-sm font-medium mb-2">Rôle</label>
                <input
                  id="testimonial-role"
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2 dark:bg-gray-800"
                  placeholder="Optionnel"
                />
              </div>
            </div>

            <div>
              <label htmlFor="testimonial-rating" className="block text-sm font-medium mb-2">Note</label>
              <select
                id="testimonial-rating"
                name="rating"
                value={form.rating}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 dark:bg-gray-800"
              >
                <option value={5}>5/5</option>
                <option value={4}>4/5</option>
                <option value={3}>3/5</option>
                <option value={2}>2/5</option>
                <option value={1}>1/5</option>
              </select>
            </div>

            <div>
              <label htmlFor="testimonial-content" className="block text-sm font-medium mb-2">Témoignage</label>
              <textarea
                id="testimonial-content"
                name="content"
                value={form.content}
                onChange={handleChange}
                rows={6}
                className="w-full border rounded-lg px-4 py-2 dark:bg-gray-800"
                required
              />
            </div>

            <label className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                name="isPublished"
                checked={form.isPublished}
                onChange={handleChange}
              />
              Publier immédiatement
            </label>

            {message && (
              <div
                className={`rounded-lg px-4 py-3 text-sm ${
                  status === 'success'
                    ? 'bg-green-100 text-green-800'
                    : status === 'error'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-blue-100 text-blue-800'
                }`}
              >
                {message}
              </div>
            )}

            <Button type="submit" disabled={status === 'loading'}>
              {status === 'loading' ? 'Ajout en cours...' : 'Ajouter le témoignage'}
            </Button>
          </form>
        </Card>

        <Card>
          <h2 className="text-2xl font-bold mb-6">Témoignages publiés</h2>
          <div className="space-y-4">
            {items.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-400">Aucun témoignage publié pour le moment.</p>
            ) : (
              items.map((item) => (
                <div key={item.id} className="border rounded-lg p-4 dark:border-gray-700">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <p className="font-semibold">{item.name}</p>
                    <span className="text-xs text-gray-500">{item.rating}/5</span>
                  </div>
                  {item.company && <p className="text-sm text-gray-600 dark:text-gray-400">{item.company}</p>}
                  {item.role && <p className="text-sm text-gray-500">{item.role}</p>}
                  <p className="mt-3 text-gray-700 dark:text-gray-300">“{item.content}”</p>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
