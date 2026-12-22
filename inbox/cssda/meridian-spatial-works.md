---
title: Meridian Spatial Works — Meaningful Space for People
sourceUrl: https://www.union-tec.jp/
siteType: Agency & Studio
author: tole
tags: spatial-design, architecture-studio, corporate, portfolio, japanese-minimal
---

# Meridian Spatial Works — Meaningful Space for People

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page corporate homepage for a fictional spatial-design and construction group. The reference is a Japanese design-build company whose homepage pairs a cinematic full-viewport hero with a restrained, editorial, mostly monochrome layout: huge Latin display words, small bilingual-feeling labels, generous white space, hairline rules, rounded image frames, and quiet, slow fade-and-rise reveals. Reproduce the structure, rhythm, proportions, and motion character faithfully, but invent every brand name, person, project, place, date, and sentence. Nothing on the finished page may identify the reference company.

## Goal

Build one self-contained homepage for "Meridian Spatial Works", a fictional group that designs, engineers, builds, and operates offices, shops, hotels, clinics, and homes. A visitor should leave understanding four things: the studio's philosophy ("space is not an empty box"), its four capabilities, its four service lines, and its recent work and news. The page ends with a recruitment banner and a large-type footer. The emotional register is calm confidence: engineering precision expressed through typography, spacing, and slow, deliberate motion rather than decoration.

## Rules

- Fictionalise everything: brand, people, clients, projects, addresses, dates, and copy are invented. Use only `.example` addresses for any email or external link (for example `hello@meridian-spatial.example`); never link to a real company.
- No cookie banner, consent bar, privacy pop-up, or newsletter modal is replicated, even if the reference shows one.
- Media are labelled placeholder boxes, not real photography: each box carries a short caption such as "Placeholder — sunlit office atrium, people crossing a bridge" and a subtle diagonal or gradient treatment so layout and cropping can be judged without assets. Hero media placeholders may use a slow Ken Burns-style pan to suggest muted looping video.
- Colours come only from the measured palette in §1. Do not introduce brand hues, gradients with new colours, or coloured buttons.
- Type is described by character, not by proprietary family name: a neutral grotesque sans for Latin display and UI text, paired with a clean humanist gothic sans for body copy. Use system sans stacks that approximate that character.
- Motion timings in §8A are measured values; implement them as written. Anything marked "not recorded" must be implemented conservatively (a simple opacity fade) or omitted, never dressed up with invented numbers.
- Keep the page fully in English. Small secondary labels may mimic the reference's bilingual rhythm with short English subtitles instead of a second language.
- Respect `prefers-reduced-motion`: disable hero panning, marquee-like movement, and scroll reveals, showing final states immediately.

# Replica Specification

## §1 Palette and type

Measured palette (homepage styles only, seven values maximum, neutrals only — the reference is essentially monochrome):

- Ink black `#000` — primary text, logo, footer ground accents, hairlines at full strength.
- Paper white `#fff` — page ground and reversed text on dark media.
- Mist `#f9f9f9` — alternating section ground and card fills.
- Warm stone `#f2f0f0` — soft panel and placeholder fill.
- Pale stone `#e8e6e6` — borders, dividers, placeholder edge.
- Mid grey `#777` — secondary labels, dates, captions, disabled carousel arrows.
- Charcoal `#222` — body text where pure black would be too harsh, footer text.

Translucent black and white overlays (roughly 5–80% opacity) are used over hero media and for hairlines; derive them from the ink and paper values above rather than adding new colours.

Typography character: Latin display words ("Capability", "Service", "News", "Recruit") are set in a bold neutral grotesque, tight letter-spacing, sentence case, very large — section titles reach roughly 48–96 units on the reference's fluid spacing scale, with hero type larger still. Body copy is a regular-weight gothic sans at a comfortable reading size (about 13–18 units on the same scale), line-height around 1.7–1.9 for statement paragraphs. Small labels and navigation use the grotesque at 11–13 units, sometimes uppercase with slight tracking. Numbers (dates, percentages, counts) use the grotesque so figures align. The whole layout scales fluidly: spacing is computed from viewport width against a 400-unit mobile design width and a wider desktop design width, so type and padding grow smoothly instead of jumping at breakpoints. Reproduce that fluidity with `clamp()`-style scaling or a root font-size tied to viewport width, capped on very wide screens.

