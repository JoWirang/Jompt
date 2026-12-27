---
title: Bastion Works — Modular Protective Shelters, In Service in Seven Days
sourceUrl: https://vaulk.com/fr-FR
siteType: Business & Services
author: tole
tags: modular-shelter, protective-systems, technical-editorial, scroll-story, contact-form
---

# Bastion Works — Modular Protective Shelters, In Service in Seven Days

## Role

You are a front-end developer building a single, long, technically precise marketing page for a fictional manufacturer of modular protective shelters: factory-built concrete modules with integrated filtered-air life-support, delivered by ordinary road transport and commissioned within seven days. The tone is calm, engineering-led, and discreet — a specification sheet that happens to be beautiful. Every brand name, organisation, standard number, dimension, and line of copy in this specification is invented for the build; write in this voice rather than copying any real company, certifying body, or product.

## Goal

Produce one scrolling page that moves a qualified visitor — a private estate owner, an industrial site operator, a data-centre team, a public institution — from the headline promise (modular shelters, designed and built domestically, in service in seven days) through the material science, the module dimensions, the filtration partner, the seven-day logistics chain, a four-cell risk matrix, and a five-environment use-case carousel, ending in a confidential contact form. There is no pricing, no public catalogue, and no checkout. Discretion and engineering credibility are the conversion mechanism; the only action ever asked for is a conversation with an expert.

## Rules

- One page with anchored sections, plus inert links for a shelter page, an equipment page, an about page, privacy and legal pages, and a language switch; use placeholder addresses on the `.example` domain only, for example `https://bastion.example/shelter`, `https://bastion.example/equipment`, and `hello@bastion.example` if an email is ever shown.
- No cookie or consent banner of any kind, and no cookie-settings control anywhere in the build.
- Media are labelled placeholder boxes only: pale grey or near-black panels captioned in small mono type, for example `[ Placeholder: three-dimensional cutaway of a shelter module ]`. Never hotlink real photography, renderings, or video.
- Split display headlines and call-to-action labels into individual characters in code so the staggered character reveals in §8A can run; keep the accessible text intact for screen readers.
- Corner ticks are a structural motif, not decoration: small L-shaped registration marks sit at the corners of panels, cards, and media frames throughout the page.
- Never invent a duration, a colour, or a typeface. Use only the measured values in §1 and §8A; anything else is `not recorded` and should be implemented as an instant state change.
- The contact form is presentational: fields validate visually, nothing is transmitted, and a printed warning asks visitors not to send sensitive or technical information through it.

# Replica Specification

## §1 Palette and type

Measured palette, at most seven values, used exactly as written:

- Pale concrete ground for the page and light panels: `#eceeed`
- Near-black premium ink for text, dark panels, and the footer: `#0e0f0f`
- White for cards and reversed text: `#fff`
- Pale sage-grey for hairlines, chip fills, and secondary surfaces: `#c8cdc9`
- Mid grey for secondary text and captions on light ground: `#8b8e8f`
- Deep grey for tertiary text and muted labels: `#585b5d`
- Signal orange, the single accent, reserved for character-flash reveals, dots, and active markers: `#f4682b`

Everything else is derived with opacity: black at roughly 5–8% for panel washes, white at low opacity for hairlines on dark sections, and a soft orange-to-grey diagonal gradient wash behind selected panels. The page alternates pale concrete sections with near-black sections so the scroll reads as chapters of a technical dossier. A large, very soft orange light shape drifts behind the hero and selected sections at low opacity; it is atmosphere, never content.

Type is by character, not by named proprietary face. Display and body use a medium-weight geometric grotesque sans with tight, even spacing; labels, indexes, eyebrows, and captions use a mono face in small uppercase with wide tracking. Measured scale on desktop, all viewport-relative: first-level headings about 3.75vw at 120% line-height, second-level about 2.78vw, third-level about 2.36vw, fourth-level about 1.81vw, fifth-level about 1.67vw, sixth-level about 1.39vw, body small about 0.97vw at 150% line-height, body extra-small about 0.83vw, large mono captions about 0.83vw uppercase with 0.05vw tracking, and small mono captions about 0.69vw uppercase. One oversized display moment reaches roughly 10.97vw, and a giant background word reaches roughly 31.34vw. Corner radius is restrained: about 0.21vw on buttons and chips, about 0.69vw on larger cards, and square corners on technical panels. The dominant layout breakpoint is 768px; hover effects exist only where the device reports a true hover capability.

## Loader and opening frame

The page opens behind a full-screen pale loader: the word `Loading` in small mono type and a counter reading `0 / 100` that counts upward as assets resolve. The loader clears to reveal the hero; it never blocks scrolling afterwards and is removed from the accessibility tree once gone. Its internal timing beyond the counter itself is `not recorded`, so implement the count as a simple progress readout tied to real asset loading, not as a fixed-duration performance.

