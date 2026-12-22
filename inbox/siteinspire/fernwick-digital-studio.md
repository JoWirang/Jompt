---
title: Fernwick Digital Studio
sourceUrl: https://arillo.net/
siteType: Agency & Studio
author: tole
tags: digital-studio, ux-design, web-development, portfolio, scroll-reveal
---

# Fernwick Digital Studio

## Role

You are a front-end developer building a single-page marketing site for a fictional digital design and development studio. Work from this specification only. Use placeholder boxes wherever imagery, logos, or portraits would appear; never fetch or hotlink real assets.

## Goal

Recreate the feel of a calm, editorial studio homepage: a centred greeting hero, a large statement headline, four service columns, a selected-work showcase, a client-logo wall, a team roster, and a dark contact footer. The page should feel spacious, typographic, and quietly confident, with gentle scroll-reveal motion throughout.

## Rules

- Fictional content only: invent the studio name, client names, people, and copy in English. Do not reproduce any real brand, place, or person.
- Placeholder boxes for every image, logo, and portrait, labelled with their intended content.
- Any email or link shown must use a `.example` address, for example `hello@fernwick.example`.
- No cookie banner, consent bar, popup, or newsletter modal of any kind.
- No external fonts by name; describe type by character only and use a local system stack.
- Motion durations and easings come only from the §8A table; anything marked "not recorded" must not be given an invented timing.

# Replica Specification

## §1 Palette and type

Measured palette, six values only:

- Page background, warm off-white: `#fafafa`
- Ink, near-black for text and the dark footer: `#232323`
- Accent red for calls to action and highlights: `#f94544`
- Pale sand for tinted panels and rules: `#e1d1b6`
- Mid grey for secondary text: `#333`
- Hairline grey for dividers and placeholder borders: `#e6e6e6`

Type character: a humanist sans-serif with slightly rounded terminals for headings and body, bold weights for headlines, regular for prose; a monospace face appears only for small technical labels. Measured sizes cluster at 16–20px for body text, 26–40px for section headings, and up to 54–80px for the hero statement on wide screens. Line height is generous, around 1.4–1.6 for paragraphs. Corners are mostly square; circular elements use a 50% radius, and pill buttons use a fully rounded radius. Small controls use a 2–5px radius.

## Header and navigation

A slim fixed header sits over the off-white page: a wordmark placeholder at the left or centre, a menu toggle button, and a contrasting "Hire us" pill button in accent red. Opening the toggle reveals a full overlay menu with large links (Profile, Work, Output, Contact), a language switcher row, and utility links. The header itself participates in the scroll-reveal fade-up on load. Exact overlay open/close timing beyond the §8A transitions is not recorded.

## Hero

The first section is centre-aligned. A rotating greeting line cycles through friendly greetings in several languages above a simple isometric line-illustration placeholder box. Below it, a large bold statement headline reads along the lines of "We design and build digital products, guiding clients from first idea to finished product." A red pill call-to-action, "See our work", sits under the headline. The illustration fades in plainly; the greeting, headline, and button fade up, all as recorded in §8A. The greeting rotation interval is not recorded.

## Services

Four columns, each with a heading and a short list: Concept (research, ideation, validation, workshops, wireframes), Design (responsive design, UX, UI, interaction design, coaching), Development (front end, back end, prototyping, component frameworks), and Solutions (content management, e-commerce, email tooling, pattern libraries, hosting). On narrow screens the columns stack. Each column fades up as it enters the viewport.

## Selected work

A section headed "A small selection of our work" presents three large project cards in a row on desktop, stacked on mobile. Each card is a placeholder image box with a fictional client name beneath it, followed by an "All work" link. Hovering a card lifts or scales its image slightly using the recorded transform transitions; the exact hover distance is not recorded.

## Clients

A heading "Our clients" introduces a paragraph noting more than a decade of work with start-ups, agencies, design offices, small businesses, associations, foundations, and large companies. Below, a grid of monochrome client-logo placeholder boxes, roughly five across on desktop and two across on mobile, each labelled with an invented company name.

## Team

A section headed "Team" with a playful one-line description of the mix of developers, designers, and problem-solvers. Five member entries follow, each a portrait placeholder box, a fictional name, and a role such as UX Designer, Managing Partner / Developer, or Developer. Entries fade up on scroll.

## Contact footer

The page ends with a dark ink-coloured footer. A heading "Contact" and the question "Looking for a partner for design or technical delivery?" lead into two office blocks with invented street addresses in two fictional cities, `.example` email links, a support note asking clients to include screenshots and browser version, and a "Connect" row with code-hosting and support links. Footer text is off-white on the dark ground, with red hover states.

## §8A Motion Table

Evidence hierarchy: rendered capture first, then measured stylesheet values, then script literals. Fractional-millisecond and zero-duration transition artefacts from the capture are excluded, as are loader and consent artefacts.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load / scroll into view | Header, greeting, headline, CTA, service columns, cards, team entries | Fade in while rising 40px to rest (opacity 0→1, translateY 40px→0) | 1000ms | ease |
| Page load | Hero illustration placeholder | Plain fade in (opacity 0→1) | 1000ms | ease |
| Hover / state change | Links, buttons, cards | Transform shift | 200ms | cubic-bezier(.5,0,0,1) |
| Hover / state change | Links, buttons, icons | Colour and fill change | 300ms | cubic-bezier(.5,0,0,1) |
| Hover / reveal | Cards and panels | Transform plus opacity | 400ms | cubic-bezier(.3,.11,.08,.77) |
| Menu toggle | Overlay navigation | Open/close transition | not recorded | not recorded |
| Timer | Rotating greeting line | Greeting swap | not recorded | not recorded |

Reveal elements start hidden and become visible when they enter the viewport, animating once and holding their final state. Respect `prefers-reduced-motion` by showing content immediately without translation.

## Responsive

Measured breakpoints: 460px, 728px, 966px, 1440px, and 1640px, with a max-width adjustment below 728px and a short-landscape adjustment at max-height 600px. The layout was rendered at 1440×900 desktop and 390×844 mobile; both showed the same section order, with multi-column grids collapsing to single or double columns on mobile and the header condensing to wordmark, toggle, and hire button. Behaviour at intermediate widths between the two rendered sizes is inferred from the measured breakpoints only and was not separately verified.

## What does not exist

- No cookie or consent banner, and no consent controls to build.
- No pricing table, checkout, login, search, or blog feed on this page.
- No video background, carousel controls, or autoplaying media.
- No real logos, portraits, addresses, or contact details — placeholders and `.example` addresses only.

## Build

Build one self-contained page with semantic landmarks (header, nav, main, footer), CSS custom properties for the six palette values, and a small script for the menu toggle, greeting rotation, and an IntersectionObserver that adds the revealed state once per element. Use placeholder boxes with dashed hairline borders and centred labels. Keep the header fixed with a subtle background once scrolled. Ensure focus states are visible and the menu is fully keyboard operable.

## Verify

Check that: the hero, services, work, clients, team, and dark footer appear in order; every image is a labelled placeholder; all links use `.example`; reveal animations run once at 1000ms with a 40px rise; hover transitions match the 200/300/400ms rows; the layout holds at 390px and 1440px widths without horizontal scrolling; and no consent banner or real-world brand name appears anywhere.
