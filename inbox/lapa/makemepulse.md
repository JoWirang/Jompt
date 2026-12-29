---
title: Lumenfield Studio — Global Creative Studio
sourceUrl: https://www.makemepulse.com
siteType: Agency & Studio
author: tole
tags: agency, portfolio, immersive, editorial, games
---

# Lumenfield Studio — Global Creative Studio

## Role

You are a senior front-end engineer and interaction designer rebuilding a single-page agency homepage as a faithful structural and visual replica. The fictional studio in this build is called Lumenfield. All copy, project names, people, addresses and contact details below are invented placeholders that preserve the layout, hierarchy, rhythm and behaviour of the reference homepage without reproducing its real brand, clients or text. Work in plain semantic HTML, modern CSS and a small amount of vanilla JavaScript unless the host project already provides a framework; if a framework is present, keep the same component boundaries (header, hero, case grid, showreel, games band, manifesto, team statement, news, newsletter, footer) and do not add routing, a CMS or a backend.

## Goal

Produce one long, calm, editorial homepage for a global creative studio that sells taste plus engineering. The page must feel almost monochrome and gallery-like: near-black ink on warm off-white, very large light-weight display type, generous white space, full-bleed media placeholders, three oversized case-study cards, a dark showreel moment, a playful games band, a manifesto in large sentences, three news rows, a newsletter capture, and a dense practical footer with offices and regional business contacts. A visitor should understand within the first viewport that this is a creative studio, within the first scroll that it ships polished digital products, and by the end how to contact the right regional team. The replica succeeds when the proportions, type scale, section order and motion character match the specification below at desktop and mobile widths, not when extra features are added.

## Rules

- Fictionalise everything: use only the invented studio name, project titles, dates, addresses and email addresses given in this prompt. Email addresses and outbound links must use the `.example` suffix only, for example `hello@lumenfield.example`. Never use a real company name, a real client name or a real domain anywhere in the build.
- Media is represented by labelled placeholder boxes only. Each placeholder is a flat panel with a centred caption naming what belongs there (for example "Placeholder — hero film still, wide crop") and, where helpful, a subtle diagonal or dotted texture so it reads as intentional. Do not hotlink stock photography, do not embed third-party video, and do not leave broken image icons.
- No cookie banner, consent bar, privacy pop-up or newsletter modal is to be built, even as decoration. The only form on the page is the inline newsletter field described below, and it must not actually submit anywhere.
- Colour discipline: use only the seven measured hex values listed in §1 for solid fills and text. Tints must be produced with opacity of those colours, not with new hex values. The coral-red and violet accents are rare highlights, never backgrounds for whole sections except where explicitly stated.
- Type discipline: no proprietary font names in code or comments. Describe and select fonts by character only — a light contemporary display sans for headlines and a clean humanist sans for body and labels — using system stacks or a freely licensed equivalent already available in the project.
- Motion discipline: implement only the motions listed in §8A with the stated durations and easings. Anything marked "not recorded" must be built as an instant state change or a static layout; do not invent a duration, a parallax factor or a scroll-jacking effect to fill the gap.
- Accessibility: one `h1`, logical heading order, visible focus rings, a skip-to-content link as the first focusable element, `aria-expanded` on the menu button, labelled form fields, alt-style captions on placeholders via `role="img"` and `aria-label`, and full respect for `prefers-reduced-motion` by disabling non-essential animation.
- Responsive behaviour is part of the design, not an afterthought: the layout must remain composed at 1440×900 and at 390×844 with no horizontal scrolling, no overlapping text and no clipped headlines at either size.

# Replica Specification

## §1 Palette and type

Measured palette (seven distinct values maximum; everything else is opacity of these):

- Near-black ink `#0f0f0f` — primary text, dark section backgrounds, footer ground.
- Warm off-white `#f2f2f2` — page background and light card surfaces.
- Pure white `#ffffff` — text on dark grounds, raised panels, form field ground.
- Mid grey `#bcbec0` — secondary text on dark grounds, hairlines, muted captions.
- Slate grey `#5b5b5b` — secondary text on light grounds, metadata, office labels.
- Coral red `#ea6161` — tiny accent only: a dot, an underline sweep, a status marker. Never body text.
- Soft violet `#896fff` — tiny accent only, paired with the games band and focus highlights.

