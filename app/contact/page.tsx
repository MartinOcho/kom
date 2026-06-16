'use client';

import { useState } from 'react';
import { Button, Card } from '@/components/ui';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center bg-gradient-to-br from-white to-blue-50 dark:from-dark dark:to-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4 text-gradient">Parlons de votre projet</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Avez-vous une idée de projet ? Une question ? Je serais ravi de vous entendre.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white dark:bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Contact Info */}
            <Card>
              <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center text-white mb-4">
                <Mail size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <a href="mailto:martin@ochokom.com" className="text-primary hover:underline">
                martin@ochokom.com
              </a>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-gradient-to-r from-secondary to-accent rounded-lg flex items-center justify-center text-white mb-4">
                <Phone size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Téléphone</h3>
              <a href="tel:+243859528579" className="text-primary hover:underline">
                +243 859 528 579
              </a>
            </Card>

            <Card>
              <div className="w-12 h-12 bg-gradient-to-r from-accent to-primary rounded-lg flex items-center justify-center text-white mb-4">
                <MapPin size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Localisation</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Disponible pour des projets distants
              </p>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <Card>
              {submitted && (
                <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-lg flex items-center space-x-2">
                  <MessageSquare size={20} />
                  <span>Merci ! J'ai reçu votre message et vous répondrai rapidement.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Nom</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800"
                      placeholder="Votre nom"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Téléphone (optionnel)</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800"
                      placeholder="+243 859 528 579"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Type de Projet</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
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
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Votre Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800 resize-none"
                    placeholder="Décrivez votre projet, vos idées, ou vos questions..."
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Envoyer le Message
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Next Steps Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Après votre message</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white mx-auto mb-4 text-lg font-bold">
                1
              </div>
              <h3 className="font-bold mb-2">Réponse rapide</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Je vous répondrai dans les 24 heures
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white mx-auto mb-4 text-lg font-bold">
                2
              </div>
              <h3 className="font-bold mb-2">Consultation Gratuite</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Discutons de vos idées et de la meilleure approche
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white mx-auto mb-4 text-lg font-bold">
                3
              </div>
              <h3 className="font-bold mb-2">Devis Détaillé</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Recevez un devis personnalisé pour votre projet
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
