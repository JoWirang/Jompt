---
title: Pepper & Post — Subscription Design Studio on a Warm Cream Ground
sourceUrl: https://www.jamm.co
siteType: Agency & Studio
author: tole
tags: subscription design, pricing, pastel cards, portfolio slider, faq
---

# Pepper & Post — Subscription Design Studio on a Warm Cream Ground

## Role

You are a senior front-end engineer and visual designer building a long marketing homepage for Pepper & Post, a fictional subscription design studio: a small senior design team that clients plug into for a flat monthly fee instead of hiring. Every name on the page — the studio, partner companies, clients, testimonial authors and their handles — is invented for this fictional build. Do not reproduce any real brand, logo, person, company, photograph, video or copy. Where this specification gives a measured value, use it exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; use a sensible static treatment and leave the timing unclaimed.

## Goal

Build one self-contained, warm and friendly sales page. A pill-shaped navigation bar leads into a centred hero promising senior design help on simple monthly pricing. Below it, in order: a row of nine partner logos, a three-step process, a portfolio strip of sixteen work panels with an auto-advancing slider, eight benefit cards, three pricing offers, a services area with three example tabs and a long capability list, four short testimonial quotes, six client-update video panels, a comparison table against other ways of hiring design, an eleven-question FAQ, a final call to action, and a slim footer. The mood is cheerful and unhurried: warm cream ground, very dark plum text, saturated pink pill buttons, pale lavender-grey cards and soft pastel tints behind imagery, generous rounding and generous vertical spacing, no heavy shadows.

## Rules

- Fictionalise everything: the studio is Pepper & Post. Partner logos, portfolio projects, testimonial names and handles, prices and plan names are all invented. Generic words such as "services", "pricing", "branding" and "product design" are fine.
- One page only. Do not build blog, booking, terms, login or checkout pages. Links that would leave the page are inert placeholders; Services, Pricing and FAQ are in-page anchors.
- No cookie, consent or privacy banner or dialog of any kind, in any language. No announcement bar, newsletter prompt, chat widget, age gate or form of any kind.
- No real photography, logos, screenshots or video. Every image and video area is a labelled placeholder media box: a flat pastel panel with a short caption such as "Placeholder: partner logo" or "Placeholder: client update video". Never hotlink media and never embed a playing video or iframe.
- All links are inert placeholders pointing at example destinations such as `https://pepper-and-post.example/` paths or `#` anchors. The only contact address shown uses an `.example` domain, for example `hello@pepper-and-post.example`.
- Use only the measured hex values listed in §1 for colour, at most seven. Pastel tints beyond those are described in words only; derive them by opacity over the listed colours rather than inventing extra hexes.
- Typography is described by character, not by proprietary family name: bold rounded sans-serif display headlines, clean sans-serif body text, small uppercase sans-serif button and label text.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or changes instantly; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: the portfolio slider stops auto-advancing, hover transitions become instant, and no content depends on an animation finishing to be readable.
- Keep the page accessible: one `main` landmark, a logical heading order, visible focus states, real buttons for the tabs and FAQ controls, an accessible name on the slider region, and captions on placeholder boxes.
- The build is a single self-contained HTML file with embedded CSS and, at most, a small amount of vanilla JavaScript for the slider, tabs, FAQ and mobile menu. No frameworks, no external requests, no analytics, no web fonts.

# Replica Specification

## §1 Palette and type

Measured palette — use these seven values and no other hexes:

- Warm cream `#f0ece0` — the page ground.
- Very dark plum `#353148` — primary text, the dark button variant, and the hover background of the pink button.
- Saturated pink `#ee4d87` — primary buttons, accents, ticks and the text-selection colour.
- Pale lavender-grey `#e0dee7` — card surfaces and quiet panel fills.
- Mid grey `#928e94` — secondary text and small print.
- White `#fff` — white cards and text on pink or dark buttons.
- Soft green `#9cc04a` — a small positive accent, for example comparison-table ticks.

