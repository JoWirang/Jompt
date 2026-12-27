---
title: Formwell — We shape the companies of tomorrow
sourceUrl: https://haptic.studio
siteType: Agency & Studio
author: tole
tags: design-studio, monochrome, editorial, case-studies, minimal
---

# Formwell — We shape the companies of tomorrow

## Role

You are a front-end developer building a single-page homepage for Formwell, a fictional independent design studio that works with ambitious technology companies on brand identity, websites, and product design. Every company name, project, statistic, testimonial, and news item in this specification is invented. Use labelled placeholder media boxes instead of real photography, logos, or video.

## Goal

Recreate the feel of a restrained, monochrome studio homepage: a very large black statement headline on a pale grey ground, a compact top navigation with a prominent booking call to action, a sequence of large case-study cards with short outcome labels, a long past-clients name list, an outcomes strip, a services introduction, more case studies, client testimonials, three numbered engagement stages, a latest-news row, and a large closing invitation above a minimal footer. The page should feel editorial and quiet, with generous whitespace, small uppercase-adjacent labels, and media doing most of the visual work.

## Rules

- Use only the fictional copy given here; do not add real studio, client, investor, or product names.
- All imagery and motion media are labelled placeholder boxes (for example "Placeholder: case-study film") with the aspect ratios specified; never hotlink real assets.
- Any email or external link uses a `.example` address, such as hello@formwell.example.
- No cookie banner, consent dialog, newsletter popup, or chat widget anywhere on the page.
- Motion timings come only from the Motion Table in §8A; where it says "not recorded", use a plain instant state change rather than inventing a duration.
- Respect `prefers-reduced-motion` by disabling reveal transforms and menu wipe effects.
- Motion evidence: live CDP animation capture was completed at desktop (1440x900) and mobile (390x844) sizes; the §8A rows marked CDP are measured from that capture (all with 0ms delay), menu rows remain from measured homepage CSS, and anything unobserved is marked "not recorded".

# Replica Specification

## §1 Palette and type

Measured homepage palette (maximum seven values, all taken from the homepage CSS tokens):

- Ink black `#000000` — headlines, body text, footer ground accents.
- White `#ffffff` — card surfaces and text on dark media.
- Pale grey `#f1f1f1` — main page ground.
- Light grey `#f2f2f2` — secondary section ground.
- Near-white grey `#f5f5f5` — raised panels and card backing.
- Warm mid-grey `#bbb8b2` — muted labels, dividers, and secondary text.

No saturated accent colour is used in the measured tokens; colour arrives only inside the placeholder media areas. Keep the interface itself strictly black, white, and warm greys.

Type is a single neutral grotesque sans in the Inter family style, used at every level. Measured scale (root-relative): hero statement about `6rem` with tight leading and slightly negative tracking; section headings `2.5rem` to `1.75rem`; card titles about `1.625rem`; lead paragraphs `1.25rem` to `1.125rem`; body and navigation `1rem`; labels, tags, and metadata `0.875rem`; fine print down to `0.8125rem`. Weights stay in the regular-to-medium range; emphasis comes from size and spacing, not bold display type or decorative fonts. Headlines are sentence case, left aligned, and allowed to break across two lines.

## §2 Header and navigation

A slim fixed-feeling header sits over the pale ground: fictional wordmark "Formwell" at the left, three text links in the centre-right (Work, Services, News), and a pill-shaped black "Book a call" button at the far right. On narrow screens the links collapse behind a "Menu" control while the booking button remains visible. Opening the menu reveals a full-width panel with the same three links at large size plus the booking action; the panel wipes in and its links fade, using the menu timings in §8A, and a dim layer behind it fades in and out. Keep the header height compact and the type at body size.

## §3 Hero

