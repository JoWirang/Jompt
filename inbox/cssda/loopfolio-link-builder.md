---
title: Loopfolio
sourceUrl: https://yee.site
siteType: SaaS
author: tole
tags: link-in-bio, website-builder, saas, creator-tools, landing-page
---

# Loopfolio — a link-in-bio page that grows into a real website

## Role

You are a front-end builder recreating a single, polished marketing homepage for a fictional creator website builder. Build one self-contained page that a visitor can scroll from a playful hero demo through pricing, a community showcase, a founder note, templates, questions, and a closing call to action. Every name, person, product, place, price, and sentence in the visible copy is invented for this replica; do not reuse any real brand wording.

## Goal

Convince a creator that one short address can hold links, a shop, bookings, posts, and extra pages without code. The page should feel light, friendly, and product-led: a clean white canvas, soft grey cards, one saturated blue accent, pill controls, very rounded phone-shaped previews, and a live-feeling assistant demo in the hero. A visitor should understand the offer in the first screen, see proof in the showcase, compare two plans without friction, and reach the final call to action with no dead ends.

## Rules

- One homepage only. Navigation items may point to in-page anchors or to placeholder addresses on a `.example` domain; never link to a real service.
- Media are labelled placeholder boxes with a short caption inside, never hotlinked images and never empty grey voids. Phone previews are built from labelled placeholder blocks, bars, and dots so the layout reads without photography.
- No consent or cookie banner, no pop-up gate, no autoplay sound, and no manufactured counters.
- Motion is purposeful and measured below. Anything not listed in the motion table is static or not recorded; do not invent extra timings.
- Respect reduced-motion preferences: reveal, marquee, orbit, caret, and dot animations stop, and content remains fully visible.
- Keep all copy fictional, including plan names, prices, storage amounts, community members, and the founder.
- Buttons that would start sign-up, checkout, or an assistant session are inert demo controls with a clear pressed or selected state; they must not collect personal data.

# Replica Specification

## §1 Palette and type

Measured neutrals carry the whole page. Page background is white `#fff`; the main soft surface for cards, pricing panels, question rows, and preview shells is `#f7f7f7`; the hover surface is one step darker at `#ececec`. Primary text is near-black, represented by the measured dark values `#0a0a0c` for the deepest ink and `#1c1c1e` for large dark panels and strong headings. Secondary text and hairline detail use the measured mid grey `#a2a2a3`, with `#3b3b3d` reserved for small dark-on-light labels that need more weight than the muted grey. That is the complete hex set for this build: `#fff`, `#f7f7f7`, `#ececec`, `#0a0a0c`, `#1c1c1e`, `#a2a2a3`, and `#3b3b3d`. The single saturated accent is a vivid royal blue used for the primary call to action, selected states, check marks, focus rings, and the assistant highlight; it is described by character rather than given a hex here, so pick one consistent royal blue and use it sparingly. Soft pastel washes — pale yellow, coral, orange, lavender, mint, and sky — appear only inside the fictional phone previews and template thumbnails, as flat labelled blocks, never as page background.

Type is a neutral, geometric-humanist sans throughout, with tight tracking on large headings and comfortable line height on body copy. A high-contrast serif italic may appear only as a small accent word inside a preview or template card, never for interface text. Measured sizes: hero display clamps roughly from 36px to 64px, section headings clamp roughly from 30px to 44px, card and question titles sit near 20–24px, body copy is 16–17px, small interface text is 14px, and micro labels are 12px. Weights run from regular body text through medium controls to semibold headings; avoid ultra-bold display weight. Corner radius is generous: 16px is the base card radius, 20–24px for larger panels, 44px for phone-shaped preview shells, and fully pill-shaped (9999px) for chips, toggles, and primary buttons. Shadows are soft and low, mostly a faint lift under previews on hover rather than hard borders; hairlines separate list rows.