Described in words only, with no measured hex claimed: soft pastel tints — pale pink, mint, pale yellow and lilac — sit behind benefit cards, portfolio panels and section bands, alternating with the cream ground. Render them as flat tones derived by opacity from the palette above.

Typography by character: bold rounded sans-serif display headlines, tight and large; clean sans-serif body text at a generous size, around 18px with a 1.4 line height; small uppercase sans-serif text for buttons and labels, with slight letter-spacing (about 0.5px on buttons). The primary button is a fully rounded pill, about 230px by 60px; a large variant is about 470px by 80px with roughly 30px type. Corner rounding is generous throughout: fully round pills, cards around 20–30px radius, smaller elements around 8–10px. Layout is a centred column with wide sections and generous vertical spacing; separation comes from pastel bands and space, not borders or heavy shadows.

## §2 Navigation and hero

A pill-style navigation bar sits at the top and stays in place while scrolling: a simple invented logo mark and the wordmark "Pepper & Post" at the left, four links — Services, Pricing, FAQ, Blog — and a pink booking call to action in the spirit of "Book a call" at the right. Services, Pricing and FAQ anchor to their sections; Blog and booking are inert. On narrow screens the links collapse behind a menu button (see §8A and Responsive).

The hero is centred on the cream ground: a large bold rounded headline in the spirit of "Senior design, one flat monthly fee", a supporting sentence about plugging into a senior design team for a faster, more scalable process at a simple monthly price, a pink pill pricing button in the spirit of "See pricing" with a short reassuring tag beside or beneath it, and a small line in the spirit of "Pause or cancel whenever — no long contracts". No hero photograph is required; if imagery is used it is a labelled placeholder panel in a pastel tint.

## §3 Partners and process

A partners section follows: a small heading in the spirit of "Friends and partners", a supporting line about teams that have tried the studio, and a single row of nine partner-logo placeholder panels, each a flat pale panel captioned "Placeholder: partner logo" with an invented company name in plain text beneath or inside it. The row wraps gracefully on narrow screens.

The process section has a heading in the spirit of "How it works", a supporting line about design working the way it always should have, and three numbered steps in a row: first, subscribe to a plan in a couple of clicks; second, add as many design requests as you like to a shared backlog board; third, receive first designs about two working days later, revised until you are satisfied. Each step is a pale lavender-grey card with a large step number, a short title and one or two sentences of invented copy.

## §4 Portfolio slider

A portfolio section carries a heading in the spirit of "Work that makes people smile", a supporting line about design and user experience being the studio's craft, and a strip of sixteen work panels. The panels sit in an auto-advancing slider region with small round pagination bullets (about 18px, the active bullet dark) beneath it; slide changes use the timing in §8A. Each panel is a labelled placeholder in a pastel tint, captioned with an invented project kind such as "Placeholder: fintech app screens", "Placeholder: coffee brand identity" or "Placeholder: festival poster". An inert link in the spirit of "See more work" closes the section. The slider must be pausable, keyboard reachable, and still under reduced motion.

## §5 Benefits and pricing

A benefits section has a heading in the spirit of "A win for everyone", a supporting line about wondering how work ever happened another way, and eight benefit cards in a grid. Invented card topics, one per card: an unlimited request backlog; review-ready designs in about two business days on average; pause, stack or cancel without penalty; a small senior-only team; top-tier talent at a mid-tier cost; no standing meetings, everything asynchronous; one active task at a time for quality; and no contracts or statements of work. Each card has a small icon-like placeholder mark, a short title and one sentence, on white or pastel-tinted surfaces with generous rounding.

