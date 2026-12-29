---
title: Particle Studio Homepage with Radial Work Menu
sourceUrl: https://mad.ac
siteType: Agency & Studio
author: tole
tags: particle-canvas, radial-menu, studio, minimal, interactive
---

# Particle Studio Homepage with Radial Work Menu

## Role

You are a senior front-end engineer and interaction designer rebuilding a single-screen creative-studio homepage as a faithful, self-contained replica. The fictional studio in this replica is called Velora Studio. Every name, project, address, email address, and line of copy in this specification is invented for the replica; use exactly the fictional content given here and do not substitute real-world brands, people, clients, or places. Your job is to reproduce the layout, visual character, spacing rhythm, typography, colour behaviour, and motion described below as closely as possible in one page, with placeholder boxes standing in for all photography and artwork.

## Goal

Build one viewport-height homepage for Velora Studio, a fictional creative practice working on interactive products and brand systems. The page is not a scrolling marketing page. It is a quiet, pale, almost empty stage: a fixed pill navigation at the top, a full-bleed particle canvas behind everything that gathers into a soft abstract emblem, four large labelled icon destinations arranged across the middle, a contact card that expands from the centre-bottom area, a morphing contact panel that grows out of the top-right corner, and a hidden radial menu of eight small project windows that fan out in a circle around the Work destination. The overall feeling is precise, Swiss, and playful at once: tiny uppercase monospace labels, frosted grey pills, hairline borders, generous empty space, and one restrained accent palette held mostly in reserve.

## Rules

- One page only. Do not add scrolling sections, a footer sitemap, testimonials, pricing, a blog, or any content not described here.
- All copy is the fictional copy supplied in this specification. Do not invent additional claims, client names, statistics, or awards.
- All imagery is a labelled placeholder box. Never hotlink, generate, or embed real photography, logos, or screenshots.
- Email links use the fictional addresses given here, ending in `.example`. Social links point to `#` placeholders with fictional labels.
- Do not include a cookie banner, consent dialog, newsletter popup, chat widget, or tracking notice of any kind.
- Motion timings must match the Motion Table in section 8A exactly where a duration is stated. Where the table says "not recorded", choose a calm, unobtrusive behaviour and do not present the chosen value as measured.
- Keep the page usable with a keyboard: every destination, toggle, and project window is a real link or button with a visible focus state.
- Respect `prefers-reduced-motion` by stilling the particle field into a static dotted emblem and removing non-essential transitions.
- The layout must hold at a 1440 by 900 desktop viewport and at a 390 by 844 mobile viewport without horizontal scrolling or overlapping labels.

# Replica Specification

## §1 Palette and type

The measured palette is a near-monochrome grey scale with four quiet accents held in reserve. Use only these seven measured values as literal colours in the build; derive tints and transparency from them with opacity rather than introducing new hues:

- Page background, a very light cool grey: `#F4F5F5`
- Ink, a near-black green-tinted grey used for text and inverted pills: `#111313`
- Hairline and frosted-surface grey: `#CCD1D1`
- Burnt orange accent: `#D34A00`
- Deep forest green accent: `#013D24`
- Soft signal yellow accent: `#FBE85A`
- Pale periwinkle blue accent: `#ABBFF4`

Surfaces are frosted: pill buttons and panels sit on a translucent version of the hairline grey at roughly eighty percent opacity with a strong backdrop blur of about 20px, so the particle field ghosts through them. The active or hovered pill inverts completely: ink background, pale grey text, blur removed. Borders, where they appear, are one-pixel hairlines in the ink colour at low opacity. Corner radii are small and consistent: 4px on pills and small controls, 8px on panels, cards, and project windows, with an occasional 12px or 24px radius on larger rounded containers. Shadows are effectively absent; separation comes from translucency, blur, and hairlines rather than elevation.

Typography pairs two voices. The display and body voice is a variable grotesque sans-serif with tight, even colour, used at weights around 500 for regular text, 560 for medium, and 740 for bold. The label voice is a clean monospace, used uppercase for navigation pills, icon labels, and metadata, at weights 400 and 500. Do not name or load any proprietary typeface; pick freely available grotesque and monospace families with a similar character. The measured size scale is small and disciplined: 12px and 14px for labels and body copy, 18px for card headings, 20px for sub-headings, and 24px for the largest text on small screens, stepping up to 32px and 64px display sizes on wide screens. Line heights are tight: 1.0 for labels and headings, 1.1 for medium text, 1.2 for small body copy. Letter-spacing stays at the font default; the uppercase monospace labels carry the graphic character on their own. Body copy is never justified and never centred except for the icon labels under their glyphs.

