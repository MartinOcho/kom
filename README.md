# Martin Ocho - Portfolio & Services

Site personnel de Martin Ocho, développeur indépendant. Présente mes services, mon expertise et mes projets.

Construit avec **Next.js 14**, **TypeScript**, **Tailwind CSS** et **Lucide React Icons**.

## 🎯 À Propos

Ce site présente Martin Ocho, développeur indépendant passionné par la création d'applications innovantes et la résolution de problèmes technologiques. Les services offerts incluent :

- Développement d'applications web
- Applications mobiles
- Design UX/UI
- Backend & Architecture de données
- Intégration d'APIs
- Consultation technologique

## 🚀 Démarrage Rapide

### Prérequis
- Node.js 18+ 
- npm ou yarn

### Installation

1. **Cloner le repository ou naviguer au dossier du projet**
```bash
cd ochokom
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Démarrer le serveur de développement**
```bash
npm run dev
```

4. **Ouvrir le navigateur**
Accédez à [http://localhost:3000](http://localhost:3000)

## 📂 Structure du Projet

```
ochokom/
├── app/                      # Next.js App Router
│   ├── about/               # À Propos - Martin Ocho
│   ├── features/            # Services & Expertise
│   ├── pricing/             # Tarifs & Plans
│   ├── contact/             # Formulaire de contact
│   ├── layout.tsx           # Layout principal
│   └── page.tsx             # Page d'accueil
├── components/              # Composants React
│   ├── layout/             # Header, Footer
│   ├── sections/           # Sections réutilisables (Hero, Services, etc)
│   └── ui/                 # Composants UI de base (Button, Card, etc)
├── lib/                    # Utilitaires
├── public/                 # Fichiers statiques
├── styles/                 # Styles globaux
├── tailwind.config.js      # Configuration Tailwind
└── package.json
```

## 🎨 Technologie Utilisée

- **Framework**: Next.js 14 (App Router)
- **Langage**: TypeScript
- **Styling**: Tailwind CSS
- **Icônes**: Lucide React
- **SEO**: Next.js Metadata API

## 📄 Pages Principales

- **Accueil** (`/`) - Landing page avec sections hero, services, témoignages, CTA
- **À Propos** (`/about`) - Présentation de Martin Ocho, expertise, philosophie
- **Services** (`/features`) - Tous les services et domaines d'expertise
- **Tarifs** (`/pricing`) - Plans de tarification (Consultation, Projet Standard, Projet Custom)
- **Contact** (`/contact`) - Formulaire de contact avec étapes suivantes

## 🎯 Fonctionnalités

- ✅ Design responsive (mobile, tablet, desktop)
- ✅ Dark mode support
- ✅ Optimisation SEO complète
- ✅ Formulaire de contact fonctionnel
- ✅ Composants réutilisables
- ✅ Animations et transitions fluides
- ✅ Performance optimisée
- ✅ Icônes Lucide React

## 🔧 Scripts Disponibles

```bash
# Démarrage en développement
npm run dev

# Build production
npm run build

# Démarrage en production
npm start

