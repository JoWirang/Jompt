---
title: Tidal Ledger Flow
sourceUrl: https://www.pay-pool.com/
siteType: Tech & SaaS
author: tole
tags: fintech, automation, dashboard, landing, b2b
---

# Tidal Ledger Flow

## Role

You are a senior front-end designer and developer building a polished marketing homepage for a fictional business-to-business software company. Work from this specification alone. Invent no real company, person, product, place, price, statistic, or endorsement; every name and sentence in the finished page must be fictional and written by you for this build.

## Goal

Build a single, complete, responsive homepage for "Tidal Ledger Flow", a fictional service that automates how a finance team receives vendor invoices, routes them for approval, settles approved bills, and reports on every step. The page should feel calm, trustworthy, and quietly modern: deep teal-navy surfaces, pale aqua washes, small lime and aqua accents, generous white space, rounded pill buttons, and a clear path from headline to a demo request. A visitor should understand the offer within one screen, see four headline benefits, four deeper capabilities, a wall of client marks, an integrations story, a mobile companion story, and a thorough footer.

## Rules

- Fictionalise everything: brand, client names, people, prices, and copy are invented for this build and must not resemble any real organisation.
- Use only the measured colours listed in §1; do not introduce additional hex values.
- Describe type by character only; use a clean humanist sans for text and a mono face for small eyebrow labels. Do not name proprietary typefaces.
- Media are labelled placeholder boxes with a short caption of what the image would show; never hotlink external imagery.
- Links and email addresses use the `.example` suffix only, for example `hello@tidalledger.example` and `https://tidalledger.example/demo`.
- Do not build any cookie banner, consent dialog, marketing pop-up, chat widget, or newsletter modal.
- Motion must follow §8A exactly: use the recorded durations where given, and where a value is marked "not recorded", keep the effect subtle and do not claim a measured timing.
- Keep the page usable with keyboard focus visible, sufficient contrast, and reduced-motion support that disables non-essential movement.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used as the whole colour system:

- Midnight navy `#03232c` — darkest surface: footer, dark feature band, button hover state, headline ink on light ground.
- Deep teal `#00555d` — primary button fill and strong accents.
- Pale aqua `#92eeed` — bright accent for icons, highlights, and benefit-card details on dark ground.
- Soft lime `#95e477` — sparing secondary accent, one benefit label and small eyebrow text on dark ground.
- Mist `#f2f8f7` — near-white teal wash for the hero and alternating light sections.
- Ice `#edf8f8` — palest blue-green tint for cards, logo-wall background, and gradient stops.
- Ink `#1a1a1a` — body text on light ground.

Plain white is used for cards and reversed text; describe it in words rather than adding another hex. Gradients, where used, run between the mist, ice, and midnight values above, never to a new hue.

Typography: a geometric-humanist sans with open apertures carries headlines and body copy; headlines are bold, tight, and large (roughly 2.75rem for section titles, larger in the hero), body text sits near 1rem with a relaxed 1.5 line height. A mono face, uppercase with about 1.5px letter-spacing at roughly 0.875rem and semibold weight, is reserved for eyebrow labels and small category tags. Buttons are bold, about 1.125rem, sentence case. Corner radii are soft: small elements about 8px, cards 10–16px, large panels 20px, buttons fully pill-shaped with generous horizontal padding.

Layout rhythm: a centred content column with wide side gutters on desktop, sections separated by tall vertical padding, two-column grids for hero and feature splits, and four-across rows for benefit and capability cards that collapse gracefully (see Responsive).

## §2 Utility bar and navigation

At the very top sits a slim utility strip, right-aligned, with small text links: "Resources", "About", "Contact us", and a "Login:" label followed by "Client" and "Vendor" choices. Below it, the main navigation bar carries the fictional wordmark on the left — a simple rounded-square mark beside "Tidal Ledger Flow" — then centred or right-set links: "Invoice Automation", "Settlement Services", "Our Clients", "Resources", "About", and "Contact Us". Some items carry a small chevron suggesting a dropdown; dropdown panels, if built, are simple white cards with stacked links and no imagery. A pill-shaped deep-teal button labelled "Request a demo" anchors the right end. The bar is white or mist-tinted, flat, with a hairline separation from the hero. On narrow screens the links collapse behind a menu button at the top right; opening it slides a full-height panel in from the right (timing in §8A).

## §3 Hero