Layout rhythm: a centred column with wide side padding on desktop, sections separated by large vertical breathing room, headings left-aligned or centred consistently within each section, and cards arranged in two- or three-column grids that collapse cleanly. The overall impression is a calm product page with playful product artefacts, not a dense dashboard.

## Header navigation

A slim top bar holds a simple wordmark on the left — a rounded square mark plus the fictional name in semibold — followed by three quiet text links for features, pricing, and templates, and two actions on the right: a plain sign-in link and a pill-shaped dark or blue sign-up button. The bar stays visually light against the white canvas, with no heavy border; if it sticks, it gains only a translucent white backing. On narrow screens the text links collapse behind a single menu button; the menu opens as a small rounded panel that pops in (see the motion table) and closes without navigating. Keep tap targets at least 44px tall on touch layouts.

## Hero with assistant demo

The hero opens with a large two-line headline in the spirit of "Your link in bio, but a real website", rewritten in fictional wording, followed by a short paragraph explaining that an assistant drafts the words, chooses a look, and builds the page, after which the owner can add a shop, bookings, a blog, and more pages. Below sits an address field styled as a pill: a short fictional handle, a dot, and the fictional domain on a `.example` address, with the primary pill button beside or inside it reading as a free-start action. A micro line under the field reassures the visitor: free to start, no card required, live in seconds — all in invented wording.

Under or beside the copy is the interactive-feeling demo. A row of selectable profession chips — for example a guesthouse host, a trainer, a yoga teacher, a designer, an app maker, a chef, a photographer, an illustrator, a video creator, a musician, and an author — lets the visitor switch the preview. Selecting a chip updates a phone-shaped preview (44px radius, tall portrait ratio) containing a labelled portrait placeholder, a name bar, three link rows, and a small shop or booking block, plus an assistant panel asking where the visitor would like to start, with a blinking caret and three bouncing typing dots. The demo is a front-end state change only; no text is sent anywhere. Chips are pills on the soft surface, the selected chip takes the blue accent or near-black fill with white text, and the preview content enters with the short rise described in the motion table. On desktop the copy and demo share the first screen without crowding; on mobile they stack, copy first, chips wrapping into two or three rows, preview centred below.

## Pricing

A section heading in the spirit of "Simple pricing. Start free." introduces a monthly/yearly pill toggle, with a small saving badge on the yearly side. Two plan cards sit side by side on desktop: a free plan at a fictional zero price and a paid plan at a fictional single-digit monthly price, each with a one-line audience description, a price line, a billing note, a checklist of roughly ten features with blue check marks, and a full-width pill button. The paid card is visually emphasised — a script-style plan badge or a blue outline — without becoming dark or heavy. Feature lists cover the same fictional territory in invented numbers: number of live sites, drafts, custom domain, shop, bookings, pages and posts, form submissions, analytics, branding removal, media storage, and assistant credits. A small print line under the cards mentions secure checkout, currency, and taxes in generic fictional terms, and a quiet link offers a full feature comparison. Toggling monthly/yearly swaps the paid price and billing note in place; the toggle thumb slides and the price cross-fades, with no page reload. On mobile the cards stack, free first, and the toggle stays centred above them.

## Community showcase

A heading in the spirit of "Made here. Made their own." introduces a grid of community site cards. Each card is a tall phone-shaped preview shell with 44px radius containing labelled placeholder blocks that suggest a photograph, headline bars, and link rows in a distinct pastel or neutral arrangement, followed by a fictional member name and a short trade label such as photography, design, digital products, writing, automotive, interface design, or simulation racing. Eight cards fill the grid on desktop, two or three across depending on width, each linking to a placeholder `.example` address. Hovering a card lifts its shell by a few pixels with a soft shadow and a slightly stronger hairline, as measured in the motion table; focus shows a blue outline offset from the shell. On mobile the grid becomes one or two columns and the hover lift is disabled, since there is no hover.

## Founder note

