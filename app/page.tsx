import ProjectsSection from '@/components/sections/ProjectsSection';

export const metadata = {
  title: 'Portfolio | OchoKOM',
  description: 'Portfolio des projets publiés par OchoKOM.',
};

export default function Home() {
  return (
    <div>
      <section className="bg-white py-24 dark:bg-dark">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-primary">OchoKOM</p>
          <h1 className="text-4xl font-semibold text-primary md:text-5xl">Portfolio</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            Retrouvez ici les projets présentés par OchoKOM.
          </p>
        </div>
      </section>
      <ProjectsSection />
    </div>
  );
}
