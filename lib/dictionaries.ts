import type { Locale } from "./i18n";

const fr = {
  meta: {
    title: "Johann Sourou | Développeur web freelance à Montréal",
    description:
      "Applications web sur mesure pour les PME, à prix fixe et livrées en 3 semaines. Développement Next.js et Supabase en sous-traitance pour les agences.",
  },
  nav: {
    offers: "Offres",
    projects: "Projets",
    process: "Méthode",
    about: "À propos",
    faq: "FAQ",
    contact: "Contact",
    cta: "Réserver un appel",
    switchLabel: "English",
    switchShort: "EN",
    menu: "Menu",
    close: "Fermer",
    elsewhere: "Ailleurs",
    caseStudy: "Étude de cas",
  },
  hero: {
    tag: "Freelance · Montréal",
    titleStart: "Votre fichier Excel, transformé en ",
    titleMark: "vraie",
    titleEnd: " application web.",
    text: "Des outils sur mesure pour les PME, à prix fixe et livrés en 3 semaines.",
    cta: "Réserver un appel gratuit de 20 min",
  },
  intro: {
    eyebrow: "Développeur full stack · Next.js + Supabase",
    line1: "Excel vous a mené loin.",
    line2: "Votre prochain outil ira plus loin.",
    scroll: "Faites défiler",
  },
  offers: {
    title: "Deux façons de travailler ensemble",
    text: "Une offre clé en main pour les PME, un renfort technique pour les agences.",
    items: [
      {
        id: "pme",
        audience: "Pour les PME",
        title: "Je remplace votre fichier Excel par une application web simple.",
        features: [
          "Connexion sécurisée pour votre équipe",
          "1 à 3 fonctions clés : suivi des jobs, soumissions, inventaire ou feuilles de temps",
          "Utilisable sur cellulaire",
          "Livraison en 3 semaines",
          "30 jours de corrections inclus",
        ],
        price: "À partir de 1 500 $ CA",
        terms: "Prix fixe. 50 % à la signature, 50 % à la livraison.",
        cta: "Réserver un appel gratuit",
        featured: true,
      },
      {
        id: "agences",
        audience: "Pour les agences",
        title: "Un développeur Next.js et Supabase en renfort, en marque blanche.",
        features: [
          "Développement front-end et back-end avec Next.js et Supabase",
          "En marque blanche : votre client ne voit que votre agence",
          "Code clair, prêt à être repris par votre équipe",
          "Un point d'avancement chaque semaine",
        ],
        price: "À partir de 55 $ CA/h",
        terms: "Facturation à l'heure, selon le mandat.",
        cta: "Discuter d'un mandat",
        featured: false,
      },
    ],
  },
  projects: {
    title: "Projets",
    text: "Des applications réelles, du problème à la mise en ligne.",
    problem: "Le problème",
    built: "Ce que j'ai construit",
    stack: "Stack",
    role: "Mon rôle",
    demo: "Voir la démo",
    code: "Voir le code",
    caseStudy: "Lire l'étude de cas",
  },
  process: {
    title: "Comment je travaille",
    text: "Quatre étapes simples, sans surprise.",
    steps: [
      {
        title: "Appel gratuit",
        text: "20 minutes pour comprendre votre besoin. Sans engagement.",
      },
      {
        title: "Soumission à prix fixe",
        text: "Un prix et un échéancier écrits, avant tout travail.",
      },
      {
        title: "Développement",
        text: "Une démo chaque semaine : vous voyez l'application avancer.",
      },
      {
        title: "Livraison",
        text: "Mise en ligne, puis 30 jours de corrections inclus.",
      },
    ],
  },
  guarantees: {
    title: "Mes garanties",
    items: [
      {
        title: "Prix fixe",
        text: "Le prix est fixé avant de commencer. Pas de surprise sur la facture.",
      },
      {
        title: "Le code vous appartient",
        text: "À la livraison, vous recevez le code source et tous les accès.",
      },
      {
        title: "Communication chaque semaine",
        text: "Une démo et un point d'avancement, chaque semaine.",
      },
    ],
  },
  about: {
    title: "À propos",
    paragraphs: [
      "Je suis Johann Sourou, développeur full stack basé à Montréal.",
      "Diplômé en mathématiques et informatique de l'Université de Montréal, j'ai 2 ans d'expérience.",
      "Je construis des outils simples et fiables, et je les livre à temps.",
    ],
    cv: "Voir mon CV",
    photoAlt: "Portrait de Johann Sourou",
  },
  faq: {
    title: "Questions fréquentes",
    items: [
      {
        q: "Combien de temps faut-il pour obtenir mon application ?",
        a: "Environ 3 semaines pour l'offre PME. Le délai exact est écrit dans la soumission.",
      },
      {
        q: "Combien ça coûte ?",
        a: "À partir de 1 500 $ CA, à prix fixe. 50 % à la signature, 50 % à la livraison.",
      },
      {
        q: "Où l'application est-elle hébergée ?",
        a: "Sur des services reconnus comme Supabase, avec des comptes à votre nom. Les frais d'hébergement sont indiqués dans la soumission.",
      },
      {
        q: "Et après les 30 jours de corrections ?",
        a: "Je peux assurer la maintenance à la demande. Vous restez libre de la confier à quelqu'un d'autre.",
      },
      {
        q: "À qui appartient le code ?",
        a: "À vous. Le code source et tous les accès vous sont remis à la livraison.",
      },
    ],
  },
  contact: {
    title: "Parlons de votre projet",
    text: "Un appel gratuit de 20 minutes pour voir si je peux vous aider.",
    cta: "Réserver un appel gratuit",
    emailLabel: "Ou écrivez-moi :",
    formTitle: "Vous préférez écrire ?",
    name: "Nom",
    email: "Courriel",
    message: "Votre projet en quelques lignes",
    send: "Envoyer",
    sending: "Envoi…",
    success: "Merci, votre message est bien envoyé. Je vous réponds rapidement.",
    error: "L'envoi a échoué. Écrivez-moi directement par courriel.",
    subject: "Nouveau message depuis johannsourou.ca",
  },
  caseStudy: {
    features: "Ce que fait l'application",
    highlights: "Ce qui compte pour le client",
    numbers: "En chiffres",
    underTheHood: "Sous le capot",
    underTheHoodText: "Les choix techniques, pour les agences et les équipes de développement.",
    ctaTitle: "Un projet semblable en tête ?",
    ctaText: "Parlons-en lors d'un appel gratuit de 20 minutes.",
    next: "Projet suivant",
    back: "Tous les projets",
  },
  footer: {
    rights: "Tous droits réservés.",
  },
};

