---
title: Lumenhaven Care
sourceUrl: https://www.optania.com/launch
siteType: SaaS
author: tole
tags: saas, education, wellbeing, landing-page, products
---

# Lumenhaven Care

## Role

You are a front-end developer building a faithful one-page marketing site for a fictional company that makes supportive software for schools, colleges, and care practices. Build a single self-contained page with semantic HTML, one embedded stylesheet, and a small amount of vanilla JavaScript for the mobile menu, the products dropdown, and scroll-triggered entrances. Do not use a framework, a build step, external fonts, external images, or any third-party library. Every visual asset is a labelled placeholder box drawn with CSS, so the page must look complete and intentional with no network requests at all.

## Goal

Recreate the structure, rhythm, and calm institutional character of a caring-technology homepage: a transparent top navigation with a products dropdown, a very large serif-led hero statement, three alternating product stories with device-style placeholder imagery, a full-bleed team photograph band, a short guidance call to action, and a generous multi-column footer. The page should feel warm, trustworthy, and unhurried — deep teal on white and pale grey, pill-shaped buttons, soft shadows, curved section dividers, and gentle fade-and-rise entrances as each product story scrolls into view. All names, products, people, places, and copy in this specification are fictional; write the copy exactly as given here and invent nothing that resembles a real company.

## Rules

- One page only. Navigation and footer links are in-page anchors or clearly fictional destinations on a `.example` domain; never link to a real website.
- Use only the seven colours listed in §1. Do not introduce additional hex values anywhere, including in shadows, borders, placeholder art, or hover states — derive tints with opacity on the listed colours instead.
- Do not name or load any proprietary typeface. Use the generic font stacks described in §1.
- Every image is a labelled placeholder box: a rounded rectangle with a soft fill, a simple geometric motif (circles, arcs, bars, a chat bubble, a calendar grid), and a small caption label such as "Placeholder — campus dashboard". No stock photography, no external image URLs, no emoji as imagery.
- Buttons are fully pill-shaped. Cards use a small radius, a hairline border, and a soft diffuse shadow.
- Motion follows §8A exactly. Durations and easings given there are measured values; anything marked "not recorded" must be implemented without an invented timing claim — either leave it static or use the nearest listed pattern and say nothing about its timing in visible copy.
- Respect `prefers-reduced-motion`: disable entrances, the pulsing heart, and hover lifts for visitors who request reduced motion.
- Keep the page accessible: visible focus rings, sufficient contrast for body text, alt-style labels on placeholder boxes via `role="img"` and `aria-label`, a skip link, and a mobile menu button with `aria-expanded`.
- Do not add a cookie banner, a consent dialog, a newsletter popup, a chat widget, a preloader, or a loading spinner. None of those belong in the build.
- Contact details, if shown, use `.example` addresses only, for example `hello@lumenhaven.example`.

# Replica Specification

## §1 Palette and type

Measured palette — seven colours maximum, used exactly as written:

- Deep teal primary `#03363d` — headings, primary buttons, footer headings, active states.
- White `#fff` — page background, text on teal, card surfaces.
- Near-black ink `#141414` — body text.
- Slate `#30333b` — secondary headings, footer text, icon strokes.
- Pale grey `#f8f9fa` — alternating section background and placeholder fills.
- Leaf green `#58ab7e` — small positive accents: check marks, the second product's badge, success ticks.
- Coral red `#fb6970` — the small pulsing heart in the footer credit line and the third product's badge.

No other hex values. For muted text, borders, and shadows, apply opacity to the slate or ink colour rather than inventing a new grey. The primary button hover state darkens by overlaying a translucent ink layer; the outline button hover fills with pale grey.

Type character:

- Display headings: a warm, high-contrast serif with old-style proportions, semibold, tight line-height near 1.0, used for the hero statement and the three product headlines. Fall back through a generic serif stack.
- Body and interface: a humanist sans-serif, regular weight for paragraphs, semibold for navigation and buttons, light weight for large supporting lines. Base size about 17px with line-height about 1.6.
- Handwritten accent: a casual script face used sparingly, only for a short handwritten-style annotation near the team band and the footer credit. If no script face is available, use an italic serif instead — never load a webfont.
- Scale: hero display about 88px on wide screens stepping down to about 48px on small screens; product headlines about 56px stepping down to about 36px; lead paragraphs about 21px stepping down to about 19px; section eyebrow labels about 12px, uppercase, bold, letter-spaced; footer text about 15px; small print about 13px.
- Headings in deep teal; body copy in ink at reduced opacity for secondary paragraphs; eyebrow labels in slate.

Spacing and shape:

- Content column max-width about 1140px, centred, with 24px side padding on small screens.
- Sections breathe: vertical padding between roughly 96px and 160px on desktop, roughly 64px to 96px on mobile.
- Buttons: pill radius (fully rounded), padding about 13px by 28px, semibold label, no uppercase.
- Cards: radius about 6px, hairline border in translucent slate, soft shadow.
- Curved dividers: several sections end with a wide, shallow white curve (an SVG arc or a large-radius pseudo-element) overlapping the next section's background, giving the page its gentle wave rhythm. The curve is decorative and must not intercept clicks.

## Header and navigation

A transparent header sits over the white hero, about 88px tall on desktop. Left: the fictional wordmark "Lumenhaven" in deep teal serif with a small circular leaf-and-lamp motif drawn in CSS or inline SVG, about 24px tall. Right: navigation links "Products" (with a small chevron), "Careers", "Journal", "About", and a pill outline button "Contact us". Navigation text is semibold slate, darkening to teal on hover.

The Products item opens a dropdown panel: a white card with soft shadow, minimum width about 300px, containing three rows. Each row shows a small square logo placeholder (initial letter in a coloured rounded square — teal, green, coral), the product name in bold slate, and a one-line descriptor in muted small text:

- "Nora" — "Student support companion"
- "Harbourline" — "Incident reporting and follow-up"
- "Fernway" — "Practice management, made calm"

Rows highlight with a pale grey background on hover. The dropdown opens on hover for pointer devices and on click or keyboard focus otherwise; it closes on Escape and when focus leaves. Its opening timing is not recorded — keep it simple and immediate-feeling without claiming a measured duration.

On narrow screens the links collapse behind a hamburger button at the right edge. Tapping it expands a white panel under the header containing the same links stacked vertically, the three product rows, and the contact button. The expand/collapse motion is specified in §8A. The header itself is not sticky; it scrolls away with the page. A subtle colour transition on the header bar is specified in §8A.

## Hero — wide variant

On extra-wide screens (1200px and above) the hero is a two-part composition. The left column carries an eyebrow label "SUPPORTIVE SOFTWARE FOR LEARNING COMMUNITIES", then the display headline "Caring tools, in service of people" in deep teal serif, then a lead paragraph: "Bring thoughtful, human-centred software to your campus or practice — tools that listen first, organise quietly, and help every person feel looked after." Below, a primary pill button "Talk with our team" and, beside it, a quiet text link "Explore the products" with a small downward arrow.

The right column is a large placeholder composition: a soft pale-grey rounded panel containing an abstract campus scene — overlapping circles for people, a large chat bubble with three dots, rising bars, and a heart motif — captioned "Placeholder — hero illustration". Behind the panel, two oversized translucent teal circles bleed off the right edge. The section ends with the signature white curve divider.

## Hero — standard and small variant

Below the extra-wide breakpoint the hero becomes a single centred column: eyebrow, headline, lead paragraph, and the primary button, all centre-aligned with a maximum text width of about 760px. Under the copy sits a wide placeholder panel (a phone-and-laptop dashboard composition, captioned "Placeholder — product overview") that slightly overlaps the curve divider into the next section. On phones the headline steps down, the button stretches to a comfortable tap width, and the placeholder panel keeps a 4:3 ratio. Only one hero variant is visible at a time; the other is removed from layout and from the accessibility tree.

## Product story one — Nora, the student companion

Pale grey background. Two columns on desktop, text left and imagery right; stacked on mobile with imagery after the headline.

Eyebrow: "STUDENT WELLBEING". Headline: "Help every student feel heard, with Nora". Body: "Nora is a friendly virtual companion that answers students' everyday questions using your institution's own resources. It offers instant, supportive replies, gentle reflection prompts, and a warm handoff to a human adviser whenever a conversation needs one." A short checklist with green ticks: "Answers grounded in your campus resources", "Reflection prompts that build confidence", "Seamless handoff to support staff". Then a primary pill button "Learn more about Nora".

The imagery column shows two overlapping device placeholders: a tall phone outline containing a chat conversation (alternating bubbles, a typing indicator of three dots, a small heart reaction), captioned "Placeholder — Nora chat on phone", and behind it a wider laptop outline showing an adviser dashboard with a queue list and a chart, captioned "Placeholder — adviser dashboard". The phone sits lower-left, the laptop upper-right, both with soft shadows. This whole product block is the first scroll-triggered entrance on the page; see §8A for the card and image behaviour.

## Product story two — Harbourline, incident follow-up

White background, columns reversed: imagery left, text right on desktop.

Eyebrow: "SAFER CAMPUSES". Headline: "Report, track, and resolve incidents with Harbourline". Body: "A secure, central place for reporting and following up concerns — from bullying and harassment to safety worries — so nothing falls through the cracks and every report receives a timely, documented response." Checklist: "Anonymous and named reporting routes", "Clear ownership for every case", "Audit-ready timelines and exports". Button: "Learn more about Harbourline".

