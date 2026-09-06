'use client';

import { useState } from 'react';
import { Button, Card } from '@/components/ui';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    honeypot: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg(null);
    setFieldErrors({});

    const clientErrors: Record<string, string> = {};
    if (!formData.name.trim()) clientErrors.name = 'Le nom est requis.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) clientErrors.email = "L'email n'est pas valide.";
    if (!formData.subject) clientErrors.subject = 'Sélectionnez un type de projet.';
    if (formData.message.trim().length < 5) clientErrors.message = 'Le message est trop court.';

    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus('error');
      setErrorMsg('Veuillez corriger les erreurs du formulaire.');
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const json = await res.json();
      if (!res.ok) {
        setStatus('error');
        if (json?.details && typeof json.details === 'object') {
          const details = json.details as Record<string, unknown>;
          const mapped: Record<string, string> = {};
          for (const key of Object.keys(details)) {
            const v = details[key];
            if (v && typeof v === 'object' && v !== null) {
              const candidate = v as { _errors?: unknown };
              if (Array.isArray(candidate._errors) && candidate._errors.length > 0) {
                const errs = candidate._errors.filter((x) => typeof x === 'string') as string[];
                if (errs.length > 0) mapped[key] = errs.join(' ');
              }
            }
          }
          if (Object.keys(mapped).length > 0) {
            setFieldErrors(mapped);
            setErrorMsg(json?.error || 'Validation failed');
            return;
          }
        }

        setErrorMsg(json?.error || 'Erreur lors de l\'envoi');
        return;
      }

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '', honeypot: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch (err: unknown) {
      setStatus('error');
      const e = err instanceof Error ? err.message : String(err);
      setErrorMsg(e || 'Erreur réseau');
    }
  };

  return (
    <section className="py-20 bg-white dark:bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <Card>
            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-md flex items-center justify-center text-primary mb-4">
              <Mail size={24} aria-hidden={true} />
            </div>
            <h3 className="text-xl font-bold mb-2">Email</h3>
            <a href="mailto:martin@ochokom.com" className="text-primary hover:underline">
              martin@ochokom.com
            </a>
          </Card>

          <Card>
            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-md flex items-center justify-center text-primary mb-4">
              <Phone size={24} aria-hidden={true} />
            </div>
            <h3 className="text-xl font-bold mb-2">Téléphone</h3>
            <a href="tel:+243859528579" className="text-primary hover:underline">
              +243 859 528 579
            </a>
          </Card>

          <Card>
            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-md flex items-center justify-center text-primary mb-4">
              <MapPin size={24} aria-hidden={true} />
            </div>
            <h3 className="text-xl font-bold mb-2">Localisation</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Disponible pour des projets distants
            </p>
          </Card>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card>
            {status === 'success' && (
              <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-lg flex items-center space-x-2" role="status" aria-live="polite">
                <MessageSquare size={20} aria-hidden={true} />
                <span>Merci ! J'ai reçu votre message et vous répondrai rapidement.</span>
              </div>
            )}

            {status === 'error' && (
              <div className="mb-6 p-4 bg-red-100 text-red-800 rounded-lg" role="alert" aria-live="assertive">{errorMsg}</div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Nom</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    aria-invalid={!!fieldErrors.name}
                    aria-describedby={fieldErrors.name ? 'error-name' : undefined}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800"
                    placeholder="Votre nom"
                  />
                  {fieldErrors.name && <p id="error-name" className="mt-1 text-sm text-red-600">{fieldErrors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    aria-invalid={!!fieldErrors.email}
                    aria-describedby={fieldErrors.email ? 'error-email' : undefined}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800"
                    placeholder="votre@email.com"
                  />
                  {fieldErrors.email && <p id="error-email" className="mt-1 text-sm text-red-600">{fieldErrors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">Téléphone (optionnel)</label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800"
                    placeholder="+243 859 528 579"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">Type de Projet</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    aria-invalid={!!fieldErrors.subject}
                    aria-describedby={fieldErrors.subject ? 'error-subject' : undefined}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800"
                  >
                    <option value="">Sélectionnez un type</option>
                    <option value="web">Développement Web</option>
                    <option value="mobile">Application Mobile</option>
                    <option value="design">Design UX/UI</option>
                    <option value="consultation">Consultation</option>
                    <option value="maintenance">Support & Maintenance</option>
                    <option value="other">Autre</option>
                  </select>
                  {fieldErrors.subject && <p id="error-subject" className="mt-1 text-sm text-red-600">{fieldErrors.subject}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Votre Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  aria-invalid={!!fieldErrors.message}
                  aria-describedby={fieldErrors.message ? 'error-message' : undefined}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800 resize-none"
                  placeholder="Décrivez votre projet, vos idées, ou vos questions..."
                />
                {fieldErrors.message && <p id="error-message" className="mt-1 text-sm text-red-600">{fieldErrors.message}</p>}
                <input type="text" name="honeypot" value={formData.honeypot} onChange={handleChange} className="hidden" />
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={status === 'loading'}>
                {status === 'loading' ? 'Envoi en cours...' : 'Envoyer le Message'}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
