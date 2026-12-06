export const metadata = {
  title: 'À propos',
  description: 'Présentation de Martin Ocho et de son activité indépendante OchoKOM.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <div>
      <section className="bg-white py-20 dark:bg-dark md:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            À propos
          </p>
          <h1 className="mb-8 text-4xl font-semibold text-primary md:text-5xl">
            Martin Ocho
          </h1>
          <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            <p>
              Martin Ocho est développeur web indépendant. Il intervient dans la conception et la
              réalisation de produits numériques, avec une attention portée à l’utilité, à la
              qualité technique et à l’expérience des personnes qui les utilisent.
            </p>
            <p>
              Son approche couvre les différentes étapes d’un projet, de la compréhension du besoin
              et de la conception des interfaces jusqu’au développement et à la mise en ligne.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-semibold text-primary">OchoKOM</h2>
          <p className="max-w-3xl text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            OchoKOM est l’activité indépendante de Martin Ocho, consacrée à la conception et au
            développement de produits numériques. Ce portfolio rassemble une sélection de ses
            réalisations et présente le travail mené dans le cadre de cette activité.
          </p>
        </div>
      </section>
    </div>
  );
}