The first viewport is mostly empty pale grey. Near the lower-left, the statement "We shape the companies of tomorrow." appears at the largest measured size across two lines, followed by a black pill "Book a call" button. No hero image, gradient, or illustration competes with the type; the restraint is the design. Leave large blank space above the headline so the first case-study card begins below the fold line.

## §4 Featured case studies

A vertical sequence of four large case-study blocks. Each block pairs a wide media placeholder (roughly 16:10, some portrait crops in a two-column arrangement) with a row underneath: project name in card-title size, a one-sentence fictional description, an outcome label such as "Seed round" or "Series B" as a small pill, and a discipline tag such as "Brand Identity", "Website", "Motion", or "Agentic Identity". Invented examples: "Northbeam Compute — a new brand and digital experience for a company changing how teams buy cloud capacity"; "Ledgerline — a digital presence for an analytics company helping large firms decide faster"; "Civicmetrics — a brand and website transformation for a public-opinion research firm"; "Taskharbour — a redesigned marketplace connecting stores with vetted specialists". Alternate media alignment slightly between blocks, but keep the metadata row consistent.

## §5 Past clients and outcomes

A section headed "Past projects & clients" lists roughly forty fictional company names in small text across several columns, separated by hairlines, with no logos. Below it, an "Selected outcomes" strip presents five large figures (for example "12x", "$240m", "18k+", "$25m", "$2bn+") in headline size with tiny captions, spread across the full width on the secondary grey ground.

## §6 Services introduction and further work

A two-line heading reads "Strategy, identity and digital design, brought together by one team", with three discipline words — Branding, Website, Product — set as large text links or tabs. Four more case-study blocks follow in the same format as §4, with invented projects for a space-data company, a robotics-infrastructure company, an autonomous-workflow company, and a behaviour-analytics company, each tagged with two disciplines and one short outcome note such as "Return within three months of engagement".

## §7 Testimonials, stages, news, and closing

A testimonials section headed "In their words / What our clients say" shows three short invented quotes with fictional names and roles (chief executive, executive chair, founder), set at lead-paragraph size in columns or a slow horizontal arrangement. Next, "For companies at defining moments." introduces three numbered stages — 01 Launch, 02 Scale, 03 Evolve — each with a short paragraph and a row of small discipline tags (Strategy, Brand Identity, Landing Page, Pitch Deck, UX Design, and similar). A "Latest news" row holds three cards with a media placeholder, a headline, and a one-line summary. The page closes with a very large invitation, "Let's talk about what you're building", a "Start a project" pill button, one sentence describing the fictional studio, and a minimal footer with the wordmark, the three navigation links, and a `.example` contact address.

## §8A Motion Table

Evidence order: CDP capture first, then measured homepage CSS, then JavaScript literals, then live observation. CDP capture recorded genuine started transitions in both viewports (desktop and mobile); every CDP row below is measured from that capture with 0ms delay, and fractional interrupted-transition remainders are not listed as separate timings. Menu rows were not exercised by the capture click pass, so they keep their measured-CSS evidence. Unobserved motion is "not recorded" — do not invent millisecond values for it.

