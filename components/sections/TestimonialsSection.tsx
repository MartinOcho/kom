'use client';

import { useEffect, useState } from 'react';
import { SectionTitle, Card } from '@/components/ui';
import { Star } from 'lucide-react';

type Testimonial = {
  id: string;
  name: string;
  company?: string | null;
  role?: string | null;
  content: string;
  rating: number;
};

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    fetch('/api/testimonials')
      .then((response) => response.json())
      .then((data) => {
        if (!active) return;
        setTestimonials(data.testimonials ?? []);
      })
      .catch(() => {
        if (!active) return;
        setTestimonials([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Témoignages"
          subtitle="Les retours partagés à propos de notre collaboration"
        />

        {loading ? (
          <div className="text-sm text-gray-600 dark:text-gray-400" role="status" aria-live="polite">
            Chargement des témoignages…
          </div>
        ) : testimonials.length === 0 ? (
          <div className="max-w-2xl mx-auto rounded-xl border border-dashed border-gray-300 bg-white p-6 text-center text-gray-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
            Aucun témoignage n’est encore publié. Vous pouvez en ajouter via l’API backend ou via la base de données du site.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" aria-busy={loading}>
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id}>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} size={16} className="text-accent" aria-hidden={true} />
                    ))}
                  </div>
                  {testimonial.company && (
                    <div className="text-sm text-gray-600 dark:text-gray-400">{testimonial.company}</div>
                  )}
                </div>

                <p className="text-gray-700 dark:text-gray-300 mb-6">“{testimonial.content}”</p>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <p className="font-semibold">{testimonial.name}</p>
                  {testimonial.role && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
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
