import HeroSection from '@/components/sections/HeroSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import CTASection from '@/components/sections/CTASection';

export const metadata = {
  title: 'Développeur indépendant à la création de solutions web',
  description: 'Développeur indépendant pour la création d’applications web, de plateformes et d’interfaces modernes adaptées à des projets concrets.',
};

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}