## Header and navigation

A fixed top bar carries the fictional wordmark on the left, three text links in the centre — `Our shelter`, `Protective equipment`, `About us` — and a pill-shaped contact button on the right labelled `Contact us`, its characters flashing through the signal orange as they settle, with a small arrow disc that rotates on hover. On narrow screens the centre links collapse behind a menu button and the contact button shortens. A language switch (`FR / EN` in the reference layout; render it as `EN / FR` or keep the pair as inert labels) sits in the footer and, on mobile, in the menu. Nav hover behaviour beyond the character flash and arrow rotation in §8A is `not recorded`.

## Hero

A full-viewport pale section. A three-line display headline, set large in the grotesque: `Modular protective shelters,` / `designed and built at home,` / `in service in seven days`. Four floating technical labels with thin leader lines and pointer dots annotate an invisible product: `HIGH-PERFORMANCE CONCRETE STRUCTURE`, `BLAST-RESISTANT DOOR`, `MODULAR SHELTER SYSTEM`, and `FILTERED-AIR PROTECTION`, each label a small mono caption in a corner-ticked frame. Behind and below the type sits a full-bleed placeholder for a three-dimensional cutaway view of the module, with a slow transparent-background video placeholder layered over it. The soft orange light shape drifts behind everything. A scroll cue at the foot of the hero is `not recorded` in detail; keep it minimal or omit it.

## Introduction: material and module

A pale section opening with a two-line statement at second-level size: protective shelters in high-performance fibre concrete with integrated filtered-air systems, for rapid and discreet commissioning. Below, a material brief: a standardised concrete (cite a fictional standard, for example `Standard HX-470`) designed for high structural resistance to impact and long-term durability, followed by four short proof lines — a design structural life beyond one hundred years; blast and ballistic behaviour under qualification against a fictional test standard; very low-porosity concrete with reinforced sealing; and strongly reduced internal spalling. A second statement covers the joints: designed to preserve structural integrity and airtight continuity in multi-module configurations. A specification card with corner ticks gives the typical module: `L 12 m × W 2.80 m × H 2.40 m`, labelled `Modular shelter system`, `Compatible with a 40-foot ISO container`. Media placeholders show the module from two three-dimensional angles; a small rotating badge or dial placeholder may sit beside the card.

## Filtration partner

A darker chapter. A statement at display size: the company is the official domestic distributor of certified filtered-air systems from a fictional Swiss civil-protection house, a reference in civil protection since 1947 and supplier to a federal population-protection programme. The partner name is a link to the equipment page on the `.example` domain. A muted looping video placeholder of filtration equipment sits beside or below the statement, captioned `Technical and comfort equipment`, with floating labels in the same leader-line style as the hero. Keep the partner entirely fictional; no real certifying body, programme, or company may be named.

## Logistics: seven days, three steps

A pale section headed `Logistics` with a three-line statement: a controlled supply chain, from production to commissioning in under seven days. Three numbered steps in a row on desktop, stacked on mobile, each with a mono index and a short paragraph: `001 — Day 0: factory dispatch`, components packed into a 40-foot container according to configuration, discreet delivery with no exceptional convoy; `002 — Days 1 to 3: transport`, delivery anywhere on the continent by standard road transport, unmarked, in complete discretion; `003 — Days 3 to 7: installation`, modules placed and assembled, filtered-air systems connected, airtightness tested, a dedicated team and a minimal site footprint. A wide placeholder photograph of secured road transport anchors the section, duplicated in a smaller frame as a parallax echo if the layout allows.

## Risk matrix

A section headed with the eyebrow `Risk coverage` and the title `Protection matrix`, a short paragraph covering blast, ballistic, airborne-hazard, and environmental risks against the applicable technical references, and a `Talk to an expert` pill button. Four cells in a two-by-two grid on desktop, each with a small animated diagram placeholder, a title, and a paragraph: `Blast and fragmentation protection` — resistance to shock waves and projections, structural behaviour limiting internal spalling, protection levels under qualification; `Structural resilience` — seismic loads, collapse, extreme climate, a design life beyond one hundred years and decades of proven use in demanding infrastructure; `Filtered-air protection` — atmospheric confinement, filtration, and overpressure, systems conforming to fictional civil-protection norms and a fictional shelter-architecture reference; `Physical security` — anti-intrusion protection of access points and openings, compatible with existing access-control and perimeter-surveillance systems. A second `Talk to an expert` button closes the section.

## Use cases: five environments, one platform

