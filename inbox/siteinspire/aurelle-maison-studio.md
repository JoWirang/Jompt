---
title: Aurelle Maison Studio
sourceUrl: https://www.springstudios.com/
siteType: Agency & Studio
author: tole
tags: luxury agency, fashion campaign, beauty, production, editorial
---

# Aurelle Maison Studio

## Role

You are a senior front-end designer-developer building a single-page marketing site for a fictional international creative agency. Work in semantic HTML, modern CSS, and a small amount of vanilla JavaScript. No framework is required; if you use one, the rendered result, spacing, typography, and motion must match this specification rather than the framework's defaults. Every name, client, campaign, address, and line of copy in this document is invented for the build. Use the copy given here, or copy in the same register, and do not substitute real brands, real people, or real places.

## Goal

Build the homepage of Aurelle Maison Studio, a creative, content, production, and events agency specialising in beauty, fashion, and luxury brands. The page should feel like a gallery wall that happens to sell services: stark black and white, very large quiet type, full-bleed campaign imagery and muted looping video, and almost no decoration. A visitor should understand within one screen that this is a high-end agency, then scroll through a long sequence of campaign work, a curatorial side-platform, a short capabilities statement, and a contact footer with three studio addresses. The primary conversion is a single repeated invitation: "Get in touch."

## Rules

- Fictional content only. The agency, its clients, its campaigns, its cities, and its people are invented. Do not add real brand names, real celebrity names, real publication names, or real street addresses anywhere.
- Media is represented by clearly labelled placeholder boxes in the build environment, for example `[ Campaign film — portrait beauty close-up, muted loop ]` or `[ Campaign still — handbag on pale studio backdrop ]`. Each placeholder keeps the exact aspect ratio, crop behaviour, and caption position of the media it stands in for, so swapping in real assets later changes nothing structurally.
- No cookie banner, no consent bar, no newsletter pop-up, no chat widget, no age gate, and no loading screen. The page opens directly on the hero statement.
- No gradients as decoration, no drop shadows on cards, no rounded-corner card aesthetic, no coloured call-to-action buttons. Corners are square or near-square throughout; the measured radius on structural elements is effectively zero.
- Colour comes from the campaign imagery, not from the interface. The interface itself stays inside the measured palette in section 1.
- Type does the branding. Do not add a pictorial logo, an icon set, badges, ratings, client-logo strips, statistics counters, testimonials, or pricing. None of those exist on this page.
- Motion is restrained and slow. Nothing bounces, nothing spins, nothing parallaxes aggressively. Where a timing below says "not recorded", do not invent a duration; use an instant state change or the nearest measured neighbour and note the substitution in a code comment.
- Links that leave the page in a real deployment are written here with `.example` addresses, for example `studio@aurelle.example`. Never use a real domain for a fictional contact.

# Replica Specification

## §1 Palette and type

Measured interface palette, seven values maximum, in order of visual weight:

- Paper white `#ffffff` — page background, header background once scrolled, text on black sections.
- Ink black `#000000` — primary text, footer and menu-overlay background, button fills.
- Near-black `#080808` — deepest panel tone behind full-bleed media sections.
- Soft black `#111` — secondary headings and hairline-adjacent text where pure black would shout.
- Pale grey `#f0f0f0` — placeholder-box fill and the lightest section wash.
- Mid grey `#6e6e6e` — captions, office details, legal line, muted metadata.
- Light grey `#8f8f8f` — disabled-looking labels, tertiary metadata, placeholder-box label text.

No accent colour is used in the interface. If a hover state needs emphasis, invert black and white rather than introducing a hue. Focus outlines may use ink black at 2px with an offset; do not rely on a default blue.

Typography is a light, neutral grotesque sans-serif throughout — the character of a humanist-leaning grotesque with even stroke weight, open apertures, and no decorative terminals. There is no serif, no display face, and no monospace anywhere on the page. Hierarchy is built from size, weight contrast between light and regular, letter-spacing, and case, not from changing families.

Measured type scale to reproduce:

- Hero statement: approximately 44px on desktop, light weight, tight line-height around 1.1, sentence case, left-aligned, occupying most of the content width.
- Section and campaign headlines: approximately 36px, light to regular weight, sentence case for statements and full uppercase for client names.
- Sub-headlines and the closing invitation: approximately 32px.
- Body and navigation: 16px, regular weight, line-height around 1.5.
- Captions, discipline labels, and footer detail: 14px to 15px.
- Micro-labels and legal text: 10px to 12px, often uppercase with wide letter-spacing.

Uppercase labels (discipline, city, social, contact) are set small with generous tracking, roughly 0.08em to 0.15em. Client names in the work grid are uppercase at headline size with normal tracking. Body copy is never justified; everything is left-aligned except the centred closing invitation and a few centred campaign captions.