A two-column section pairs a labelled portrait placeholder in a rounded frame with a first-person note from a fictional indie maker who built the tool for their own page first, describing the frustration of links in one tool, a shop in another, and bookings in a third, and the wish for one place that feels like a real website yet edits as quickly as a link page. The note ends with a fictional name, a founder title, and a quiet link to their example page. Keep the tone plain and personal, the column measure narrow, and the portrait placeholder clearly labelled. On mobile the portrait sits above the text at a modest size.

## Templates invitation

A heading in the spirit of "Find your starting point." with a supporting line about a template for every kind of creator leads into a row or shallow grid of template thumbnail placeholders. Each thumbnail is a rounded rectangle with a distinct flat arrangement — serif headline bars, bold display bars, minimal link rows, a gallery grid, a shop grid — labelled with a fictional template name. A single pill button invites browsing all templates at a placeholder address. Thumbnails enter with the same short rise as the hero demo when scrolled into view. Keep this section brief; it is an invitation, not a catalogue.

## Questions and answers

A heading in the spirit of "Questions, answered." tops a stack of about ten expandable rows on the soft surface, each with a 20–24px question title and a chevron or plus indicator. Questions cover, in fictional wording: what the product is, what can go on a page, whether coding is needed, whether starting is free, what the paid plan costs, custom domains, what happens if a subscription stops, media storage amounts, collecting emails and bookings, and viewing performance. Answers are two to four sentences of invented copy in muted body text, with generous padding. Only the interaction matters: expanding a row animates its height open and rotating the indicator, collapsing reverses it, and rows operate independently unless the builder chooses an accordion pattern, in which case opening one closes the previous with the same timing. Keyboard focus is visible on every row header, and the expanded state is announced correctly.

## Closing call to action and footer

A final centred section repeats the promise in two short lines — your site, your way — with one supporting sentence and the same free-start pill button, on white or on the soft surface. The footer below is organised in quiet columns of small links: product links (pricing, templates, docs, updates, contact, blog), feature links (shop, bookings, forms, posts), comparison links phrased generically, and audience links for musicians, photographers, coaches, designers, artists, podcasters, small businesses, video creators, creators, real-estate agents, and agencies — every link pointing to a placeholder `.example` address. A bottom row carries a fictional copyright line, privacy and terms links, and a made-with note. A large, very light wordmark may sit at the very bottom as a decorative watermark, entering with a gentle fade; it must never reduce the legibility of footer links. No consent controls appear anywhere in the footer.

## §8A Motion Table

Evidence order used here: rendered capture first, then measured stylesheet values, then script literals, then live impression. Consent, loader, preloader, spinner, skeleton, progress, and zero-duration artefacts are excluded from genuine motion counts and are not to be built. Rendered capture confirmed the 320ms demo enter, 700ms typing dots with 0/150/300ms stagger, 900ms caret, a 600ms page fade, and 150ms colour, opacity, outline, and shadow transitions on controls; the scroll-reveal and hover-lift values below are measured stylesheet values that the capture window did not separately trigger.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load / scroll into view | Section blocks and cards (reveal) | Opacity 0 to 1, rise 22px to rest | 680ms | cubic-bezier(.22, 1, .36, 1) |
| Hero chip selection | Preview and assistant content | Opacity 0 to 1, rise 8px to rest | 320ms | ease-out |
| Assistant idle | Typing dots (three, staggered 0ms / 150ms / 300ms delay) | Opacity .4 to 1, lift 4px, alternating loop | 700ms | ease-in-out |
| Assistant idle | Text caret | Blink, opacity to 0 at midpoint, loop | 900ms | step-end |
| Menu open | Mobile menu panel | Opacity 0 to 1, drop 6px, scale .97 to 1 | 180ms | cubic-bezier(.16, 1, .3, 1) |
| Hover / focus | Community preview shell | Lift 4px, soft shadow, stronger hairline | 200ms | ease (default) |
| Hover / focus | Pill buttons, chips, and fields | Background, colour, opacity, outline, and shadow change | 150ms | ease (default) |
| Pricing toggle | Toggle thumb and price text | Thumb slides; price cross-fades | not recorded | not recorded |
| Question expand / collapse | Answer region height | Height 0 to content height and back | 200–300ms | ease-out |
| Scroll into view | Template thumbnails | Opacity 0 to 1, rise 8px to rest | 320ms | ease-out |
| Page transition | Whole page fade | Opacity 0 to 1 | 600ms | ease (default) |
| Decorative preview scenes | Marquee track / orbit cards inside previews | Continuous linear loop | not recorded | linear |

