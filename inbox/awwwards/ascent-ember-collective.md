---
title: Ascent Ember Collective — Creative Group Homepage
sourceUrl: https://www.theupandupgroup.com/
siteType: Agency & Studio
author: tole
tags: agency, creative-group, editorial, serif-display, scroll-motion
---

# Ascent Ember Collective — Creative Group Homepage

## Role

You are a senior front-end engineer and motion designer building a single-page marketing homepage for a fictional independent creative group. You care about editorial typography, restrained colour, generous whitespace, and motion that feels deliberate rather than decorative. You build with semantic HTML, modern CSS, and vanilla JavaScript unless the host project already provides a framework, in which case you match its conventions without adding heavy dependencies for this page alone.

## Goal

Recreate the structure, rhythm, and interaction character of an award-calibre creative-group homepage: a brief percentage preloader, a floating pill navigation, an oversized serif hero statement with a rotating final word, a short founding-era introduction, a ruled list of flagship clients with one-line descriptors, a statement about hundreds of specialists across a family of studios, a two-column index of member studios and capabilities, three featured case-study cards, a closing manifesto line with a contact call to action, and a structured footer with a newsletter form. All names, copy, clients, studios, and case studies below are fictional placeholders. Every image and video is a labelled placeholder box; do not hotlink or invent external media.

## Rules

- Fictional content only: use the invented brand, client, studio, and project names given in this specification. Do not substitute real companies, real people, or real campaign names.
- Media is placeholder only: render each photograph, logo, portrait, and film as a labelled box (for example "Placeholder — hero film still, warm studio scene") with a subtle tonal fill and a small caption label. No external image URLs, no stock-photo services, no embedded third-party players.
- Links use fictional addresses only: internal anchors such as `#work`, `#studios`, and `#contact`, plus `hello@ascent-ember.example` for email. Never use a real domain.
- Do not build any cookie, consent, privacy-banner, or marketing-popup component. None exists in this specification.
- Colour discipline: use only the seven measured hex values listed in §1. Tints for placeholder boxes must be opacity variations of those values, not new hues.
- Typography by character, not by brand: a high-contrast editorial serif for display lines and a clean neutral grotesque sans for interface text, labels, and body copy. Do not load or name proprietary typefaces.
- Motion honesty: implement exactly the durations and easings in the §8A Motion Table. Where the table says "not recorded", choose a tasteful value but do not present it anywhere as measured.
- Accessibility: visible focus states on every interactive element, sufficient contrast for body text, `prefers-reduced-motion` support that disables the preloader count, word rotation, and scroll reveals, and full keyboard operation of the menu and newsletter form.
- The page must work with JavaScript disabled as a readable static document; motion and the preloader are progressive enhancements, never gates that hide content permanently.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used as CSS custom properties:

- Ember orange `#f2623a` — primary accent: active states, the rotating hero word underline or fill, call-to-action hover, small markers.
- Soft apricot `#ff9d82` — secondary accent: hover washes, placeholder tints, descriptor text on dark grounds.
- Warm charcoal `#343434` — primary text on light grounds and the main dark section ground.
- Deep charcoal `#232323` — footer and menu overlay ground, one step darker than the section ground.
- Near black `#191919` — preloader ground and the darkest text on accent grounds.
- Pale stone `#ebebeb` — hairline rules, card grounds, and quiet panel fills on white.
- White `#ffffff` — page ground and text on dark grounds.

Type system: display lines in a high-contrast editorial serif with tight leading (around 0.95–1.05) and slightly negative letter-spacing, set very large and fluid with `clamp()`. Interface and body text in a neutral grotesque sans at 15–18px with 1.5 line-height. Eyebrow labels and index numbers in the sans, uppercase, 11–12px, letter-spacing around 0.12em. Client and studio names sit between the two voices: medium-weight sans or light serif at 20–32px depending on viewport. Numerals in the preloader and statistics use tabular figures so widths do not jitter while counting.

Layout constants: a fluid gutter of about 16px on mobile growing to 40–64px on desktop, content capped near 1600px, hairline rules in pale stone on light and white at low opacity on dark, corner radius small (8–16px) on cards and fully rounded (pill) on navigation and buttons.

## §2 Preloader

