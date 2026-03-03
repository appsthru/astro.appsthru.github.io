# Quickstart: Landing Page with Hero, Services & Contact

**Feature**: `001-landing-page`  
**Branch**: `001-landing-page`  
**Phase**: 1 — Design  
**Date**: 2026-03-03

---

## Prerequisites

- Node.js 18+ and npm installed
- Git configured with access to this repository
- You are on the `001-landing-page` branch

---

## 1. Clone & Install

```bash
git clone <repo-url>
cd appsthru.astro.github.io
git checkout 001-landing-page
npm install
```

> If astrostarterpro is not yet bootstrapped in this repo, follow the theme's setup:
> ```bash
> npm create astro@latest -- --template devgelo-labs/astro-starter-pro
> ```

---

## 2. Run the Dev Server

```bash
npm run dev
```

Open [http://localhost:4321](http://localhost:4321). You should see the astrostarterpro homepage.

---

## 3. Configure Site Content

Edit `src/config/site.ts` to set Appsthru-specific values:

```ts
export const siteConfig = {
  name: "Appsthru",
  description: "Your short site description here",
  url: "https://appsthru.github.io",
  email: "hello@appsthru.com",      // ← real email; never rendered as plain text
  navLinks: [
    { label: "Home",    href: "/" },
    { label: "Contact", href: "/contact" },
  ],
};

export const services = [
  {
    name: "Service Name",
    description: "One or two sentences. Under 25 words ideally.",
    icon: "icon-identifier",        // optional; use theme icon names
  },
  // … add more services
];
```

---

## 4. Customise the Homepage (`src/pages/index.astro`)

The homepage uses the theme's `Hero` and `ServiceList` (or `Features`) widgets:

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
import Hero from "../components/widgets/Hero.astro";
import ServiceList from "../components/widgets/ServiceList.astro";
import { siteConfig, services } from "../config/site";

const metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
};
---
<BaseLayout {metadata}>
  <Hero
    title="Your compelling headline"
    tagline="Your subheadline goes here"
    actions={[
      { label: "Get in touch", href: "/contact", variant: "primary" },
    ]}
  />
  <ServiceList services={services} />
</BaseLayout>
```

---

## 5. Create the Contact Page (`src/pages/contact.astro`)

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
import ObfuscatedEmail from "../components/ObfuscatedEmail.astro";
import { siteConfig } from "../config/site";

const metadata = {
  title: `Contact — ${siteConfig.name}`,
  description: "Get in touch with Appsthru.",
};
---
<BaseLayout {metadata}>
  <section>
    <h1>Contact</h1>
    <p>Reach us at: <ObfuscatedEmail email={siteConfig.email} /></p>
  </section>
</BaseLayout>
```

---

## 6. Create `ObfuscatedEmail.astro`

```astro
---
// src/components/ObfuscatedEmail.astro
interface Props {
  email: string;
  label?: string;
}
const { email, label } = Astro.props;
const display = label ?? email;
const reversed = display.split("").reverse().join("");
---
<span
  style="direction: rtl; unicode-bidi: bidi-override;"
  title="Email address"
  aria-label={display}
>
  {reversed}
</span>
```

**Verify obfuscation**: In browser DevTools, search the page source for the actual email — it should not appear. The reversed string should be present instead.

---

## 7. Build & Validate

```bash
# Production build (must complete with zero errors)
npm run build

# Preview the production build
npm run preview
```

Run Lighthouse (DevTools > Lighthouse tab) on both `/` and `/contact`:
- Performance ≥ 90 ✅
- Accessibility ≥ 90 ✅ (target: zero WCAG 2.1 AA critical violations)

---

## 8. Verify No-JS Fallback

Open the contact page with JavaScript disabled (DevTools > Settings > Debugger > Disable JavaScript):
- The email address must still be readable by a human visitor ✅

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| `astro build` fails with type errors | Run `npx astro check` and fix TypeScript issues in `site.ts` or page files |
| Email shows as plain text in source | Ensure `ObfuscatedEmail.astro` is rendering `{reversed}` not `{email}` |
| Lighthouse performance < 90 | Check for unoptimised images; use `<Image />` from `astro:assets` for all `<img>` tags |
| WCAG violation on email span | Ensure `aria-label` is set to the readable email address in `ObfuscatedEmail.astro` |
