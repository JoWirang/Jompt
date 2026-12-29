---
title: Vantrel Sentinel Workstation Guard
sourceUrl: https://www.koi.ai
siteType: Tech & SaaS
author: tole
tags: security, enterprise, dark-hero, video, carousel
---
# Vantrel Sentinel Workstation Guard

## Role

You are a front-end builder recreating a single enterprise security product page as a faithful structural replica with entirely fictional branding and copy. The fictional product is Vantrel Sentinel, a guard layer for workstations where autonomous software agents, browser extensions, editor plug-ins, and tool servers now run beside people. Build one long marketing page: a slim corporate header, a sticky in-page anchor bar, a dark video-led hero, a problem section with three incident statistics, four alternating capability rows each paired with a video panel, a two-step demonstration request form, a horizontally scrolling resource carousel, and a dense corporate footer. The tone is sober, technical, and confident — a large vendor explaining a new category, not a playful start-up landing page.

## Goal

Reproduce the layout, hierarchy, spacing rhythm, interaction states, and motion of the reference page while replacing every brand name, product name, statistic, incident name, customer name, and sentence with invented equivalents supplied below. A visitor should understand, in order: that autonomous agents have turned every workstation into a new security boundary; that recent supply-chain incidents prove the risk is concrete; that the product discovers hidden agents, explains risk in context, enforces policy without friction, and blocks harmful actions in real time; and that the next step is requesting a personalised demonstration or reading expert resources. There is no pricing, no cart, and no self-serve sign-up anywhere on the page.

## Rules

- Use only the fictional brand, product, incident, customer, and copy supplied in this specification. Never copy a real company, product, analyst firm, incident, or customer name into the build.
- Every link is a placeholder pointing at an invented `.example` address, for example `https://vantrel.example/sentinel/overview`. Any contact address uses the same invented domain, for example `briefings@vantrel.example`.
- All photography, video, logos, and cover artwork are labelled placeholder boxes: a flat panel with a thin edge and a small caption inside naming what would live there, such as `[Placeholder: looping product video — agent discovery]`. Video panels additionally carry small circular play/pause and sound toggle buttons drawn as simple glyphs, because those controls are part of the layout.
- Do not build any cookie banner, consent dialog, privacy-preferences panel, chat widget, newsletter popup, or toast notification, even as decoration.
- Keep the page fully in English, left-aligned, and corporate: generous white space in the light sections, one dark hero, hairline dividers, small uppercase eyebrow labels, and pill-shaped primary buttons.
- Statistics, dates, and counts below are fictional and must be used as written; do not substitute real-world figures.

# Replica Specification

## §1 Palette and type

Measured colours, seven distinct values and no others: near-black ink `#141414` for the hero ground, header text, and footer; signal orange `#fa582d` for primary buttons, eyebrow accents, and the active anchor underline; bright cyan `#00c0e8` for secondary accents, link hovers, and chart-like highlights inside placeholder panels; mid grey `#5f5f5f` for body copy on light grounds; amber `#ffcb06` for small warning markers in the incident statistics; cobalt `#265bff` for inline text links and focus rings; warm off-white `#f4f4f2` for alternating section grounds and card fills. Pure white is used for the main content ground and for text on the dark hero. Do not introduce gradients except a subtle darkening overlay at the bottom of video placeholder panels so their control buttons stay legible.

Type is a clean humanist grotesque sans throughout, with no display serif and no monospace except tiny technical labels inside placeholder panels. Headlines are medium weight, tight letter-spacing, sentence case, and large: the hero headline is roughly three times body size on desktop, section headlines about twice body size. Eyebrow labels are small, bold, uppercase, and widely letter-spaced. Body copy is regular weight with comfortable line-height, never narrower than about sixty characters per line in the capability rows. Buttons are semibold, sentence case, and pill-shaped. Navigation labels are small and semibold; footer links are smaller still, regular weight, grey until hovered.

## §2 Corporate header

