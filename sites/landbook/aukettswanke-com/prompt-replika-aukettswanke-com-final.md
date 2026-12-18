# Prompt — Fieldwork Studio (architecture and workplace design)

## Role
Rebuild the observed architecture-studio landing page as a self-contained, responsive static website.

## Goal
Keep the full-viewport image-led hero with a rotating editorial title, white welcome section, recent-news cards, recent-project cards, footer, and in-file Projects view. Use CSS-only architectural image stand-ins and generic copy.

## Rules
- Fictional studio: **Fieldwork Studio**. Replace the original studio identity, source domain, named people, clients, events, building/project names, certifications, maker credit, real contact or city claims, and external destinations.
- Do not invent architecture credentials, sustainability performance, certifications, clients, awards, event attendance, project locations or published news. News and project cards are clearly fictional portfolio concepts with descriptive generic titles, not real client work. Mark them visually as concepts.
- Keep the white background, light sans-serif typography, full-bleed hero area, navigation, large welcome section, three news cards, one feature card, three project cards, and multi-column footer. Use CSS abstract-building compositions, not labelled placeholders, captions or third-party photographs.
- The source cookie strip must not be recreated. Do not include cookie consent, popups, forms, external links, network calls, media playback or social links.
- Preserve the verified auto-advancing hero with three fictional title/caption states, 5-second interval and visible progress indicator. Honor reduced motion by disabling autoplay and showing the first slide. Do not add unobserved carousel controls to news or project cards.
- Use button controls for all local view changes; unknown actions remain disabled. Projects view remains in the same HTML and offers static filter/list labels with three fictional project concepts. About, People, Culture, News, Contact and footer controls without verified destinations stay disabled.
- One inline HTML file, CSS and JS only. Responsive layout is an adaptation; desktop was the observed viewport.

## Replica Specification
### Header and hero
Header links: Projects, People, Culture, News, Contact; Fieldwork Studio wordmark. Only Projects and wordmark navigation work (switch between views). Other controls are disabled. Hero fills most of the first viewport, has large white editorial type, a background composed of non-captioned abstract architectural forms, slide counter and progress bar. Three states:
1. `PEOPLE + PLACE` / `COLLECTIVE DESIGN PRACTICE`.
2. `A NEW WORKPLACE` / `Workplace design concept` / `Concept project`.
3. `SPACES FOR CHANGE` / `Interior design concept` / `Concept project`.

### Homepage
1. Welcome: `Welcome to Fieldwork Studio . . .`; `An independent architecture and interior design practice exploring thoughtful spaces for work and everyday life.`; disabled `Who we are` button.
2. `Recent news` with disabled `View all`; three concept cards dated `Concept` and titled `Studio notes`, `A new workplace study`, and `Design practice update`; one separate feature card titled `A considered approach to workplace design`. Use architectural CSS artwork, with no labels printed over the artwork.
3. `Recent projects` with disabled `View all`; three concept cards: `Workplace study`, `Studio interior`, `Shared-space concept`. No locations or clients.
4. Footer columns: Who We Are, What We Offer, Our Culture, Our People; Projects, News, Clients, Awards; Careers, Network, Contact, Studio; plus disabled Social controls and `© 2026 Fieldwork Studio`.

### Projects view
In-file Projects view with `Projects`, `Filter 3`, `List`, and three fictional concepts and neutral tags: Workplace study / Workplace; Studio interior / Interior; Shared-space concept / Public space. The wordmark returns home.

## Acceptance
No original studio, client, building, certification, event, named person or maker identity. No cookie notice, external links/resources, captions, fabricated credentials or business claims. The hero progresses at five-second intervals unless reduced motion is enabled. Project and news controls not observed to work remain static. Projects/Home view switching works by keyboard and pointer.