Geometry: image frames and cards use generous corner radii — roughly 16, 24, and 40 units on the fluid scale, with fully rounded pill shapes for buttons and tags. Hairline dividers separate list rows. Content sits in a centred container with wide side margins on desktop; sections breathe with top padding around 104–174 units.

## §2 Header and menu

A fixed header spans the top: wordmark "MERIDIAN SPATIAL" at left in bold grotesque capitals, and at right a compact cluster — language toggle "En / Ja" (visual only, "En" active), a pill "Contact" button, and a "Menu" button. On desktop a slim primary nav may sit under or beside the wordmark with six items: Capability, Service, Company, Office / Access, Recruit, News. The header starts transparent over the hero with white text, then gains a white ground and black text once the visitor scrolls past the hero (implement with a scroll listener toggling a class; the colour swap itself fades over 500 ms with the house easing described in §8A).

Opening Menu reveals a full-screen overlay panel: large grotesque links (Capability, Service, Company, Office / Access, Recruit with three sub-links — Staff Interviews, FAQ, Open Roles — and News), each paired with a small grey subtitle, plus Contact, social links (labelled placeholders), and the language toggle at the foot. A "Close" control sits top-right. Menu links stagger in with a mask rise (see §8A); the overlay ground fades in over 500 ms. Escape closes the menu; focus is trapped while it is open.

## §3 Hero (first view)

The hero fills the viewport height. Behind everything sits a muted, looping media layer: three stacked placeholder panels suggesting short architectural films (office atrium, retail interior, hotel lounge) that crossfade slowly, each labelled in a corner with its placeholder caption. A soft dark overlay keeps white type legible. On load, a brief percentage counter ("0 %" counting up) may appear in a corner while media "loads", then fades away — keep it subtle and never block scrolling for more than a moment; if assets are instant, skip straight to the hero.

Centred or lower-left, the wordmark appears large, followed by the headline "Meaningful space for people" with each word rising in sequence, and a two-line supporting sentence: "Deepening technology and design that expresses the core — a total spatial company creating new experiences." A vertical "Scroll" indicator sits at the bottom edge: the word "Scroll" with letters stacked or spaced, above a thin line whose segment travels downward in a loop (measured keyframes in §8A). Hero text is white; the supporting sentence is smaller, regular weight, with generous line-height.

## §4 Philosophy statement

Directly under the hero, a quiet text section on white: a large statement paragraph in charcoal, broken into short lines with deliberate line breaks, for example:

"Space is not simply a box. It moves the behaviour and feelings of the people who gather there, creates experience, and grows value. With technology that crosses from design to construction, and design that expresses each client's core, we have elevated space into a starting point for purpose and change."

Follow with two shorter paragraphs about adopting new technology early and sharing what is learned with the wider industry, and about building meaningful space with an eye on the future of people and society. Text reveals line by line or paragraph by paragraph on scroll (fade plus a small upward drift, 500–800 ms). No images in this section; the white space is the design.

## §5 Capability

Section header pattern used throughout: a huge grotesque word ("Capability") with a small grey subtitle beside or beneath it ("What we do best"), and a pill "Discover more" link aligned right or below. Below, four capability blocks in a two-by-two grid on desktop, stacked on mobile. Each block: a small English kicker (Hospitality, Design, Technology, Quality), a two-line bold heading ("Hospitality from the client's point of view", "Design that expresses the core", "Technology that keeps deepening", "Unwavering construction quality"), a short paragraph, and a rounded placeholder image. Blocks alternate image/text order on desktop for rhythm. Hovering a block lifts its image slightly (scale to about 1.03 over 800 ms) and fades in a "Discover more" underline.

## §6 Service

Header: "Service" with subtitle "What we build" and a lead paragraph explaining that the group offers specialised design-and-build services matched to each space's role and conditions. Four service rows or cards follow, each a large grotesque label with a hairline divider: "Spatial Design", "Planning & Engineering", "Construction Management", "Digital & Technical Services". Each row expands or links onward, shows a one-line description, and on hover reveals a thumbnail placeholder at the right (desktop) while the label slides a few pixels. A "Discover more" pill closes the section.

## §7 Featured Projects

