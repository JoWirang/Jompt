---
title: Northlight Atelier — Design Partner for Funded Teams
sourceUrl: https://www.brandappart.com
siteType: Agency & Studio
author: tole
tags: agency, branding, portfolio, dark-footer, motion
---

# Northlight Atelier — Design Partner for Funded Teams

## Role

You are a senior front-end engineer and interaction designer rebuilding a single-page marketing site for a fictional design studio. Work from this specification alone. Every name, client, person, testimonial, number, and line of copy below is invented for the rebuild; use the fictional content exactly as given and do not substitute real-world brands, people, or claims.

## Goal

Build one long, confident agency homepage that sells four things in order: a memorable first impression, proof through selected work, a clear menu of services, and social proof from founders, ending in a full-height dark footer with an oversized wordmark. The page should feel warm and editorial rather than corporate: a cream canvas, near-black ink, one hot orange accent, huge tight display type, small uppercase mono labels, rounded square project tiles, and constant but disciplined motion. A visitor should understand within one screen that this studio helps funded teams ship brands, websites, product interfaces, and investor decks, and should always be one click from booking a call.

## Rules

- One page only. Navigation links may point to in-page anchors or to fictional `.example` addresses; do not build sub-pages, a CMS, a checkout, or a login.
- All imagery and video are labelled placeholder boxes: a coloured panel with a short centred caption such as “Placeholder — fintech app screens on navy”. Never hotlink stock photos, never draw fake client logos as images; client wordmarks in the marquee are styled text.
- No cookie banner, consent dialog, newsletter popup, chat widget, or tracking notice of any kind.
- Colours: use only the measured palette in §1. Everywhere else refer to colours by the names defined there; do not introduce extra hues for decoration. Client-tile placeholder panels may use the palette colours plus tints made with opacity.
- Type by character, not by named proprietary families: a heavy, slightly condensed grotesque display face for headlines, a neutral grotesque for body copy, and a monospace for eyebrow labels, years, and counts. Use system or openly available equivalents with those characters.
- Motion must follow §8A. Where a duration is listed, use exactly that duration and easing. Where the table says “not recorded”, do not invent a timing claim; either omit the effect or implement it without presenting a measured value.
- Respect `prefers-reduced-motion`: disable marquee drift, word reveals, tile scaling, and the circular project ring movement, and shorten flyout fades to a plain opacity change.
- Keep the left navigation rail usable by keyboard: visible focus rings in the orange accent, flyout closable with Escape, and labels that are real text, not tooltips only.
- Contact details are fictional: `hello@northlight.example` and `https://northlight.example/` are the only email and external-style link allowed.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only:

| Token | Value | Use |
| --- | --- | --- |
| Cream | #fbf9ef | Page background, light text on ink |
| Ink | #171412 | Body text, dark sections, footer, primary buttons |
| Cream deep | #f2f0e7 | Alternating section wash, card wells |
| Stone grey | #8e827c | Eyebrows on dark, secondary text, inactive nav icons |
| Signal orange | #f72 | Accent rules, focus rings, active states, small marks |
| Deep violet | #3d2fa9 | One testimonial card variant |
| Signal red | #ff3c34 | Start of the sunset gradient used on one call-to-action surface, running red to orange |

White is used only as plain white for text and card faces on dark or violet surfaces; black only inside translucent overlays made from ink at low opacity. Hairlines are ink at roughly ten percent opacity on cream and cream at roughly ten percent opacity on ink. Glassy navigation chips use a translucent ink or cream wash with a strong backdrop blur (about 30px) so content passing underneath stays legible.

Type scale and character:

- Display: heavy grotesque, tight leading (about 0.9), slight negative tracking, sentence case with occasional lowercase words for rhythm. Hero headline spans most of the viewport width across two or three lines. Section headlines are roughly one third of hero size; service-card titles are large but clearly subordinate.
- Body: neutral grotesque at a comfortable reading size, line-height about 1.45, max measure around 34–38 characters for hero subcopy and 55–65 for service descriptions.
- Mono labels: uppercase, letter-spacing about 0.1em, small (roughly 0.7 of body size), used for eyebrows, years, categories, counts such as “( 01 )”, and footer column headings.
- Buttons: uppercase, bold, small, line-height 1, generous padding, fully rounded corners matching the card radius. Primary buttons are ink on cream sections and cream on ink sections; the label sits inside an inner strip that can roll vertically on hover (see §8A).
- Corner radius: one shared radius for cards, tiles, buttons, and nav chips, roughly 0.75em relative to local font size, with a smaller half-radius for tags and the video timeline. Portrait avatars and the ring thumbnails are circles or near-circles.