# Lint
npm run lint
```

## 🌈 Palette de Couleurs

- **Primaire**: #04A9FB (Bleu)
- **Secondaire**: #04A9FB (Bleu)
- **Accent**: #04A9FB (Bleu)
- **Dark**: #0F1419 (Bleu très foncé)
- **Light**: #EEF5FC (Bleu très pâle)

## 📱 Responsive Design

Le site est entièrement responsive avec breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## ✏️ Personnalisation

### Modifier les informations de contact
Éditer les fichiers suivants:
- [components/layout/Footer.tsx](components/layout/Footer.tsx) - Informations de pied de page
- [app/contact/page.tsx](app/contact/page.tsx) - Détails de contact

### Ajouter des images
1. Placer les images dans le dossier `public/`
2. Utiliser le composant Image de Next.js:
```tsx
import Image from 'next/image';
<Image src="/image.png" alt="Description" width={800} height={600} />
```

### Modifier les couleurs
Éditer [tailwind.config.js](tailwind.config.js):
```js
theme: {
  extend: {
    colors: {
      primary: '#YOUR_COLOR',
      // ...
    },
  },
}
```

## 🚀 Déploiement

### Vercel (Recommandé)
1. Push vers GitHub
2. Connexion à [Vercel](https://vercel.com)
3. Importer le projet
4. Déploiement automatique

### Autres Plateformes
Le projet peut être déployé sur:
- Netlify
- AWS Amplify
- Google Cloud Run
- Heroku

## 📞 Support & Contact

Pour des questions ou demandes:
- 📧 Email: contact@ochokom.com
- 📱 Téléphone: +243 859 528 579
- 📍 Localisation: Kinshasa, RDC

## 📝 License

Copyright © 2024 OchoKOM. Tous droits réservés.

## 👨‍💻 Développé par

OchoKOM - Solutions Digitales Innovantes

---

**Note**: Ce projet est un starter template. N'hésitez pas à le personnaliser selon vos besoins.

## 🧾 Documentation Technique et Opérations (Résumé des changements)

Cette section décrit les opérations réalisées pendant l'audit et les améliorations de qualité appliquées — utile pour les développeurs et pour les déploiements.

- Endpoint API `POST /api/contact` implémenté avec validation `zod` et persistance via `Prisma` (`ContactMessage`). Fallback en écriture locale `data/contacts.json` si la base est indisponible.
- Middleware sécurité ajouté (`middleware.ts`) pour en-têtes HTTP (HSTS, CSP, X-Frame-Options, etc.).
- Sitemap dynamique ajouté: `GET /sitemap.xml` (`app/sitemap/route.ts`).
- `public/robots.txt` ajouté pointant vers le sitemap.
- Accessibilité: lien "Aller au contenu" (`skip link`), attributs ARIA améliorés dans `Header`, et `aria-invalid` + `aria-describedby` sur le formulaire de contact.
- Performance: police optimisée via `next/font` (Google `Inter`) et utilisation de `next/image` pour l'image de profil (`/about`).

## ⚙️ Commandes utiles

Installez les dépendances et démarrez le serveur:
```bash
npm install
npm run dev
```

Type-check:
```bash
npx tsc --noEmit
```

Prisma (générer client, appliquer schéma, ouvrir studio):
```bash
npx prisma generate
npx prisma db push        # synchronise le schéma sans reset
# ou, pour migrations contrôlées:
npx prisma migrate dev --name my_migration
npx prisma studio --port 5555
```

Tests (si ajoutés):
```bash
# Exemples: jest, vitest selon configuration
npm run test
```

## 🔤 Activer une police self-hosted (variable / locale)

Si vous souhaitez self-héberger une police variable (ex: `Inter Variable`), procédez comme suit:

1. Placez votre fichier variable (ex: `Inter-Variable.woff2`) dans `public/fonts/`.
2. Décommentez ou ajoutez la configuration `next/font/local` dans `app/layout.tsx` et appliquez la classe CSS fournie.

Exemple (snippet à placer dans `app/layout.tsx`):
```ts
// import localFont from 'next/font/local'
// const interLocal = localFont({
//   src: [{ path: '../../public/fonts/Inter-Variable.woff2', weight: '100 900', style: 'normal' }],
//   variable: '--font-inter-local',
//   display: 'swap',
// })
// <body className={`${interLocal.variable} ${inter.className}`}>
```

Remarque: pour des raisons de licences, n'ajoutez que des polices que vous êtes autorisé à héberger.

## 🖼️ Optimisation des images

- Utilisez `next/image` pour les images critiques (profil, illustrations) afin d'activer le lazy-loading, le redimensionnement et l'optimisation automatique.
- Les icônes/favicons restent en `public/` et sont référencés via `<link>` dans `app/layout.tsx`.

## 🔒 Sécurité et bonnes pratiques

- Stocker les secrets dans un fichier `.env` (non versionné). Ex: `DATABASE_URL` pour Prisma.
- Exécuter `npx prisma migrate dev` en environnement de développement; utiliser des migrations contrôlées en production.

## 🔁 Choses à vérifier après déploiement

- Variables d'environnement en CI/CD (DATABASE_URL, NEXT_PUBLIC_SITE_URL).
- Accès au stockage de polices si self-hosted.
- Configuration des en-têtes de sécurité côté hébergeur (certaines plateformes réécrivent CSP/HSTS).

---

Si vous voulez, je peux :
- ajouter un script pour remplacer automatiquement les `<img>` restants par `next/image` (sécurité: manuel recommandé),
- créer des tests d'intégration pour l'API `contact`,
- préparer un workflow GitHub Actions pour build + tests + lint.