The pricing section has a heading in the spirit of "Simple pricing", a starting-price line, and three offer cards. Invented figures in this spirit: a three-month starter plan at $4,850/mo that rolls into month-to-month afterwards; a month-to-month plan at $5,750/mo, cancellable at any time; and a one-off branding sprint at $1,800 flat covering essential branding in three update rounds, with further updates at $600 each, aimed at teams not ready to subscribe. Each card lists a few feature ticks in pink, a pink or dark pill booking button in the spirit of "Book a call", and small print about agreeing to the terms and receiving a task-board invite within 24 hours. The middle or starter card may be visually emphasised with a pastel band.

## §6 Services, testimonials and client updates

A services section asks, in the spirit of "What do we do?", with an instruction line about exploring example types. Three example tabs — Branding, Web Design, Product — switch example panels; each panel is a small set of labelled placeholder panels for that kind of work. Below the tabs, a long capability list is shown as a wrapping set of pill tags or a multi-column list, using generic invented entries in the spirit of: illustration, brand identity, product design, website design, consulting, graphic design, interface design, iconography, print design, packaging, naming, social media graphics, infographics, app-store graphics, posters and banners, email newsletters, merchandise, e-books and courses, accessibility, typography and marketing design. An inert "Ask us" booking link closes the section.

A testimonial band shows four short invented client quotes in cards, each with an invented name and handle, in the spirit of: typing a request and seeing results days later; enjoying a collaborative team; folding the studio into existing workflows; and launching a beta to good feedback. A client-update section follows with a heading in the spirit of "See a typical update" and six static placeholder video panels in a grid, each captioned "Placeholder: client update video" with a simple play glyph drawn in CSS; nothing plays and no iframe is embedded.

## §7 Comparison, FAQ, final call to action and footer

A comparison section has a heading in the spirit of "Why not the old ways?", a supporting line about legacy ways of working, and a table. Rows cover cost, turnaround for updates, commitment, tasks and revisions, designer level, time to start, pricing structure and meetings. Columns compare Pepper & Post against four generic alternatives: freelance marketplaces, individual freelancers, an in-house hire, and traditional agencies. The studio column is emphasised in pink or pastel, with short invented cell values in the spirit of "48 hrs", "unlimited", "starts tomorrow", "fixed monthly" and "minimal meetings", against days-or-weeks and higher-commitment values for the alternatives. On narrow screens the table stacks or scrolls horizontally inside its own region.

An FAQ section has a heading in the spirit of "Frequently asked questions" and eleven accordion questions with invented answers covering: how the studio differs from other subscriptions; how much work one update holds; why not hire full-time; whether requests are limited; stacking subscriptions for parallel requests; delivery speed; which design tools are used (described generically, no real product names); why asynchronous working; revisions until satisfied; managing the subscription through the task board; and a no-refunds policy with an invitation to get in touch. Questions are real buttons with expanded state; expansion timing was not recorded, so panels open instantly or with no claimed duration.

A final call-to-action section on a pastel or dark band carries a heading in the spirit of "Ready when you are", a supporting sentence about hiring a senior team for less than one designer, a large pink pill booking button, and an email button showing `hello@pepper-and-post.example`. The footer is slim: an inert terms link, an inert social link, and optionally the fictional studio name; no newsletter form.

## §8A Motion Table

Evidence key: "captured" means the animation was started in a rendered capture of the reference page at desktop (1440×900) and/or phone (390×844) width; "measured" means the value was read from the reference stylesheet for an element present on the page. Anything else is not recorded and must stay static or instant.