Layout constants: a wide content column with modest side gutters on desktop (roughly 40px to 60px), full-bleed media that breaks the gutter, very tall vertical rhythm — the desktop page measures roughly eleven thousand pixels at a 1440 by 900 viewport, and the mobile page a similar height at 390 by 844 — and hairline dividers in light grey or black at low opacity between footer blocks only. There are no boxed cards; sections separate by whitespace and by media edges.

## §2 Header and menu overlay

A slim fixed header sits at the top of the viewport. On the left, the wordmark "AURELLE" in uppercase grotesque, letterspaced, black on transparent over the hero and black on white once the page scrolls. In the centre-right on desktop, a short horizontal menu: About, Agency, Production, Events, Social Media, Journal, Spaces, Contact. The last two items may sit slightly apart as secondary destinations. At the far right, a "Menu" control with a minimal two-line hamburger glyph; on mobile the horizontal menu disappears and only the wordmark, centred, and the Menu control at the left remain.

The header background transitions its background colour over 300ms with an ease curve when the scroll state changes; this was the most consistently observed motion on the page, firing on both the header section and its inner container, on desktop and mobile alike. The header never shrinks, never hides on scroll down, and never gains a shadow.

Activating Menu opens a full-screen black overlay. Inside, oversized navigation links stack vertically on the left — About, Agency, Production, Events, Social Media, Journal, Spaces, Studios, Contact, Careers — in white light-weight type at headline size or larger. A right-hand column carries three blocks: "SOCIAL" with two text links (a photo-sharing network and a professional network, written as plain fictional labels such as "Instagram" equivalents should be replaced with generic words like "Photo Journal" and "Professional Profile" to stay fictional; simplest is to label them "Social One" and "Social Two" in the build), "CONTACT" with three email addresses (`agency@aurelle.example`, `production@aurelle.example`, `events@aurelle.example`) and two fictional phone numbers, and a "Newsletter" text link. A "Close" control sits at the top corner. The close control's border colours and its icon transform transition over 200ms with an ease curve. The overlay's own entrance animation timing is not recorded; build it as a simple opacity fade using the measured 400ms button timing as the nearest neighbour, and comment the substitution.

Menu links have no underline at rest. Hover behaviour on overlay links is not recorded; use a plain opacity reduction to 60 percent with the 200ms ease timing rather than inventing a slide or underline sweep.

## §3 Hero statement

The first screen is mostly white space and type. A two-line statement in large light grotesque, left-aligned in the content column:

"Aurelle is a creative house devoted to the exceptional"

followed, after a short gap, by a second line at the same size or one step down:

"Delivering original ideas and strategy for luxury and premium houses worldwide"

Beneath the statement, a single text link or understated button: "Get in touch", black text, no fill or a thin black outline, square corners. On hover or press, its background colour, label colour, and icon fill transition together over 400ms with an ease curve — this three-property transition was observed on the mobile build. Do not add a hero image above the statement; the first campaign media begins below the fold line of the statement block, so the opening impression is typographic. A muted autoplaying campaign film may sit directly under the statement as the first work item rather than as a separate hero background.

Entrance motion for hero text: a fade-in of 1200ms with a cubic-bezier(0.445, 0.05, 0.55, 0.95) curve, backwards fill, and a 1ms delay is defined for rich-text blocks on the page. In observation these animations were present but paused at time zero, so treat the fade as a gentle progressive enhancement: text must be fully readable if the animation never runs, and the fade must never gate content behind a loader.

## §4 Selected work sequence

The body of the page is a long, single-column sequence of approximately ten campaign entries. Each entry is a large media block — alternating muted looping video and still photography, represented by labelled placeholder boxes — followed or preceded by a caption group with three elements in a fixed order:

1. A small uppercase discipline label: CAMPAIGN, CREATIVE DIRECTION, EXPERIENTIAL, or BRAND FILM.
2. The fictional client name in large uppercase type.
3. A one-line descriptor in regular sentence case, quiet and specific.

Entries vary in width and alignment to create rhythm: some media blocks run full-bleed edge to edge, some sit inside the content column, some are portrait and offset to one side with the caption in the opposite column, and some pair two smaller media blocks side by side. Captions are usually left-aligned under the media; occasional centred captions are acceptable where the media is centred and narrower than the column. Vertical gaps between entries are large — roughly one to one-and-a-half times the caption block height — so each campaign reads as its own gallery wall.

The ten fictional entries, in order:

1. BRAND FILM — VELMARA — "By the house muse, from first light to last fitting." Full-bleed muted film placeholder, landscape.
2. CAMPAIGN — CASA LUMIÈRE — "A holiday window campaign staged as a miniature theatre." Portrait still, offset right, caption left.
3. CAMPAIGN — NOIR ATELIER — "From everyday essential to statement of style." Two stills side by side.
4. CAMPAIGN — HELENE RUE — "A house relaunch and its first digital content system." Full-bleed film placeholder.
5. CREATIVE DIRECTION — CITRON COLA — "Elevating and repositioning a sparkling icon." Centred narrower still, centred caption.
6. CAMPAIGN — BRUNA VALLE — "Debuting the new woven-leather collection." Portrait still, offset left.
7. CAMPAIGN — FIORELLA — "Through the eyes of a child for the coming season." Full-bleed film placeholder.
8. CAMPAIGN — PORTA NOVE — "A refined and evocative fashion-week presentation." Landscape still inside the column.
9. EXPERIENTIAL — CALZA VIVA — "A travelling fitting room for the coming collection." Two stills, uneven heights.
10. EXPERIENTIAL — FEDERICO LINA — "Creative direction for a capital fashion week." Full-bleed film placeholder, final entry.

Each whole entry is a link to a fictional case page; in the build, point links at `#` anchors or `.example` addresses. Hover behaviour on work entries is not recorded: do not scale, zoom, or pan the media on hover, because no such motion was measured. A plain caption colour change using the 400ms ease timing is the maximum permitted hover feedback. Video placeholders should carry a small "Play video" affordance label in a corner only if the real asset would need one; autoplay muted loops need no visible controls, and no sound toggle exists on the page.

Background-media blocks carry a very short linear web animation in observation, on the order of 10ms to 31ms, which is effectively a no-op settle rather than a designed effect. Do not reproduce it as visible motion; media simply appears.

## §5 Curatorial platform strip

After the work sequence, a distinct band introduces a side platform. A small uppercase label "DISCOVER" sits above a large title, "ODE BY AURELLE", followed by a two-sentence statement at sub-headline size: "A curatorial platform by Aurelle, bringing together distinct voices across photography, art, and culture." The band may invert to black with white type or stay white with a full-bleed image behind the type; either way it must read as a chapter break, not another campaign entry. The whole band is one link. No cards, no article list, no dates, and no author names appear here.

## §6 Capabilities statement

A short text section follows, set at headline size in the content column: "From social-first to global output at scale — discover our strategy, creative, and production capabilities." The three capability words may be individual text links. There is no icon row, no service grid, no bullet list, and no numbers. The restraint is the point: one sentence carries the entire services pitch, and the work above it is the evidence.

## §7 Closing invitation and footer

The closing block centres a large line, "Your next project starts here", at approximately 32px to 36px, with a "Get in touch" button beneath it using the same 400ms background, colour, and fill transition as the hero button. Generous white space above and below; nothing else competes with it.

The footer is a multi-column block on white, separated from the closing block by a hairline. Three studio columns, each headed by an uppercase city label in a fictional city, followed by a fictional street address, postcode, and phone number in 14px mid-grey text:

- PORT AURELIA — 14 Via delle Vetrine, 20100, Port Aurelia — +00 020 555 0140
- KINGSWAY — 71–75 Lantern Street, Covent Quarter, KW2H 9JQ, Kingsway — no phone listed
- NEW HARBOUR — 6 Lantern Lane, New Harbour, NH 10013 — +00 (212) 555 0100

A fourth column carries "SOCIAL" with two text links and a "Newsletter" link, and "CONTACT" with the three `.example` email addresses and a "Careers" link. Below, a legal row in 10px to 12px mid-grey: "Privacy Notice · Cookie Policy · Terms and Conditions · Accessibility", then a registered-office line naming the fictional company, its fictional registration number, and its share capital in a single quiet sentence. A final slim footer navigation repeats five links: About, Journal, Culture, Studios, Contacts, Careers. There is no copyright year block with a logo, no back-to-top button, and no language switcher.

## §8A Motion Table