Layout rhythm: a centred container with side padding of about 1.25em and a max width near 63em for text blocks, while project mosaics and service cards stretch wider. Sections breathe with large vertical gaps; dark sections (see-more-work and footer) run at least a full viewport tall so the cream-to-ink transitions feel like chapter breaks.

## §2 Fixed navigation rail and flyout menu

On desktop there is no top bar. Instead a vertical rail of square, rounded, glassy chips sits fixed at the left edge, vertically centred, each chip about 4em square with a simple line icon in stone grey. The chips, top to bottom, are: home/logo mark, Work, Industries, Services, About, Journal, Contact. A separate “Menu” toggle and a language indicator reading “EN” sit toward the lower part of the rail area, and a persistent “Book a call now” pill is reachable from the flyout and hero rather than floating over content.

Hovering or focusing a rail chip expands its width and reveals a small blurred tag label sliding out to the right of the chip with the destination name in uppercase; the icon colour deepens from stone grey to ink (or to cream when the page section underneath is dark). The rail itself can slide away to the left when a full-screen overlay state is active, and the whole rail inverts to light-on-dark styling over ink sections.

Clicking Industries or Services opens a full-height flyout panel anchored to the left, ink background, cream text, roughly 45em wide on desktop, padded so its content starts clear of the rail. Inside, grouped rows with mono group labels list, for Services: “Brand-Led Growth”, “Brand Identity”, “Pitch Deck Design”, “Product Design”, “Web Design & Development”, “Product-Led Growth”, “Launch Video”, “AI Creative Team”, “AI Creative Studio”, “Brand Brain”, and “SaaS Complexity”. Industries lists “B2B SaaS”, “Deeptech & AI”, “Fintech”, and “Web3”. A featured-cases group shows four fictional case names — “Northpay”, “Stackline”, “Harbour Group”, “Voltfield” — plus “All case studies”. A company group lists “About Northlight”, “Journal”, “Pricing”, “AI Design Agency”, “Branding Agency in the Capital”, “Start a project”, and “Contact”. Rows and cards inside the flyout stagger in from the left and from below when it opens (timings in §8A); closing reverses faster than opening. Only one flyout is open at a time, and choosing a row closes it.

## §3 Hero

The hero fills at least one full small-viewport height, centred text, cream background. At the top sits a small mono eyebrow or the studio mark; the centrepiece is the headline in display type across two or three lines: “The design partner for ambitious funded teams”, with a small circled-copyright-style mark tucked after the word “design” as a playful signature. Under it, one sentence of body copy: “We help funded startups ship iconic brands, conversion-ready sites, and investor-proof decks.” Then a primary ink button, “Book an intro call”.

Beneath the button, a horizontally drifting marquee of six fictional client wordmarks in muted ink at about sixty percent opacity, each wordmark plain styled text with generous side padding, the set duplicated so the loop is seamless: “northpay”, “harbour”, “fieldstone”, “voltfield”, “stackline”, “meridian”. The marquee strip is about 22em wide, centred, with faded edges; its drift speed was not recorded, so choose a slow, calm pace and do not claim a measured value. A small portrait badge and a keychain-style visual placeholder may sit near the headline as a tactile detail: label it “Placeholder — studio keychain photograph”. Nothing else competes with the headline; the hero is mostly cream space, type, and the marquee.

## §4 Showreel video section

