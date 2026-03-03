# Research: Landing Page with Hero, Services & Contact

**Feature**: `001-landing-page`  
**Phase**: 0 — Outline & Research  
**Date**: 2026-03-03

---

## 1. Astrostarterpro Theme

- **Decision**: Use devgelo-labs/astro-starter-pro as the foundational theme.
- **Rationale**: The theme ships with all required structural components out of the box — a `Hero` widget, a `Features`/`ServiceList` widget, a `BaseLayout`, config-driven navigation, and an existing `contact.astro` page. This eliminates the need to build any layout or structural scaffolding from scratch.
- **Alternatives considered**: Building from a blank Astro starter — rejected because astrostarterpro directly satisfies the feature's structural needs and already achieves 100/100 PageSpeed.

### Key theme facts

| Area | Detail |
|------|--------|
| Pages provided | `index.astro`, `about.astro`, `services.astro`, `contact.astro`, `blog/`, `404.astro` |
| Layout | Single `BaseLayout.astro` wrapping all pages |
| Hero component | `Hero.astro` — title, tagline, description, CTA buttons |
| Services component | `ServiceList.astro` + `Features.astro` — icon, name, description per item |
| Navigation | Config-driven via `src/config/site.ts` (`navLinks` array) |
| Styling | Tailwind CSS 4 |
| Tech | Astro 5, TypeScript strict mode |

---

## 2. Email Obfuscation

- **Decision**: CSS `direction: rtl` + `unicode-bidi: bidi-override` as the primary obfuscation technique, delivered as a dedicated `ObfuscatedEmail.astro` component.
- **Rationale**: Works entirely without JavaScript — the reversed text is visually flipped by CSS, so no `client:*` hydration directive is needed. This satisfies FR-005 (no plain text in source), FR-006 (readable without JS), and Principle II (zero-JS by default). It is the strongest technique that fully satisfies the no-JS constraint.
- **Alternatives considered**:

  | Technique | No-JS | Plain text hidden | Verdict |
  |-----------|-------|-------------------|---------|
  | CSS `direction: rtl` | ✅ | ✅ (reversed) | **Selected** |
  | HTML entities via CSS `content` | ✅ | ⚠️ (entities decodable) | Rejected — entities trivially decoded |
  | ROT13 + Astro island (JS decode) | ❌ without fallback | ✅ | Rejected — violates FR-006 and Principle II |

### Implementation sketch

```astro
---
// src/components/ObfuscatedEmail.astro
interface Props { email: string; label?: string }
const { email, label } = Astro.props;
const reversed = email.split('').reverse().join('');
const displayLabel = label ?? email;
const reversedLabel = displayLabel.split('').reverse().join('');
---
<span
  class="obfuscated-email"
  style="direction: rtl; unicode-bidi: bidi-override;"
  title="Email address"
>
  {reversedLabel}
</span>
```

The reversed string of `user@example.com` stored in HTML is `moc.elpmaxe@resu` — no scraper matching a standard email regex will match it.

---

## 3. Astro Performance & Accessibility

- **Decision**: Rely on astrostarterpro's zero-JS default + Astro `<Image />` component for all images.
- **Rationale**: The theme already achieves 100/100 PageSpeed. Following theme conventions (no unnecessary hydration, no third-party scripts) preserves this score. Images via `<Image />` are automatically optimized (WebP, lazy loading, correct dimensions).
- **Alternatives considered**: Manual image optimization — rejected as unnecessary overhead given the Astro component handles it.

### Accessibility tooling

- Run `axe-core` or the Astro accessibility audit (`astro check`) during CI to catch WCAG 2.1 AA violations before merge.
- Ensure `ObfuscatedEmail.astro` includes a descriptive `title` attribute so screen readers can announce it meaningfully.

---

## Summary of Decisions

| # | Decision | Rationale |
|---|----------|-----------|
| 1 | Use astrostarterpro theme | Provides Hero, ServiceList, BaseLayout, and contact page ready to adapt |
| 2 | CSS `direction: rtl` for email obfuscation | Only technique satisfying both no-plain-text and no-JS-required constraints |
| 3 | Zero-JS by default; `<Image />` for all images | Preserves Lighthouse ≥ 90; aligns with Principle II |
