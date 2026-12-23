---
title: Singular Atelier Studio
sourceUrl: https://www.thoughtlab.com/
siteType: Agency & Studio
author: tole
tags: brand-studio, oversized-type, selected-work, capabilities, editorial-news
---

# Singular Atelier Studio

## Role

You are a front-end developer building a one-page homepage for Singular Atelier, a fictional brand and product studio that helps established companies become harder to substitute. The studio works at moments when a once-clear advantage has started to blur: it sharpens positioning, encodes that position into repeatable brand rules, builds flagship digital experiences, and then helps the client keep producing distinctive work with modern tools. Everything in this specification is invented — the studio, its clients, projects, articles, people, places, dates, counts and contact details are fictional placeholders and must be used as written.

The page should feel stark, confident and editorial rather than decorative. White and black dominate, one hot red-pink accent cuts through sparingly, headlines are enormous and tightly stacked, rules are hairline thin, corners are square, and motion is long, smooth and expo-like: things glide into place over three quarters of a second or more, text lines rise inside clipped masks, and image panels cross-fade gently. Nothing bounces, springs, wobbles or spins.

## Goal

Recreate the structure, rhythm and motion character of a category-defining studio homepage without copying any real identity. A visitor lands under a slim fixed header, reads a three-line display headline with a short supporting paragraph and a scroll cue, moves through a selector of three featured projects, a short studio introduction, four capability rows, three latest articles, and a large contact/footer block with an oversized place name. The impression should be of a studio selling clarity and distinctiveness: very large type, very little ornament, generous white space, and measured, deliberate animation.

## Rules

- Use only the fictional names, copy and contact details given here. Do not invent additional clients, awards, statistics, testimonials or team members.
- Media are labelled placeholder boxes: a flat panel with a short centred label such as "Project image — harbour hotel booking flow" and a subtle tonal gradient or diagonal hatch so proportions are visible without real imagery.
- Emails and links use the `.example` domain only, for example `hello@singular-atelier.example`. Never use a real-looking address or domain.
- No cookie banner, consent bar, pop-up, chat widget, newsletter modal, loading spinner or age gate may be added.
- Corners are square everywhere except genuinely circular details such as a round scroll cue or avatar-like dot; do not round cards, buttons or image panels.
- Keep the palette to the measured colours in §1. The red-pink accent is used sparingly: small marks, hover states, counts and the occasional rule — never as a large background wash.
- Respect `prefers-reduced-motion`: show all text immediately at full opacity in its final position, disable line-mask rises and image cross-fades, and keep every link and the menu fully usable.
- The menu toggle must be a real button with an accessible label that updates between "Open menu" and "Close menu", `aria-expanded` state, Escape-to-close, and focus returned to the toggle on close.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum: paper white `#fff` for the page background and reversed text; pure black `#000` for headlines, body text, rules and dark panels; light neutral grey `#ccc` for hairlines, muted borders and placeholder outlines; hot red-pink `#fc1c46` as the single accent for small marks, counts, active states and hover emphasis; mid grey `#4c4c4c` for secondary body copy and captions; dark grey `#333` for quiet footer text on light ground; and pale wash `#f2f2f2` for the faintest section tint and placeholder fills. Translucent white and black overlays may be described and used in words only — for example white at roughly half strength over imagery — without introducing further hex values.

Type is one neutral grotesque sans-serif family throughout, described by character only: even stroke weight, closed apertures, a slightly mechanical regularity, and tabular-feeling numerals for counts and dates. A monospace character appears only for tiny labels, counts and the scroll cue, giving those details a technical, annotated feel. No serif appears anywhere. The scale is dramatic and stepped: micro-labels around 10–14 px, often uppercase with wide tracking; body copy around 1–1.25 rem with relaxed line height; card and row titles around 1.75–1.875 rem; section headings from about 3 rem upward; and display headlines stepping through roughly 3.75 rem, 5 rem, 7.5 rem and beyond, with the largest hero and footer words sized in viewport units so they nearly touch the page edges. Headline line height is very tight, close to 0.95–1.05, letter spacing slightly negative at display sizes, and supporting paragraphs sit at a comfortable measure of roughly 55–65 characters.

Layout is full-bleed with consistent side padding rather than a narrow centred column: content runs close to both edges, separated by hairline rules, and large sections are divided by very generous vertical space — on desktop, gaps in the region of 150 px between major blocks, tightening to about 30–60 px on small screens. Two-column rows split evenly on desktop and stack on mobile. Corner radius is effectively zero; the only fully round shapes are small circular details.

## §2 Header and menu