The hero sits on the mist wash with a soft gradient toward ice. Left column: a mono eyebrow such as "ACCOUNTS WORKFLOW, SIMPLIFIED", a large bold headline in the spirit of "Invoice automation that modernises how your team settles bills", one paragraph explaining end-to-end handling from invoice arrival through approval to settlement with full visibility at every step, and a pill "Request a demo" button. Right column: a large labelled placeholder panel (rounded, about 10px radius, soft shadow) captioned "Product dashboard placeholder — invoice queue with approval status chips", optionally layered with two smaller floating placeholder cards captioned "Approval route placeholder" and "Settlement summary placeholder" to suggest a collage. Beneath the two columns, a row of four benefit cards, each a white or midnight-tinted rounded card with a small icon placeholder and a short bold label: "Easy invoice processing", "Custom approval routes", "Efficient settlement", and "Integrated reporting". Accent colours rotate through lime, pale aqua, white-on-dark, and deep teal across the four labels so the row feels varied but controlled. A few hero elements begin transparent and fade in on load; exact timing is not recorded (see §8A), so keep any entrance gentle and brief-feeling without asserting a measured value.

## §4 Capability split with video-style panel

Next, a light section headed by a mono eyebrow "FIT THE NEEDS OF YOUR COMPANY" and a bold title along the lines of "Reduce billing headaches with end-to-end automation". The layout pairs a content column with a media column: the media side is a large rounded placeholder panel with a centred circular play-button motif, captioned "Overview film placeholder — two-minute product walkthrough", set over a half-height tinted background block that bleeds behind it for depth. Beside or below it, four capability items in a two-by-two grid, each with a small icon placeholder, a bold subheading, and two or three sentences of fictional copy:

- "Accessible anywhere" — invoices, approvals, and settlement managed in one system from any device.
- "Time-saving process" — manual, repetitive steps streamlined or removed for greater efficiency.
- "Robust reporting" — transaction-level data and on-demand reports for full visibility.
- "Seamless integration" — data flowing into the existing accounting system for easy reconciliation.

Cards are flat white on the mist ground, or plain text blocks divided by hairlines; keep the tone factual and benefit-led.

## §5 Client logo wall

A section on the ice tint introduces social proof without real names. A mono eyebrow reads "OUR CLIENTS", followed by a short paragraph saying the fictional company has addressed billing challenges for many organisations across varied industries, and that this diversity shaped flexible technology and attentive service. Below, a grid of twelve placeholder logo tiles in rows, each tile a white rounded rectangle containing an invented wordmark in a neutral grey treatment — for example "Harbourline", "Northfield Foods", "Cedar & Co.", "Brightpath Health", "Alder Logistics", "Summit Legal", "Fernhurst Hotels", "Bluepine Energy", "Marlowe Retail", "Kestrel Manufacturing", "Willow Education", and "Granite Property". Soft fade masks at the left and right edges suggest the rows could scroll; whether they actually drift is not recorded, so a static, tidy grid is acceptable. Tiles have no links and no hover claims beyond the standard colour transition in §8A.

## §6 Dark integrations feature

A full-bleed midnight-navy band flips the page to dark mode. Left: a mono eyebrow in lime or pale aqua, a bold white title such as "Seamlessly integrate with leading accounting software", and a paragraph explaining custom API integrations and advanced sign-in options such as single sign-on, tailored to each organisation. A pill button in deep teal or outlined white invites the visitor to "Explore integrations". Right: a labelled placeholder graphic captioned "Integration diagram placeholder — accounting platforms connected to a central ledger hub", with an abstract background shape behind it in deep teal at low opacity. Text is white and pale aqua on the navy; keep contrast strong and spacing airy. A smaller, mobile-specific version of the background graphic may swap in on narrow screens.

## §7 Mobile companion section

Returning to a sky-tinted gradient (ice deepening toward pale aqua), this section promotes managing the workflow from a phone. Copy block: mono eyebrow "ON THE GO", bold title "Manage approvals from anywhere on your mobile device", and one sentence about entering, approving, and settling bills away from the desk. Beside it, a tall phone-shaped placeholder with rounded corners and a soft shadow, captioned "Mobile app placeholder — approval inbox with approve and decline actions", possibly flanked by a second smaller phone placeholder. Two store-badge placeholders, labelled "App store badge placeholder" and "Play store badge placeholder", sit under the copy as dark pill-shaped boxes with white text. No real store names or logos.

## §8 Footer

The footer is midnight navy. Top area: the fictional wordmark with a small badge placeholder beside it, a short line about the fictional service, app-store badge placeholders, and three or four columns of links — product links ("Invoice Automation", "Settlement Services", "Our Clients"), company links ("Resources", "About Us", "Contact Us"), access links ("Client Login", "Vendor Login", "Request a Demo"), and a tax-platform link with an invented name such as "Clearfile Tax Settlement Platform". A row of three social icon placeholders (simple geometric glyphs in circles) sits near the columns. Below, a legal strip on ink-black ground carries a paragraph of fictional regulatory small print: the invented company is described as a registered money services business with a fictional licence number, with links to a "Licensing and complaints" page and a consumer-access register, all pointing to `.example` addresses. The bottom row holds "© {year} Tidal Ledger Flow. All rights reserved." with the year filled dynamically, plus "Privacy Policy", "Legal Notice", and a licensing line, separated by thin dividers. Footer links brighten or shift colour on hover using the recorded transition in §8A.