Trust order used to build this table: rendered observation first, then measured stylesheet values, then script literals, then impression. Anything not observed is marked not recorded and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Scroll state change | Fixed header and its inner container | Background colour transition | 300ms | ease | Observed on desktop and mobile |
| Hover / press | "Get in touch" button | Background colour, label colour, and icon fill transition together | 400ms | ease | Observed on mobile |
| Hover / press | Menu close control | Border colours on four sides and icon transform | 200ms | ease | Observed on mobile |
| Page load | Rich-text statement blocks | Fade-in, backwards fill, 1ms delay; present but paused at time zero in observation, so content must not depend on it | 1200ms | cubic-bezier(0.445, 0.05, 0.55, 0.95) | Measured stylesheet and animation snapshot |
| Hover | Submenu / secondary navigation | Opacity transition | 400ms | ease | Measured stylesheet |
| Hover | Text links | Colour transition | 400ms | ease | Measured stylesheet |
| Hover | Generic interactive elements | All-property transition, two measured variants | 200ms and 500ms | ease-in-out for the 200ms variant; easing not recorded for the 500ms variant | Measured stylesheet |
| Media state change | Image / video filter | Filter transition | 800ms | ease-in | Measured stylesheet |
| Menu overlay entrance | Full-screen overlay | Fade assumed; exact effect not recorded | not recorded | not recorded | Not observed |
| Scroll into view | Campaign entries | Reveal effect not recorded; entries may simply be present | not recorded | not recorded | Not observed |
| Hover | Campaign media | No scale, zoom, or pan recorded; caption colour only | not recorded | not recorded | Not observed |
| Autoplay | Campaign films | Muted loop playback; clip length not recorded | not recorded | linear playback | Media present, timing not recorded |
| Background media settle | Full-bleed media containers | Near-instant linear settle, effectively a no-op; do not reproduce as visible motion | 10ms to 31ms | linear | Observed, excluded as artefact |

Reduced-motion handling: under a prefers-reduced-motion query, disable the fade-in and all transitions above, and pause autoplay film placeholders. This is a build requirement, not an observed behaviour, and is stated as such.

## Responsive

Two viewports were observed directly: desktop at 1440 by 900 and mobile at 390 by 844. The measured stylesheet breakpoint sits at 750px to 751px, with a secondary boundary near 1000px; tablet behaviour between those widths is breakpoint-inferred, not directly observed, and should be built by interpolating the rules below rather than by inventing a third layout.

Desktop: horizontal menu visible, wordmark left, hero statement at approximately 44px, work entries alternating full-bleed and column widths with offset portrait media, footer in four columns. Mobile: horizontal menu removed, wordmark centred, Menu control at the left, hero statement scales down proportionally (the stylesheet uses fluid scaling factors rather than fixed mobile sizes, so use a clamp between roughly 28px and 44px), every work entry becomes a single full-width column with the caption beneath the media, paired stills stack vertically, the curatorial band and capabilities statement stay single-column, and the footer columns stack in order — studios first, then social and contact, then legal. Touch targets for Menu, Close, and Get in touch must remain at least 44px tall. No horizontal scrolling at any width; full-bleed media uses viewport width without causing overflow from the scrollbar.

## What does not exist

No cookie or consent banner. No loading screen or percentage preloader. No hero background video behind the opening statement. No client logo strip. No testimonials, awards list, statistics, or counters. No pricing, packages, or rate cards. No blog grid or article cards on the homepage. No newsletter form fields — only a text link. No search box. No language or currency switcher. No chat widget, no back-to-top button, no sticky call-to-action bar. No coloured buttons, gradients, shadows, or rounded cards. No serif or display typeface. No sound on any film, and no visible video controls. No hover zoom on campaign media. If an element is not named in this specification, leave it out.

## Build

Build one HTML page with a fixed header, a full-screen menu overlay, a main element containing the hero statement, ten work entries, the curatorial band, the capabilities statement, and the closing invitation, and a footer with studio, social, contact, legal, and slim navigation blocks. Use semantic landmarks, a single h1 for the hero statement, h2 for client names and section titles, and descriptive alt text on every placeholder box that names the fictional campaign it represents. Implement the header scroll state with a small script toggling a class past a few pixels of scroll, the overlay with a button that traps focus while open and returns focus to the Menu control on close, and the fade-in as a progressive enhancement that leaves content visible without script. Keep all interface colour inside the seven measured values, all type in one light grotesque family, corners square, and media aspect ratios fixed per entry so the page does not reflow as assets load.

## Verify

Check the finished page against this list before calling it done. Header: wordmark, menu, and Menu control present; background transitions over 300ms on scroll; overlay opens, closes, traps focus, and its close control transitions over 200ms. Hero: statement readable with scripts disabled; Get in touch transitions background, label, and icon over 400ms. Work: exactly ten entries in the given order, each with discipline label, uppercase client name, one-line descriptor, and a labelled placeholder at the specified width pattern; no hover zoom anywhere. Palette: search the stylesheet and confirm no colour outside the seven measured values. Type: one grotesque family only, sizes matching the measured scale, uppercase labels tracked. Footer: three fictional studios, three `.example` emails, legal row, slim navigation, and no real names, addresses, or domains anywhere outside the source reference in the document header. Responsive: 1440 by 900 and 390 by 844 both render without horizontal scroll, the menu collapses below the 750px boundary, and footer columns stack on mobile. Motion: every duration in the code appears in the motion table, and every "not recorded" row is either instant or carries a comment naming the measured neighbour it borrows.
