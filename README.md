# Johann Sourou | Développeur web freelance

Site de mon activité de développeur freelance à Montréal : applications web sur mesure pour les PME et développement Next.js/Supabase en sous-traitance pour les agences.

Next.js (App Router) + Tailwind, en français (`/`) et en anglais (`/en`), exporté en site statique pour Cloudflare Pages.

## Modifier le contenu

| Quoi | Où |
| --- | --- |
| URL du site, courriel, lien Cal.com, liens, CV, photo | `lib/site.ts` |
| Textes de la page d'accueil (FR et EN) | `lib/dictionaries.ts` |
| Projets et études de cas | `lib/projects.ts` |
| Photo « À propos » | `public/images/johann.jpg` (affichée automatiquement au prochain build) |

## Développement

```bash
npm install
cp .env.example .env.local   # puis renseigner NEXT_PUBLIC_WEB3FORMS_KEY
npm run dev
```

## Déploiement (Cloudflare Pages)

- Commande de build : `npm run build`
- Dossier de sortie : `out`
- Variable d'environnement : `NEXT_PUBLIC_WEB3FORMS_KEY` (clé Web3Forms du formulaire de contact)


https://johannsourou.pages.dev/
