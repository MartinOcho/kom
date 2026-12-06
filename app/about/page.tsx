export const metadata = {
  title: 'OchoKOM',
  description: 'Présentation de l’entreprise OchoKOM.',
};

export default function AboutPage() {
  return (
    <section className="bg-white py-24 dark:bg-dark">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-primary">Présentation</p>
        <h1 className="mb-8 text-4xl font-semibold text-primary">OchoKOM</h1>
        <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400">
          OchoKOM est l’activité indépendante de Martin Ocho dédiée à la conception et au développement de produits numériques.
          Cette présentation accompagne le portfolio des projets réalisés et publiés par OchoKOM.
        </p>
      </div>
    </section>
  );
}
