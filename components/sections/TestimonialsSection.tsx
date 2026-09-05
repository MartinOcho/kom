import { SectionTitle, Card } from '@/components/ui';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Alice Kavunga',
    company: 'E-commerce Startup',
    role: 'Fondatrice',
    content: 'Martin a complètement transformé notre plateforme web. Un travail de qualité exceptionnelle, très professionnel.',
    rating: 5,
  },
  {
    name: 'Joseph Mabuti',
    company: 'Fintech Innovation',
    role: 'Product Manager',
    content: 'L\'application mobile qu\'il a développée dépasse complètement nos attentes. Un vrai partenaire de confiance.',
    rating: 5,
  },
  {
    name: 'Sophie Laurent',
    company: 'Agence Marketing Digital',
    role: 'Directrice Projets',
    content: 'Travail remarquable, excellente communication et livrables toujours à temps. Je recommande vivement Martin.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Retours de Mes Clients"
          subtitle="Ce que mes clients disent de mon travail"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index}>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} size={16} className="text-accent" />
                    ))}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{testimonial.company}</div>
                </div>

                <p className="text-gray-700 dark:text-gray-300 mb-6">"{testimonial.content}"</p>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.role}
                  </p>
                </div>
              </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
