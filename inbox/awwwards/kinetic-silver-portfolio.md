---
title: Milo Varen — Pages That Move
sourceUrl: https://www.dylanbrouwer.design/
siteType: Portfolio
author: tole
tags: portfolio, motion design, web design, creative developer, showreel
---

# Milo Varen — Pages That Move

## Role

You are a front-end developer and interaction designer rebuilding, as a single self-contained page, the homepage of a fictional independent digital designer and creative developer named Milo Varen. Everything about the person, the clients, the projects, the city, and the copy in this specification is invented. Reproduce the structure, visual character, hierarchy, and measured motion behaviour described below, not any real person's identity, work, or words.

## Goal

Build one long, confident portfolio homepage that sells motion-led website design. The page opens with an oversized two-word statement headline and a showreel strip, introduces the designer in a large indented paragraph, lists three featured projects as oversized rows, shows a collaboration marquee, explains a three-step service process (Define, Design, Develop), and closes with a dark footer containing a big contact call to action. The whole page should feel like a printed poster that happens to move: flat silver-grey ground, near-black type, one hot orange accent, hairline rules, small mono labels, and enormous condensed display headlines.

## Rules

- Fictional content only: the designer, clients, projects, places, awards, and contact details in this file are invented; keep them invented. Use `hello@milovaren.example` for email and `.example` domains for any links. Never use a real domain.
- Media are labelled placeholder boxes: grey rectangles with a centred mono caption such as `[SHOWREEL VIDEO]`, `[PROJECT COVER — HARBOUR LIGHT]`, or `[PORTRAIT]`. Do not fetch stock photos, embed real videos, or hotlink anything.
- No cookie banner, consent dialog, newsletter popup, chat widget, or tracking notice of any kind.
- Colours: use only the measured palette in §1. Do not introduce extra hues; project covers are neutral placeholder boxes, not coloured artwork.
- Type is described by character only. Use system or freely available lookalikes matching the descriptions; do not load proprietary font files.
- Motion values in §8A are measured. Implement those durations and easings exactly; where a behaviour is marked "not recorded", use a restrained fade or no animation rather than inventing a timing.
- Keep the page usable without JavaScript: all copy, project rows, and service text must be readable with scripts disabled, and the showreel box must still show its caption and duration labels.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours maximum, all sampled from the homepage's own styles):

- Silver ground: `#f1f1f1` — the default page background and the light text colour on dark sections.
- Near-black ink: `#161616` — display headlines, button backgrounds, and the dark footer ground.
- Dark grey body text: `#3c3a3e` — paragraphs and navigation text on the silver ground.
- Mid grey: `#7b7a7c` — secondary text, captions, and body copy on dark sections.
- Light grey: `#a2a2a2` — hairline borders, dividers, and muted headings on dark.
- Hot orange accent: `#ff6436` — used sparingly: the asterisk/star glyph, hover states, collaboration logos at reduced opacity, and small highlights. Never use it as a large background.
- White: `#ffffff` — cards and the showreel frame interior only.

Type character, three voices:

1. Display voice: a very condensed, heavy, grotesque sans with tight letter-spacing and near-solid leading, always uppercase or sentence-case at poster scale. Headline sizes step through roughly 160px, 128px, 96px, 72px, 56px, and 32px on desktop, shrinking proportionally at smaller widths (about 128/112/88/64/48/24px on tablet, 112/104/80/56/40/24px on large phones, 104/96/72/48/32/24px on small phones). Weight is regular; the condensation and scale do the work, not boldness.
2. Paragraph voice: a clean neo-grotesque sans, medium weight, generously sized — body copy around 18–22px, lead paragraphs up to 28–48px, and the big intro statement larger still. Balanced line wrapping, relaxed leading.
3. Eyebrow/label voice: a monospace, medium-to-semibold, small (about 14px), often uppercase with slight letter-spacing. Used for navigation meta, time/location readouts, tags, buttons' secondary labels, and placeholder captions.

Layout constants: page side padding about 2em on desktop, grid gap about 2em (1.5em tablet, 1em mobile). Hairline 1px rules in light grey separate major blocks. Corners are mostly square; pill shapes appear only on small tags and buttons. Text selection is inverted: near-black background, silver text.

## §2 Top bar and menu

A slim fixed or absolute top bar sits over the silver ground. Left: a small wordmark reading `© Milo Varen ✦` in the paragraph voice, medium weight. Centre or right: four text links — About, Services, Work, Contact — in dark grey, turning near-black on hover. Far right: a `Menu` button in mono uppercase. On scroll the bar stays minimal; there is no heavy shadow, at most a hairline bottom rule once the page moves (exact scrolled state: not recorded).