Header: "Featured Projects" as a smaller grotesque title with previous/next arrow buttons at right (thin circular outlines, grey when disabled). A horizontal carousel of project cards, each with a rounded placeholder image (4:3 or 16:10), a category tag (Shop, Office, Hotel, Clinic, Residence), a fictional project name ("Harbourlight Café & Store", "Northgate Advisory Office", "Cedar Court Hotel", "Lumen Beauty Clinic", "Willow Lane Residence", "Maison Crumb Bakery"), and a fictional client line ("for Harbourlight Living K.K." style, invented). Eight cards total; the carousel advances one card at a time with a smooth slide (duration not recorded — use a gentle 600 ms ease as a conservative implementation choice and note it as such in code comments, not as a measured fact), supports drag/swipe, and loops or stops at the ends with disabled arrows. Below, a centred link: "Explore More — see the project portfolio".

## §8 News

Header: "News" with subtitle "Announcements". A row of category filter tabs: All, Press Release, News, Media, Event, Report, Art. Selecting a tab filters the list below without a page reload; the active tab is underlined with an animated line (500 ms, see §8A). The list shows dated rows: category tag (small pill or grey label), date in `YYYY.MM.DD` grotesque figures, and a headline in regular gothic. Invent eight to ten headlines about awards, events, partnerships, and reports, with fictional organisations and people. Rows are separated by hairlines; hovering a row fades its headline to mid grey over 300 ms and slides a small arrow in. A "View All" link ends the section. On mobile the date and tag stack above the headline.

## §9 Recruit banner and footer

A full-width recruitment panel (mist ground or a dark placeholder image with white text): header word "Recruit", subtitle "Careers", a bold line such as "One hundred and one future business leaders", and a paragraph about growing leaders who cross between site and management by 2030 (invented figures are fine; keep them plausible and fictional). A "Discover more" pill links onward.

The footer is large and typographic: the wordmark and tagline "Meaningful space for people" repeated at display size, columns of links mirroring the menu (Capability, Service, Company, Office / Access, Recruit, News, Privacy Policy), social placeholders, language toggle, and two fictional office addresses (head office and a branch) with invented street addresses and postcodes. A small copyright line with the fictional company name closes the page. Footer links fade to grey on hover over 300 ms.

## §8A Motion Table

House easings measured from the stylesheet: a soft ease-out curve `cubic-bezier(0, 0, .2, 1)` is the default for opacity fades; stronger custom curves `cubic-bezier(.26, .06, 0, 1)`, `cubic-bezier(.18, .06, .23, 1)`, `cubic-bezier(.43, .05, .17, 1)`, and `cubic-bezier(.47, .16, .24, 1)` drive rises and masks; `cubic-bezier(.25, 1, .5, 1)` drives the scroll indicator. The dominant transition is opacity over 500 ms; other measured durations cluster at 100, 200, 300, 350, 400, 600, 700, 800, and 900 ms, with occasional 1000–1800 ms hero-scale moves. Script-driven animation uses eased tweens (power2/power3/power4 in-out and out variants, plus a rare elastic) with durations mostly between 200 and 1100 ms.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Hero headline words | Rise from masked offset, fade in, staggered | not recorded | not recorded | impression |
| Page load | Scroll indicator line | Segment travels down then resets (front/back pair) | 1000 ms loop | cubic-bezier(.25, 1, .5, 1) | measured CSS keyframes |
| Page load | Scroll indicator intro | Line rises into place once | 700 ms | cubic-bezier(.25, 1, .5, 1) family | measured CSS |
| Scroll into view | Section headers, statement lines | Fade in with small upward drift | 500–800 ms | cubic-bezier(0, 0, .2, 1) | measured CSS transitions |
| Scroll | Header ground | Transparent/white text to white ground/black text | 500 ms | cubic-bezier(0, 0, .2, 1) | measured CSS |
| Click Menu | Overlay panel | Ground fades in; links mask-rise staggered | 500 ms ground; link rise 600 ms after 400 ms delay | custom mask curves above | measured CSS keyframes |
| Hover | Nav / anchor links | Underline line scales in from left | 500 ms (label variant delayed 200 ms) | cubic-bezier(.18, .06, .23, 1) family | measured CSS keyframes |
| Hover | Capability / project images | Gentle scale-up inside rounded frame | 800 ms | ease-in-out | measured CSS |
| Hover | News rows, footer links | Colour fade to mid grey | 300 ms | ease | measured CSS |
| Click tab | News filter underline | Line slides/scales to active tab | 500 ms | custom curve family | measured CSS |
| Click arrows / drag | Project carousel | Track slides one card | not recorded | not recorded | impression |
| Ambient | Hero media panels | Slow crossfade between panels | not recorded | not recorded | impression |
| Ambient | Loading percentage | Counter counts up, then fades | not recorded | not recorded | impression |

