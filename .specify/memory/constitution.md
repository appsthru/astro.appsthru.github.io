<!--
## Sync Impact Report

- **Version change**: (none) → 1.0.0 (initial ratification)
- **Modified principles**: N/A (first constitution)
- **Added sections**: Core Principles (3), Tech Stack & Constraints, Development Workflow, Governance
- **Removed sections**: N/A
- **Templates checked**:
  - ✅ `.specify/templates/plan-template.md` — Constitution Check placeholder is generic; compatible as-is
  - ✅ `.specify/templates/spec-template.md` — No principle-specific references; compatible as-is
  - ✅ `.specify/templates/tasks-template.md` — No principle-specific references; compatible as-is
  - ✅ `.github/agents/speckit.*.agent.md` — No CLAUDE-only or outdated references found
- **Deferred TODOs**: None
-->

# Appsthru Website Constitution

## Core Principles

### I. Content-First

Every page and feature MUST be driven by a clear content requirement before any UI or
component work begins. Information architecture, copy, and page purpose MUST be defined
upfront; visual design and layout decisions follow from content needs, never the reverse.

- A page MUST have a documented purpose and target audience before implementation starts.
- Copy and messaging MUST be reviewed before a page is considered complete.
- No page or section may exist solely for decorative or structural reasons without
  substantive content.

**Rationale**: This is a customer-facing website whose primary job is to communicate
clearly. A content-first discipline ensures every delivered page delivers real value and
avoids the common trap of building UI shells that are filled with placeholder text.

### II. Performance by Default

Static site generation MUST be the default rendering strategy. Every page MUST achieve
a Lighthouse performance score of ≥ 90. Client-side JavaScript MUST only be introduced
when strictly necessary and each addition MUST be justified in the feature specification.

- Astro's zero-JS-by-default islands architecture MUST be respected; hydration directives
  (`client:*`) require explicit justification.
- Images MUST use Astro's `<Image />` component or equivalent optimized delivery.
- Third-party scripts MUST be audited for performance impact before inclusion.

**Rationale**: Performance is a core dimension of user experience and SEO for a company
website. Astro's architecture makes high performance achievable at low cost; deviating
from it requires deliberate justification.

### III. Accessibility & Clarity

WCAG 2.1 AA compliance is non-negotiable for all pages and components. Language MUST be
plain, direct, and appropriate for a professional business audience. Dark patterns,
confusing navigation, and jargon-heavy copy are prohibited.

- All images MUST have meaningful `alt` text.
- Color contrast MUST meet WCAG AA ratios (4.5:1 for normal text, 3:1 for large text).
- All interactive elements MUST be keyboard-navigable and have visible focus indicators.
- Copy MUST be reviewed for clarity; sentences SHOULD be kept under 25 words where
  possible.

**Rationale**: An IT company website serves a diverse audience including decision-makers
who may not be technical. Accessibility and clarity directly affect conversion and
reputation.

## Tech Stack & Constraints

- **Framework**: Astro (latest stable). No migration to another framework without a
  constitution amendment.
- **Language**: TypeScript for all `.ts`/`.astro` logic. Strict mode enabled.
- **Styling**: CSS/SCSS or a utility framework approved in the feature spec. No inline
  styles except for dynamic values.
- **Deployment**: GitHub Pages (static export). All pages MUST build successfully with
  `astro build` before merge.
- **Dependencies**: Every new dependency MUST be justified in the feature spec.
  Prefer Astro integrations over generic npm packages when both are available.
- **No CMS lock-in**: Content MUST be portable (Markdown/MDX files or a headless CMS
  with a documented migration path).

## Development Workflow

- All features MUST follow the spec-kit workflow: spec → plan → tasks → implement.
- Feature branches MUST be named `###-feature-name` following the spec directory
  convention.
- A feature MUST NOT be merged unless it passes `astro build` with no errors and
  achieves the Lighthouse performance gate (≥ 90).
- All PRs MUST include a Constitution Check confirming compliance with the three core
  principles.
- Complexity MUST be justified. If a feature requires deviating from any principle,
  the deviation MUST be documented in the plan's Complexity Tracking table.

## Governance

This constitution supersedes all other practices and style guides for the Appsthru
Website project. In case of conflict, this document takes precedence.

**Amendment procedure**:
1. Propose the amendment with a documented rationale (why the current wording is
   insufficient or incorrect).
2. Update `.specify/memory/constitution.md` and bump the version per semantic rules.
3. Propagate any changes to dependent templates using the `speckit.constitution` agent.
4. Commit with message: `docs: amend constitution to vX.Y.Z (<summary>)`.

**Versioning policy**:
- MAJOR: Principle removed, fundamentally redefined, or governance restructured in a
  backward-incompatible way.
- MINOR: New principle or section added; material expansion of existing guidance.
- PATCH: Clarifications, wording improvements, or typo fixes with no semantic change.

**Compliance review**: All PRs must verify compliance with the Core Principles section.
Non-compliance must be explicitly justified in the PR description or the Complexity
Tracking table of the relevant plan.

**Version**: 1.0.0 | **Ratified**: 2026-03-03 | **Last Amended**: 2026-03-03
