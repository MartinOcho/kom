import Link from 'next/link';
import { Button } from '@/components/ui';
import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-secondary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h2 className="text-4xl font-bold mb-4">
          Vous Avez un Projet en Tête ?
        </h2>
        
        <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
          Parlons de vos idées et découvrez comment je peux vous aider à les transformer en réalité.
        </p>

        <Link href="/contact">
          <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
            Commençons !
            <ArrowRight className="ml-2" size={20} />
          </Button>
        </Link>
      </div>
    </section>
  );
}