A carousel chapter headed `Use cases` with the statement `Five operational environments, one unified platform`. A vertical index of five numbered buttons — `001 Rapid, discreet deployment`, `002 Residences and private estates`, `003 Chemical, energy, and high-hazard sites`, `004 Critical digital infrastructure`, `005 Public and high-footfall establishments` — each with a thin progress line; selecting one swaps a large card. Each card carries a mono counter (`use case_ 001/005`), a title, one paragraph, a contextual call to action (`Talk it through`, `Request a confidential study`, `Discuss your site's protection`, `Talk to an expert`, `Receive technical guidance`), a secondary `Contact us` button, and a media placeholder: estate grounds, an industrial plant, a data hall, a public concourse. Arrow buttons step through the five cards; the active index line fills while its card is shown. Autoplay timing for the carousel is `not recorded`; advance only on user action unless the motion table says otherwise.

## Key points and closing call

A short transitional section titled `Key points for your shelter project`, with two large full-width call-to-action bars — `Talk to an expert` repeated as a pair of oversized pill rows with arrow discs, their labels split into characters for the orange flash reveal. This is a breathing space before the form, not a new argument: keep it sparse, pale, and typographic, with corner ticks framing the pair.

## Contact

A near-black or pale closing section headed `Contact us`, with a line explaining that the visitor can use the secure form or the details opposite. The form offers a two-way choice first — `Professional` / `Private individual` as selectable pills with a dot indicator — then fields for surname, first name, email, telephone with a country prefix selector (render a fictional default such as `+00`), and a message area. A printed warning asks visitors not to transmit sensitive or technical information through the form; a consent sentence states that submitting accepts processing of personal data under the privacy policy; required fields are marked with an asterisk and a `Required fields*` note. Beside the form: a line for tender responses and applications with the `.example` email, and a fictional postal address block. Submission is presentational only; show an inline acknowledgement state and transmit nothing.

## Footer

A near-black footer: the wordmark, a copyright line with the current year and a credit to a fictional parent project, links to the privacy policy and legal notices on the `.example` domain, and the language switch. The giant background word at roughly 31.34vw may sit behind the footer or the closing call as a watermark; keep it in a barely-there grey so it reads as texture. No social icons, no newsletter field, and no cookie-settings control are part of this build.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything unobserved is `not recorded`; never invent a millisecond value. Rendered capture status: captured at desktop 1440×900 and mobile 390×844; every duration, delay, and easing below was measured in that rendered capture. Loader-only motion is excluded from this table. Click, hover, and gate targets were audited: no cookie, consent, or popup control was clicked or hovered.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load | Soft orange light shape behind hero | Slow drift: translate and rotate, alternating in reverse, infinite | 40000ms, delay 0ms | ease-in-out keyframes; measured on desktop and mobile |
| Page load / scroll into view | Marquee strip | Continuous horizontal translation, infinite | 3000ms, delay 0ms | linear; measured on desktop, `not recorded` on mobile |
| Page load / scroll into view | Floating technical label container and its inner title | Counter-rotation between two angles, alternating in reverse, infinite | 3500ms, delay 0ms | ease-in-out keyframes; measured on desktop and mobile |
| Scroll into view | Floating technical label tag | Tag shows | 1000ms, delay 0ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Scroll out of view | Floating technical label tag | Tag hides | 600ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Scroll into view | Floating label pointer | Blink, 6 iterations | 70ms per step, delay 400ms | steps(1) keyframes |
| Scroll into view | Floating label title mark and video-nav dot | Blink, 4 iterations | 70ms per step, delay 200–350ms | steps(1) keyframes |
| Scroll into view | Call-to-action arrow disc / dot | Blink fill and opacity, 6 iterations | 70ms per step, delay 0–350ms | steps(1) keyframes |
| Page load | Header contact button characters | Character colour flash through signal orange, per-character duration | 0–300ms per character, delay 150ms | cubic-bezier(0.645, 0.045, 0.355, 1) |
| Page load | Header contact button dot | Blink, 6 iterations | 70ms per step, delay 200ms | steps(1) keyframes |
| Scroll into view / hover | Call-to-action characters on dark ground | Colour flash through signal orange | 150ms, delay 0–200ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Scroll into view / hover | Call-to-action characters on light ground | Colour flash through signal orange, per-character duration | 0–200ms per character, delay 150ms | cubic-bezier(0.645, 0.045, 0.355, 1) |
| Scroll into view | Headline and statement characters | Opacity and colour reveal, staggered | 1400ms, delay 0–300ms | cubic-bezier(0.23, 1, 0.32, 1); a second measured variant uses cubic-bezier(0.215, 0.61, 0.355, 1) at the same duration and delay range |
| Scroll into view | Headline and statement characters | Opacity and colour reveal, staggered | 1000ms, delay 0–300ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Scroll into view | Headline and statement characters | Opacity and colour reveal, later stagger band | 600ms, delay 350–650ms | cubic-bezier(0.23, 1, 0.32, 1); measured on desktop and mobile |
| Scroll into view | Call-to-action pill | Clip-path opens from a centred slit to full pill | 1000ms, delay 0ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Scroll into view | Corner ticks and corner frames | Opacity reveal | 500ms, delay 0–400ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Scroll into view / hover | Call-to-action background, arrow, and label leader lines | Transform transition | 500ms, delay 0–400ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover | Header navigation links | Colour transition | 500ms, delay 0ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Scroll into view | Risk-matrix cells | Border colour reveal on all four sides | 500ms, delay 300ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Scroll into view / selection | Carousel and use-case cards | Opacity crossfade | 500ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1); measured on desktop and mobile |
| Scroll into view / selection | Video-section navigation labels | Opacity, transform, and colour transition | 550ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Scroll into view / selection | Video-section navigation marker | Background-size fill; dot opacity | 1200ms and 300ms background-size variants, delay 0ms; 1200ms dot opacity, delay 0ms | cubic-bezier(0.23, 1, 0.32, 1) for background-size; cubic-bezier(0.165, 0.84, 0.44, 1) for dot opacity |
| Scroll into view | Installation canvas frame | Mask-size reveal | 1000ms, delay 0ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Click | Mobile menu wrapper | Transform transition opening the menu | 500ms, delay 0ms | cubic-bezier(0.23, 1, 0.32, 1); mobile only |
| Click | Mobile menu open/close icons | Opacity crossfade | 500ms, delay 0ms | cubic-bezier(0.215, 0.61, 0.355, 1); mobile only |
| Scroll | Parallax media and pinned sequences | Scroll-linked translation | `not recorded` | No measured duration in the rendered capture; implement without inventing a millisecond value |
| Click | Use-case index buttons and arrows | Card swap with index line fill | `not recorded` beyond the card opacity crossfade above | Advance only on user action |
| Click | Professional / private choice pills | Dot indicator moves; pill fills | `not recorded` | Instant state change |
| Focus / input | Form fields | Border and label state change | `not recorded` | Instant state change; no shake or error animation is specified |
| Any | Cookie or consent UI | Does not exist in this build | — | Never build one |