Directly after the hero, a full-width 16:9 video placeholder panel with rounded corners and a labelled caption: “Placeholder — studio showreel, muted autoplay”. In its centre sits a large circular mute/unmute button, about 6em across, glassy, with a speaker icon that swaps state on click; the button gently scales and fades in response to pointer presence (timings in §8A). Along the bottom centre, a dark rounded timeline strip holds six small thumbnail placeholders in a row; the strip slides up into view when the video is active and retreats downward when idle. The thumbnails are labelled “Frame 01” through “Frame 06”. No real video file is required; a subtle slow pan or crossfade between two placeholder tones is enough, and its timing is not recorded.

## §5 Featured work mosaic

An intro block, centred, max width about 35em: mono eyebrow “Featured work”, display headline “Featured work” broken across two lines, and the sentence “We create innovative and purposeful designs that not only capture attention but also drive meaningful results.”

Below, a two-column mosaic grid with 16px gaps. Most cells are square project cards: a full-bleed placeholder panel, a headline row pinned to the top inside the card showing the project name in display type with year and category in mono, and a “Discover case” label in uppercase bold at the bottom right that rises into view on hover or focus. The thumbnail inside scales slightly on hover while the card itself clips overflow. Use these seven fictional projects, in this order: “Northpay” 2024 Fintech; “Meridian” 2026 Productivity App; “Harbour” 2023 Web 3.0; then the testimonial card described next; then “Voltfield” 2026 Electrical; “Stackline” 2022 Web 3.0; “Fieldstone” 2025 Fintech; “Harbour Group” 2026 Agency. Placeholder captions describe each visual generically, for example “Placeholder — silver coins stamped with a stack symbol on navy”.

One cell is a testimonial card instead of a project: deep violet background, white text, padding about 2em, mono label “Testimonial”, a short quote — “A huge thank you to the whole team for the outstanding work on our rebrand. We are thrilled to have them as part of our crew and cannot wait to reveal what comes next.” — attributed to “Marta Ellison, CEO & Co-Founder, Northpay”, with a small round portrait placeholder and a “Contact sales” text link with a circular arrow icon. A dark ink variant of the same card is used later in the page; keep both variants.

Cards reveal on scroll with a combined rise-and-fade (timing in §8A). The mosaic must remain a clean two columns on desktop and collapse to one column on small screens without changing card order.

## §6 See-more-work interlude

A dark ink section at least 150vh tall, centred content. In the middle, a large display link reading “See more work” in stone grey that brightens to cream on hover. Around it, arranged in a loose circle, sit ten small rounded project thumbnail placeholders; when the centre link is hovered, the ring thumbnails shrink slightly as a group. Above the link, a wide cream button reads “Book a free discovery call” with a secondary “Book a call” label treatment. The section is mostly empty ink space; the ring and the link are the entire composition. Ring rotation, if any, was not recorded — keep the ring still or drifting imperceptibly, and do not present a measured speed.

## §7 Services — “What we ship”

Headline block: display type “What we ship.” with the continuation “Our ways to move fast” and a text link “See our case studies”. Then four wide service cards stacked vertically, each with an aspect ratio near 1000/540 on desktop, rounded corners, padding about 2.5em, cream text on ink or a deep tinted panel, and a large translucent count “( 01 )” through “( 04 )” pinned to a corner. Inside each card: a display title, a paragraph, a row or stack of small gallery placeholder tiles, and an embedded testimonial with five star icons, quote, author name and role, and a circular portrait placeholder.

The four services, with fictionalised copy in the same spirit:

1. “Branding that drives conversion & funding.” Copy about clarifying positioning, tone of voice, and a visual system across acquisition and product; each sprint ships a logo, pragmatic guidelines, and a social kit so the team can launch fast; the goal is perceived value up. Testimonial from “Jonas Feld, Co-founder & COO, Harbour Group” praising creativity, kindness, and never saying no.
2. “Product experiences users adopt & keep using.” Copy about starting from business goals, mapping critical journeys, prototyping what moves the needle, shipping clear flows, a reusable UI library, and dev-ready handoff; time-to-value and friction down, retention up. Testimonial from “Marta Ellison, CEO & Co-Founder, Northpay”.
3. “Web design for growing teams & business.” Copy about aligning messaging, page architecture, and UI; fast-loading pages that tell the right story and push to action without dev firefighting; a scalable base the team can evolve alone. Testimonial from “Alex Renard, Managing Director, Soundfield”.
4. “Investor-proof decks that raise faster.” Copy about crafting the narrative that gets meetings and a precise ask; readable numbers, rhythm across slides, teaser and one-pager versions; pitchable in five minutes and readable solo.