The overall impression is black-and-white editorial with colour arriving almost entirely from the media placeholders. Sections alternate between off-white ground with near-black text and near-black ground with white text; the switch itself is the main visual event. Hairline dividers are one pixel, using mid grey at reduced opacity on light grounds and white at reduced opacity on dark grounds. Corner radii are restrained: pill shapes (fully rounded) for buttons and tags, roughly 16px radius on large media cards, roughly 12px on smaller cards, and square corners on full-bleed bands.

Type system, described by character:

- Display face: a light-weight (300–400) contemporary sans with slightly condensed proportions, clean terminals and tight letter-spacing at large sizes. It carries the hero headline, section statements and case titles. Line-height is tight, around 0.95–1.05, so stacked lines feel like a poster.
- Text face: a clean humanist sans at regular weight for paragraphs, navigation and footer text, line-height around 1.5.
- Label style: the text face in uppercase, letter-spaced, at about 11px, used for eyebrows, dates, categories and footer headings. A second small size around 15px serves card metadata and button labels; body copy sits around 18px on desktop.
- Scale anchors measured from the reference: display sizes step through roughly 44px, 56px, 76px, 88px and up to about 140px for the largest hero line on wide screens; section statements sit near 44–60px; card titles near 28–36px. Use fluid `clamp()` sizing between the mobile and desktop anchors rather than fixed jumps, keeping the largest line able to span most of the viewport width without wrapping awkwardly.

Layout grid: a wide container with side padding of about 24px on mobile growing to about 48–64px on desktop. Content is mostly single-column editorial flow with two- and three-column arrangements inside the case grid, news list and footer. Vertical rhythm is spacious: sections breathe with padding in the 96–160px range on desktop and 64–96px on mobile.

## Header and menu overlay

A slim fixed header sits over the page. On the left, the wordmark "Lumenfield" in the display face at about 20px, lowercase, with a small coral dot after it. On the right, a pill-shaped "Menu" button with a two-line hamburger glyph; on wide screens a short row of text links (Home, Case studies, What we do, Who we are, News, Contact) may sit beside it, but the menu button remains the primary control. The header ground is transparent over the hero and gains an off-white background with a hairline bottom border once the page scrolls. Activating Menu opens a full-viewport near-black overlay: large display-face navigation links stacked vertically (Home, Case studies, What we do, Who we are, News, Contact), each row separated by a hairline, with a "Follow us" label and four social text links (LinkedIn, Instagram, X, Behance — all pointing to `https://social.example/...` placeholder addresses) anchored near the bottom, plus a clear "Close" control. The overlay traps focus while open, closes on Escape, and returns focus to the Menu button. A visually hidden skip-to-content link precedes the header in the tab order and becomes visible on focus.

## Hero

The hero occupies at least the full first viewport on the off-white ground. A small uppercase eyebrow reads "Global creative studio". Below it, the `h1` is the same phrase set huge in the display face across two lines — "global" then "creative studio" — lowercase, light weight, tight leading, spanning most of the container width. Under the headline, two short statement lines in display type at a smaller size: "We turn aesthetics into experiences." and "Tech that's light as air." A wide media placeholder (roughly 16:9, 16px radius) sits beneath or behind the lower part of the hero, captioned "Placeholder — hero film, studio showreel still". The composition is left-aligned and poster-like; nothing is centred except placeholder captions. No call-to-action button competes with the headline; the scroll itself is the invitation, optionally marked by a small downward arrow or a thin vertical line at the hero's bottom edge.

## Selected case studies

Directly after the hero, three oversized case-study cards stack with generous gaps. Each card is a large media placeholder (roughly 4:3 on desktop, taller crop on mobile) with a 16px radius, followed by a title row: the project title in display type at 28–36px on the left and a small uppercase category label on the right. The three fictional projects are:

1. "Aurelia Maison — Human-centred AI shopping" with the supporting line "Intent-led experience, in partnership with Northbeam Labs" and category "E-commerce".
2. "Hotel Verano Careers Website" with the supporting line "A careers website for a hospitality group" and category "Careers".
3. "Burger Barn Potato Fall" with the supporting line "A tasty drop into loyalty gaming — from loyalty programme to entertainment platform" and category "Loyalty game".

