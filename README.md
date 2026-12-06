# OchoKOM

Portfolio professionnel de Martin Ocho et présentation de son activité indépendante OchoKOM. Les projets sont ajoutés depuis une page d’administration privée et n’apparaissent publiquement que lorsqu’ils sont publiés.

## Développement

Prérequis : Node.js et une base de données PostgreSQL.

1. Installer les dépendances : `npm install`
2. Copier `.env.example` vers `.env` et configurer `DATABASE_URL` et `ADMIN_SESSION_SECRET`.
3. Créer/synchroniser le schéma : `npx prisma db push`. Pour une base existante contenant déjà des projets, appliquez d’abord `prisma/migrations/20261206200000_add_project_slugs/migration.sql` avec votre client PostgreSQL afin de renseigner les slugs des projets existants.
4. Démarrer le site : `npm run dev`

Le secret de session doit être aléatoire et contenir au moins 32 caractères. Ne placez jamais sa valeur réelle dans `.env.example` ni dans Git. Pour créer l’unique compte admin, exécutez `npm run admin:create` depuis un terminal local interactif. Le script demande les informations, masque le mot de passe, le hache avec scrypt avant stockage et refuse de s’exécuter en mode production. Il demande aussi une confirmation de l’hôte de base de données avant toute écriture.

L’administration est accessible à `/admin/login` avec l’identifiant ou l’e-mail et le mot de passe créés par le script. Elle permet d’ajouter, modifier et supprimer des projets, leurs images/logos, et de choisir lesquels sont publiés. Pour un média local, placez le fichier dans `public/` et indiquez son chemin (`/projets/image.png`); les URL externes doivent utiliser HTTPS. Les routes API d’administration vérifient également la session.

Les anciennes tables de messages et de témoignages sont conservées dans le schéma Prisma afin de ne pas supprimer de données existantes par inadvertance. Elles ne sont plus utilisées par les pages ni les API du site.
