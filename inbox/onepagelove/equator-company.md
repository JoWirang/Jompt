---
title: Terra Union Advisory
sourceUrl: https://equatorcompany.com
siteType: Agency & Studio
author: tole
tags: consultancy, sustainability, one-page, editorial, carousel
---

# Terra Union Advisory

## Role

You are a front-end developer rebuilding a single-page consultancy site as a faithful structural replica with entirely fictional branding, people, clients, and copy. Match the layout rhythm, colour blocking, typography scale, and measured motion described below; do not copy any real organisation's identity or text.

## Goal

Produce one long scrolling page for a fictional interdisciplinary sustainability consultancy formed by merging four specialist firms. The page should feel warm, confident, and editorial: oversized headlines, generous page margins, flat colour fields that change per section, expandable capability cards, a work carousel, and a team roster whose portraits appear on hover.

## Rules

- Single page only; anchor navigation scrolls to sections on the same page.
- All names, organisations, places, statistics, and copy are fictional. Contact links use `.example` addresses only, for example `hello@terra-union.example` and `https://terra-union.example/updates`.
- Every photograph, video, logo, and portrait is a labelled placeholder box (for example `[Placeholder: hero landscape video]`) with the stated aspect ratio; never hotlink real media.
- Use only the measured palette in §1. Do not invent extra brand colours.
- Motion timings come only from §8A. Anything marked "not recorded" must be implemented without a claimed duration, or left static.
- No cookie banner, consent dialog, newsletter popup, or loading splash is part of the design.

# Replica Specification

## §1 Palette and type

Measured colours (seven maximum, use exactly these): warm oat background `#fcf8f0`, pale lime accent `#c8fdab`, deep earth brown text and footer `#3e2002`, coral hero field `#ff9d69`, white cards `#fff`, soft peach secondary `#feb891`, and muted taupe footer text `#9d8c79`. Earth brown is the default text colour on oat and white; oat text sits on earth brown in the footer.

Type is a clean humanist sans-serif in regular and medium weights only, with tight negative letter-spacing throughout. Headline scale: H1 about 6rem at 0.98 line-height, H2 about 4.5rem at 1.1, H3 about 3.75rem at 1.0, H4 about 2.25rem at 1.1, all medium weight where specified. Body sizes step down 1.5rem / 1.3125rem / 1.125rem with roughly 1.2 line-height; captions are 1rem. Page margin is 50px on desktop, 30px at or below 1180px, and 20px at or below 768px. Cards use a small 5px corner radius; large section panels may use 30–60px top corners where they overlap the previous field.

## §2 Header

A sticky, transparent header overlays the top of the page with pointer events only on its controls. Left: the fictional wordmark "Terra Union" set at H4 size. Centre/right on desktop: five small anchor links — "Our Story", "What We Stand For", "Capabilities", "Our Work", "Team" — followed by "Email us" and a professional-network link. Each nav link carries an underline pseudo-element that scales in from the left on hover (see §8A). On mobile the links collapse behind a hamburger button at the top right that opens a full-screen menu; the mobile header bar fades in when visible.

## §3 Hero

A full-viewport-height (100svh) coral section with page-margin padding, laid out as a three-row grid (header space, centred title, bottom row). The H1 reads, in fictional copy, "Enabling the Infrastructure of Change", with a large-body subtitle beneath: "Built to last, designed to adapt: we help organisations and places deliver sustainable, resilient, profitable impact." A small "Scroll to explore" cue with a 20px marker column sits in the bottom row. Behind/below the title, a wide placeholder video layer (aspect ratio about 150/85, bottom-centred, blend-mode screen over the coral) shows `[Placeholder: animated landscape linework video]`. The hero is clipped with overflow hidden.

## §4 Our Story