Each whole card is one link (to a `.example` placeholder address) with a clear hover state described in §8A. After the third card, a centred pill button reads "See all our projects". The section has no decorative background; the cards and their captions carry it.

## Showreel band

A full-bleed near-black band follows. Its heading is the single word "Showreel" in large white display type, with a wide 16:9 placeholder panel beneath it captioned "Placeholder — showreel film, press play". A circular play button (white ring, triangle glyph) is centred on the panel. Pressing play does not load external media; it toggles the caption to "Placeholder — showreel playing state" and swaps the triangle for a pause glyph, demonstrating the state change only. A small caption row under the panel may carry a duration-like label such as "01:24" and the words "Studio showreel" in mid grey.

## Games band

Next, a playful band introducing a sister games label. Heading in display type: "We also do games." Supporting copy in two short lines: "Gaming is the future of experience. We make games with heart. We make games that deliver." A pill link reads "Discover Lumenplay" pointing to `https://play.lumenfield.example`. The band's media is a wide placeholder with a subtly different treatment — a dotted or pixel-grid texture and a soft violet accent dot or underline — captioned "Placeholder — games key art collage". Keep the playfulness typographic and textural; do not add cartoon illustration, emoji or bright gradient backgrounds.

## Immersive statement and what we do

A large statement section on the off-white ground: "We bring standout immersive experiences to everyone, everywhere." set in display type at 44–60px across several lines, followed by a text link with an arrow, "More on what we do". This is a breathing moment — mostly type and white space — so resist adding cards or icons here.

## Manifesto

Three short paragraphs in a narrower measure (about 60 characters) at body-large size, or set as stacked display lines if the viewport allows:

"Well-made. Well-designed. Packaged in a way people will actually use. And not just use, share."

"We believe in aesthetics — creative that stops you in your tracks."

"We believe in light-as-air tech, as seamless as real life."

A text link with arrow follows: "Discover who we are". Emphasis is achieved by size and spacing only; no highlighted words, no coloured spans beyond the permitted accent dot if needed.

## Team statement

A two-part block: a display heading "We really like our team" and a paragraph explaining that the work is not art for art's sake or tech because it is trendy, but about redefining the interactive space, and that a talented, agile team with a fresh, insightful approach is how a studio gets noticed and rises above the noise. A wide placeholder captioned "Placeholder — team photograph, candid studio scene" may sit beside or below the text. Keep faces out of it; the caption alone represents the photograph.

## News

A "News" heading in display type, then three article rows. Each row shows a short date label in uppercase small type (for example "Dec 18"), the article title in display type at about 28px, and an arrow glyph at the right edge; rows are separated by hairlines and each row is a single link to a `.example` address. Fictional entries:

- "Dec 18 — Rewind 2026. A year according to Lumenfield."
- "Nov 16 — Make your next launch playable: custom in-feed games by Lumenplay."
- "Oct 26 — A new careers website for Hotel Verano."

Below the rows, a pill button or text link reads "Browse all articles".

## Newsletter

A compact capture block, repeated in spirit in the footer: heading "Give an email, get the newsletter." in display type, an email input with the visible label "Email address", and a pill submit button. The form is demonstrative: on submit, prevent navigation and show an inline confirmation line such as "Thanks — this demo form does not send anything." Validate only that the field is non-empty and contains an `@`; show a gentle inline error otherwise. The input ground is white with a hairline border and pill radius; focus state uses the violet accent ring.

## Footer

The footer is a dense, practical near-black block with white and mid-grey text, organised in columns on desktop and stacked on mobile:

- Offices column: "Paris — 12 Rue des Lilas, 75011 Paris" and "London — 4 Foundry Lane, London SE1 7EU" as fictional addresses, each under an uppercase "Offices" label.
- Business column: regional contacts as labelled email links, all `.example`: France `france@lumenfield.example`, United Kingdom `uk@lumenfield.example`, United States East Coast `eastcoast@lumenfield.example`, United States Mid West `midwest@lumenfield.example`, United States West Coast `westcoast@lumenfield.example`.
- Say hi column: "Apply now — `jobs@lumenfield.example`", "Contact — `contact@lumenfield.example`", and a "Contact form" link described as "Reach out using our contact form".
- Follow us column: LinkedIn, Instagram, X and Behance text links to `https://social.example/...` addresses.
- A repeated newsletter mini-form with the same heading and behaviour as the newsletter section, so the footer is self-contained.
- A bottom row with the wordmark "Lumenfield" plus coral dot, the line "Global creative studio", and small legal placeholder links (Privacy, Terms) pointing to `.example` addresses.

Footer headings are uppercase 11px labels in mid grey; links are white and underline or shift colour on hover per §8A. Nothing in the footer is centred; it reads like a well-set directory page.

## §8A Motion Table

Evidence priority used for this table: rendered capture observations first, then measured stylesheet values, then script literals, then live impression. Durations below are only those actually measured; everything else is explicitly "not recorded" and must not be invented during the build.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Page load | Hero headline lines | Fade/slide intro reveal | not recorded | not recorded | not recorded |
| 2 | Hover | Case-study card media | Media scales slightly inside its rounded frame | 667ms | cubic-bezier(.4,.8,.74,1) | measured stylesheet transition on transform |
| 3 | Hover / focus | Header navigation links | Colour shift (hover also reduces opacity toward one half) | 150ms | not recorded | rendered capture transition on colour |
| 3b | Hover / focus | Header bar and menu button | Colour shift | 166ms | linear | rendered capture + measured stylesheet |
| 4 | Hover / focus | Icon glyphs (arrows, social marks) | Fill colour shift | 166ms | linear | measured stylesheet transition on fill |
| 5 | State change | Overlay / panel opacity | Fade in or out | 500ms | cubic-bezier(.66,0,.34,1) | measured stylesheet transition on opacity |
| 6 | State change | Menu overlay clip reveal | Clip-path wipe | 1000ms | cubic-bezier(.66,0,.34,1) | measured stylesheet transition on clip-path |
| 7 | State change | Large panel transform | Slide/settle transform | 667ms | cubic-bezier(.66,0,.34,1) | measured stylesheet transition on transform |
| 8 | Media load / scroll into view | Case and hero media | Opacity fade-in from near-transparent to full | 800ms | cubic-bezier(.26,1,.48,1) | rendered capture + measured stylesheet |
| 9 | Scroll into view | Secondary content | Opacity reveal | 333ms | cubic-bezier(.26,1,.48,1) | measured stylesheet transition on opacity |
| 10 | Hover | Buttons / pills | Transform and opacity feedback | 150ms | cubic-bezier(.4,0,.2,1) | measured stylesheet transition |
| 11 | Interaction | Small controls | Transform/opacity micro-feedback | 300ms | not recorded | measured stylesheet transition (no easing declared) |
| 12 | Scroll | Page scrolling itself | Smoothed scrolling behaviour | not recorded | not recorded | script presence only; parameters not recorded |
| 13 | Ambient | Loading spinner (build artefact only) | Rotating/translating spinner loop | 666ms / 333ms alternating | cubic-bezier(.76,0,.24,1) / cubic-bezier(.48,.04,.52,.96) | measured stylesheet keyframes — do not build a visible loader from this |
| 14 | Hover | News rows | Arrow shift / row highlight | not recorded | not recorded | not recorded |
| 15 | Click | Showreel play toggle | Icon swap play/pause | not recorded | not recorded | not recorded — build as instant state change |

Rendered-capture confirmation: image placeholders fade in at 800ms as media loads; header navigation link colour transitions render at 150ms; header/burger colour and icon fill transitions render at 166ms; a 667ms transform transition and a 1000ms clip-path transition render on mobile; a 150ms transform transition renders on the newsletter label. Repeated firings of the same transition during scrolling are one behaviour, not separate effects.

Implementation notes: use CSS transitions for rows 2–11 exactly as specified; use an IntersectionObserver only to add the revealed class for rows 8–9, with content visible by default if JavaScript is absent. Do not add parallax, marquee, cursor-following or scroll-jacking effects; none are specified. Under `prefers-reduced-motion: reduce`, remove transitions and reveal content immediately.