Spacing follows a measured scale of 4, 8, 12, 16, 24, 32, 56, and 64px. Page padding is 16px. The fixed header is 64px tall on desktop and 56px on mobile. Pill buttons are 32px tall on desktop and 24px on mobile, with roughly 13px of horizontal inset on desktop and 6px on mobile. Gaps between clustered items are usually 8px; stacked groups use 16px; the large vertical rhythm between menu groups uses 64px.

## §2 Fixed header and pill navigation

The header is fixed to the top of the viewport, full width, 16px padding, sitting above the particle canvas and below any expanded panel. On desktop it is a spread row: a cluster of pill buttons on the left and a single Contact toggle on the right. The left cluster reads, in order: Velora (the home link, bold, shown in the inverted active state), Work, Studio, and Approach. Each pill is a frosted grey capsule with a 4px radius, uppercase monospace 14px medium text, and ink-coloured lettering. Hovering or focusing a pill inverts it to the ink background with pale text over 150ms. The home pill stays inverted to mark the current page. The Contact toggle on the right is a transparent pill with the same label styling and no frosted background until hovered, when its text lightens. There is no logo image, no wordmark graphic, and no tagline in the header; the bold home pill is the entire brand mark at this level.

On mobile the header simplifies to the bold Velora pill on the left and a Menu toggle on the right. The Work, Studio, and Approach pills disappear from the bar itself and move into the morphing panel described in section 4, where they appear as large tappable rows.

## §3 Particle stage

Behind everything, fixed to all four edges of the viewport and ignoring pointer events, is a full-bleed particle canvas. Thousands of small dark dots drift and settle into the silhouette of a soft abstract emblem, roughly centred and occupying about half the viewport width on desktop and about forty percent on mobile. The dots have a slightly granular, printed quality, denser at the core of the shape and scattering at its edges, as if the emblem were dissolving into dust at the perimeter. The background around the emblem stays the flat pale page grey; there is no gradient, vignette, or photographic backdrop. Pointer movement near the emblem may gently disturb nearby particles, which then drift back into place; the exact disturbance radius, particle count, and settle time were not recorded, so keep the effect subtle and slow rather than elastic or bouncy. If the advanced graphics path is unavailable, the stage falls back to a static dotted emblem placeholder box with the same proportions, and a small frosted notice panel appears near the bottom of the screen. That notice reads, in 12px sans: "Sometimes our experiments outpace the browsers that render them. A current browser gives the full effect." It carries two small text actions, "What does it mean?" and "Dismiss", and dismissing it removes the panel without affecting anything else. The notice is part of the fallback state only; on a capable browser it never appears.

A visually hidden top-level heading names the studio for assistive technology, since the visible brand presence is the particle emblem and the home pill. Keep that heading in the document outline even though nothing of it is painted.

## §4 Morphing contact and menu panel

The Contact toggle in the header opens a frosted panel that morphs out of the top-right corner. Closed, the panel is clipped to a small rounded rectangle exactly behind the toggle; open, its clip path expands over 300ms to a panel up to 343px wide, inset 8px from the top and right edges, with an 8px radius. As it opens, the toggle label fades out over 300ms, a centred panel header fades in, and the panel's inner content rises 16px into place while fading from transparent to opaque, also over 300ms. Hovering the closed toggle previews the interaction by darkening the clipped panel shape behind it to the ink colour. The panel content scrolls internally if it exceeds the viewport height, with no visible scrollbar, and overscroll does not chain to the page behind it.

Inside the desktop contact panel, stacked with 16px padding and 12px sans text, the content is: a bold 18px heading "Velora Studio — Form Follows Feeling", a two-sentence description reading "A creative studio for strategic, human-centred interactions and experiences. We combine systems thinking with artistry to build interfaces people remember.", then a two-column grid of contact groups. The groups are: General Inquiries, hello@velora.example; New Business, projects@velora.example; Apply, careers@velora.example; Studio Address, "14 Lantern Yard, 10115 Northhaven"; and Socials, listing Photo Journal, Link Board, and Professional Network as placeholder links. Below the grid, a hairline-topped row at fifty percent opacity carries Privacy and Legal links on the left and "© 2019—2026" on the right.

On mobile, the same morphing panel is opened by the Menu toggle and contains, first, three large navigation rows — Work, Studio, Approach — set as generous tappable lines with 64px of vertical breathing room around the group, then the same studio description, contact grid, and legal row as the desktop panel. A Close control sits at the panel's top-right corner. Opening and closing use the same 300ms clip-path morph and content rise as desktop.

## §5 Icon destinations