## §8A Motion Table

Evidence priority used: rendered capture events first, then measured stylesheet transitions, then script literals, then impression. Anything not observed is marked "not recorded" — do not invent milliseconds for it.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover | Footer links | Text colour change | 200ms | ease | Rendered capture, both viewports |
| Hover | Pill buttons | Border and background colour change toward midnight navy | 200ms | ease | Rendered capture (mobile) and measured stylesheet |
| Hover | Navigation and utility links | Colour change | 200ms | ease | Measured stylesheet (colour transition) |
| Hover | Cards and icon links | Border colour / all-property shift | 200ms | ease | Measured stylesheet |
| Tap / click | Mobile menu button | Menu panel slides in horizontally (transform) | 400ms | ease | Rendered capture (mobile), panel travels full width |
| Tap / click | Mobile menu panel | Height expansion of the menu container | 500ms | ease | Rendered capture (mobile) |
| Load | Selected hero elements | Fade in from transparent | not recorded | not recorded | Initial transparent state measured in stylesheet; no rendered timing captured |
| Scroll | Section content | Reveal on scroll | not recorded | not recorded | No rendered scroll-triggered events captured |
| Idle | Client logo rows | Possible drift/marquee | not recorded | not recorded | Edge fade masks present; movement not observed |
| Hover | Benefit and capability cards | Lift or shadow change | not recorded | not recorded | No rendered card transform captured |

General notes: the dominant micro-interaction is a 200ms ease colour/border/background transition; nothing on the page should feel slower than the 400–500ms menu movement. A generic loading spinner style exists in the stylesheet at 800ms linear infinite, but no spinner was observed in use, so do not add a visible loader. Respect `prefers-reduced-motion` by removing transitions and any entrance fade.

## Responsive

Desktop capture at 1440×900 and mobile capture at 390×844 both succeeded, so the following is grounded in those two viewports plus measured breakpoints at 991px, 767px, and 479px. Above roughly 992px: two-column hero and feature splits, four-across benefit and capability rows, full navigation. Between 768px and 991px: columns narrow, some utility links hide, benefit cards wrap to two per row, and the navigation may switch to the menu-button pattern. At 767px and below: single-column stacking, hero media below copy, capability grid becomes one column, logo wall reduces to two or three tiles per row, footer columns stack, and the mobile menu panel slides in from the right at full height. At 479px and below: tighter gutters, smaller headline sizes, full-width pill buttons. Tablet behaviour between the captured viewports is inferred from breakpoints, not directly observed; keep it simple and consistent rather than inventing special tablet-only layouts.

## What does not exist

- No cookie or consent banner, preferences dialog, or marketing pop-up of any kind.
- No pricing table, plan comparison, or checkout flow on this homepage.
- No blog index, article cards, testimonial carousel, or named customer quotes.
- No live chat widget, search overlay, or language switcher.
- No real client logos, real store badges, or real regulatory identifiers — placeholders and fictional text only.
- No autoplay video; the film panel is a static placeholder with a play motif.
- No dark-mode toggle; the dark bands are fixed design sections, not a theme switch.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, minimal script for the mobile menu and dynamic year). Structure: utility bar, header/navigation, main with hero, capability, client wall, dark integrations, and mobile companion sections, then footer with legal strip. Use CSS custom properties for the seven measured colours, grid for the two-column splits and card rows, and flexbox for the navigation and footer columns. Placeholder media are divs with dashed or tinted fills, centred captions, and the radii described in §1. The mobile menu toggles a class that transforms the panel from off-canvas right to in place over 400ms ease, with the container height transition at 500ms ease. Hover states use 200ms ease colour, border, and background transitions. Ensure focus-visible outlines in pale aqua or deep teal, alt-equivalent captions for placeholders via `role="img"` and `aria-label`, and a reduced-motion media query that neutralises transitions.

## Verify

Check the finished page against this list: fictional brand and copy throughout with no real names; only the seven measured hex values present; pill buttons with deep-teal fill and midnight hover; four benefit cards, four capabilities, twelve fictional logo tiles, dark integrations band, mobile companion section, and a two-tier footer with fictional legal small print; hover transitions at 200ms ease and mobile menu at 400ms transform / 500ms height, with no invented timings elsewhere; layout intact at 1440×900 and 390×844 with no horizontal scrolling; menu operable by keyboard and touch; no banner, pop-up, chat widget, external imagery, or non-`.example` links anywhere.