A slim white header sits at the very top. On the left, a fictional wordmark placeholder: a small square mark box followed by the words "Vantrel" in bold ink. Across the centre and right, a row of top-level menu labels — Products, Solutions, Services, Resources, Company, Support — each a plain text item with a small chevron glyph, opening nothing in this replica. At the far right sit a language selector reading "EN", a "Contact us" text link, and a solid orange pill button reading "Request demo". A hairline divider closes the header. On narrow screens the menu labels collapse away, leaving a hamburger button on the left, the centred wordmark, and a magnifying-glass search button on the right; tapping the hamburger opens a full-height dark drawer with the same menu labels stacked, a close button, and the contact and demo actions pinned at the bottom.

## §3 Sticky anchor bar

Directly beneath the header, and sticking to the top of the viewport once the header scrolls away, is a translucent dark anchor bar with a soft backdrop blur. It carries four uppercase anchor items spaced evenly across a centred container: Challenges, Solutions, Customers, Resources. The item matching the section currently in view is marked with a short orange underline bar that slides and resizes as the reader scrolls. On mobile the four items are replaced by a single full-width dropdown select labelled with the current section, styled dark with light text. This bar is the page's wayfinding spine; keep it visible and quiet.

## §4 Dark hero

The hero is a full-width near-black panel, roughly one viewport tall on desktop. A small orange eyebrow reads "Vantrel Sentinel". Below it, the headline in large white sentence case: "Secure the agent workstation". A single supporting line follows in light grey: "See everything. Control everything. Secure every agent-driven device." Two actions sit under the copy: a solid orange pill button "Watch on demand" and a plain underlined text link "Read the announcement". Behind and below the copy, a wide video placeholder panel fills the lower half of the hero, captioned `[Placeholder: looping hero video — agent activity map]`, with small circular sound and play/pause toggle buttons at its lower right and a thin progress playbar along its bottom edge that fills in discrete steps. The hero copy is left-aligned inside the same centred container as the rest of the page; nothing is centred.

## §5 Challenges and incident statistics

The first light section opens with the eyebrow "Challenges" and the headline "Defining the agent workstation", followed by a short lead paragraph: "As autonomous software agents become standard workspace tools, the traditional workstation has evolved into a new security boundary." A wide video placeholder panel follows, captioned `[Placeholder: explainer video — the new boundary]`, again with sound and play/pause toggles. Beneath it, three incident statistic blocks stand in a row, each with a large bold figure, a one-line description, and a small fictional incident tag in parentheses: "42,000 tainted downloads — Injected into a public package marketplace. Thousands of developers exposed. (Harborlight, Mar 2026)"; "380 compromised packages — Popular developer libraries altered and signing credentials stolen. (Chainfern, Jun 2026)"; "One breach every 40 minutes — Private software keys exposed at scale across build pipelines. (Glassmoth 2.0, Oct 2025)". Amber warning markers precede each figure. The blocks are separated by hairline vertical dividers on desktop and stack with horizontal dividers on mobile.

## §6 Solutions introduction

A second eyebrow, "Solutions", introduces the headline "Adopt agent tools without compromise", set large on the off-white ground. A wide video placeholder panel, captioned `[Placeholder: product tour video — policy console]`, spans the container beneath the headline. This section is deliberately brief — headline, film, then straight into the capability rows — so keep its vertical padding tighter than the sections around it.

## §7 Four capability rows

