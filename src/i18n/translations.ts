export type Lang = "fr" | "en";

const fr = {
  meta: {
    home: {
      title: "Appsthru — Intégration d'apps & Observabilité",
      description:
        "Experts en intégration d'applications et observabilité. Nous connectons votre stack et le rendons entièrement visible — de l'idée à la réalité.",
    },
    contact: {
      title: "Contact — Appsthru",
      description: "Contactez l'équipe Appsthru.",
    },
  },
  a11y: {
    skip: "Aller au contenu",
  },
  nav: {
    home: "Accueil",
    contact: "Contact",
    switchLang: "English",
  },
  footer: {
    tagline:
      "Experts en intégration d'applications et observabilité. De l'idée à la réalité.",
    contact: "Contact",
    rights: "Tous droits réservés.",
  },
  hero: {
    tagline: "Intégration d'apps & Observabilité",
    title: `Intégrez une fois.<br class="hidden md:block" /> <span class="bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Observez tout.</span>`,
    description:
      "Ingénieurs seniors, outillage IA — nous menons vos intégrations et votre observabilité de l'idée à la réalité.",
    cta: "Nous contacter",
  },
  services: {
    tagline: "Ce que nous faisons",
    title: "Nos services",
    subtitle:
      "Intégration, observabilité et conseil — tout ce dont votre stack a besoin.",
    items: [
      {
        title: "Intégration applicative",
        description:
          "Nous connectons votre infrastructure on-prem et cloud — APIs, pipelines et services qui fonctionnent comme un tout.",
        icon: "lucide:plug-zap",
      },
      {
        title: "Observabilité (o11y)",
        description:
          "Monitoring full-stack, tracing distribué et logging pour toujours savoir ce qui se passe.",
        icon: "lucide:activity",
      },
      {
        title: "Conseil",
        description:
          "Accompagnement senior de l'idée à la réalisation — aide concrète portée par une expertise pointue et les outils IA modernes.",
        icon: "lucide:brain",
      },
    ],
  },
  contact: {
    h1: "Contactez-nous",
    intro:
      "Vous avez un projet ? Écrivez-nous, un ingénieur senior vous répondra.",
    emailLabel: "Email",
  },
};

const en: typeof fr = {
  meta: {
    home: {
      title: "Appsthru — App Integration & Observability",
      description:
        "App integration and observability experts. We connect your stack and make it fully visible — from idea to reality.",
    },
    contact: {
      title: "Contact — Appsthru",
      description: "Get in touch with the Appsthru team.",
    },
  },
  a11y: {
    skip: "Skip to content",
  },
  nav: {
    home: "Home",
    contact: "Contact",
    switchLang: "Français",
  },
  footer: {
    tagline:
      "App integration and observability experts. From idea to reality.",
    contact: "Contact",
    rights: "All rights reserved.",
  },
  hero: {
    tagline: "App Integration & Observability",
    title: `Integrate once.<br class="hidden md:block" /> <span class="bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Observe everything.</span>`,
    description:
      "Senior engineers, AI-powered tooling — we take your integrations and observability from idea to reality.",
    cta: "Get in touch",
  },
  services: {
    tagline: "What we do",
    title: "Our Services",
    subtitle:
      "Integration, observability, and expert consulting — everything your stack needs.",
    items: [
      {
        title: "App Integration",
        description:
          "We connect your on-prem and cloud infrastructure — APIs, pipelines, and services working as one.",
        icon: "lucide:plug-zap",
      },
      {
        title: "Observability (o11y)",
        description:
          "Full-stack monitoring, distributed tracing, and logging so you always know what's happening.",
        icon: "lucide:activity",
      },
      {
        title: "Consulting",
        description:
          "Senior guidance from idea to realisation — hands-on help backed by deep expertise and modern AI tooling.",
        icon: "lucide:brain",
      },
    ],
  },
  contact: {
    h1: "Get in touch",
    intro:
      "Have a project in mind? Drop us a line and a senior engineer will get back to you.",
    emailLabel: "Email",
  },
};

export const translations: Record<Lang, typeof fr> = { fr, en };

export function useTranslations(lang: Lang) {
  return translations[lang];
}