Notes on honesty: the 680ms reveal, 320ms demo enter, 700ms dots, 900ms caret, 180ms menu pop, and 200ms preview hover are measured stylesheet values. The marquee and orbit loops exist as measured keyframes with variable duration, so their period is not recorded and must not be assigned an invented number; if used inside a preview, choose a slow period and label it as a builder choice in code comments, not as a measured fact. Skeleton pulse, spinner, and caret-blink utility animations present in the stylesheet are loading artefacts and are excluded. Reveal delays are per-element and mostly 0ms, with an occasional 120ms stagger; keep stagger at or below that.

## Responsive

Measured breakpoints cluster at 640px, 768px, 1024px, 1280px, and 1536px, with an additional small adjustment near 380px and a distinct treatment at or below 639px. At desktop widths the hero, pricing, founder, and showcase use multi-column grids and the full navigation is visible. Below roughly 1024px grids narrow to two columns and hero copy and demo begin to stack. Below 640px everything is single column: navigation collapses to a menu button, chips wrap, pricing cards stack, showcase cards go one or two across with the phone shell keeping its 44px radius, question titles step down to about 20px, and footer columns wrap into two or one. The phone preview keeps its tall portrait ratio at every width and never overflows the viewport. Honest limits: exact intermediate column counts between 768px and 1024px, the precise sticky-header behaviour, and tablet-specific spacing were not separately verified; choose sensible values in that range and do not claim they were measured. Touch layouts must not depend on hover for any essential action.

## What does not exist

There is no consent or cookie banner, no newsletter pop-up, no chat widget, no video hero, no autoplaying media, no dark-mode toggle on this homepage, no search box, no login form fields on the page itself, no real checkout, no real assistant conversation, and no user-generated content beyond the fictional showcase names. There are no charts, no testimonial carousel, no logo wall of real companies, and no countdown or scarcity timer. Anything resembling those in a build is an addition, not a replica.

## Build

Build a single static homepage with semantic landmarks: header, main with one section per block above, and footer. Use the seven measured hex values as design tokens plus one royal-blue accent token and pastel placeholder tokens used only inside previews. Implement the hero chip switcher, pricing toggle, mobile menu, and question expanders as small front-end state changes with correct pressed, selected, and expanded attributes. Implement reveal-on-scroll with an intersection observer that adds the 680ms rise once per element and immediately shows content when reduced motion is preferred or scripting is unavailable. Placeholder media are labelled boxes with captions, built from divs and bars, with aspect ratios matching the phone shells and template thumbnails. All links go to in-page anchors or `.example` placeholder addresses. Keep the page free of external assets so it renders identically offline.

## Verify

Check that the first screen shows the headline, address pill, free-start button, chips, and phone preview without overlap at a wide desktop size and at a narrow phone size. Switch every hero chip and confirm the preview and assistant panel update with the 320ms rise and the selected chip is clearly marked. Toggle pricing both ways and confirm price, billing note, and thumb position agree. Hover and keyboard-focus a showcase card and confirm the 4px lift and visible focus outline. Open and close the mobile menu and each question row, confirming the 180ms pop and the height animation, and that focus remains visible throughout. Scroll the full page and confirm each section reveals once with the 680ms rise and nothing stays invisible. Enable reduced motion and confirm reveals, dots, caret, and any marquee or orbit loop stop while all content remains readable. Finally, search the built page for any real brand names, real domains other than placeholder `.example` addresses, unlabelled media, and any consent banner; there must be none.