Four alternating rows follow, each pairing a text column with a video placeholder panel, sides swapping every row. Each text column has a two-sentence headline in the pattern of a claim and a consequence, then a short paragraph. Row one: "See every agent. Expose every blind spot." — "Discover hidden agent risk across your organisation with total visibility into models, tool servers, and extensions." Panel caption: `[Placeholder: video — discovery inventory]`. Row two: "Expose the threat. Prioritise the risk." — "Translate complex risk signals into clear, context-aware decisions instantly. Block prompt injection, data exfiltration, and malicious links across every agent interaction." Panel caption: `[Placeholder: video — risk explanation]`. Row three: "Frictionless governance and proactive guardrails for the agent era." — "Deploy ready-made policies that govern agent behaviour and allow one-click removal of insecure packages, extensions, and tools." Panel caption: `[Placeholder: video — policy guardrails]`. Row four: "Real-time prevention at the speed of autonomous threats." — "Stop harmful actions, block unsafe tool calls, and prevent prompt injection instantly, backed by managed detection from the Vantrel response team." Panel caption: `[Placeholder: video — live blocking]`. Every panel carries the same small sound and play/pause toggles; text columns are vertically centred against their panels.

## §8 Demonstration request form

Under the eyebrow "Customers" and the headline "See Vantrel Sentinel in action", a supporting line reads: "Ready to eliminate your agent blind spots? Contact us today for a personalised demonstration and take control of agent risk." The form is a two-step card on the off-white ground. Step one collects First name, Last name, Work address, Company, Job level (a select), Job role (a select), Phone, Country (a select), State or province, Postal code, and Department, arranged in a two-column grid with labels above fields, then a solid orange pill "Continue" button. Step two, revealed by Continue, shows an opt-in checkbox about receiving product news and event invitations, a short privacy sentence linking to `https://vantrel.example/privacy`, a "Back" text button, and a "Sign up" pill button that stays disabled until the checkbox is ticked. Submitting replaces the card with a thank-you panel: a bold "Thank you!" headline and the line "A Vantrel specialist will reach out shortly. We look forward to connecting with you!" No data leaves the page; the whole flow is simulated locally.

## §9 Resource carousel

Under the eyebrow "Resources" and the headline "Expert resources you can trust", a horizontally scrolling carousel presents eleven resource cards. Each card has a cover placeholder box with a small format tag (Video series, Guide, Datasheet, Analyst report, Webinar, Solution brief, Demo, Whitepaper, Press release, Blog), a two-line title in bold ink, and a dark pill button whose label matches the format: "Stream now", "Read now", "Watch on demand", "Watch now", or "Read the blog". Fictional titles include "Engineered for the era of frontier agents", "The definitive guide to workstation agent security", "Vantrel Sentinel at a glance", "Confronting shadow agents with application control", "Prevent agent-driven attacks", "Governing shadow agents with Vantrel Sentinel", "How detection and response protect against agent attacks", "Vantrel completes acquisition of a workstation security pioneer", and "Securing the agent workstation". Circular previous and next arrow buttons sit at the carousel's lower right; the previous button starts disabled. Cards show a partial peek of the next card at the container edge to signal scrollability.

## §10 Footer

The footer is near-black with light grey text. Its top band carries three urgent-action links — "Under attack?", "Test drive", "Request demo" — beside a newsletter subscribe field with a disabled-until-valid "Subscribe" button. Below, five link columns group fictional destinations: Products, Services, Resources, Company, and Legal, each with six to eight small links pointing at `.example` addresses, plus a row of circular social icon placeholders. A final hairline separates the legal line: "Copyright © 2026 Vantrel Systems. All rights reserved." followed by Privacy statement and Terms of use links. Footer link hovers shift colour toward white with a small background-position slide on the social icons.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals; anything not observed is marked not recorded and must not be given invented timing.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hero video playing | Progress playbar | Width fills in discrete steps | 250 ms per step | ease | Rendered capture, desktop |
| Scroll / hover | Anchor bar item underline | Width grows and slides to active item | 250 ms | ease-in-out | Rendered capture, desktop |
| Scroll into view | Anchor bar | Transform settles into stuck position | 250 ms | linear | Rendered capture, desktop and mobile |
| Hover | Social icon links | Background position shifts on both axes | 200 ms | linear | Rendered capture, desktop and mobile |
| Scroll into view | Section content blocks and form fields | Opacity fades in | 750 ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Rendered capture, desktop and mobile |
| Scroll into view | Transparent overlay panels | Opacity fades in, slower | 1000 ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Rendered capture, desktop and mobile |
| Scroll into view | Lazy-loaded images | Transform, max-width, and opacity settle together, staggered | 500 ms, delay 250–500 ms | ease-in-out / ease | Rendered capture, desktop and mobile |
| Hover / press | Header icon buttons | Box shadow deepens | 150 ms | ease-in-out | Rendered capture, mobile |
| Hover | Text link underline pseudo-element | Animated underline sweep | 500 ms | linear | Rendered capture, mobile |
| Video controls | Volume bar container | Opacity and visibility toggle | 500 ms | ease | Rendered capture, mobile |
| Page load | Side panels | Slide in from left / right, forwards fill | 1000 ms | ease | Measured stylesheet |
| Hover | Generic interactive elements | Transform transition | 150 ms | ease-in-out | Measured stylesheet |
| Form Continue to step two | Form card | Step change | not recorded | not recorded | Not observed |
| Carousel arrows | Resource track | Horizontal slide | not recorded | not recorded | Not observed |
| Hero video itself | Video panel | Playback content | not recorded | not recorded | Placeholder only |