The Menu button opens a full-screen overlay (dark near-black ground, silver oversized links repeating About / Services / Work / Contact, plus small mono footer links: FAQ, Awards, Email). Opening/closing animation timing for the overlay itself was not isolated as a distinct measured value; use the standard 300ms ease-out curve from §8A for opacity and do not add theatrical transforms.

## §3 Hero — statement headline and showreel

The hero fills the first viewport on the silver ground. Composition, top to bottom:

- A row of small mono meta labels: left `Built to move`, centre `Driven by design`, right a `Learn more` link with a small arrow. These phrases repeat once as a subtle echo row (the same words duplicated at lower opacity or offset), giving a stuttered poster effect.
- The showreel strip: a wide 16:9-ish placeholder box labelled `[SHOWREEL VIDEO]`, framed in white, with a centred `Play showreel` pill button and mono time readouts `00:00 / 00:00` at its corners. The box is a placeholder; clicking play may toggle the label to `Pause showreel` and advance the fake time readout, but no real media loads.
- The giant headline beneath or overlapping the strip: `Pages that` on one line in near-black display type, then `move` on the next line, the second word set in a contrasting style — outlined, italicised, or in the orange accent — so the verb visually performs. The headline is the largest type on the page (top of the §1 scale).
- A meta row under the headline: left `Studio Milo ✦`, centre a country code `KV`, right a live clock readout `00:00 CET`-style label in mono (render the visitor's local time; format `HH:MM` plus a short zone label). The clock updates once per second; that tick is functional, not a motion effect.
- A one-line positioning sentence in large paragraph type: "I craft experience-led websites for brands and agencies that move with purpose."
- A role line in mono uppercase: `Digital Designer + Creative Developer`, with a small note `Best on a desktop monitor` beside it.

Hero entrance: headline words reveal with a masked rise (words clipped by an overflow-hidden wrapper, translating up into place). The exact per-word duration was driven by script and is not recorded as a measured CSS value; implement a single restrained reveal using the 300ms–500ms family from §8A, staggered slightly per word, and respect reduced-motion preferences by showing the headline immediately.

## §4 Intro statement and about teaser

A large indented paragraph, set at lead-paragraph scale (roughly 40–56px desktop), beginning with a hanging dash marker in the margin:

"- I'm a digital designer and creative developer working where visual design, user experience, and motion meet. I help brands and creative teams build expressive websites that feel bold, intuitive, and hard to ignore."

Beneath it, a `More about me` pill button (near-black background, silver text) and a two-column meta block: left, a portrait placeholder box `[PORTRAIT]`; right, mono lines `Milo Varen [34]` and `Port Sable, Kestrel Islands` (both fictional), followed by a short paragraph about fifteen years of practice, working directly with founders and marketing teams, and preferring small senior collaborations over large hand-offs. Keep this block airy, with the hairline rule above it.

## §5 Selected work list

Three featured projects as full-width rows separated by hairlines. Each row contains: an oversized project name in display type (72–96px), a pair of mono service tags (`Design`, `Development`), a cover placeholder box `[PROJECT COVER — <NAME>]` on the right or revealed on hover, and a small `New` tag in orange on the first row only. Fictional projects:

1. `Harbour Light Studio` — tags Design / Development — tag `New`.
2. `Northfield Collective` — tags Design / Development.
3. `Paperplane Records` — tags Design / Development.

Rows are links. On hover, the project name shifts colour toward near-black or orange and the cover box scales or fades in; colour/opacity transitions use the measured 300ms curve in §8A. Exact cover-reveal transform timing: not recorded — keep it a simple opacity/scale within the same 300ms family. Below the rows, a `Show all` button (duplicated once as an echo, matching the hero's stutter motif) and a small mono counter `0` that counts up to the number of archived projects when scrolled into view (final count and count duration: not recorded; count to a modest fictional total such as 48 over about one second, or simply render the final number).

## §6 Collaboration marquee

A section headed, in small display or large paragraph type: "Brands and creative teams I've collaborated with:" followed by a horizontally scrolling marquee of fictional client wordmarks rendered as text placeholders: `[LOGO — FJORD & CO]`, `[LOGO — ATLAS BREWING]`, `[LOGO — MIRA HOTELS]`, `[LOGO — STUDIO KLEIN]`, `[LOGO — ORBITAL]`, `[LOGO — FERN BANK]`. Logos sit at about 50% opacity in the orange accent or dark grey, returning to full opacity on hover with the measured 300ms opacity transition. The marquee loops continuously; its loop duration was script-driven and is not recorded — choose a slow, even linear loop (tens of seconds) and pause it for reduced-motion users. Duplicate the list once so the loop is seamless, and mark the duplicate aria-hidden.

## §7 Services — Define, Design, Develop

A `Services` heading at large display scale, then three numbered or stacked blocks, each with a display-type title, a paragraph, and a hairline above:

1. `Define` — "Laying the foundation with strategy, style, and structure. From brand discovery to visual direction, everything starts here."
2. `Design` — "Crafting clear, bold, personality-led interfaces. High-fidelity UI with motion and intent, straight from the design tool."
3. `Develop` — "Bringing design to life in the browser: smooth, responsive, and accessible. From content systems to micro-interactions, fully functional and future-proof."

Each block may expand as an accordion or simply sit open; if accordion behaviour is used, only one panel open at a time, with the chevron/plus rotating on the 300ms curve. A `Discover more` pill button closes the section. Service rows highlight on hover with a background or padding shift using the measured 300ms transitions (background-colour, colour, and padding-left all share that curve).

## §8 Footer — contact call to action

The footer inverts to the near-black ground with silver and mid-grey text. Top: a small nav row (About, Services, Work, Contact) plus mono links `FAQ` and `Awards`. Centre: the closing statement at display scale, "Ready to start your next digital experience?" followed by a large `Get in Touch` pill button (silver background, near-black text) linking to `mailto:hello@milovaren.example`. Bottom bar, mono and small: `© 2026`, `All rights reserved`, `Privacy Policy`, `Email`, and the role line `Freelance Web Designer`. Keep generous vertical padding; the footer should feel like the dark twin of the silver hero.

## §8A Motion Table

Only measured values are listed. Durations are milliseconds; easings are reproduced exactly as measured in the homepage's own styles. Script-driven sequences whose timings could not be measured are marked "not recorded" and must not be assigned invented numbers.

| Element / trigger | Property | Duration | Easing | Notes |
| --- | --- | --- | --- | --- |
| Nav links, text links (hover) | colour | 300ms | cubic-bezier(.19,1,.22,1) | Most common transition on the page |
| Collaboration logos (hover) | opacity | 300ms | cubic-bezier(.19,1,.22,1) | From about 50% to full opacity |
| Service rows (hover) | padding-left, colour, background-colour | 300ms | cubic-bezier(.19,1,.22,1) | Combined transition, single timing |
| Buttons (hover) | background-colour, colour | 200ms | cubic-bezier(.19,1,.22,1) | Faster variant for compact controls |
| Small fade elements | opacity | 200ms | cubic-bezier(.19,1,.22,1) | Captions and secondary labels |
| Cards / panels | all properties | 300ms | cubic-bezier(.509,.188,.041,.989) | Snappier custom curve |
| Sliding panels | transform | 300ms | cubic-bezier(.509,.188,.041,.989) | Same curve as cards |
| Pop / scale-in elements | all properties | 500ms | cubic-bezier(.175,.885,.32,1.275) | Slight overshoot (back-out character) |
| Pop / scale-in, transform only | transform | 525ms | cubic-bezier(.175,.885,.32,1.275) | Longest measured UI transition |
| Elastic transform elements | transform | 450ms | elastic ease-out (named curve; exact control points not recorded) | Springy settle |
| Scale + colour combo | scale 450ms; background-colour 200ms | 450ms / 200ms | smooth ease / colour ease (named curves; exact points not recorded) | Two properties, two timings |
| Background-position sweep | background-position | 500ms | cubic-bezier(.19,1,.22,1) | Underline/gradient sweep character |
| Generic all-property fallback | all | 300ms / 400ms | default ease | Plain transitions without custom curve |
| Overlay / popup fade | opacity, visibility | 300ms | linear | Visibility toggles with the fade |
| Hero headline word reveal | transform (masked rise) | not recorded | not recorded | Script-driven; keep within 300–500ms family |
| Showreel lightbox interface | visibility / opacity | 600ms | cubic-bezier(0.625,0.05,0,1) | Rendered on play/close |
| Showreel dark overlay | opacity / visibility | 300ms | linear | Rendered on play/close |
| Custom cursor fade | opacity | 200ms | cubic-bezier(0.19,1,0.22,1) | Desktop only; hide on touch |
| Button swoosh background | rotate | 500ms | cubic-bezier(0.32,0.72,0,1) | Colour-swoosh hover fill |
| Button swoosh text | translate | 600ms | cubic-bezier(0.32,0.72,0,1) | Paired with rotate above |
| Springy translate elements | translate | 750ms | elastic linear() spring curve (overshoot to about 1.14, settling by 100%) | Longest rendered transition |
| Large panel transform | transform | 735ms | cubic-bezier(0.625,0.05,0,1) | Rendered on desktop |
| Showreel play state | label/time readout | not recorded | not recorded | Functional toggle, no measured timing |
| Work-row cover reveal | opacity / scale | not recorded | not recorded | Hover colour/opacity use the 300ms row above |
| Marquee item background (scroll/hover) | transform | 500ms | cubic-bezier(0.625,0.05,0,1) | Rendered repeatedly in both viewports |
| Marquee loop | transform (horizontal) | not recorded | linear | Slow continuous loop; pause for reduced motion |
| Scroll-triggered section reveals | opacity / transform | not recorded | not recorded | Script-driven; restrained fade/rise only |
| Menu overlay open/close | opacity | not recorded | not recorded | Use the 300ms fade family; no theatrics |
| Project counter count-up | text content | not recorded | not recorded | Render final number if unsure |

General motion character: fast, confident ease-outs — almost everything settles within 200–525ms, with the long-tail cubic-bezier(.19,1,.22,1) as the house curve and a back-out overshoot reserved for pop/scale moments. Smooth scrolling is enabled page-wide (inertia-style); it must not hijack keyboard scrolling or break anchor jumps, and it is disabled under reduced-motion preferences. No parallax timing was measured; if used at all, keep it subtle and tied to scroll position rather than time.

## Responsive

- Desktop (above roughly 1200px): full poster scale — 160px-class headline, 2em page padding, work rows with covers visible or hover-revealed, three service blocks stacked with wide measure.
- Tablet (roughly 768–1200px): headline scale steps down (about 128px top size), grid gap about 1.5em, intro statement and service text shrink a step, collaboration marquee keeps looping with smaller logos.
- Large phone (roughly 480–768px): headline about 112px top size, nav links collapse behind the Menu button, work rows stack name above cover, meta rows wrap to two lines, showreel strip keeps 16:9.
- Small phone (below roughly 480px): headline about 104px top size and may wrap to three lines, page padding and gaps about 1em, buttons full-width where they were pills, footer statement wraps, bottom bar stacks. Tap targets at least 44px.
- Hover-only effects (cover reveal, logo opacity) must have a non-hover equivalent: covers simply visible on touch, logos at full or 70% opacity.
- Honest limit: responsive behaviour above is derived from the measured type scale and spacing steps in the homepage styles; exact breakpoint pixel values were not isolated, so treat the ranges as guidance, not gospel. The mobile rendered capture is reported separately by the production pipeline; if it timed out, the small-screen layout is unverified beyond the style evidence.

## What does not exist

- No pricing table, packages, or rate card.
- No blog, journal, or article list.
- No testimonial carousel or client quotes section.
- No contact form — contact is a single email call to action.
- No e-commerce, cart, booking, or account/login area.
- No cookie/consent banner, newsletter popup, or chat widget.
- No real photography or video — every visual is a labelled placeholder box.
- No social feed embeds; social presence is at most a text link in the menu/footer.
- No multi-page navigation in this build: About, Services, Work, and Contact are in-page anchors or placeholder `.example` links.

## Build

Build a single static page (one HTML file with embedded CSS and a small script, or a tiny component project with the same output). Structure: header/nav, hero with showreel placeholder, intro statement, work list, collaboration marquee, services, dark footer. Implement the palette as CSS variables, the three type voices with system/free lookalike stacks, hairline rules, and the §8A transitions on the exact elements listed. Script duties, in priority order: live clock, menu overlay toggle, showreel play/pause label toggle, marquee loop (CSS animation is fine), scroll-triggered reveals with an intersection observer, project counter. Everything must degrade gracefully: no script, still a complete readable poster page. Honour `prefers-reduced-motion` by disabling smooth scrolling, the marquee, and reveal transforms.

## Verify

- Palette audit: search the built file for hex colours; only the seven §1 values appear.
- Copy audit: no real person, client, city, or brand names; email and links use `.example`; placeholder boxes are labelled.
- Motion audit: every transition duration/easing in the code matches a §8A row; nothing marked "not recorded" has been given a fake precise timing in comments or code names.
- Layout audit at 1440×900 and 390×844: headline dominates the first viewport, no horizontal scroll, work rows and services stack cleanly on mobile, footer call to action reachable and legible.
- Interaction audit: menu opens/closes, clock ticks, showreel label toggles, hover states fire on nav/logos/rows, keyboard focus is visible, reduced-motion mode stills the page.
- Absence audit: no banner, popup, form, pricing, or external media requests anywhere in the build.