The gallery tiles inside the cards form a stacked deck that fans or shifts as the card scrolls through the viewport; on pointer hover over a tile it lifts and tilts slightly with an elastic settle (JS-literal timings in §8A). On mobile the cards become tall, single-column, and the aspect ratio is abandoned in favour of natural height.

## §8 Founders, testimonials, team, and closing call to action

A section headed “Trusted by +40 founders” in display type, followed by a sequence of testimonial cards, each with five stars, a quote, author name, role and fictional company, a round portrait placeholder, and a “Contact Sales” link with circular arrow icon. Use five fictional testimonials: “David Kessler, CEO & Founder, Notewise” on credibility after a rebrand; “Sebastian Torm, Co-Founder & CEO, Sunbed Club” on flexibility versus agencies that lock everything down; “Yann Roux, CMO, Fieldstone” on adapting to how the team works, fast and informal; “Alex Renard, Managing Director, Soundfield” on website, landing pages, and presentations; and “Mathilde Ferrand, Co-Founder & CEO, Nomadstay” on a family brand unchanged since 2013 and a team that held its ground without steamrolling. Keep quotes two to four sentences each; do not copy any real testimonial verbatim.

Next, a team section: display headline “Small team, big results” across two lines, a “Know more about us” text link, and a row or scattered grid of ten teammate portrait cards, each with aspect ratio near 190/210, rounded corners, a labelled portrait placeholder, and a name-and-role caption in mono. Invent ten first names and roles such as “Ana — Brand Designer”, “Theo — Product Designer”, “June — Art Director”. The cards may sit in a slightly rotated, overlapping arrangement; exact scatter geometry was not recorded.