Loading spinners seen during capture are excluded from this table and must not be recreated as page motion.

## Responsive

Two rendered widths anchor this specification: a wide desktop viewport and a narrow phone viewport; intermediate widths were not directly observed, so treat tablet behaviour as interpolation, not fact. On desktop the header shows full menu labels, the anchor bar shows four items, incident statistics sit three-across, capability rows alternate side by side, the form grid is two columns, and the carousel shows roughly three cards with a peek of the fourth. On the phone width the header collapses to hamburger, wordmark, and search; the anchor bar becomes a dropdown select; statistics stack; capability rows stack text above panel; the form becomes one column; and the carousel shows one card with a peek of the next. Measured stylesheet breakpoints cluster near 768 px, 992 px, and 1200 px, so switch layouts at those widths. Headline sizes step down at each breakpoint rather than scaling fluidly. Nothing may overflow horizontally at the phone width, and tap targets for icon buttons stay at least 40 px square.

## What does not exist

There is no pricing table, no plan comparison, no checkout, no account creation, and no login form on this page. There is no customer logo wall beyond placeholder mentions, no testimonial carousel, no star ratings, and no review scores. There is no blog index, no search results page, and no documentation tree — only the single product page with its resource carousel. There is no chat widget, no cookie or consent banner, no exit-intent popup, and no countdown timer. The demonstration form never transmits data, and the video panels never load real media. Do not invent any of these to fill space.

## Build

Build one self-contained page with semantic landmarks: header, nav for the anchor bar, main with one section per numbered part above, and footer. Use the seven measured colours as the only palette values, the grotesque type character described in §1, and labelled placeholder boxes for every image, video, logo, and cover. Implement the sticky anchor bar with scroll-spy underline, the mobile drawer, the two-step simulated form with its disabled-until-opted-in submit, and the carousel with previous/next buttons and a disabled previous state at the start. Apply the motion table exactly: rendered-capture timings first, measured stylesheet timings where listed, and no invented durations anywhere else. All links point at invented `.example` addresses; all names, figures, and sentences are the fictional ones supplied here.

## Verify

Check that the hero, anchor bar, statistics, four capability rows, form, carousel, and footer appear in order with the fictional copy verbatim; that only the seven measured colours appear; that no real brand, product, incident, customer, or analyst name appears anywhere; that every link uses an `.example` address; that no cookie banner, chat widget, pricing, or checkout exists; that the form's second step and thank-you state work locally with the submit disabled until opt-in; that the carousel arrows scroll the track and disable at the ends; that the anchor underline tracks scrolling at 250 ms; that fade-ins use 750 ms and 1000 ms with the specified easing; and that at phone width the header collapses, the anchor bar becomes a select, and nothing overflows horizontally.