The imagery is a single wide placeholder panel, about three-quarters of the column width, centred, showing an abstract case board: three columns of cards with status pills in teal, green, and coral, captioned "Placeholder — Harbourline case board". This image fades in on scroll as specified in §8A. The section ends with a pale curve into the next band.

## Product story three — Fernway, practice management

Pale grey background, text left and imagery right again, mirroring the first product story but calmer.

Eyebrow: "FOR CARE PRACTICES". Headline: "Run your practice with ease, using Fernway". Body: "Scheduling, notes, billing, and gentle client reminders in one unhurried workspace, designed with counsellors and therapists so administration takes minutes, not evenings." Checklist: "Calendar with smart reminders", "Private, structured session notes", "Simple invoicing and receipts". Button: "Learn more about Fernway".

Imagery: a wide placeholder panel showing a weekly calendar grid with soft teal appointment blocks and a small sidebar, captioned "Placeholder — Fernway weekly calendar". It fades in on scroll per §8A. Beneath the two columns, a centred row of the three product logo placeholders (Nora, Harbourline, Fernway) at about 50px tall, evenly spaced, in muted tones — a quiet recap of the family before the team band.

## Team band

A full-bleed photographic band, represented by a wide placeholder: a soft teal-tinted scene of abstract figures around a table with plants and windows, captioned "Placeholder — our team at work". Over it, a white card (or white text with a translucent teal scrim for contrast) carries the headline "Meet the people behind the tools" and one line: "A small, multidisciplinary team of designers, engineers, and care professionals." A pill button "Find out more about us" sits below. A short handwritten-style annotation, "made with care, together", appears rotated slightly near the card's corner. The band is tall — roughly 70% of the viewport height on desktop, shorter on mobile — and the background placeholder stays fixed in position relative to the band (no parallax claim; parallax timing is not recorded).

## Guidance call to action

White background, centred, generous padding. Eyebrow: "NOT SURE WHERE TO START?" Headline: "Let us guide you". One supporting line: "Tell us about your campus or practice and we will suggest the gentlest first step — no pressure, no obligation." A large primary pill button with a soft shadow, "Contact Lumenhaven", and beneath it a small muted line with a fictional address: "Prefer email? Write to hello@lumenhaven.example". This is the final conversion moment; keep everything else out of the section.

## Footer

Pale grey background, four columns on desktop collapsing to two, then one, on smaller screens.

Column one: the wordmark, a one-line summary "Supportive software for education and mental-health teams.", and a row of four small circular social placeholder icons (generic shapes, labelled for screen readers as fictional social links pointing to `.example` destinations).

Column two, heading "Company": About, Journal, Careers, Contact us, Security, Privacy.
Column three, heading "Products": the three product rows again, each with its logo placeholder, name, and one-line descriptor, matching the header dropdown.
Column four, heading "Language": a single quiet link "Français" and a note "More languages soon".

A bottom bar separated by a hairline contains, left, "Designed with" followed by a small coral heart that pulses gently (see §8A) and "in the fictional town of Bramblewick"; right, "© 2026 Lumenhaven Care". Footer links are muted slate, darkening on hover with the standard link transition in §8A.

## §8A Motion Table

Trust order used to reconcile this table: rendered behaviour first, then measured stylesheet values, then script literals. Zero-duration placeholder states that appear before scroll-triggering arms an element are no-ops and are excluded from the genuine counts below. Anything not observed is marked "not recorded" and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing | Notes |
| --- | --- | --- | --- | --- | --- |
| Hover / focus | Primary and outline pill buttons | Colour, background, and border colours shift together | 150ms | ease-in-out | Observed repeatedly in both viewports on every pill button |
| Hover / focus | Large shadowed call-to-action button | Colour, background, border, and shadow shift together | 150ms | ease-in-out | Same timing family as other buttons, shadow included |
| Hover | Product card in the first product story | Lifts slightly; shadow deepens | 250ms | ease | Transform and box-shadow transition together |
| Scroll into view | Wide product imagery, second and third stories | Fades from transparent to opaque | 1000ms | linear at effect level, ease per keyframe | Triggered with an offset so the fade begins shortly before the image is fully in view |
| Scroll into view | Card in the first product story | Slides in from the right while settling into place | 750ms | linear at effect level, ease per keyframe | Duration set per-element, shorter than the image fades |
| Always, looping | Small coral heart in the footer credit | Gentle scale pulse | 1000ms | linear at effect level, ease per keyframe | Infinite iterations, fill both; disable under reduced motion |
| Page scroll / state change | Header bar | Colour transition on the navigation bar | 200ms | ease-in-out | Observed once per viewport |
| Tap hamburger (mobile) | Collapsed navigation panel | Expands with combined transform and opacity change | 200ms | ease-in-out | Observed on the small viewport when the menu button was activated |
| Hover | Navigation and footer text links | Colour darkens | not recorded | not recorded | Keep consistent with the button family without claiming a measured value |
| Hover / click | Products dropdown panel | Panel appears below the header | not recorded | not recorded | Implement simply; no measured timing available |
| Load | Hero headline, lead, and button | Entrance behaviour | not recorded | not recorded | No load-time entrance was observed; render statically |
| Scroll | Team band background | Parallax or reveal | not recorded | not recorded | Keep the band static |

