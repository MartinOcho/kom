import HeroSection from '@/components/sections/HeroSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import CTASection from '@/components/sections/CTASection';

export const metadata = {
  title: 'Développeur web freelance | OchoKOM',
  description: 'Développeur web freelance pour la création de sites, applications et interfaces web utiles, claires et adaptées à des projets concrets.',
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