On first load, a full-viewport near-black overlay shows a centred wordmark placeholder ("ASCENT EMBER" in spaced uppercase sans, or a labelled logo box) and a percentage counter in a lower corner, counting from 0% to 100% in tabular numerals. The logo and counter fade in first; the counter then advances in uneven steps that ease out as it approaches 100, mimicking asset loading without blocking on real assets. At 100% the overlay slides or fades away to reveal the hero, and the hero lines begin their entrance. The whole sequence should feel brief — a breath, not a wait — and must never trap the visitor: add a hard timeout that dismisses the overlay even if scripts stall, skip it entirely under reduced-motion, and do not repeat it on in-page anchor navigation. Exact counter duration was not recorded; keep it under roughly two seconds.

## §3 Floating navigation and menu

A floating pill navigation sits centred near the top of the viewport, detached from the edges, with a translucent light ground, backdrop blur, hairline border, and fully rounded ends. At rest on the hero it is wide, showing a compact wordmark placeholder on the left, primary links (About, Solutions, Work, Thought) in the middle, and Join Us plus Contact actions on the right. As the visitor scrolls past the hero, the pill contracts: the text links fade out, the width narrows smoothly, and a small logo mark plus a Menu button remain. This contraction is a measured behaviour — width and opacity animate together (see §8A).

Activating Menu opens a full-screen overlay on the deep charcoal ground. The overlay lists large navigation entries (Home, About, Solutions, Work, Thought) in display serif, each row paired with a small image placeholder thumbnail that swaps or scales on hover, followed by secondary links (Contact, Join Us, a social link labelled "LinkedIn — placeholder"), and a newsletter block with an email field and submit button. Rows fade or rise in with a short stagger. A clearly labelled Close control returns focus to the Menu button. The overlay traps focus while open, closes on Escape, and locks body scroll. Hovering a menu row fades its label toward apricot and reveals its thumbnail more fully; the exact thumbnail swap timing is not recorded.

## §4 Hero statement

The hero fills the first viewport on white. Three stacked display-serif lines read "Imagination", "Lifts", and a rotating final word cycling through "Everything", "Impact", "Growth", and "Relevance". The first two lines are static; the third word cross-fades or flips vertically on a calm interval, with the incoming word rising from below a clipped mask while the outgoing word exits upward. The rotating word carries the ember accent, either as fill colour or as a hand-drawn-feeling underline stroke. A muted background film placeholder may sit behind or beside the type as a large labelled box with a slow, subtle scale; keep type contrast absolute by placing the film area to one side or under a white wash. A small scroll cue (label plus thin vertical line) rests at the bottom edge. Entrance: each line rises from a clipped mask with a slight stagger after the preloader clears; exact entrance durations are not recorded, so keep them smooth and under a second per line. Under reduced-motion, show the first rotating word statically.

## §5 Introduction and flagship clients

Below the hero, a two-part introduction: a small eyebrow reading "Since 2012" beside a short paragraph in large sans or light serif — "we have used imagination to lift some of the world's most ambitious brands, organisations and causes, at home and far beyond." Keep the paragraph to two or three lines at desktop width, left-aligned within the gutter, with the eyebrow aligned to its first line.

Then a ruled client index: seven rows, each separated by a hairline, containing a fictional client name on the left and a one-line descriptor on the right, for example "Northwind Telecom — the continent's most valuable network brand", "Harbourline Bank — a leading banking brand", "The Shelter Project — over a million people clothed", "Fizzpop Beverages — five leading drinks brands", "Global Harvest Fund — worldwide sustainability campaigns", "Solace Energy — the second-largest fuel brand", and "Meadow & Main — a top-ten most valuable retail brand". Rows are generous in height. On hover or keyboard focus, a row's name grows slightly, its vertical padding expands, and its colour shifts toward ember — this expansion is measured behaviour (font-size, padding, and colour transitioning together; see §8A). On touch devices the rows simply stack name above descriptor with no hover dependency. Each row may reveal a small image placeholder at the right edge on desktop hover; that reveal timing is not recorded.

## §6 The collective: studios and capabilities

A dark charcoal section carries the statement "We bring together diverse marketing and communication capabilities from over 480 team members across our family of studios." Set "480" as an oversized serif numeral, optionally counting up when it enters the viewport (count duration not recorded; keep it near one second and respect reduced-motion).