Rendered capture confirmed these values in a real browser engine at both desktop (1440×900) and mobile (390×844) sizes: hundreds of genuine animation starts were recorded in each viewport, dominated by opacity transitions of 600 ms on desktop and 300–500 ms on mobile, width transitions of 500 ms (underline and mask lines), transform transitions of 500–1200 ms for rises, a 2000 ms hero-scale transform, the 700 ms scroll-indicator intro and its 1000 ms looping pair, and a slow 6000 ms linear transform on service background media. The most frequent rendered easings were `cubic-bezier(.4, 0, .2, 1)` and the custom house curves listed above. No consent, spinner, or preloader animations were counted; none were observed among the genuine starts. The desktop capture's initial navigation timed out waiting for full load, yet the page rendered and animated, so desktop timings above are rendered evidence, while full-page scroll behaviour is better evidenced by the mobile capture.

## Responsive

One main breakpoint governs the layout: at 64rem (1024 px) and above, the "pc" layout applies — multi-column grids, side-by-side capability blocks, wider container margins, larger display type, and hover-reveal thumbnails. Below 1024 px the layout is single-column: stacked capability blocks, full-width carousel cards showing roughly one card plus a peek of the next, stacked news rows, and the menu overlay becoming the primary navigation. Between phone and desktop widths the fluid spacing scale keeps type and padding proportional, so tablet widths (roughly 768–1023 px) use the single-column layout with larger type rather than a separate tablet design; no dedicated tablet breakpoint was measured. The hero remains full-viewport-height at all sizes, with headline size scaling fluidly. Touch targets (menu, tabs, arrows, pills) stay at least 44 px tall on mobile. Both viewports were captured in a rendered browser (desktop 1440×900, mobile 390×844); the desktop navigation timed out on full load but rendered and animated, and the mobile pass scrolled the full page height, so mobile stacking and reveal behaviour are directly evidenced while desktop scroll depth is partially evidenced.

## What does not exist

- No cookie or consent banner, and no privacy pop-up.
- No e-commerce, cart, pricing tables, or booking flow.
- No search box, login, or member area on the homepage.
- No chat widget, floating contact button, or back-to-top button is specified; the header Contact pill is the only persistent call to action.
- No real photography, logos, maps, or embedded social feeds — placeholders only.
- No dark-mode toggle; the monochrome palette is fixed.
- Sub-pages (Capability, Service, Company, Recruit, News detail, Contact) are linked but not built; only this homepage is in scope.

## Build

Build a single static page (semantic HTML, one stylesheet, one script; a small framework is acceptable but not required). Structure: fixed header, menu overlay, hero, philosophy, capability, service, projects carousel, news with tab filtering, recruit banner, footer. Implement fluid scaling with a root size tied to viewport width (design width 400 on mobile, wider on desktop, capped), the 1024 px breakpoint, and the measured easings as CSS custom properties. Scroll reveals use IntersectionObserver adding a visible class; the carousel is a transform-based track with buttons, drag, and keyboard arrows; news filtering toggles row visibility with a 300 ms fade. All interactive elements are real buttons or links with visible focus states. Placeholder media are divs with captions and the stone/mist fills from §1, rounded per §1 geometry. Keep total script small; no external fonts or libraries are required, though a tween library may be used if it reproduces the §8A curves faithfully.

## Verify

- Header, menu overlay (open, close, Escape, focus trap), and language toggle render at 1440×900 and 390×844 without overlap.
- Hero fills the viewport, headline words rise on load, scroll indicator loops at 1000 ms, and the header swaps ground after scrolling past the hero.
- Each section header, capability block, service row, and statement paragraph reveals once on scroll at the §8A durations; reduced-motion shows final states immediately.
- Carousel advances by button, drag, and keyboard; arrows disable or loop consistently; eight fictional projects show category, name, and client.
- News tabs filter rows correctly with the animated underline; dates use grotesque figures; eight to ten invented headlines are present.
- Only the seven measured hex values appear in the stylesheet; no real brand, person, place, or domain appears anywhere; every external link uses `.example`.
- At 1023 px the layout is single-column and at 1024 px it switches to the desktop grid; no horizontal scrolling at 390 px.