A slim fixed header sits at the top, transparent over the hero and remaining legible as the page scrolls. On the left is a compact wordmark, "SINGULAR®" in medium weight, linking to the top of the page. In the centre on desktop — hidden on small screens — is a short descriptor line in small type: "Distinctiveness-first brand and product studio / 24 years of client partnership". On the right sit a pill-free rectangular "Contact us" link-button and a menu toggle made of two horizontal lines. The toggle lines are the animated element: when the menu opens or closes, each line transitions its width and transform over 750 ms with a cubic-bezier(0.19, 1, 0.22, 1) curve, so the lines lengthen, shorten and settle into a cross-like arrangement with a long, smooth glide rather than a snap.

Activating the toggle opens a full-screen menu overlay. Inside, oversized navigation links stack vertically — Work with a small superscript count "18", About, Careers with a superscript count "1", Field Notes, Contact — each link large enough to feel like a headline, separated by hairlines, with the count set in the accent colour or muted grey. Beneath the links, a quieter block reads "Distinctiveness-first brand and product studio", a "Work with us" heading, the fictional phone `+1 555 014 2280`, a "Contact us" link to `hello@singular-atelier.example`, and "Follow us" with two social links pointing at `https://social.example/singular-atelier`. Overlay links shift colour or slide a short distance on hover; the exact overlay entrance timing beyond the toggle-line transition is not recorded, so use a calm fade consistent with the 500 ms opacity transitions elsewhere and do not invent a more elaborate sequence. Focus is trapped inside the open overlay, Escape closes it, and the page behind does not scroll while it is open.

## §3 Hero

The hero fills at least the first viewport. Near the top, offset to one side, sits a small stacked block: a short label "Distinctiveness-first brand and product studio", a "Work with us" line, the fictional phone number, a "Contact us" link, and "Follow us" with two social links — a quiet directory card that contrasts with the scale of what follows. The dominant element is a three-line display headline, each line in its own clipped mask so it can rise into view: "Stand" / "Apart," / "On Purpose". The type is black on white, extremely large — sized so the longest line spans most of the viewport width — with tight leading and the three lines left-aligned as a solid block.

Beneath or beside the headline is a supporting paragraph at about 1.25 rem: "Your market is converging. We help you diverge from it, encode that difference into how you work, and compound it with intelligent tools." A small "(Scroll)" cue in monospace sits near the bottom edge, signalling the long page below without an animated arrow. The hero text lines animate with the signature motion of the page: each masked line rises and settles over 3000 ms with a cubic-bezier(0.19, 1, 0.22, 1) curve, fill both, staggered by delay — measured delays run from 250 ms upward in 100 ms steps across a run of ten line elements, so a block of lines arrives as a slow cascade rather than a single fade. Apply that cascade to the hero headline lines and the supporting lines in reading order. Because the duration is long, the easing must do the work: most movement happens early and the last portion is an almost imperceptible settle. Under reduced motion, all lines are simply present.

## §4 Selected work selector

Immediately after the hero, the headline block repeats in a selector arrangement: the same three-line statement appears as a list of selectable entries, and choosing an entry reveals one of three featured projects. Each project entry pairs a large image placeholder panel with a title, a discipline line and a one-line description. The three fictional projects, in order: "Harbourlight Stays" — "Website and film" — "A booking experience with a three-dimensional harbour you can explore", placeholder labelled "Project image — harbour hotel booking flow". "Northfield Imaging" — "Website and film" — "An award-style product site and launch films for a medical imaging maker", placeholder labelled "Project image — imaging device in a dark studio". "Paperhouse Living" — "Website" — "A calm digital home for modular small-space housing", placeholder labelled "Project image — modular cabin interior".

Image panels cross-fade on change: figure opacity transitions over 500 ms ease, measured repeatedly as the selector cycles, so switching projects dissolves one panel into the next rather than cutting. Hovering a project title or panel may scale or shift the image slightly using the page's standard transform transition of 750 ms cubic-bezier(0.19, 1, 0.22, 1); keep any such movement small and clipped by the panel frame. The selector must work with keyboard alone: entries are real buttons or links, the active entry is visibly marked with the accent colour or an underline rule, and the panel label updates to match the chosen project. On mobile the selector stacks, title above panel, and tapping an entry performs the same 500 ms cross-fade.

## §5 Introduction and capabilities

A short introduction paragraph at large body size bridges into the capabilities: "Singular Atelier works with companies at pivotal moments, when real advantages start to blur. We help you diverge from the field, encode it into how you work, and compound it with intelligent tools." An "About us" text link with an arrow follows.

