# Tasks: Landing Page with Hero, Services & Contact

**Input**: Design documents from `/specs/001-landing-page/`  
**Branch**: `001-landing-page`  
**Prerequisites**: plan.md ✅ spec.md ✅ research.md ✅ data-model.md ✅ quickstart.md ✅

**Tests**: No test tasks generated — not requested in the feature specification.

**Organization**: Tasks grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no shared dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2)
- Exact file paths are included in every description

---

## Phase 1: Setup (Project Bootstrap)

**Purpose**: Bootstrap the Astro project and configure it for GitHub Pages deployment.

- [X] T001 Bootstrap astrostarterpro Astro 5 project at repo root: run `npm create astro@latest -- --template devgelo-labs/astro-starter-pro`, accept defaults, and commit the initial theme files
- [X] T002 [P] Configure `astro.config.mjs` for GitHub Pages static export: set `site: 'https://appsthru.github.io'` and ensure `output: 'static'` *(after T001)*
- [X] T003 [P] Create `.github/workflows/deploy.yml` for automated GitHub Pages deployment triggered on push to `main`, using `astro build` and the official `withastro/action` *(after T001)*
- [X] T004 Verify setup (depends on T002): confirm `npm run dev` starts without errors and `npm run build` completes cleanly with the GitHub Pages config applied

**Checkpoint**: Astro project bootstrapped and building — ready to strip and configure.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Strip unneeded theme pages and establish the shared site configuration that both user stories depend on.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T005 Remove unneeded theme pages from `src/pages/`: delete `about.astro`, `services.astro`, `widgets.astro`, and the entire `blog/` directory
- [X] T006 Update `src/config/site.ts` with Appsthru values: set `name`, `description`, `url` (`https://appsthru.github.io`), `email` (placeholder until provided), and restrict `navLinks` to `[{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact' }]`

**Checkpoint**: Foundation ready — theme has 2 pages max, nav shows only Home + Contact, `astro build` still passes.

---

## Phase 3: User Story 1 — Discover Appsthru on Homepage (Priority: P1) 🎯 MVP

**Goal**: Deliver a fully functional homepage with a hero section and services overview.

**Independent Test**: Visit `/` — confirm hero (headline, subheadline, CTA → `/contact`) and services section (3+ entries with name, description, icon) both render correctly; Lighthouse performance ≥ 90; zero WCAG 2.1 AA critical violations.

### Implementation for User Story 1

- [X] T007 [US1] Add `HeroContent` data to `src/config/site.ts`: `headline` (punchy H1 copy), `subheadline` (supporting sentence), and primary CTA `{ label: 'Get in touch', href: '/contact', variant: 'primary' }`
- [X] T008 [US1] Add `Service[]` array to `src/config/site.ts`: 3 or more entries each with `name` (string), `description` (plain language, ≤ 25 words), and `icon` (astrostarterpro icon identifier)
- [X] T008b [US1] **Copy review** — review headline, subheadline, and all service descriptions against Constitution Principle I: plain language, ≤ 25 words per service description, consistent professional tone; get sign-off before proceeding to T009
- [X] T009 [US1] Build `src/pages/index.astro`: import `BaseLayout`, `Hero` widget, and `ServiceList`/`Features` widget from the theme; wire `Hero` to `HeroContent` from `site.ts` with a decorative Tailwind gradient/shape as background; wire `ServiceList`/`Features` to `Service[]` from `site.ts`; confirm all `<img>` elements carry meaningful `alt` text and purely decorative elements use `alt=""`
- [X] T010 [US1] Validate homepage: confirm hero headline, subheadline, and CTA button are visible; confirm services section renders all entries with icons; confirm CTA button navigates to `/contact`; confirm `astro build` passes with zero errors
- [ ] T011 [US1] Run Lighthouse audit on `/` (desktop and mobile): confirm performance score ≥ 90 and zero WCAG 2.1 AA critical violations; tab through all interactive elements in a browser and confirm visible focus indicators appear on each

**Checkpoint**: Homepage fully functional and independently testable. US1 acceptance criteria met. ✅ MVP ready.

---

## Phase 4: User Story 2 — Contact Appsthru via Email (Priority: P2)

**Goal**: Deliver a contact page displaying the Appsthru email address in a human-readable format that is undetectable by automated HTML parsers.

**Independent Test**: Visit `/contact` — confirm email is human-readable; inspect page source and confirm plain-text email absent; confirm readable with JavaScript disabled; Lighthouse performance ≥ 90; zero WCAG 2.1 AA critical violations.