## Responsive

Desktop (around 1440×900): side padding 48–64px; hero headline approaches its largest scale and spans most of the width; case cards are full container width with title and category on one row; showreel and games placeholders are wide 16:9 panels; manifesto measure stays narrow against the wide container; news rows show date, title and arrow on one line; footer columns sit side by side (offices, business, say hi, follow us, newsletter) above the bottom wordmark row. Breakpoints measured in the reference cluster around 640px, 768px, 1024px, 1280px and 1600px; the decisive layout change is at 1024px, below which multi-column arrangements collapse.

Mobile (around 390×844): side padding about 24px; hero headline scales down fluidly but remains the dominant element, still two stacked lines; statement lines wrap naturally; case cards keep their order with title above category label; media placeholders use a taller crop (about 4:5 or 1:1) so they remain substantial; showreel play button stays centred and touch-sized (at least 48px); news rows stack date above title with the arrow retained; newsletter input and button stack full-width; footer columns stack in the order offices, business, say hi, follow us, newsletter, bottom row. Tap targets are at least 44px tall. No horizontal scrolling at any width, and no text may overlap media captions.

## What does not exist

- No cookie banner, consent bar, privacy pop-up or age gate of any kind.
- No real brand, client, project, person, address or email from the reference; only the fictional Lumenfield material above.
- No actual photography, video files, embedded players or third-party embeds; labelled placeholder boxes only.
- No e-commerce, cart, pricing, checkout or account system.
- No blog article pages, case-study detail pages or routing; every link is a placeholder `.example` address or an in-page anchor.
- No search, filtering, sorting or pagination controls.
- No chat widget, pop-up modal (other than the menu overlay), toast system or exit-intent anything.
- No parallax, marquee, custom cursor, WebGL scene or scroll-jacking; if it is not in §8A, it does not move.
- No dark-mode toggle; the light/dark alternation is fixed by section.
- No analytics, tracking pixels or external scripts.

## Build

Build a single page with semantic landmarks: skip link, `header` with wordmark and menu button, `nav` inside the overlay, `main` containing hero, case studies, showreel, games band, immersive statement, manifesto, team statement, news and newsletter as `section` elements with labelled headings, and `footer` with the directory columns. Define the seven palette values as CSS custom properties and reference them everywhere; produce tints with `color-mix` or opacity of those variables only. Set fluid type with `clamp()` between the mobile and desktop anchors in §1. Placeholder media is a `div` with `role="img"`, an `aria-label`, a visible centred caption, and a subtle texture via repeating-linear-gradient using palette colours at low opacity. JavaScript is limited to: menu overlay open/close with focus trap and Escape handling, header background on scroll, IntersectionObserver reveal classes, showreel play/pause caption toggle, and newsletter inline validation/confirmation. Everything must remain readable and navigable with JavaScript disabled, with the menu links also present in the footer as a fallback. Keep the total build self-contained: no external fonts, images, scripts or stylesheets.

## Verify

- Open at 1440×900 and 390×844: hero headline dominates the first viewport at both sizes, no horizontal scrollbar, no overlap, no clipped descenders.
- Section order matches this prompt exactly: header, hero, three case cards, see-all button, showreel, games band, immersive statement, manifesto, team, news, newsletter, footer.
- Search the built files: the only occurrences of the reference domain are none at all in visible copy; every email and outbound link ends in `.example`; no real client or studio names appear; hex values used are only the seven in §1; no proprietary font names appear.
- Keyboard pass: skip link appears on focus, menu opens and traps focus, Escape closes and refocuses the Menu button, all links and the form are reachable with visible focus.
- Motion pass: hover a case card (667ms media scale), hover navigation links (150ms colour, header controls 166ms), open the menu (clip/opacity per §8A), scroll sections into view (800ms/333ms fades); confirm nothing else animates and reduced-motion disables transitions.
- Form pass: empty and malformed emails show inline errors; a valid-looking `.example` address shows the demo confirmation without navigation.
- Placeholder pass: every media area is a labelled box with a caption; there are no broken-image icons, no external requests and no consent banner anywhere on the page.
