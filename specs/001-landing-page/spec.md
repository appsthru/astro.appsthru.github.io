# Feature Specification: Landing Page with Hero, Services & Contact

**Feature Branch**: `001-landing-page`  
**Created**: 2026-03-03  
**Status**: Clarified  
**Input**: User description: "A landing page with a hero section, services overview, and an obfuscated email contact on another page. The Astro theme is astrostarterpro."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Discover Appsthru on Homepage (Priority: P1)

A prospective client or partner lands on the Appsthru homepage and immediately understands who Appsthru is, what they offer, and how to get in touch.

**Why this priority**: The homepage is the primary entry point for all visitors. Without a clear value proposition and services overview, no other page can deliver meaningful value.

**Independent Test**: Can be fully tested by visiting the homepage root URL and verifying the hero and services sections display correctly, communicate the company's purpose, and link to the contact page.

**Acceptance Scenarios**:

1. **Given** a visitor navigates to the homepage, **When** the page loads, **Then** a hero section is visible with a headline, a subheadline, and a call-to-action that links to the contact page.
2. **Given** a visitor scrolls past the hero section, **When** they reach the services section, **Then** they see a structured overview of services offered by Appsthru, each with a name and short description.
3. **Given** the homepage loads on any device, **When** Lighthouse is run, **Then** the performance score is ≥ 90.

---

### User Story 2 - Contact Appsthru via Email (Priority: P2)

A prospective client visits the contact page to find Appsthru's email address. The address is readable by humans but protected against automated scraping.

**Why this priority**: Email contact is the primary conversion action. Obfuscation protects against spam while keeping the address fully usable for real visitors.

**Independent Test**: Can be fully tested by navigating to the contact page, confirming the email address is human-readable, and verifying it does not appear as a plain-text string in the page HTML source.

**Acceptance Scenarios**:

1. **Given** a visitor navigates to the contact page, **When** the page loads, **Then** the Appsthru email address is displayed in a human-readable format.
2. **Given** an automated HTML parser requests the contact page, **When** it scans the raw source, **Then** the email address is not present as a plain-text string.
3. **Given** a visitor has JavaScript disabled, **When** they view the contact page, **Then** the email address is still readable without requiring any interaction.

---

### Edge Cases

- What happens if the visitor has JavaScript disabled? The email address must still be readable via a no-JS fallback.
- How do the hero and services sections adapt to narrow mobile viewports?
- What happens when the hero call-to-action is clicked? It must navigate to the contact page without error.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The homepage MUST display a hero section containing a headline, a subheadline, and a call-to-action link pointing to the contact page.
- **FR-002**: The homepage MUST display a services overview section listing the services offered by Appsthru, each with a name and a short description (≤ 25 words).
- **FR-003**: A dedicated contact page MUST exist at a navigable, stable URL accessible from the site's main navigation.
- **FR-004**: The contact page MUST display the Appsthru email address in a human-readable format.
- **FR-005**: The email address MUST be obfuscated so that it does not appear as a plain-text string in the page HTML source.
- **FR-006**: The obfuscated email MUST remain readable when JavaScript is disabled (a no-JS fallback is required).
- **FR-007**: All pages MUST achieve a Lighthouse performance score of ≥ 90 on both desktop and mobile.
- **FR-008**: All images MUST include meaningful, descriptive alt text.
- **FR-009**: All interactive elements MUST be keyboard-navigable and display visible focus indicators.
- **FR-010**: Color contrast MUST meet WCAG 2.1 AA ratios (4.5:1 for body text, 3:1 for large text).

### Key Entities

- **Hero**: The top section of the homepage — contains a headline, a subheadline, and a call-to-action link.
- **Service**: A single entry in the services overview — has a name, a short description, and a required icon.
- **Contact Page**: A dedicated page housing the obfuscated email address and any supporting contact copy.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A visitor can identify Appsthru's primary value proposition within 10 seconds of the homepage loading.
- **SC-002**: All pages achieve a Lighthouse performance score of ≥ 90 on desktop and mobile. *(Measurable outcome for FR-007)*
- **SC-003**: The email address is not detectable as a plain-text string by an automated HTML parser on the contact page. *(Measurable outcome for FR-005)*
- **SC-004**: The email address on the contact page is readable and usable with JavaScript disabled. *(Measurable outcome for FR-006)*
- **SC-005**: All pages pass WCAG 2.1 AA automated accessibility checks with zero critical violations.
- **SC-006**: The homepage and contact page build successfully with zero errors.

## Assumptions

- **Astro theme**: The project uses the "astrostarterpro" Astro theme as the visual foundation. Layout and component choices will follow this theme's conventions.
- **Services content**: The list of services and their descriptions will be supplied as content (Markdown or data files) during implementation. This spec defines the structural requirement, not the content. Each service entry MUST include an icon; the specific icon choice is an implementation detail.
- **Contact email**: The actual email address to display will be provided during implementation.
- **Navigation**: Both the homepage and contact page are reachable via the site's main navigation. The exact navigation structure is an implementation detail.
- **Two pages only**: This feature delivers exactly two pages — the homepage (`/`) and the contact page (`/contact`). All other pages shipped by the astrostarterpro theme (About, Services, Blog, Widgets) MUST be removed. The main navigation MUST contain only "Home" and "Contact" links.
- **Hero visual**: The hero section uses a decorative background (gradient or abstract shape). No real photograph or illustration is required. FR-008 (alt text) does not apply to the hero background as it is purely decorative.
- **No analytics**: The site MUST NOT include any visitor analytics or tracking scripts. No third-party tracking scripts are permitted. This decision eliminates all GDPR cookie consent requirements for this feature.
- **No contact form**: The contact mechanism is email-only for this feature; no form submission is required.
- **Contact page content**: The contact page MUST include a page heading, a short intro sentence (e.g., "Get in touch with us at…"), and the obfuscated email address. No additional contact details (phone, address, social links) are required for this feature.
