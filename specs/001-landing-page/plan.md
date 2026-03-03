# Implementation Plan: Landing Page with Hero, Services & Contact

**Branch**: `001-landing-page` | **Date**: 2026-03-03 | **Spec**: [spec.md](spec.md)  
**Input**: Feature specification from `/specs/001-landing-page/spec.md`

## Summary

Build the Appsthru public-facing website using the **astrostarterpro** Astro theme: a homepage with a hero section and services overview, plus a dedicated contact page with a spam-resistant obfuscated email address. All pages must achieve Lighthouse ≥ 90 and meet WCAG 2.1 AA. Email obfuscation is implemented via a CSS `direction: rtl` technique — no client-side JavaScript required — satisfying the no-JS fallback requirement while keeping the address out of the HTML source.

## Technical Context

**Language/Version**: TypeScript (strict mode) + Astro 5  
**Primary Dependencies**: astrostarterpro theme (devgelo-labs/astro-starter-pro), Tailwind CSS 4  
**Storage**: N/A — static Markdown/TypeScript content files (no database)  
**Testing**: Lighthouse CI (performance ≥ 90), axe-core or similar WCAG 2.1 AA automated checks  
**Target Platform**: GitHub Pages (static export), modern browsers (desktop + mobile)  
**Project Type**: Static marketing website  
**Performance Goals**: Lighthouse performance score ≥ 90 on desktop and mobile  
**Constraints**: Must build with `astro build` with zero errors; zero-JS by default (Astro islands); email obfuscation must be readable with JavaScript disabled  
**Scale/Scope**: 2 pages (homepage `/` + contact `/contact`)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| **I. Content-First** | ✅ Pass | Homepage has documented purpose (communicate Appsthru's value proposition) and target audience (prospective clients). Copy and messaging defined in spec before any UI work. |
| **II. Performance by Default** | ✅ Pass | Static generation is the default. Lighthouse ≥ 90 is a hard success criterion (SC-002). Email obfuscation uses CSS only — no `client:*` hydration directive required. |
| **III. Accessibility & Clarity** | ✅ Pass | WCAG 2.1 AA compliance required (FR-009, FR-010). Alt text on all images (FR-008). Keyboard navigation and focus indicators mandated. |

**Post-Phase 1 re-check**: All three principles remain satisfied. No violations to justify.

## Project Structure

### Documentation (this feature)

```text
specs/001-landing-page/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── checklists/
│   └── requirements.md  # Spec quality checklist
└── tasks.md             # Phase 2 output (/speckit.tasks — NOT created here)
```

### Source Code (repository root)

```text
src/
├── components/
│   └── ObfuscatedEmail.astro   # CSS-based email obfuscation component
├── config/
│   └── site.ts                 # Nav links, site metadata, services data array
├── content/
│   └── (blog/ if needed later) # Astro Content Collections
├── layouts/
│   └── BaseLayout.astro        # Theme layout (already provided by theme)
└── pages/
    ├── index.astro              # Homepage: Hero + Services sections
    └── contact.astro            # Contact page: ObfuscatedEmail component
```

**Structure Decision**: Single-project layout following the astrostarterpro theme conventions. New files added are minimal: one new component (`ObfuscatedEmail.astro`), content additions to `site.ts`, and two pages (`index.astro` adapting the theme's homepage, `contact.astro` adapting the theme's contact page).

---

## Implementation Notes

*Added during execution — deviations and notable discoveries.*

- **T001 workaround**: `npm create astro@latest` refuses to install into a non-empty directory. Installed into `./astro-temp` then moved all files to repo root.
- **Theme `.gitignore` overwrite**: The theme's bootstrap overwrote the custom `.gitignore`. The `.github/agents/` exclusion had to be re-added after the theme copy.
- **Theme analytics removed**: `BaseLayout.astro` shipped with `@vercel/speed-insights` and `@vercel/analytics` already imported and rendered. These were removed to comply with the no-analytics constraint (Spec Assumption A1).
- **Theme `.github/` cleanup**: The theme included `.github/workflows/traffic.yml`, `.github/save_traffic.js`, and `.github/data/clones.json` — all removed as they track theme repository stats, not needed for the project.
- **Navbar social links**: The theme Navbar included a GitHub button pointing to `siteConfig.socialLinks.github`. The Footer had Twitter, GitHub, Discord links. All replaced with a single `/contact` link since Appsthru has no configured social accounts.
- **Schema.astro `sameAs`**: Was referencing `siteConfig.socialLinks.twitter/github` causing TypeScript errors after `socialLinks` was set to `{}`. Fixed by setting `sameAs: []`.
- **`role="text"` on `<span>`**: Invalid ARIA role; removed from `ObfuscatedEmail.astro`. The `aria-label` on the `<span>` already provides the accessible name.
- **Content pruning**: `src/content/`, `src/content.config.ts`, `src/pages/rss.xml.js`, blog-related components, and all blog public assets deleted with the phase 2 page pruning since the blog feature is out of scope.