The closing call to action is a centred display headline “Make every pixel pay for itself!” with a primary “Book a call” button. One call-to-action surface may use the red-to-orange sunset gradient from §1; keep it to a single surface so it reads as an accent, not a theme.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. “Not recorded” means the effect may exist but no trustworthy timing was measured; never present an invented number for those rows. The shared easing curve is cubic-bezier(0.36, 0.33, 0, 1); the gentler ease-out curve is cubic-bezier(0.22, 0.61, 0.36, 1). The stylesheet duration scale is 240ms, 320ms, 420ms, 640ms, and 1200ms; rows below cite the specific step observed.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Hover/focus rail chip | Nav chip | Width expands | 420ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture, desktop |
| Hover/focus rail chip | Nav icon | Colour deepens | 320ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture, desktop and mobile |
| Hover/focus rail chip | Tag label | Slides in from left offset | 320ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture, desktop |
| Hover/focus rail chip | Tag label | Fades in | 240ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture, desktop |
| Section change | Nav chip / menu toggle | Background colour inverts for dark sections | 420ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture, mobile |
| Open flyout | Flyout panel | Fades and slides in | 420ms | cubic-bezier(0.36, 0.33, 0, 1) | Measured stylesheet |
| Close flyout | Flyout panel | Fades and slides out | 320ms | cubic-bezier(0.36, 0.33, 0, 1) | Measured stylesheet |
| Open flyout | Flyout rows and labels | Fade in while translating from -0.75em horizontally, staggered by 45ms per index plus 140ms base delay | 640ms | cubic-bezier(0.36, 0.33, 0, 1) | Measured stylesheet keyframes |
| Open flyout | Flyout cards | Fade in while rising 12px, staggered by 40ms per index plus 60ms base delay | 420ms | cubic-bezier(0.36, 0.33, 0, 1) | Measured stylesheet keyframes |
| Menu toggle | Nav rail and overlay | Rail translates, overlay fades | 420ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture, mobile |
| Scroll into view | Featured intro, project mosaic items | Rise and fade in | 840ms | cubic-bezier(0.22, 0.61, 0.36, 1) | Rendered capture, mobile |
| Scroll into view | Footer columns, call to action, outro | Rise and fade in, columns staggered with 0ms, 70ms, 140ms, 210ms, 280ms delays | 840ms | cubic-bezier(0.22, 0.61, 0.36, 1) | Rendered capture, mobile |
| Scroll into dark section | Page background and text colour | Cream-to-ink inversion | 640ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture, mobile |
| Hover centre link | Ring thumbnails | Scale down as a group | 640ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture, mobile, plus stylesheet |
| Hover centre link | “See more work” link | Colour brightens to cream | 640ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture, mobile |
| Hover circular arrow link | Arrow icon disc | Rotates/scales within its disc | 640ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture, mobile |
| Pointer presence | Video mute button | Transform settles | 640ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture, mobile |
| Pointer presence | Video mute button | Opacity change | 240ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture, mobile |
| Video active/idle | Video timeline strip | Slides up into view / retreats | 640ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture, mobile |
| Hover button | Button label strip | Rolls up by its own height, duplicate label rolls in | not recorded | not recorded | Measured stylesheet transform only |
| Hover project card | “Discover case” label | Rises into view after a 120ms delay | 640ms | cubic-bezier(0.36, 0.33, 0, 1) | Measured stylesheet |
| Hover project card | Card thumbnail | Scales up slightly inside clipped card | not recorded | not recorded | Measured stylesheet transform only |
| Scroll reveal | Headline words | Words rise with slight X-axis rotation, staggered 100ms, starting at a 500ms offset in the timeline | 1200ms | expo.out | Script literal |
| Hover gallery tile | Service gallery tile | Lifts, scales to about 1.1, slight rotation, neighbours shift sideways | 1200ms | elastic.out(1, 0.85) | Script literal |
| Leave gallery tile | Service gallery tile | Returns to rest | 800ms | elastic.out(1, 0.85) | Script literal |
| Entrance | Scattered visual elements | Randomised rotation settle, staggered 100ms | 1600ms | elastic.out(1, 1) | Script literal |
| Word roll | Rolling headline words | Inactive words sit at 10–20 percent opacity, crossfading | 640ms | cubic-bezier(0.36, 0.33, 0, 1) | Measured stylesheet |
| Idle | Logo marquee drift | Continuous horizontal loop | not recorded | not recorded | Observed structure only |
| Idle | Hero entrance sequence | not recorded | not recorded | not recorded | Not captured cleanly |
| Hover | Footer links | Opacity change | 320ms | cubic-bezier(0.36, 0.33, 0, 1) | Rendered capture, mobile |

Interrupted transitions in the capture produced shortened, fractional durations; those are artefacts of rapid pointer movement, not design values, and must not be implemented. A small circular loading indicator animation exists in the source; do not replicate any spinner or loader.

## §9 Footer

The footer is ink, at least one full viewport tall, cream text, centred composition with columns above an oversized wordmark. Column groups, each with a mono heading and display-style links: “Home” group — Home, Works, About us, Journal, Contact us; “Industries” — B2B SaaS, Deep Tech & AI, Fintech, SaaS Complexity, Web 3.0; “Services” — Brand Strategy, Brand Identity, Pitch Deck, Product Design, Web Design, On Demand, Launch Video, AI Creative Team, AI Creative Studio, Brand Brain, PLG; “Featured projects” — northpay, fieldstone, harbour group, voltfield, more; “Explore more” — Branding agency in the capital, Join the team, Client first group, Privacy policy, Terms of services, Site map. Contact line: `hello@northlight.example`. At the very bottom, the fictional wordmark “Northlight” set huge across the width, with “© 2026 Northlight” in small mono. Footer columns reveal with the staggered rise-and-fade in §8A, and footer links fade on hover.

## Responsive

Breakpoints observed in the stylesheet cluster around 991px, 767px, and 479px, with additional min-width steps at 768px and larger. Behaviour to implement:

- Desktop (above roughly 991px): left vertical nav rail, two-column project mosaic, wide service cards, footer columns in a row, hero headline at full display size. Page height is long, roughly fifteen viewport heights of scrolling.
- Tablet (roughly 768–991px): mosaic stays two columns with tighter gaps, service cards keep their wide ratio with reduced padding, flyout narrows, headline sizes step down.
- Mobile (390px class, below 767px): the rail is replaced by a top bar with the studio logo at the left and a menu toggle at the right; the toggle lines change colour with the section theme. Hero type wraps to more lines, the marquee stays centred and narrower, the mosaic becomes one column, service cards stack tall, testimonial cards go full width, the see-more ring shrinks around its centre link, and footer columns stack. Captured mobile page height was shorter than desktop, consistent with single-column stacking.
- Small phones (below 479px): reduce side padding, keep tap targets at least 44px, and let the oversized footer wordmark scale with viewport width rather than overflowing.

Honest limits: the desktop capture timed out during initial load and its recorded motion concentrated on navigation-rail hover, so hero entrance timing and desktop scroll reveals are specified from the stylesheet and script literals rather than from clean rendered desktop evidence; the mobile capture is the richer rendered source for scroll reveals. Exact marquee speed, ring rotation, team-card scatter geometry, and cursor behaviour were not recorded.

## What does not exist

- No cookie or consent banner, no newsletter popup, no chat widget, no spinner or preloader.
- No pricing table, checkout, cart, account, login, search, or blog index on this page; journal and pricing are footer/flyout links only.
- No real client logos, photographs, video files, or testimonials; everything visual is a labelled placeholder and every quote is fictional.
- No top navigation bar on desktop, no hamburger in the desktop rail beyond the menu toggle, and no sticky call-to-action bar following the scroll.
- No light/dark mode toggle for the visitor; the cream-to-ink changes are section-driven, not a user setting. The “EN” indicator does not need a working language switcher.
- No form fields on the homepage; booking a call is a link to `https://northlight.example/` or a mailto to `hello@northlight.example`.

## Build

Build a single static page with semantic landmarks: a fixed nav rail with an associated flyout panel, a header hero, then main sections for showreel, featured work, see-more interlude, services, founders/testimonials, team, and closing call to action, then the footer. Use CSS custom properties for the seven palette colours, the shared radius, and the five duration steps (240ms, 320ms, 420ms, 640ms, 1200ms) with the two easing curves from §8A. Implement scroll reveals with an intersection observer adding a visible class; implement the flyout with a data-state attribute so open and close durations can differ; implement the marquee as a duplicated list translating horizontally; implement word reveals by splitting headlines into word spans only where §8A calls for it. Keep JavaScript small and dependency-light; an animation library is acceptable for the elastic tile and word-reveal rows, but the CSS transitions must match the table without it. All placeholder panels need visible captions and appropriate alt-equivalent text for assistive technology. Ensure the page works with JavaScript disabled: content visible, flyout links reachable through the footer, and no section hidden behind a reveal class.

## Verify

Check the finished page against this list before calling it done:

1. Hero fits one viewport, headline, subcopy, button, and marquee all visible without scrolling on desktop; on a 390px-wide screen the top bar shows logo and menu toggle and nothing overflows horizontally.
2. Rail chips expand on hover and keyboard focus, tag labels slide and fade with the §8A timings, and the rail inverts over dark sections.
3. Industries and Services flyouts open with staggered rows, close with Escape, and only one is open at a time.
4. Project mosaic is two columns on desktop, one on mobile, seven fictional projects plus the violet testimonial card in the specified order, “Discover case” rising on hover/focus.
5. See-more section is dark and tall, ring thumbnails shrink when the centre link is hovered.
6. Four service cards show counts ( 01 ) to ( 04 ), gallery tiles, and embedded testimonials; tile hover settles elastically.
7. Five founder testimonials, team headline, ten portrait cards, closing call to action, and the full-height footer with huge wordmark are present; the only email and external-style link are the `.example` ones.
8. Palette audit: exactly the seven measured hex values from §1 appear in the stylesheet, and no other hex colours are introduced.
9. Motion audit: every implemented duration matches §8A; no invented timing is claimed for marquee, hero entrance, or ring rotation; reduced-motion mode disables drift, reveals, and scaling.
10. No cookie banner, popup, spinner, pricing table, form, or real brand, person, or client name appears anywhere on the page.
