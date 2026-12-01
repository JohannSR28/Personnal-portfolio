// Configuration centrale du site : modifiez ces valeurs ici, et nulle part ailleurs.

export const site = {
  name: "Johann Sourou",

  // URL de production (sans barre oblique finale). Sert aux métadonnées SEO et au sitemap.
  siteUrl: "https://johannsourou.ca",

  // Courriel affiché sur le site. À remplacer par contact@johannsourou.ca.
  email: "souroujohann82@gmail.com",

  // Lien Cal.com pour l'appel gratuit de 20 minutes.
  // PROVISOIRE : remplacez-le par votre vrai lien Cal.com.
  bookingUrl: "https://cal.com/johannsourou/appel-20-min",

  // Clé Web3Forms : définie dans la variable d'environnement NEXT_PUBLIC_WEB3FORMS_KEY
  // (fichier .env.local en local, réglages du projet sur Cloudflare Pages).
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",

  github: "https://github.com/JohannSR28",
  linkedin: "https://www.linkedin.com/in/johann-sourou-8b351129a/",

  cv: {
    fr: "/Johann_Sourou_f.pdf",
    en: "/Johann_Sourou_e.pdf",
  },

  // Photo pour la section « À propos ». Tant que le fichier n'existe pas dans /public,
  // un monogramme s'affiche à la place.
  photo: "/images/johann.jpg",
} as const;
