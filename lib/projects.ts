import type { Locale } from "./i18n";

type Localized<T> = Record<Locale, T>;

export type ProjectContent = {
  tagline: string; // une ligne, sous le titre
  problem: string;
  built: string; // résumé court pour la page d'accueil
  role: string;
  features: string[];
  highlights?: string[]; // en langage simple, pour un client non technique
  numbers?: { value: string; label: string }[]; // chiffres réels uniquement
  underTheHood?: string[]; // section technique, pour les agences
};

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: Localized<string>;
};

export type Project = {
  slug: string;
  name: string;
  stack: string[];
  demoUrl: string | null;
  codeUrl: string | null;
  // Vraies captures d'écran (la première sert d'aperçu sur la page d'accueil).
  images: ProjectImage[];
  // Vidéo de démonstration : affichée à la place de la première capture.
  video?: { src: string; poster: string };
  content: Localized<ProjectContent>;
};

// L'ordre du tableau est l'ordre d'affichage : Tactorelia est le projet vedette.
export const projects: Project[] = [
  {
    slug: "tactorelia",
    name: "Tactorelia",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase (Postgres, RLS, Realtime, pg_cron)",
      "API PawaPay v2",
      "next-intl",
      "Zod",
      "Vitest",
      "Upstash Redis",
    ],
    demoUrl: "https://www.tactorelia.com/",
    codeUrl: null, // code privé
    images: [
      { src: "/media/tactorelia/a.webp", width: 1600, height: 909, alt: { fr: "Page d'accueil de Tactorelia", en: "Tactorelia home page" } },
      { src: "/media/tactorelia/b.webp", width: 1600, height: 1032, alt: { fr: "Section « Le constat » de la page d'accueil", en: "Problem section of the home page" } },
    ],
    content: {
      fr: {
        tagline:
          "Une marketplace de tutorat pour l'Afrique francophone, avec de vrais paiements.",
        problem:
          "Les élèves doivent trouver un tuteur fiable, réserver et payer en ligne, souvent sans carte bancaire.",
        built:
          "Une plateforme complète : recherche de tuteurs, réservation, paiement Mobile Money, visio et messagerie.",
        role: "Cofondateur. J'ai conçu et développé seul la plateforme, de bout en bout, pour de vrais utilisateurs.",
        features: [
          "Recherche de tuteurs et réservation de séances",
          "Paiement d'avance par Mobile Money",
          "Lien Google Meet créé automatiquement quand le tuteur accepte",
          "Remboursement automatique si le tuteur refuse",
          "Versement au tuteur après la séance",
          "Messagerie en temps réel",
          "4 langues, une vingtaine de pays",
        ],
        highlights: [
          "Des paiements réels et fiables : jamais de double paiement ni de double versement.",
          "Impossible de réserver deux fois le même créneau : la base de données l'empêche.",
          "Les remboursements se font tout seuls, sans intervention manuelle.",
          "5 modes de paiement, activables sans remettre le site en ligne.",
          "La sécurité est vérifiée à chaque niveau : accès, données et paiements.",
        ],
        numbers: [
          { value: "~48", label: "migrations SQL versionnées" },
          { value: "~129", label: "fichiers de tests automatisés" },
          { value: "4", label: "langues" },
          { value: "4", label: "tâches planifiées" },
        ],
        underTheHood: [
          "Webhooks PawaPay signés, vérifiés avant tout traitement.",
          "Idempotence sur les dépôts, remboursements et versements : un événement reçu deux fois n'a qu'un seul effet.",
          "Contrainte d'exclusion Postgres sur les créneaux : la base refuse les chevauchements, pas seulement l'application.",
          "Architecture Route → Service → Repository : logique métier isolée et testable.",
          "Row Level Security Supabase, validation des entrées avec Zod, limitation de débit avec Upstash Redis.",
          "Tâches planifiées avec pg_cron et messagerie avec Supabase Realtime.",
        ],
      },
      en: {
        tagline:
          "A tutoring marketplace for French-speaking Africa, with real payments.",
        problem:
          "Students need to find a reliable tutor, book and pay online, often without a credit card.",
        built:
          "A complete platform: tutor search, booking, Mobile Money payment, video calls and messaging.",
        role: "Co-founder. I designed and built the platform alone, end to end, for real users.",
        features: [
          "Tutor search and session booking",
          "Upfront payment with Mobile Money",
          "Google Meet link created automatically when the tutor accepts",
          "Automatic refund if the tutor declines",
          "Tutor payout after the session",
          "Real-time messaging",
          "4 languages, about twenty countries",
        ],
        highlights: [
          "Real, reliable payments: never a double charge or a double payout.",
          "The same time slot can never be booked twice: the database prevents it.",
          "Refunds happen on their own, with no manual work.",
          "5 payment methods that can be switched on without redeploying the site.",
          "Security is enforced at every level: access, data and payments.",
        ],
        numbers: [
          { value: "~48", label: "versioned SQL migrations" },
          { value: "~129", label: "automated test files" },
          { value: "4", label: "languages" },
          { value: "4", label: "scheduled jobs" },
        ],
        underTheHood: [
          "Signed PawaPay webhooks, verified before any processing.",
          "Idempotent deposits, refunds and payouts: an event received twice has a single effect.",
          "Postgres exclusion constraint on time slots: the database rejects overlaps, not just the app.",
          "Route → Service → Repository architecture: isolated, testable business logic.",
          "Supabase Row Level Security, input validation with Zod, rate limiting with Upstash Redis.",
          "Scheduled jobs with pg_cron and messaging with Supabase Realtime.",
        ],
      },
    },
  },
  {
    slug: "jobtrack-ai",
    name: "JobTrack AI",
    stack: [
      "Next.js 15",
      "TypeScript",
      "Supabase (Postgres + Auth)",
      "OpenAI (GPT-4.1 mini)",
      "Gmail API",
      "Microsoft Graph API",
      "Stripe Checkout",
      "Tailwind",
      "shadcn/ui",
    ],
    demoUrl: "https://jobtrackai-three.vercel.app/login-page",
    codeUrl: null, // dépôt public github.com/JohannSR28/jobtrackai, lien retiré à la demande
    images: [
      { src: "/media/jobtrackai/e.webp", width: 1600, height: 900, alt: { fr: "Tableau de bord des candidatures de JobTrack AI", en: "JobTrack AI applications dashboard" } },
      { src: "/media/jobtrackai/a.webp", width: 1600, height: 753, alt: { fr: "Page d'accueil de JobTrack AI", en: "JobTrack AI landing page" } },
      { src: "/media/jobtrackai/d.webp", width: 1600, height: 911, alt: { fr: "Achat de crédits avec Stripe", en: "Buying credits with Stripe" } },
      { src: "/media/jobtrackai/b.webp", width: 1600, height: 900, alt: { fr: "Connexion avec Google ou Outlook", en: "Sign in with Google or Outlook" } },
      { src: "/media/jobtrackai/c.webp", width: 1600, height: 908, alt: { fr: "Paramètres et historique des scans", en: "Settings and scan history" } },
      { src: "/media/jobtrackai/f.webp", width: 1600, height: 800, alt: { fr: "Appel à l'action de la page d'accueil", en: "Landing page call to action" } },
    ],
    content: {
      fr: {
        tagline:
          "Un SaaS qui suit automatiquement vos candidatures à partir de vos courriels.",
        problem:
          "Quand on postule à des dizaines d'offres, les réponses se perdent dans la boîte courriel.",
        built:
          "Un tableau de bord qui lit Gmail ou Outlook et classe chaque candidature par entreprise, poste et statut.",
        role: "Projet personnel, conçu et développé seul.",
        features: [
          "Connexion à Gmail et Outlook (OAuth)",
          "Scan initial, puis analyse des nouveaux courriels",
          "Détection du statut de chaque candidature par l'IA",
          "Regroupement par entreprise et par poste",
          "Historique de chaque candidature",
          "Tableau de bord et statistiques",
          "Crédits avec paiement Stripe",
        ],
        underTheHood: [
          "OAuth Gmail et Microsoft Graph, avec scan initial puis incrémental.",
          "Analyse de chaque courriel par GPT-4.1 mini (OpenAI), avec une réponse JSON structurée.",
          "Traitements longs découpés en lots pour absorber les gros volumes de courriels.",
          "Paiement des crédits avec Stripe Checkout, authentification et données dans Supabase.",
        ],
      },
      en: {
        tagline:
          "A SaaS that tracks your job applications automatically from your emails.",
        problem:
          "When you apply to dozens of jobs, the replies get lost in your inbox.",
        built:
          "A dashboard that reads Gmail or Outlook and sorts each application by company, role and status.",
        role: "Personal project, designed and built alone.",
        features: [
          "Gmail and Outlook connection (OAuth)",
          "Initial scan, then analysis of new emails",
          "AI-powered status detection for each application",
          "Grouping by company and role",
          "History of each application",
          "Dashboard and statistics",
          "Credits with Stripe payment",
        ],
        underTheHood: [
          "Gmail and Microsoft Graph OAuth, with an initial then incremental scan.",
          "Each email analyzed by OpenAI GPT-4.1 mini, returning structured JSON.",
          "Long-running jobs split into batches to handle large email volumes.",
          "Credit purchases with Stripe Checkout; auth and data in Supabase.",
        ],
      },
    },
  },
  {
    slug: "cafe-sans-fil",
    name: "Café Sans Fil",
    stack: ["Flutter", "Node.js", "MongoDB"],
    demoUrl: null,
    codeUrl: null,
    video: {
      src: "/media/cafeSansFil/cafeSansFil.mp4",
      poster: "/media/cafeSansFil/cafeSansFil.webp",
    },
    images: [
      { src: "/media/cafeSansFil/cafeSansFil.webp", width: 500, height: 500, alt: { fr: "Tableau de bord et menu de l'application Café Sans Fil", en: "Café Sans Fil app dashboard and menu" } },
    ],
    content: {
      fr: {
        tagline: "Une application mobile pour gérer les cafés étudiants de l'UdeM.",
        problem:
          "Les cafés étudiants du campus sont tenus par des bénévoles. Il leur fallait un outil commun pour l'équipe et les stocks.",
        built:
          "Une application mobile Flutter et une API REST Node.js pour organiser les bénévoles et suivre les stocks.",
        role: "Développeur sur l'application Flutter et l'API Node.js. Ma première application en conditions réelles.",
        features: [
          "Organisation des bénévoles",
          "Suivi des stocks",
          "Application mobile Flutter",
          "API REST Node.js",
        ],
      },
      en: {
        tagline: "A mobile app to run the student cafés at Université de Montréal.",
        problem:
          "The campus student cafés are run by volunteers. They needed a shared tool for the team and the inventory.",
        built:
          "A Flutter mobile app and a Node.js REST API to organize volunteers and track inventory.",
        role: "Developer on the Flutter app and the Node.js API. My first real-world application.",
        features: [
          "Volunteer organization",
          "Inventory tracking",
          "Flutter mobile app",
          "Node.js REST API",
        ],
      },
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