| Trigger | Element | Effect | Duration / easing | Evidence |
|---|---|---|---|---|
| Scroll into view | Section and card content (mobile) | Opacity fade-in | 700ms, cubic-bezier(0.32, 0.72, 0, 1), delay 0ms | CDP capture, mobile |
| Scroll into view | Secondary content (desktop) | Opacity fade-in | 600ms, cubic-bezier(0.32, 0.72, 0, 1), delay 0ms | CDP capture, desktop |
| Hover / state change | Card and overlay content | Opacity fade | 300ms, ease-out, delay 0ms | CDP capture, desktop |
| Hover | Links and buttons | Colour change | 440ms, cubic-bezier(0.3, 0.6, 0.2, 1), delay 0ms | CDP capture, desktop |
| Hover | Cards / media | Transform shift | 440ms, cubic-bezier(0.3, 0.6, 0.2, 1), delay 0ms | CDP capture, desktop + mobile |
| Hover | Card headings and their pseudo-element layer | Transform shift and background-size sweep | 450ms, cubic-bezier(0.22, 1, 0.36, 1), delay 0ms | CDP capture, desktop |
| Hover | Card headings and their pseudo-element layer | Opacity fade | 450ms, ease-out, delay 0ms | CDP capture, desktop |
| Hover | Text links | Background-size underline sweep | 320ms, cubic-bezier(0.32, 0.72, 0, 1), delay 0ms | CDP capture, desktop |
| State change | Quote, media, and small link elements | Opacity fade | 150ms, ease, delay 0ms | CDP capture, desktop |
| State change | Buttons (mobile) | Colour change | 150ms, ease-out, delay 0ms | CDP capture, mobile |
| Menu open | Menu panel | Wipe reveal | 260ms, cubic-bezier(0.23, 1, 0.32, 1) | Measured CSS keyframes |
| Menu open | Menu links | Fade in | 200ms, ease-out | Measured CSS keyframes |
| Menu open | Dim layer | Fade in | 260ms, cubic-bezier(0.23, 1, 0.32, 1) | Measured CSS keyframes |
| Menu close | Dim layer / ghost panel | Fade out | 180ms, cubic-bezier(0.4, 0, 1, 1) | Measured CSS keyframes |
| Menu close (fast path) | Dim layer | Fade out | 110ms, linear | Measured CSS keyframes |
| Page load | Hero headline entrance | — | not recorded | Not observed in CDP capture |
| Scroll | Parallax or pinned sequences | — | not recorded | Not observed in CDP capture |
| Idle | Looping media or marquee motion | — | not recorded | No infinite-iteration animation in CDP capture |

## Responsive

Measured breakpoints cluster at 810px, 1000px, and 1800px. Above 1000px the layout uses wide margins, multi-column client lists, and side-by-side case-study media. Between 810px and 999px columns narrow and headline sizes step down. Below 810px everything stacks in a single column: navigation collapses to the Menu control plus booking button, the hero statement wraps at a reduced size, case-study metadata rows wrap under their media, the outcomes figures wrap into two rows, testimonials and news cards stack, and the three stages become full-width blocks. Hover-only effects are gated behind `(hover: hover) and (pointer: fine)` in the measured CSS, so touch layouts must not depend on hover. A `prefers-reduced-motion` query is present in the measured CSS; honour it by removing transforms and wipes.

## What does not exist

- No cookie or consent banner, popup, or chat widget.
- No saturated brand accent colour, gradient hero, or decorative illustration in the interface layer.
- No pricing table, product catalogue, shopping cart, or account login.
- No blog index beyond the three-card latest-news row, and no search field.
- No real client logos; the client list is plain text names only.
- No footer mega-menu; the footer stays minimal.

## Build

Build one self-contained page with semantic sections in the order above: header, hero, featured case studies, past clients, outcomes, services introduction, further work, testimonials, stages, latest news, closing, footer. Use CSS custom properties for the six palette values, a single sans stack, and the measured type scale. Placeholder media boxes carry visible labels and fixed aspect ratios so the layout holds without real assets. Implement the menu panel, dim layer, scroll fade-ins, and hover transitions exactly with the §8A timings; anything marked "not recorded" gets an instant state change. Keep all copy fictional and all addresses on `.example`.

## Verify

Check at 1440x900 and 390x844: the hero statement dominates the first viewport with empty space above it; the header shows wordmark, three links (or Menu on mobile), and the booking pill; four featured and four further case-study blocks each show media, name, sentence, outcome pill, and discipline tag; the client list, five outcome figures, three testimonials, three numbered stages, and three news cards are all present; no consent banner or popup appears; no real brand or domain name appears outside the sourceUrl in the frontmatter; motion uses only §8A timings. Motion timings match the CDP-measured §8A rows (menu rows from measured CSS).
