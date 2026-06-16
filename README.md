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