### Implementation for User Story 2

- [X] T012b [US2] **Email gate** — confirm the real Appsthru email address has been set in `src/config/site.ts` (replacing the placeholder from T006) before building the contact page; do not proceed to T013 with a placeholder value
- [X] T012 [US2] Create `src/components/ObfuscatedEmail.astro`: accept props `email: string` and `label?: string`; reverse the display string at build time; render `<span style="direction: rtl; unicode-bidi: bidi-override;" aria-label={email} title="Email address">{reversed}</span>` — no JavaScript, no `client:*` directive
- [X] T013 [US2] Build `src/pages/contact.astro`: import `BaseLayout` and `ObfuscatedEmail`; render an `<h1>Contact</h1>`, a short intro `<p>` sentence (e.g., "Get in touch with us at"), and `<ObfuscatedEmail email={siteConfig.email} />`; confirm no `<img>` elements are present without `alt` text
- [X] T014 [US2] Verify email obfuscation: view `/contact` page source and confirm the actual email address does not appear as a plain-text string; confirm the address displays correctly in the browser; open DevTools → disable JavaScript → reload and confirm the address is still human-readable
- [ ] T015 [P] [US2] Run Lighthouse audit on `/contact` (desktop and mobile): confirm performance score ≥ 90 and zero WCAG 2.1 AA critical violations

**Checkpoint**: Contact page fully functional. US2 acceptance criteria met. ✅ Both user stories complete.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final quality gates across both pages before merge.

- [X] T016 [P] Run `astro check`: confirm zero TypeScript type errors across all `.astro` and `.ts` files in `src/`
- [X] T017 [P] Audit `dist/` HTML output: open built files and confirm no third-party `<script>` tags, no analytics pixels, and no tracking code appear in any page
- [X] T018 Verify final `astro build` output shape: confirm `dist/index.html` and `dist/contact/index.html` exist; confirm `dist/about/`, `dist/services/`, `dist/blog/`, `dist/widgets/` do NOT exist
- [X] T019 [P] Update `specs/001-landing-page/plan.md` with an "Implementation Notes" section documenting any deviations from the original plan discovered during implementation

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1: Setup          → no dependencies (start here)
Phase 2: Foundational   → depends on Phase 1 ⚠️ BLOCKS all user stories
Phase 3: User Story 1   → depends on Phase 2
Phase 4: User Story 2   → depends on Phase 2 (independent of Phase 3)
Phase 5: Polish         → depends on Phase 3 + Phase 4
```

### User Story Dependencies

- **US1 (P1)**: Depends on Foundational (Phase 2) only — no dependency on US2
- **US2 (P2)**: Depends on Foundational (Phase 2) only — no dependency on US1; can start in parallel with US1

### Within Each User Story

- T007 → T008 → **T008b (copy review)** → T009 (same file `site.ts`, then copy review, then page `index.astro`)
- **T012b (email gate)** → T012 → T013 (confirm real email, then component, then page)
- Validation tasks (T010, T011, T014, T015) follow their implementation tasks

### Parallel Opportunities

After T001 completes:
```
T002, T003, T004 — can all run in parallel
```

After Foundational (Phase 2) completes:
```
Phase 3 (US1) and Phase 4 (US2) — can run fully in parallel
```

Within Polish phase:
```
T016, T017, T019 — can all run in parallel
T018 — after T016 + T017 confirm no issues
```

---

## Parallel Example: After Foundation

```bash
# Developer A works on User Story 1:
T007 → T008 → T009 → T010 → T011

# Developer B works on User Story 2 (simultaneously):
T012 → T013 → T014 → T015
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (**CRITICAL** — blocks all stories)
3. Complete Phase 3: User Story 1 (T007 → T011)
4. **STOP and VALIDATE**: Run Lighthouse on `/`, confirm hero + services render, confirm CTA links to `/contact`
5. Deploy / demo the homepage as MVP

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. User Story 1 (P1) → Homepage live → **Deploy MVP**
3. User Story 2 (P2) → Contact page live → **Deploy v1.0**
4. Polish → All quality gates green → **Ready to merge**

---

## Notes

- **[P]** = different files / no shared dependencies — safe to run concurrently
- **[US1] / [US2]** = maps task to a specific user story for traceability
- No tests generated — not requested in spec; manual Lighthouse + DevTools validation used instead
- Commit after each checkpoint (end of each phase) at minimum
- Each user story phase is independently deployable — stop at any checkpoint to demo
