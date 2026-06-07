import { SectionTitle, Card } from '@/components/ui';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Jean Dupont',
    company: 'Tech Solutions Inc.',
    role: 'CEO',
    content: 'OchoKOM a transformé notre infrastructure digitale. Excellent service et support.',
    rating: 5,
  },
  {
    name: 'Marie Martin',
    company: 'Digital Marketing Co.',
    role: 'Directrice',
    content: 'Les solutions proposées ont dépassé nos attentes. Équipe très professionnelle.',
    rating: 5,
  },
  {
    name: 'Pierre Durand',
    company: 'Commerce Online Ltd.',
    role: 'Responsable IT',
    content: 'Partnership fructueuse depuis 2 ans. Très recommandé pour tout projet web.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Ce que Disent nos Clients"
          subtitle="Découvrez les expériences de nos clients satisfaits"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index}>
              <div className="flex items-center space-x-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-accent text-accent" />
                ))}
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 mb-6 italic">
                "{testimonial.content}"
              </p>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {testimonial.role} at {testimonial.company}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