| # | Motion | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Pill button colour and transform change | Hovering or focusing a primary, dark, outline or on-dark button | Button background, text colour, outline width and transform together; the pink button darkens toward the plum tone with pink text | 250ms | 0ms | ease | Captured on desktop and mobile; measured in the stylesheet as an all-property transition. The exact transform end value was not recorded, so keep any shift subtle and unclaimed |
| 2 | Service tab colour change | Hovering or selecting a Branding / Web Design / Product tab | Tab link background colour and text colour | 200ms | 0ms | ease | Captured on desktop and mobile; measured in the stylesheet |
| 3 | Portfolio slider advances | Automatic advance, roughly every 5.3 seconds between slide starts in capture | Slider track transform; on mobile the track height transitions with it | 300ms | 0ms | ease | Captured repeatedly on desktop and mobile. The 5.3-second spacing is the observed interval between starts, not a claimed configuration value; pause on hover, focus and reduced motion |
| 4 | Mobile menu opens | Tapping the menu button at phone width | Navigation menu transform | 400ms | 0ms | ease | Captured on mobile only |
| 5 | Sections and imagery reveal on scroll | Scrolling a section into view | Section headings, cards and imagery | not recorded | not recorded | not recorded | A gentle fade/slide entry was observed in the reference, but no timing was captured or measured; render final states, or reveal instantly |
| 6 | FAQ accordion expands | Activating a question | Answer panel | not recorded | not recorded | not recorded | Not captured in motion; open and close instantly with correct expanded state |
| 7 | Navigation stays in place | Page scroll | Top navigation bar | not recorded | not recorded | not recorded | Observed staying while scrolling; keep it sticky with no claimed timing |

## Responsive

Measured breakpoints step the layout down at 991px, 767px and 479px. At desktop width the page is a wide centred column: three process cards in a row, benefit cards in a multi-column grid, three pricing cards side by side, testimonial and video panels in grids, and the comparison as a full table. Below the widest breakpoint, multi-column rows stack, the large booking button goes full width, headline and body type shrink, and the partner-logo row wraps. At phone width (around 390px) everything is a single column, the navigation collapses behind a menu button whose opening uses the §8A timing, pricing cards stack with full-width buttons, and the comparison table either stacks by alternative or scrolls within its own labelled region. Honest limits: the wide layout is the primary target and was captured at 1440×900 and 390×844; intermediate widths and the exact stacking order of every grid were not separately verified, so use the breakpoints above with a sensible stacking fallback and claim nothing finer.

## What does not exist

- No cookie, consent or privacy banner, dialog or settings link, in any language.
- No form, input, checkout, login, account area, search box or newsletter signup.
- No real photography, partner logos, portfolio artwork, testimonial avatars or client videos; only labelled placeholder panels.
- No embedded calendar, chat widget, map, social feed or third-party iframe of any kind.
- No blog index, article pages, terms page body, project-detail pages or booking flow; those links are inert.
- No dark-mode toggle, language switcher, announcement bar or age gate.
- No scroll-jacking, pinned chapters, parallax claims or cursor effects; motion is limited to §8A.

## Build

Build a single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript. Use semantic landmarks: a header with the navigation, one `main` containing the hero, partners, process, portfolio, benefits, pricing, services, testimonials, client updates, comparison, FAQ and final call to action as sections with headings in order, and a footer. Implement the slider as a labelled region with pagination bullets, pausing on hover, focus and reduced motion; the services tabs with proper tab semantics; the FAQ as buttons toggling panels; and the mobile menu as a button toggling the navigation. Buttons are fully rounded pills in the §1 palette with the §8A hover transition; cards use generous rounding on white, lavender-grey or opacity-derived pastel surfaces. All media are placeholder boxes with captions. All links are inert example destinations or in-page anchors, and the only email address uses an `.example` domain. No external requests, fonts, frameworks, analytics or trackers.

## Verify

Check the finished page against this specification: the section order matches §2–§7; there are nine partner placeholders, three process steps, sixteen portfolio panels, eight benefit cards, three pricing offers, three service tabs, four testimonials, six update-video placeholders, four comparison alternatives and eleven FAQ questions; only the seven §1 hex values appear; no real brand, person, logo or copy appears anywhere; the only contact address uses an `.example` domain and every link is inert or an in-page anchor; button, tab, slider and mobile-menu timings match §8A exactly and nothing marked "not recorded" carries an invented duration; the slider pauses on hover, focus and reduced motion; there is no banner, form, iframe or playing media; and at 390px wide the layout is a single column with a working menu button and no horizontal page scroll.