An oat section. A centred column, maximum width about 1100px, with very generous vertical padding (roughly 250px top, 350px bottom on desktop; 75px/100px on mobile) and 50px gaps between large H2 paragraphs. The copy tells the merger story in fictional terms: four firms, shared values, decades of experience, one structured full-service offer. Individual words of these paragraphs fade in as the reader scrolls (word-by-word opacity reveal, §8A). Midway, a row of four fictional partner logo placeholders (`[Placeholder: partner logo]`, multiply blend on oat, first logo wider at about 185px, 72px gaps, indented on desktop) fades in. The section closes with a short invitation line naming the fictional firm.

## §5 What We Stand For

A sequence of five full-width value panels, each with a counter such as "1/5", a headline, and a paragraph. Fictional values: "Sustainability, made to endure", "Local legitimacy, global reach", "Vision grounded in reality", "Curiosity with courage", and "Difference that lasts", each with two to three sentences of invented supporting copy about energy, water, waste, decarbonisation, and community work. Panels stack/step as the reader scrolls, triggered at successive scroll offsets; inactive panels show a small plus pill that nudges on hover. Exact panel colour order is not recorded beyond the §1 palette — alternate oat, lime, coral, and white fields. The scroll-stepping mechanism's timing is not recorded.

## §6 Capabilities

An oat section with 150px vertical padding (75px mobile). An H2 "Your partner for a sustainable transition" (max width about 700px, balanced wrapping), a muted subtitle (max width about 570px), then a two-column grid (20px gaps; one column on mobile) of nine white expandable cards with 5px radius. Each card is a dropdown: header row with an H3-sized title (max width about 400px) and a plus pill, expanding on click to reveal a small-body paragraph. The nine fictional capabilities: Sustainability Strategy; Energy, Carbon & Biodiversity; Impact & Risks; Water & Sanitation; Crisis & Communications; Capacity Building; Social & Communities; Waste & Circular Economy; Sustainable Finance. Write one invented sentence pair per card. Closed card minimum height is about 120px desktop, 84px mobile; header padding 20px desktop, 16px mobile.

## §7 Our Work

A section headed "Trusted by those driving change" containing a carousel of five large work slides. Each slide is a white card, aspect ratio about 66/50, width roughly half the viewport minus margins, 5px radius, with a placeholder image (`[Placeholder: project photograph]`), a category headline, and a paragraph of fictional case copy (for example a reforestation programme, a utility energy platform, a retail social programme, a city drainage plan, and climate-risk assessment for transport assets — all invented, no real clients or figures presented as fact). Prev/next arrow buttons and pagination dots control the carousel; a screen-reader-only "Item 1 of 5" status updates. Below, a "Proud member of" row of nine small fictional membership logo placeholders. Carousel slide transition is 300ms with a cubic-bezier(0.25, 0.46, 0.45, 0.94) easing (measured script literal).

## §8 Team

A section introduced by "Over 45 years of experience delivering impact" with a supporting paragraph. The roster lists fifteen fictional people, each row showing a large H3 name and a role/division label (for example "Marta Vale — Management Team", "Jonas Feld — Energy & Carbon", "Priya Nair — Water & Sanitation"; invent all fifteen). Rows are right-aligned in a list; hovering a name on desktop reveals a fixed full-screen overlay: a background placeholder image occupying the left half and a portrait card (aspect ratio 45/56, about 450px wide, white, 5px radius) with `[Placeholder: team portrait]`, a lime role chip at bottom-left, and a profile-link pill that widens on hover to reveal its label and arrow. Name opacity rises to full on hover. On touch devices the overlay behaviour is not recorded; ensure names and roles remain readable without hover.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing / delay | Evidence |
|---|---|---|---|---|---|
| Scroll into view | Story paragraph words | Opacity fade-in, word by word | 250ms | ease-in-out, no delay | Rendered capture, both viewports |
| Load / scroll | Placeholder cover images | Opacity fade-in | 160ms | ease-in-out | Rendered capture, both viewports |
| Hover (desktop) | Nav link underline | Transform scaleX from left | 120ms | ease-out | Rendered capture + measured CSS |
| Hover (desktop) | Team portrait card | Opacity fade-in | 240ms | ease-in-out, 120ms delay | Rendered capture + measured CSS |
| Hover (desktop) | Team overlay background | Opacity fade-in | 240ms | ease-in-out, no delay | Rendered capture + measured CSS |
| Hover (desktop) | Team headline / background layers | Opacity fade-in, staggered | 240ms | ease-in-out, up to 480ms delay | Rendered capture |
| Click | Capability dropdown card | Height expand + background colour change | 120ms | ease-in-out | Measured CSS |
| Hover (desktop) | Plus pill on inactive panel/card | Transform nudge to rest position | 120ms | ease-out | Measured CSS |
| Hover (desktop) | Team profile-link pill | Width grows to about 111px, background to lime; label fades in after 120ms delay | 120ms | ease-in-out | Measured CSS |
| Hover (desktop) | Call-to-action buttons | Width grows (about 189–202px), background to earth brown, text to oat | 120ms | ease-in-out | Measured CSS |
| Click / swipe | Work carousel track | Transform slide change | 300ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Script literal |
| Scroll | Value panels stepping | Panel change at scroll triggers | not recorded | not recorded | Observed structure only |
| Load | Hero video layer | Ambient looping placeholder video | not recorded | not recorded | Structure only |
| Any | Logo marquee / ambient loops | — | not recorded | not recorded | Not observed as genuine motion |