export type Dictionary = typeof fr;

const en: Dictionary = {
  meta: {
    title: "Johann Sourou | Freelance web developer in Montreal",
    description:
      "Custom web apps for small businesses, at a fixed price and delivered in 3 weeks. White-label Next.js and Supabase development for agencies.",
  },
  nav: {
    offers: "Services",
    projects: "Projects",
    process: "Process",
    about: "About",
    faq: "FAQ",
    contact: "Contact",
    cta: "Book a call",
    switchLabel: "Français",
    switchShort: "FR",
    menu: "Menu",
    close: "Close",
    elsewhere: "Elsewhere",
    caseStudy: "Case study",
  },
  hero: {
    tag: "Freelance · Montreal",
    titleStart: "Your Excel file, turned into a ",
    titleMark: "real",
    titleEnd: " web app.",
    text: "Custom tools for small businesses, at a fixed price, delivered in 3 weeks.",
    cta: "Book a free 20-min call",
  },
  intro: {
    eyebrow: "Full stack developer · Next.js + Supabase",
    line1: "Excel got you this far.",
    line2: "Your next tool will take you further.",
    scroll: "Scroll to explore",
  },
  offers: {
    title: "Two ways to work together",
    text: "A turnkey offer for small businesses, extra hands for agencies.",
    items: [
      {
        id: "pme",
        audience: "For small businesses",
        title: "I replace your Excel file with a simple web app.",
        features: [
          "Secure login for your team",
          "1 to 3 key features: job tracking, quotes, inventory or timesheets",
          "Works on mobile",
          "Delivered in 3 weeks",
          "30 days of fixes included",
        ],
        price: "From CA$1,500",
        terms: "Fixed price. 50% at signing, 50% on delivery.",
        cta: "Book a free call",
        featured: true,
      },
      {
        id: "agences",
        audience: "For agencies",
        title: "A white-label Next.js and Supabase developer for your team.",
        features: [
          "Front-end and back-end development with Next.js and Supabase",
          "White-label: your client only sees your agency",
          "Clean code, ready for your team to take over",
          "A progress update every week",
        ],
        price: "From CA$55/h",
        terms: "Hourly billing, based on the engagement.",
        cta: "Discuss an engagement",
        featured: false,
      },
    ],
  },
  projects: {
    title: "Projects",
    text: "Real applications, from problem to launch.",
    problem: "The problem",
    built: "What I built",
    stack: "Stack",
    role: "My role",
    demo: "View demo",
    code: "View code",
    caseStudy: "Read the case study",
  },
  process: {
    title: "How I work",
    text: "Four simple steps, no surprises.",
    steps: [
      {
        title: "Free call",
        text: "20 minutes to understand your needs. No commitment.",
      },
      {
        title: "Fixed-price quote",
        text: "A written price and timeline, before any work begins.",
      },
      {
        title: "Development",
        text: "A demo every week, so you see the app take shape.",
      },
      {
        title: "Delivery",
        text: "Launch, then 30 days of fixes included.",
      },
    ],
  },
  guarantees: {
    title: "My guarantees",
    items: [
      {
        title: "Fixed price",
        text: "The price is set before we start. No surprise on the invoice.",
      },
      {
        title: "You own the code",
        text: "On delivery, you get the source code and every access.",
      },
      {
        title: "Weekly communication",
        text: "A demo and a progress update, every week.",
      },
    ],
  },
  about: {
    title: "About",
    paragraphs: [
      "I'm Johann Sourou, a full stack developer based in Montreal.",
      "I hold a degree in mathematics and computer science from Université de Montréal and have 2 years of experience.",
      "I build simple, reliable tools, and I deliver them on time.",
    ],
    cv: "View my resume",
    photoAlt: "Portrait of Johann Sourou",
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      {
        q: "How long until my app is ready?",
        a: "About 3 weeks for the small-business offer. The exact timeline is written in the quote.",
      },
      {
        q: "How much does it cost?",
        a: "From CA$1,500, at a fixed price. 50% at signing, 50% on delivery.",
      },
      {
        q: "Where is the app hosted?",
        a: "On trusted services such as Supabase, with accounts in your name. Hosting costs are listed in the quote.",
      },
      {
        q: "What happens after the 30 days of fixes?",
        a: "I can handle maintenance on demand. You remain free to hand it to someone else.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The source code and every access are handed over on delivery.",
      },
    ],
  },
  contact: {
    title: "Let's talk about your project",
    text: "A free 20-minute call to see whether I can help.",
    cta: "Book a free call",
    emailLabel: "Or email me:",
    formTitle: "Prefer to write?",
    name: "Name",
    email: "Email",
    message: "Your project in a few lines",
    send: "Send",
    sending: "Sending…",
    success: "Thank you, your message was sent. I'll get back to you soon.",
    error: "Sending failed. Please email me directly.",
    subject: "New message from johannsourou.ca",
  },
  caseStudy: {
    features: "What the app does",
    highlights: "What matters to the client",
    numbers: "By the numbers",
    underTheHood: "Under the hood",
    underTheHoodText: "The technical choices, for agencies and development teams.",
    ctaTitle: "Have a similar project in mind?",
    ctaText: "Let's talk during a free 20-minute call.",
    next: "Next project",
    back: "All projects",
  },
  footer: {
    rights: "All rights reserved.",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