The capabilities section is headed "Capabilities" in large type with a small directional arrow motif nearby. Four capability blocks sit in a two-by-two grid on desktop, each separated by hairline rules, each with a title around 1.875 rem and a paragraph of secondary copy. In order: "Positioning Design" — "Positioning design is how you diverge from a converging field: the strategy, point of view, narrative and decision rules that move you into a defensible position of one." "Brand Systems" — "Brand systems encode your position and identity — the rules and the reasoning behind them — into one system your team and your tools can both work from, across every touchpoint, without drift." "Digital Experiences" — "Digital experiences are the flagship, where your position is proven: premium websites, storytelling and content that make your distinction unmistakable." "Compounding Systems" — "We put your position and brand to work across search, social and content. Your team produces; we direct and curate so your distinction compounds over time."

Capability text uses the same masked line-rise as the hero when it enters: lines animate over 3000 ms cubic-bezier(0.19, 1, 0.22, 1) with delays stepping upward in 100 ms increments from 250 ms, fill both, once. Do not re-run the cascade on every scroll pass; once revealed, text stays. Rows may carry a subtle hover response — a colour shift over 300 ms ease or an arrow nudge over 750 ms — but the blocks are primarily reading matter, not cards: no shadows, no rounded corners, no background fills beyond the palest wash.

## §6 Latest news

A "Latest news" section with a "View all" link presents three article rows. Each row shows a date in small monospace, a headline at roughly 1.75–1.875 rem, a byline "By Mara Ellison" — a fictional author used for all three — a two-line summary in secondary grey, and a "More" link. The three fictional articles, in order: "March 4, 2026" — "Ten interactive websites worth clicking" — "Ten interactive sites that let visitors draw, build and explore, plus three recent launches and how to plan your own." "February 25, 2026" — "Rebrand or refresh? How to know what your business really needs" — "Sometimes a new logo or updated palette is all you need to feel fresh again. But other times, the problem runs deeper." "February 18, 2026" — "Rebranding: five signs it is time, and ten brands that need one" — "Rebranding is the process of changing how a company is perceived: its positioning, messaging, name or visual identity, so the brand matches where the business is going."

Rows are separated by hairlines and stack in a single column. Hovering a row shifts its headline colour over 500 ms with a cubic-bezier(0.25, 0.46, 0.45, 0.94) curve or slides the "More" arrow using the standard 750 ms transform transition. No article images, category chips, pagination or search belong in this section; it is a typographic list.

## §7 Contact and footer

The closing block opens with an oversized place statement stacked in three lines — "NORTH" / "PIER" / "/ COAST" — set at display size so the words nearly fill the width, with a small "Headquarters" label nearby. Beside or beneath it, a "Contact" heading introduces two columns. The first, "Work with us", lists the fictional phone `+1 555 014 2280` and a "Contact us" link to `hello@singular-atelier.example`. The second, "Follow us", lists two social links to `https://social.example/singular-atelier`. A "Join us" line with an "Apply now" link sits alongside.

The footer proper is a hairline-topped row of links — Projects with superscript "18", About, Careers with superscript "1", Contact, Field Notes — followed by a quieter row: "Privacy policy", "Join our community", the line "© 2002_2026 / Singular Atelier LLC. All rights reserved.", and a location string "North Pier HQ / East Vale / Port Sable / Westmere", all fictional. Footer links change colour over 300 ms ease on hover. The footer may be black on white or reversed white on black; keep contrast absolute either way and keep the accent for counts and hover only. Nothing in the footer animates on scroll beyond the standard masked line-rise if the oversized place words use it, with the same 3000 ms duration and stepped delays.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Timings below are measured; anything not observed is marked not recorded rather than estimated. The signature curve of the page is cubic-bezier(0.19, 1, 0.22, 1), an expo-style ease-out used for line rises, toggle lines and transform hovers.