Beneath, a two-column index on the dark ground. The left column lists member studios as plain text rows: "Ascent Ember Collective", "Marlowe & Finch", "Concourse", "Ridgeway", "Leverage Point", "Blackbird & White", "Dalmatian Works", "Two Stories", "Amplified — Partnership", "Eighty/Twenty — Partnership", and "Continental Affiliate Network". The right column lists capabilities grouped under the studios they belong to, in quieter apricot or stone text: Consulting, Advertising, Media, Public Relations, Passion Marketing, Relationship Design, Content Marketing, Media Science and Measurement, Data and Analytics, and Integrated Communications. Rows fade in as they enter the viewport — opacity transitions on these studio rows are measured (see §8A) — with a gentle stagger down each column. Hairlines in white at low opacity separate rows. On mobile the two columns stack, studios first.

## §7 Featured work and closing

A "Featured work" section on white presents three case-study cards in a row on desktop, stacked on mobile. Each card is a large image placeholder box (labelled, for example "Placeholder — campaign film still, city rooftop at dusk") above a project title in serif and a client name in small uppercase sans: "The Undercover Billboard — Harbourline Bank", "Cheeseboy Returns — Northwind Telecom", and "Bulletproof Park — Safe Streets Alliance". Cards have small corner radius and a hairline border. On hover, the placeholder image area scales very slightly inside its clipped frame and an arrow chip fades in at a corner; the section container itself performs a slow transform transition when it enters view (measured; see §8A). A custom cursor chip reading "View case" may follow the pointer over cards on fine-pointer devices, fading in and out with measured opacity timing; it must never replace the native cursor for keyboard users and must be disabled on touch.

The closing block returns to display serif at large size: "We're a creative solutions collective. But much more than that: we're in the business of ascent." Beneath it, a pill call-to-action button labelled "Let's chat" in ember with white text, linking to `hello@ascent-ember.example`, with a hover state that inverts to charcoal. An oversized wordmark placeholder may span the full width below the closing line as a quiet graphic element in pale stone.

## §8 Footer

The footer sits on deep charcoal with white and stone text, organised in columns: an Index column (Home, About, Solutions, Work, Thought), a Stay Connected column (Contact, Join Us, a social placeholder link), a Newsletter column with the line "Sign up to our newsletter and stay connected with us", an email input, and a submit button, and a Legal column (Privacy Policy placeholder link, "All rights reserved. Ascent Ember Collective © 2026"). The newsletter form validates email format client-side, shows an inline success message ("Thank you — your submission has been received.") or an inline error ("Something went wrong while submitting the form.") without navigating away, and announces both through an `aria-live` region. Footer links fade toward apricot on hover with the shared smooth transition. A back-to-top control may sit in the final row.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything not observed is marked "not recorded" and must not be presented as measured. Durations below are milliseconds.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Scroll past hero | Floating nav pill | Width contracts (min/max-width) while link labels fade out | 300 | ease-out | Rendered capture, desktop |
| 2 | Scroll past hero | Nav text labels | Opacity fade | 300 | ease-in | Rendered capture, desktop |
| 3 | Scroll | Floating nav container | Opacity settle | 400 | cubic-bezier(0.32, 0.72, 0, 1) | Rendered capture, both viewports |
| 4 | Hover / focus | Client index row | Font-size grows, vertical padding expands, colour shifts | 400 | cubic-bezier(0.32, 0.72, 0, 1) | Rendered capture, both viewports |
| 5 | Hover / focus | Client name text | Font-size and colour shift | 400 | cubic-bezier(0.32, 0.72, 0, 1) | Rendered capture, both viewports |
| 6 | Enter viewport | Studio index rows | Opacity fade-in | 300 | cubic-bezier(0.32, 0.72, 0, 1) | Rendered capture, desktop |
| 7 | Enter viewport | Featured work section | Transform settle | 800 | ease | Rendered capture, both viewports |
| 8 | Hover | Shared interactive elements (links, arrow chips, list items, toggles) | All-property smooth transition | 400 | cubic-bezier(0.32, 0.72, 0, 1) | Measured stylesheet custom property, widely applied |
| 9 | Hover | Menu home container | All-property transition | 300 | ease-out | Measured stylesheet |
| 10 | Hover | Custom cursor chip over work cards | Opacity fade | 400 | ease-out | Measured stylesheet |
| 11 | State change | Image-switch media panels | Transform mask slide (panels offset vertically, counter-translated inner image) | not recorded | not recorded | Measured stylesheet transforms only |
| 12 | Load | Preloader counter 0% to 100% and overlay exit | Count up, then overlay dismissal | not recorded | not recorded | Observed structure; timing not captured |
| 13 | Interval | Hero rotating word | Masked vertical flip / cross-fade between words | not recorded | not recorded | Observed structure; timing not captured |
| 14 | Load | Hero display lines | Masked rise-in with stagger | not recorded | not recorded | Live impression only |
| 15 | Enter viewport | Team-size numeral | Count-up | not recorded | not recorded | Live impression only |
| 16 | Click | Menu open / close overlay | Overlay reveal with staggered rows | not recorded | not recorded | Live impression only |

