# Data Model: Landing Page with Hero, Services & Contact

**Feature**: `001-landing-page`  
**Phase**: 1 — Design  
**Date**: 2026-03-03

> This is a static site — there is no database. "Data model" describes the **content structure** (TypeScript config objects and component props) that drives the pages.

---

## Entities

### 1. `SiteConfig`

Global site metadata and navigation configuration. Lives in `src/config/site.ts`.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | `string` | ✅ | Company name (e.g., "Appsthru") |
| `description` | `string` | ✅ | One-line site description for SEO meta |
| `url` | `string` | ✅ | Canonical site URL |
| `email` | `string` | ✅ | Contact email address (kept server-side only; never rendered as plain text) |
| `navLinks` | `NavLink[]` | ✅ | Ordered list of top-level navigation links |

#### `NavLink`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `label` | `string` | ✅ | Display text in the navigation bar |
| `href` | `string` | ✅ | Internal path or external URL |

---

### 2. `HeroContent`

Content for the homepage hero section. Can be inlined in `index.astro` or extracted to `src/config/site.ts`.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `headline` | `string` | ✅ | Primary headline (H1) — short, punchy |
| `subheadline` | `string` | ✅ | Supporting sentence beneath the headline |
| `cta` | `CtaButton` | ✅ | Primary call-to-action button |
| `secondaryCta` | `CtaButton` | ❌ | Optional secondary CTA (e.g., "Learn more") |

#### `CtaButton`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `label` | `string` | ✅ | Button text |
| `href` | `string` | ✅ | Destination URL (e.g., `/contact`) |
| `variant` | `"primary" \| "secondary"` | ❌ | Visual style; defaults to `"primary"` |

---

### 3. `Service`

A single entry in the services overview section. Stored as an array in `src/config/site.ts` or a separate `services.ts`.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | `string` | ✅ | Service display name |
| `description` | `string` | ✅ | One or two sentence summary (≤ 25 words recommended) |
| `icon` | `string` | ✅ | Icon identifier compatible with the theme's icon system (required; specific icon chosen during implementation) |

**Validation rules**:
- `name` must be non-empty
- `description` should be ≤ 50 words (plain language, no jargon per Principle III)
- At least 1 service must be present for the section to render

---

### 4. `ObfuscatedEmail` (component props)

Props for the `ObfuscatedEmail.astro` component. The email string is passed at build time from `SiteConfig.email`; it is never serialised as plain text into the HTML output.

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `email` | `string` | ✅ | The actual email address (reversed by the component at build time) |
| `label` | `string` | ❌ | Custom display label; defaults to the email address itself |

---

## Content Flow

```
src/config/site.ts
  └── SiteConfig
        ├── navLinks → BaseLayout (Navbar)
        ├── HeroContent → index.astro → Hero widget
        ├── Service[] → index.astro → ServiceList widget
        └── email → contact.astro → ObfuscatedEmail component
```

---

## State Transitions

Not applicable — this is a static read-only site with no user state or mutations.