| Trigger | Element | Effect | Duration | Easing | Delay / repeat |
|---|---|---|---|---|---|
| Scroll into view / load | Masked text lines | Rise inside clipped mask and settle, fill both | 3000 ms | cubic-bezier(0.19, 1, 0.22, 1) | Delays 250–1150 ms in 100 ms steps across ten lines, once |
| Project change | Project image figure | Opacity cross-fade between panels | 500 ms | ease | Repeats per selection |
| Click | Menu toggle lines | Width and transform glide into open/close arrangement | 750 ms | cubic-bezier(0.19, 1, 0.22, 1) | — |
| Hover | Image panels and arrows | Transform shift or slight scale, clipped | 750 ms | cubic-bezier(0.19, 1, 0.22, 1) | — |
| Hover | Wide elements | Width and transform together | 750 ms | cubic-bezier(0.19, 1, 0.22, 1) | — |
| Hover | Secondary image or panel | Transform settle | 500 ms | cubic-bezier(0.19, 1, 0.22, 1) | — |
| Hover | Large feature element | Slow transform drift | 1000 ms | cubic-bezier(0.19, 1, 0.22, 1) | — |
| Hover | Slowest feature element | Very slow transform drift | 1800 ms | cubic-bezier(0.165, 0.84, 0.44, 1) | — |
| Hover / state change | Fading elements | Opacity fade | 500 ms | ease | — |
| Hover / state change | Fading elements, alternate | Opacity fade | 500 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | — |
| Hover / state change | Quick fading elements | Opacity fade | 400 ms | ease | — |
| Hover / state change | Slow fading element | Opacity fade | 600 ms | ease | — |
| Hover | Headline and link colour | Colour shift | 500 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | — |
| Hover | Footer and small links | Colour shift | 300 ms | ease | — |
| Hover | Small sliding element | Transform slide | 300 ms | ease-in-out | — |
| Load | Hero entrance beyond line cascade | Additional choreography | not recorded | not recorded | Only the masked line-rise was measured |
| Click | Menu overlay panel | Entrance beyond toggle lines | not recorded | not recorded | Use a calm fade consistent with measured opacity values |
| Scroll | Header show/hide behaviour | Transform on scroll direction | not recorded | not recorded | Keep header fixed and legible |
| Ambient | Marquee, spinner or looping animation | None observed | not recorded | not recorded | No keyframe animations were measured; do not add loops |

Script evidence agrees with the stylesheet: easing names in the code are dominated by expo-style ease-out curves with occasional power-style in-out curves for secondary motion, and no spring or bounce easing appears anywhere. Where a script duration could not be tied to a specific element, it is not listed above rather than guessed.

## Responsive

The dominant measured breakpoint is 650 px: below it the layout is single-column, at and above it the two-column grids, centred header descriptor and wide side padding apply. A secondary step exists around 415 px for small-phone adjustments, and a reduced-motion query is honoured. On mobile the hero headline remains viewport-scaled so the three lines still nearly fill the width, the directory card stacks above the headline, the project selector stacks title above panel, capability blocks form one column with hairlines between them, news rows keep date above headline, and the oversized footer place words shrink proportionally rather than wrapping mid-word. Vertical gaps tighten from roughly 150 px to 30–60 px. The header keeps wordmark, contact link and menu toggle reachable at all widths, with touch targets at least 44 px tall, and the centred descriptor line is hidden on small screens rather than truncated. Both a desktop viewport and a mobile viewport were captured, so the stacked and two-column arrangements are both evidenced; exact behaviour at intermediate widths between the measured steps was not separately verified, so interpolate conservatively and preserve reading order.

## What does not exist

There is no pricing, no services price list, no team grid or staff photographs, no testimonial carousel, no statistics counters, no client logo wall, no blog index with images, no search, no language switcher, no dark-mode toggle, no map, no contact form, no newsletter signup, no cookie or consent banner, no chat widget, no video player, no audio, no parallax scrolling, no marquee and no looping ambient animation. The header and menu, hero, project selector, introduction, capabilities, latest news and contact/footer are the entire page. Do not add sections to fill space.

## Build

Build a single static page with semantic landmarks: fixed header with menu overlay, main containing hero, selected-work selector, introduction, capabilities and latest-news sections in that order, then the contact/footer block. Use one stylesheet with custom properties for the seven palette colours, the 650 px and 415 px breakpoints, and the signature easing curve as a shared token. A small script handles four behaviours only: the menu toggle with focus trap and Escape handling, the project selector cross-fade, the masked line-rise cascade triggered when lines enter the viewport, and reduced-motion checks that bypass all three animations. Placeholder media are divs with role img and an aria-label matching their visible label. All interactive elements are real links or buttons, visible focus outlines are kept in the accent colour, and black-on-white contrast is preserved at every size. No external fonts, icon libraries, frameworks or trackers are required; a system grotesque sans stack with a monospace stack for micro-labels is an acceptable rendering of the type character described in §1.

## Verify

Check that the hero headline reads as three masked lines and cascades with 3000 ms rises and delays stepping from 250 ms in 100 ms increments; that switching projects cross-fades the figure over 500 ms ease; that the menu toggle lines glide over 750 ms cubic-bezier(0.19, 1, 0.22, 1) and the overlay traps focus and closes on Escape; that hover transforms use 750 ms with the same curve and link colours shift over 300–500 ms; that no keyframe loop, marquee, spinner or consent banner exists; that the palette uses only the seven measured hex values with the accent kept sparing; that below 650 px everything stacks in reading order with the header descriptor hidden; that reduced-motion shows all text immediately; and that every email and link uses the `.example` domain with fictional names throughout.
