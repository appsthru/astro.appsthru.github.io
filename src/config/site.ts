import ogImage from "../assets/og-image.png";

export const siteConfig = {
  name: "Appsthru",
  description:
    "App integration and observability experts. We connect your stack and make it fully visible — from idea to reality.",
  url: "https://appsthru.github.io",
  lang: "en",
  locale: "en_US",
  author: "Appsthru",
  twitter: "",
  ogImage: ogImage,
  socialLinks: {},
  navLinks: [
    { text: "Home", href: "/" },
    { text: "Contact", href: "/contact" },
  ],
  email: "hello@appsthru.com",
};

export const heroContent = {
  tagline: "App Integration & Observability",
  title: `Integrate once. <br class="hidden md:block" /> <span class="bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Observe everything.</span>`,
  description:
    "Senior engineers, AI-powered tooling — we take your integrations and observability from idea to reality.",
};

export const services = [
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
];