Implementation notes for motion:

- Scroll-triggered entrances arm when an element approaches the viewport (an offset of roughly 200px before full visibility matches the observed behaviour) and play once; elements must be fully visible if JavaScript is unavailable, so set the hidden starting state from script, never in the base stylesheet.
- The image fade is opacity only — no scaling, no blur. The card slide comes from the right with no bounce or overshoot.
- Hover lifts apply only on devices that support hover; touch devices get no sticky hover state.
- Under `prefers-reduced-motion: reduce`, all entrances resolve instantly to their final state, the heart stops pulsing, and hover transitions are removed.

## Responsive

Breakpoints follow the measured grid: 576px, 768px, 992px, and 1200px.

- At 1200px and above: the wide two-column hero shows; the standard centred hero is hidden. Product stories use two columns with wide gutters; footer uses four columns.
- Between 992px and 1199px: the centred hero shows with its overlapping placeholder panel; navigation is still fully expanded; product stories remain two-column; footer may drop to a two-by-two arrangement.
- Between 768px and 991px: navigation collapses to the hamburger panel; product stories stack with text first and imagery second (including the reversed second story — text still leads); checklist and buttons left-align; footer uses two columns.
- Below 768px: single column throughout; hero headline about 48px, product headlines about 36px, lead text about 19px; section padding tightens; the device placeholders in the first product story shrink but keep their overlap; the three-logo recap row wraps; footer becomes one column with the bottom bar stacked and centred.
- Below 576px: side padding 20px; buttons may stretch full width in the hero and call-to-action; the team band card gains side margins so text never touches the screen edge.

Both a wide desktop layout (1440×900 class) and a small phone layout (390×844 class) were verified during specification; intermediate widths follow the breakpoint rules above rather than separate observation. The page height grows substantially on mobile as columns stack — that is expected and correct.

## What does not exist

- No pricing table, plan comparison, or checkout anywhere on the page.
- No testimonials carousel, logo wall of real institutions, statistics counters, or awards strip.
- No blog cards or news section on the homepage; the journal is only a navigation link.
- No contact form on this page — contact is a button and an email line only.
- No search box, language switcher beyond the single footer link, dark-mode toggle, or sticky header.
- No cookie banner, consent dialog, popup, chat widget, preloader, or spinner in the build.
- No real brand names, real product names, real people, real places, or real contact details. Everything named here is fictional.

## Build

Build one HTML file with embedded CSS in the head and a small script at the end of the body. Structure: skip link, header with navigation and dropdown, main containing the two hero variants, three product sections, team band, and call to action, then the footer. Use CSS custom properties for the seven palette colours and reuse them everywhere; do not hard-code additional hex values. Placeholder imagery is built from nested divs and inline SVG shapes with captions; give each `role="img"` and a descriptive `aria-label`. The script handles only four things: the mobile menu toggle with `aria-expanded`, the products dropdown (click, Escape, focus-out), scroll-triggered entrances via IntersectionObserver with a reduced-motion check, and setting the current year if you prefer it dynamic (the specification year is 2026). No external requests of any kind: no fonts, no images, no analytics, no libraries. The page must render identically offline.

## Verify

- Open the page at a wide desktop width and a phone width; confirm exactly one hero variant shows at each size and nothing overlaps the curve dividers.
- Tab through the header: dropdown opens, Escape closes it, focus rings are visible, and the mobile menu button reports its expanded state.
- Scroll slowly through the product stories: imagery fades in over about a second, the first story's card slides in from the right slightly faster, and nothing replays when scrolling back up.
- Hover every button and the product card: colour shifts feel quick (about 150ms) and the card lift feels a touch slower (about 250ms) with a deepening shadow.
- Check the footer heart pulses gently and stops when reduced motion is emulated; confirm all entrances resolve instantly under reduced motion.
- Search the file for hex values: only the seven palette colours appear. Search for external URLs: only `.example` destinations appear. Confirm no real brand or product names are present anywhere in visible copy.