## Responsive

The dominant breakpoint is 768px: at or below it, viewport-relative type scales up sharply (small captions and body text move to roughly three times their desktop vw size so they remain legible), the header links collapse behind a menu button, the three logistics steps stack vertically, the risk matrix becomes a single column, and the use-case carousel shows one card with its index compressed to a horizontal strip. Secondary breakpoints at 1300px, 1024px, 900px, 700px, and 479px adjust grids and media frames. Hover effects are gated behind a hover-capability media query and must not fire on touch. Desktop and mobile variants of several headings exist side by side in the markup, toggled by visibility classes; replicate the effect with responsive type rather than duplicated copy where possible, but keep line breaks deliberate at both sizes. Corner ticks, leader-line labels, and the orange character flash survive at mobile size; the giant background word may crop off-canvas.

## What does not exist

No pricing, no product catalogue, no checkout, and no account or sign-in. No cookie or consent banner and no cookie-settings control. No newsletter signup, no social feed, no testimonials, no client logos, and no press section. No map, no live chat, and no chatbot. No real photography, renderings, or video — placeholder boxes only. No real brand, partner, certifying body, standard, address, or email anywhere in the build; every name and number is fictional and every address sits on the `.example` domain.

## Build

Build one static page with semantic landmarks: header, main with one section per chapter above, and footer. Use CSS custom properties for the seven palette values and the type scale; split headline and call-to-action text into character spans in script while preserving accessible names. Implement the loader counter against real asset readiness. Implement scroll reveals with an intersection observer adding an active class, driving the clip-path, character-flash, tag show/hide, and blink animations exactly as timed in §8A; implement smooth scrolling and any parallax only where §8A records evidence, otherwise leave native scrolling. The use-case carousel is a five-state selector with buttons, arrow stepping, and a progress line per index. The form validates required fields visually, shows the sensitive-information warning, and acknowledges submission inline without transmitting anything. Respect `prefers-reduced-motion` by disabling the drifting light shape, marquee, rotation, and character flashes, leaving instant state changes.

## Verify

Check that the page reads in order — loader, header, hero with four floating labels, material and module, filtration partner, three-step logistics, four-cell risk matrix, five-card use-case carousel, key-points call, contact form, footer — at 1440×900 and 390×844 with no horizontal overflow. Confirm only the seven measured palette values appear, type follows the measured vw scale, and every animation duration matches §8A or is an instant change where §8A says `not recorded`. Confirm the carousel steps through all five environments with correct counters, the form choice pills and required-field states work, no cookie UI exists anywhere, every link and email sits on the `.example` domain, every media area is a labelled placeholder box, and no real brand, partner, standard, or address appears anywhere in the rendered page.