Across the middle of the stage sit four destinations, each an 80 by 80px line-drawn glyph above an uppercase monospace label, with 22px between glyph and label. On desktop they form a single centred row with 72px gaps, vertically centred in the viewport height. The four, in order, are Work, Studio, Approach, and Contact. The first three are links; Contact is a button that toggles the expanding card in section 6. The glyphs are simple geometric line icons — an orbit ring, a doorway arch, a stepped path, and an envelope-like rectangle are suitable fictional equivalents — drawn in ink at a consistent stroke weight, with no fill. Where the particle renderer is active the glyphs may be formed or overlaid by particles; the fallback is the plain line icon, always visible. Labels are 14px monospace medium, uppercase, ink coloured. Hovering a destination does not invert a pill, since there is none; any emphasis is limited to the glyph or label darkening, and the exact hover treatment beyond that was not recorded. On mobile the four destinations become a two-by-two grid with 96px gaps, centred in the screen with generous top and bottom padding, each cell still glyph over label.

## §6 Expanding contact card

The Contact destination toggles a card anchored near the bottom centre of the stage. Closed, it is a compact frosted pill-like container; open, it expands in width and padding to reveal the studio card. The expansion is the clearest measured motion on the page: width and all four paddings transition together over 300ms with an ease curve, and the card's detail region animates in over the same 300ms. Inside the open card, a dotted-emblem placeholder box in a 230 by 174 aspect ratio sits at the top with 16px of space below it, followed by the bold 18px heading "Velora Studio — Form Follows Feeling", the same two-sentence studio description as the contact panel, the contact grid (General Inquiries, New Business, Apply, Studio Address, Socials, with the same fictional values as section 4), and the hairline legal row with Privacy, Legal, and "© 2019—2026". The card's maximum width when open is about 436px, never wider than the viewport minus 32px; when closed its width is about 286px on the same constraint. Clicking the emblem area or the Contact destination again collapses the card with the same 300ms ease. The card is a frosted panel with an 8px radius and 16px internal padding; its text is 12px sans with the heading at 18px bold.

## §7 Radial project menu

Hovering or focusing the Work destination reveals a radial menu: eight small project windows arranged in a circle around the destination, each rotated to its position on the ring at 45-degree intervals starting from the top. Closed, each window is scaled to zero, fully transparent, and offset toward the centre; open, the windows move outward to a ring offset of about 140px, scale to full size, and fade in, each counter-rotated so its content stays upright. The exact open and close duration of the radial fan was not recorded; keep it in the same calm 300ms family as the rest of the interface without claiming a measured value. Each window is a small frosted card, about 136px wide, with a header row holding the fictional project name in 12px medium sans on the left and a small expand glyph on the right, and below it a 16 by 9 placeholder image box with an 8px radius and 4px of padding around it. The whole window is a single link. Hovering a window lightens its background to white and raises it above its neighbours. The eight fictional projects, in ring order, are: Orbit Robotics, Fernway, Nightjar, Fieldnotes, Harborlight, Slow Parade, Everline, and Paper Storm. Each placeholder box is labelled with its project name, for example "[Project image: Orbit Robotics]". The radial menu must also be reachable by keyboard: focusing Work reveals the ring, and tabbing moves through the eight project links in order; pressing Escape closes the ring and returns focus to Work.

## §8A Motion Table

Evidence priority for every row is: rendered observation first, then measured stylesheet values, then script literals, then general impression. Anything not observed is written as "not recorded" and must not be presented as measured.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Click Contact destination | Contact card container | Width and all four paddings expand together | 300ms | ease | Rendered observation, desktop |
| Click Contact destination | Card detail region | Detail content animates in as the card opens | 300ms | ease | Rendered observation, desktop |
| Click Contact toggle in header | Morphing panel | Clip path expands from toggle-sized rectangle to full panel | 300ms | ease | Measured stylesheet |
| Panel opens | Panel inner content | Rises 16px and fades from transparent to opaque | 300ms | ease | Measured stylesheet |
| Panel opens | Header Contact toggle label | Fades out as the panel takes over | 300ms | ease | Measured stylesheet |
| Panel opens | Panel header | Fades in | 300ms | ease | Measured stylesheet |
| Hover or focus pill | Navigation pill | Background and text colour invert, blur drops | 150ms | ease | Measured stylesheet |
| Hover closed Contact toggle | Clipped panel shape behind toggle | Background darkens to ink | 300ms | ease | Measured stylesheet |
| Hover project window | Radial project window | Background lightens to white | 300ms | ease | Measured stylesheet |
| State change | Generic panel and button surfaces | Background colour and backdrop filter cross-fade | 150ms to 300ms | ease | Measured stylesheet |
| State change | Link and label colour | Colour cross-fade | 150ms to 300ms | ease, occasionally ease-in-out | Measured stylesheet |
| Continuous | Blinking caret or status dot | Opacity steps to zero at the midpoint and back, looping | 1000ms | step-end | Measured stylesheet |
| Page load | Particle emblem | Particles gather into the emblem silhouette | not recorded | not recorded | Rendered impression only |
| Pointer moves near emblem | Particle field | Nearby particles displace and settle back | not recorded | not recorded | Rendered impression only |
| Hover or focus Work | Eight radial project windows | Fan out to a 140px ring, scale up, fade in, counter-rotate upright | not recorded | not recorded | Stylesheet geometry only |
| Click Dismiss on fallback notice | Fallback notice panel | Panel is removed | not recorded | not recorded | Rendered observation of the control only |
| Mobile menu open and close | Morphing panel | Same clip-path morph and content rise as desktop | 300ms | ease | Measured stylesheet; no separate mobile timing observed |