## §9 Call to Action and Footer

A full-viewport white section, centred column, 50px gaps: an H1-scale centred headline "Let's build the infrastructure of change together" (max width about 800px) over a large soft cloud placeholder graphic (about 1100×600px, oat multiply overlay), with two pill buttons beneath — "Sign up for updates" and "Follow us" — linking to `https://terra-union.example/updates` and `https://terra-union.example/social`. Hover behaviour per §8A. The footer is earth brown with taupe text, 60px top padding, a two-to-three-column grid: a short fictional firm description, an invented street address in a fictional city, `hello@terra-union.example`, a social link, a large animated logo placeholder (aspect ratio about 345/394), copyright line for the fictional firm, and Privacy Policy / project-sheet links pointing to `.example` destinations.

## Responsive

Verified breakpoints from measured CSS: 1366px, 1180px, 1024px, 920px, 768px, 620px, and 520px, with hover-only rules gated behind `(hover: hover)` and several desktop-only rules at 769px and above. At or below 768px: page margin 20px, H1 drops to about 3.25rem, H2 to 2.25rem, H3 to 2rem, H4 to 1.5rem, large body to about 1.3125rem and medium body to 1rem; capability grid becomes one column; story logo row becomes a two-column grid; footer stacks vertically; the call-to-action section becomes auto height with larger gaps. Rendered page height was very long on both a 1440×900 desktop viewport and a 390×844 mobile viewport, confirming the single-column mobile flow keeps all sections. Behaviour between 769px and 1180px beyond the margin and type steps above is only partially verified; tablet-specific panel and overlay behaviour is not recorded.

## What does not exist

No pricing, no product catalogue, no checkout, no search, no blog index, no login, no contact form (email link only), no cookie banner or consent dialog, no chat widget, and no second page beyond a privacy-policy link. Do not add any of these.

## Build

Build as a single HTML page with embedded or one linked stylesheet and minimal vanilla script for: anchor smooth scrolling, word-by-word story reveal via IntersectionObserver, capability dropdown expand/collapse, the five-slide work carousel with arrows, dots, and status text, the team hover overlay, and the mobile hamburger menu. Use CSS custom properties for the §1 palette, type scale, and page margin, switching values at the stated breakpoints. Placeholder boxes must carry visible labels and the aspect ratios specified per section.

## Verify

Check: hero fills the first viewport on desktop and mobile; story words fade at 250ms; cover placeholders fade at 160ms; nav underline animates at 120ms ease-out; capability cards expand at 120ms; carousel moves at 300ms with the stated easing and updates its "Item n of 5" status; team overlay portrait fades at 240ms with 120ms delay; only the seven §1 colours appear; no real brand, person, client, or domain text appears anywhere; all links use `.example`; layout holds at 1440×900 and 390×844 without horizontal scrolling.