Notes: the shared 400ms cubic-bezier(0.32, 0.72, 0, 1) curve is the page's signature easing — reuse it for hovers, row expansions, and fades unless a row above specifies otherwise. Interrupted transitions (for example a client row hovered briefly) naturally shorten; that is expected browser behaviour, not a separate timing. Smooth scrolling with a gentle inertia feel may be layered on desktop, but native scrolling must remain fully usable and reduced-motion must disable any smoothing.

## Responsive

Desktop at 1440×900: hero type spans most of the viewport width, the nav pill shows all links, client rows place name and descriptor on one line, studios and capabilities sit in two columns, and the three work cards share a row. Tablet widths: hero type scales fluidly, work cards move to two-plus-one or a single column depending on space, and the studio index keeps two columns until they would crowd. Mobile at 390×844: the nav pill is compact from the start (wordmark mark plus Menu), hero lines stack at a fluid size that never overflows, client rows stack name above descriptor, the studio and capability columns stack, work cards form a single column with full-width placeholder media, the closing statement wraps to several lines, and footer columns stack with the newsletter form full width. Touch targets are at least 44px. No horizontal scrolling at any width; the oversized wordmark and numeral scale down rather than clip awkwardly.

## What does not exist

- No cookie banner, consent dialog, privacy notice bar, or marketing popup of any kind.
- No real brand, client, studio, campaign, or people names; every name here is fictional.
- No real photography, film, logos, or external media URLs — labelled placeholder boxes only.
- No e-commerce, pricing, checkout, account, or login functionality.
- No blog article pages, search, filtering system, or pagination; this is one homepage only.
- No chat widget, no autoplay sound, and no video with audio.
- No proprietary font loading and no third-party embeds, trackers, or form endpoints; the newsletter form is front-end only.

## Build

Build a single self-contained page: semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1` for the hero statement, heading order preserved through sections, and lists for the client, studio, capability, and footer indexes. Define the seven palette values and the signature easing as CSS custom properties and reference them everywhere. Implement the preloader, nav contraction on scroll, menu overlay with focus management, hero word rotation, client-row expansion, viewport fade-ins via IntersectionObserver, the optional cursor chip, and the newsletter validation in vanilla JavaScript with reduced-motion guards. Placeholder media boxes use aspect-ratio, a tonal fill from palette opacity, a dashed or hairline inner border, and a small centred label describing the intended asset. Keep total custom CSS and JS lean; no animation library is required to achieve the table above.

## Verify

- Load the page: preloader counts to 100% and dismisses, hero lines rise in, and the rotating word cycles through all four words.
- Scroll: the nav pill contracts with fading labels, studio rows fade in, and the featured-work section settles with its slow transform.
- Hover and keyboard-focus every client row: name, padding, and colour transition together at the table's timing; repeat on mobile width to confirm stacked layout with no hover dependency.
- Open the menu by keyboard alone, tab through it, close with Escape, and confirm focus returns to the Menu button.
- Submit the newsletter form empty, with an invalid address, and with a valid one; confirm inline error and success messages and live-region announcements.
- Check 1440×900 and 390×844 viewports for overflow, overlap, and readable type; enable reduced-motion and confirm the preloader, rotation, and reveals are calm or static.
- Search the finished files: only the seven palette hex values appear, no real brand or client names appear, no external media URLs appear, and email links use the `.example` address.