Two cautions belong with this table. First, the 300ms ease family dominates the interface: script literals repeat a 300ms duration many times, with a single 150ms literal matching the pill hover, so new micro-interactions should default to one of those two values. Second, the particle system and radial fan are the visual centrepieces but their timings were not recorded; implement them smoothly and slowly, and never annotate the build with invented millisecond values for them.

## Responsive

Two breakpoints govern the page. Below 768px the layout is the mobile arrangement: 56px header with home pill and Menu toggle, 24px pills, the four icon destinations in a two-by-two grid with 96px gaps, the morphing panel carrying navigation rows above the contact content, and the particle emblem at about forty percent of viewport width. At 768px and above the desktop arrangement applies: 64px header with the full pill cluster and Contact toggle, 32px pills, the icon destinations in one centred row with 72px gaps, and the emblem at about half the viewport width. Larger breakpoints at 1024, 1280, 1680, and 2560px exist in the measured stylesheet, mainly stepping display type up to 32px and 64px and widening grid columns; the single-screen composition itself does not change. The contact card and morphing panel are always capped at the viewport width minus 32px and 16px respectively, so neither can overflow a narrow screen. Hover-dependent behaviour — the radial fan and pill inversion — is gated behind a hover-capable pointer; on touch devices the Work destination is a plain link and the radial menu is not required to appear. Honest limits: the replica was verified against a 1440 by 900 desktop viewport and a 390 by 844 mobile viewport. Intermediate widths, landscape phones, and very tall or very short windows were not separately verified, so keep the composition fluid, centred, and tolerant rather than tuned to one exact size. The particle emblem must never cover the icon labels or header at any width; if space gets tight, shrink the emblem before moving the destinations.

## What does not exist

There is no scrolling content below the fold, no hero headline, no call-to-action button beyond the Contact destinations, no services list, no case-study grid on the homepage itself, no client logos, no testimonials, no statistics band, no newsletter form, no search, no language switcher, no dark-mode toggle, no cookie or consent banner, no chat widget, and no footer beyond the legal row inside the contact surfaces. The Work, Studio, and Approach destinations lead away from this page; their destination pages are outside the scope of this replica and should be placeholder links. Do not invent any of these elements to fill space — the emptiness of the stage is the design.

## Build

Build the replica as a single self-contained page with semantic landmarks: a header containing the pill navigation, a main region containing the hidden heading, the particle stage, the icon destinations, and the contact card, plus the morphing panel and radial menu as labelled navigation regions. Implement the particle emblem on a canvas with a static dotted fallback when advanced graphics are unavailable, and honour reduced-motion preferences. Use CSS custom properties for the seven palette values, the spacing scale, and the two font voices so the whole page can be retuned from one place. Keep all fictional copy exactly as specified, all imagery as labelled placeholder boxes, and all email links on the fictional `.example` addresses. Ensure every interactive element is reachable and operable by keyboard, that focus is always visible, that the morphing panel and radial menu close on Escape, and that aria-expanded state is maintained on both toggles.

## Verify

Check the finished page at 1440 by 900 and at 390 by 844. Confirm the header pills, icon destinations, and emblem never overlap; that the contact card expands and collapses in 300ms with width and padding moving together; that the morphing panel grows from the top-right corner in 300ms with its content rising 16px; that pill hover inversion completes in 150ms; that the radial menu fans eight upright project windows around Work and closes cleanly; that the fallback notice appears only when the graphics path is unavailable and dismisses without side effects; that no cookie banner, extra section, or invented content has crept in; that every email address ends in `.example`; and that with reduced motion enabled the page is calm, static, and fully usable. Finally, read every visible word on the page and confirm it matches the fictional copy in this specification, with no real brand, project, place, or person named anywhere.
