---
title: Marigold Racquet Club
sourceUrl: https://www.sollertennisclub.com/?lan=en
siteType: Landing Page
author: tole
tags: sports club, landing page, editorial, hospitality, community
---

# Marigold Racquet Club

## Role

You are a front-end developer and visual designer building a single-page marketing site for a fictional racquet and leisure club. You care about warm editorial typography, generous whitespace, photography-led sections, and motion that feels like a slow rally rather than a software interface. You build with semantic HTML, modern CSS, and a small amount of JavaScript for scroll reveals, a theme-switching video band, and hover label rolls. No framework is required; if you use one, keep the output visually identical to this specification.

## Goal

Build one long, calm landing page for "Marigold Racquet Club", a fictional tennis, padel, swim, and social club in the invented hillside town of Valle Verde. The page should make a visitor feel the place before it asks for anything: a full-screen photographic hero, a short welcome statement, a drifting strip of club photography, a stepped explanation of how a day at the club unfolds, a full-bleed video moment with a large quotation, two oversized title blocks that split the club into "on court" and "off court", a community invitation, and a quiet footer. The single conversion action is booking a court; it appears in the header and again near the end. Everything else is atmosphere, rhythm, and trust. All names, people, places, prices, and copy in this specification are fictional and must be used as written or replaced with equally fictional equivalents. Never substitute real brands, real addresses, or real contact details.

## Rules

- One page only. Do not add pricing tables, membership tiers, class schedules, coach biographies, a shop, a blog, or account screens; none of those exist on this page.
- Every photograph and video is a labelled placeholder box with a descriptive caption inside it, for example "[Photo: overhead view of clay courts at golden hour]". Do not hotlink stock imagery and do not invent image URLs.
- Contact details use the reserved fictional domain style only, for example hello@marigoldclub.example and https://marigoldclub.example/book. Never use a real-looking domain.
- No cookie banner, consent dialog, newsletter modal, chat widget, or pop-up of any kind.
- Motion values in section 8A are measured values, not suggestions. Where the table says "not recorded", do not invent a duration; use a gentle default and note the choice in a code comment.
- Text must remain readable with JavaScript disabled: reveal animations may hide elements only after JavaScript has confirmed it can reveal them again.
- Respect prefers-reduced-motion by disabling scroll reveals, the drifting photo strip, and the autoplaying video poster swap, leaving static content in place.
- The header booking button and the community button are the only filled pill buttons on the page. Everything else is text, underline, or outline.

# Replica Specification

## §1 Palette and type

The palette is warm Mediterranean daylight: a near-white warm paper background, deep green ink, fired-clay orange as the single accent, and soft botanical tints for large fields. Use at most these seven measured colours and no others:

- Warm paper `#FFFCF8` — page background and light text on dark fields.
- Deep court green `#386A58` — primary text colour and the dark theme field.
- Fired clay `#D65F3D` — accent words, the primary booking button fill, and small markers.
- Dry sand `#E0D0B6` — secondary text on dark fields and quiet dividers.
- Sage mist `#ABBBA1` — soft field behind the community block and muted captions.
- Walnut `#81614F` — small labels, footer microcopy, and caption text on paper.
- Pale cream `#F6F1E4` — alternating section wash and placeholder box fill.

White may be used for button text on the clay fill. Do not introduce blue, purple, or saturated yellow anywhere; even the tennis-ball motif is rendered as a simple clay or sage circle, never a neon disc.

Typography is a three-voice system. The display voice is a high-contrast editorial serif with tight leading, used for the giant section titles at roughly 40px on small screens, stepping through about 72px and 82px to 100px on wide screens, line-height near 1.1. The second voice is an expressive, slightly condensed display face used sparingly for italic-feeling accent phrases and the large quotation, around 36px rising to 70px on desktop with line-height 1. The third voice is a clean humanist sans for body copy, navigation, and buttons: body text near 22px with 28px leading on mobile and up to 40px leading on larger screens, navigation near 18px medium weight, small labels near 14px. Headings are sentence case, never all caps, except the booking button label which is set in small tracked capitals. Accent words inside display headings switch to the clay colour or to the expressive display voice, never both at once. Letter-spacing is normal everywhere except button labels and eyebrow labels, which take slight positive tracking.

Layout constants: content sits in a centred container with a maximum width of about 1420px and side padding of 20px on mobile, 40px from tablet up. Most sections are built on a 12-column grid with full-width spans for statements and split spans for paired blocks. Corner radii are soft and specific: about 7px on small buttons and chips, 20px on photographic cards, and 40px on the large pill buttons and the community panel. Vertical rhythm is airy; statement sections carry roughly 112px to 208px of breathing room above and below on desktop, about half that on mobile.

## Header

A slim fixed header floats over the hero and then over the paper background as the visitor scrolls. On the left, a compact wordmark placeholder: a small circle motif beside the words "Marigold Racquet Club" set in the display serif at about 20px. In the centre or right, a short row of text links — Play, Swim, Eat, Camps — in the sans at 18px, each with an underline that fades in on hover over 300ms. At the far right sits the filled clay pill button labelled "BOOK A COURT" in tracked capitals, white text, 40px radius, padding roughly 16px horizontal and 13px vertical. On narrow screens the text links collapse behind a simple menu button at the top right, leaving the wordmark, the booking pill, and that menu button; the menu opens a plain full-screen list of the same links with no submenus. The header background transitions its colour over 1000ms ease-in-out when the page theme flips between light and dark fields, so the header never snaps against a dark section.

## Hero

The hero fills the first viewport. A full-bleed photographic placeholder covers the whole frame, labelled "[Photo: club grounds from above, courts and pool between cypress trees and hills]", with a soft gradient darkening toward the bottom so text stays legible. Centred low in the frame, the club name appears as the page's single h1 in the display serif, warm paper colour, at the largest display size, with one word picked out in clay. Above it, a small eyebrow line reads "Est. 1998 · Valle Verde" in tracked capitals. Beneath the title, a one-line welcome in the expressive display voice: "Welcome to the sporting heart of the valley." A small bouncing scroll cue — a thin line or chevron — sits at the bottom centre, looping gently. The hero image settles from a slight scale on load while the title lines rise and fade in with a stagger; exact timings are in section 8A. Nothing else competes in the hero: no cards, no stats, no secondary buttons.

## Welcome statement

Directly under the hero, on warm paper, a centred statement block. A small clay eyebrow reads "The club". The statement itself is display serif at the second-largest size, centred, maximum width about 900px: "Marigold is a wellness and lifestyle community for local neighbours, visiting friends, and touring players passing through the valley." The words "wellness" and "community" carry the clay accent. Below, a short sans paragraph at 22px, walnut colour, two or three lines maximum: "Six clay courts, two padel courts, a saltwater pool, and a shaded terrace — built slowly, run by the people who play here." The block reveals line by line on scroll. Generous empty paper surrounds it; resist adding icons or feature bullets.

## Photo strip

A horizontal strip of photographic placeholder cards drifts slowly across the full width of the page, edge to edge, breaking the container. Each card is about 176px tall on mobile and 288px on desktop, roughly 4:3, with 20px radius and a caption label inside naming the scene: "[Photo: overhead courts]", "[Photo: players at the net]", "[Photo: a basket of tennis balls]", "[Photo: padel return]", "[Photo: friends laughing on the terrace]", "[Photo: coaching session]", "[Photo: worn tennis shoes on clay]", "[Photo: garden shade and lemon trees]". Cards sit on the pale cream wash with a thin sand border so the strip reads as a film band. The strip moves continuously at a slow, constant pace and pauses on hover; if continuous motion is not feasible, a horizontally scrollable row with the same cards is an acceptable fallback, and the choice must be noted. Captions use the sans at 14px in walnut, bottom-left inside each card.

## Stepped explainer

A section headed by a centred display line, "Sociable spaces and quiet corners.", followed by four stepped rows that alternate alignment across the 12-column grid, each row offset further than the last so the eye zig-zags down the page. Each step pairs a large display phrase with a short sans sentence and a small numbered marker in clay:

1. "Find your place." — "Morning drills, lunchtime rallies, or a slow hour by the pool. The day bends around you."
2. "Arrive for the game." — "Courts are brushed and watered before every session, and balls are always waiting at the net."
3. "Stay for the day." — "Swim, lunch under the pergola, and a siesta in the garden hammocks between matches."
4. "Return for the moments." — "Friday socials, sunset mixed doubles, and the annual harvest tournament under string lights."

Steps reveal one at a time as they enter the viewport, rising about 20px while fading in. On mobile the steps stack full width, left aligned, with the number marker above each phrase. No connecting line, no icons, no cards — the offset typography is the design.

## Video band and quotation

A full-bleed band switches the page theme: the background deepens to court green and the header follows over 1000ms. Inside, a wide video placeholder, 16:9, labelled "[Video: slow aerial drift over the courts toward the hills, muted loop]", autoplaying muted and looping where a real asset would sit; as a placeholder it is a deep-green panel with a centred play glyph and the caption. Overlaid or directly beneath, a large quotation in the expressive display voice, warm paper colour, about 36px rising to 70px: "When you step out on the courts, the space opens up and lifts you toward the hills." Attribution in small sand-coloured sans: "— Elena Marín, club founder (fictional)". The quotation reveals word group by word group on scroll. This is the emotional peak of the page; keep everything else out of the band.

## Standalone statement

Back on warm paper, a single centred statement at display size with a clay accent ending: "At Marigold, every game starts and ends with love." The final two words are clay. Underneath, a quieter sans line: "A minimalist build with a magnificent backdrop." Nothing else. The emptiness around the statement is deliberate and should feel like a held breath between the video band and the title blocks.

## Title blocks: on court, off court

Two oversized title blocks stack vertically, each filling most of a viewport height on desktop. The first sits on warm paper: three stacked display words, each on its own line at the largest size, left aligned within the container — "Serve", "Volley", "Return" — followed by a line in the expressive voice with a clay italic-feeling accent: "Game on at Marigold." The second block mirrors it on the sage mist field, right aligned: "Swim", "Cocktails", "Social", followed by "Time out at Marigold." Each word slides up from behind an invisible mask as the block enters, staggered, with a slight skew that settles to zero — the same skew-settle language as the button label roll. On mobile the words remain stacked at about 40px and alignment stays left for the first block, right for the second. These blocks are pure typography; do not add photographs, lists of amenities, or prices to them.

## Community invitation

A rounded panel, 40px radius, sage mist background, centred content, generous padding. Eyebrow in clay tracked capitals: "The community". Display heading: "Want to join our community?" Sans paragraph: "One message a week — court openings, social Fridays, and tournament draws. No noise, just tennis." A filled clay pill button labelled "JOIN THE GROUP CHAT" links to https://marigoldclub.example/community. Beneath, a small walnut line: "Prefer email? Write to hello@marigoldclub.example." A photographic placeholder strip or a single wide placeholder, "[Photo: members gathered on the terrace at dusk]", may sit above the heading inside the panel with 20px radius. The panel reveals as one unit, rising and fading.

## Footer

The footer returns to warm paper with a thin sand top border. Left: the wordmark placeholder and a short line, "Marigold Racquet Club, Camino del Valle 12, 07000 Valle Verde (fictional address)". Centre: the same text links as the header — Play, Swim, Eat, Camps — with the 300ms underline fade. Right: contact lines, "hello@marigoldclub.example" and "+00 000 000 000", plus text links labelled Instagram and Facebook pointing to https://marigoldclub.example/social. Bottom row, small walnut sans: "© Marigold Racquet Club" on the left and "Made with love in the valley" on the right. The footer is quiet; no newsletter form, no map, no opening-hours table.

## §8A Motion Table

Motion is reconciled from rendered capture first, then measured stylesheet values, then script literals. Values below are the measured ones; anything unobserved is marked "not recorded" and must not be replaced with invented precision.

| Element / trigger | Effect | Duration | Easing | Notes |
| --- | --- | --- | --- | --- |
| Hero image on load | Scale settles from about 1.2 to 1 with slight upward drift | 1200ms | ease-out | Transform origin centre; runs once |
| Hero title lines on load | Rise about 20px and fade in, staggered | 800ms | ease-out | First lines delayed about 1300ms; opacity sub-transition 400ms ease-in-out |
| Header theme change on scroll | Background and text colour cross-fade between light and dark fields | 1000ms | ease-in-out | Colour only, no movement |
| Nav and footer link hover | Underline colour fades from transparent to current colour | 300ms | cubic-bezier(0, 0, 0.2, 1) | Underline offset 3px, 4px from tablet up |
| Button label roll on hover | Duplicate label rolls up 150% with skew settling from 6deg to 0 | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | Both label copies move together inside an overflow-hidden mask |
| Scroll reveal, statements and steps | Rise about 20px (some from the left, about 20px) and fade in | 800ms–1200ms | ease-out | Stagger about 80ms–120ms between siblings |
| Title block words on scroll | Rise from masked overflow with skew settle | 800ms | ease-out | Staggered per word |
| Photo strip | Continuous slow horizontal drift, pauses on hover | not recorded | linear | Constant pace; exact loop period not recorded |
| Scroll cue in hero | Gentle bounce, translateY between -25% and 0 | 1000ms | cubic-bezier(0.8, 0, 1, 1) / cubic-bezier(0, 0, 0.2, 1) | Infinite loop |
| Video band | Muted looping video, no interface motion | not recorded | — | Poster shown until playback |
| Community panel reveal | Rise and fade as one unit | 800ms | ease-out | Same language as other reveals |
| Page-level transitions generally | Colour, opacity, transform, filter | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Default utility transition where nothing more specific applies |

Reduced-motion visitors receive none of the above except instant state changes. No parallax beyond the hero settle, no scroll-jacking, no pinned sequences, and no cursor followers exist on this page.

## Responsive

Breakpoints follow the measured set: small adjustments from 640px, layout shifts at 768px and 1024px, and display type steps at roughly 640px, 768px, and 1024px (40px, then about 72px, 82px, and 100px). The container padding grows from 20px to 40px at 768px. Below 768px: header links hide behind the menu button, leaving wordmark, booking pill, and menu button; stepped explainer rows stack full width; title block words stay stacked at about 40px; the photo strip cards shrink to about 176px tall; the community panel padding tightens but keeps its 40px radius. Between 768px and 1024px the stepped offsets compress toward the centre and the quotation sits near 50px. Above 1024px the full zig-zag offsets, 100px display words, and 288px photo cards apply. Honest limits: the exact behaviour of the photo strip's loop point, the hero at very short landscape heights, and intermediate widths between 440px and 640px were not fully verified; choose sensible interpolations and note them. Touch targets for the pill buttons stay at least 44px tall at every width.

## What does not exist

No pricing or membership tiers. No court availability grid or booking calendar — booking is a single outbound button. No coach profiles, class timetable, or results tables. No shop, cart, or checkout. No blog, news list, or event calendar beyond the Friday social mentioned in copy. No map embed, directions widget, or opening-hours table. No newsletter form, account login, or member area. No cookie banner, consent dialog, chat bubble, or pop-up. No search. If a visitor needs more than this page offers, the footer email line is the entire answer.

## Build

Build a single static page: semantic header, main with one section per block above, and footer. Use CSS custom properties for the seven palette colours and the three type voices, with system fallbacks that preserve character — a high-contrast serif for display, an expressive serif or italic serif for accents, and a humanist sans for body. Placeholder media are divs with the cream or green fill, a dashed sand border, and the bracketed caption centred in walnut sans. Implement reveals with an intersection observer adding a visible class; initial hidden states are applied by JavaScript only, so no-JS visitors see everything. The button label roll uses two stacked label copies inside an overflow-hidden inline-flex mask, translating and skewing on hover and focus-visible. The theme switch is a class on the root element toggled when the video band crosses the viewport centre, with the 1000ms colour transition on header and section backgrounds. The photo strip duplicates its card list once for a seamless loop and pauses on hover and focus-within. Keep total JavaScript small and dependency-free.

## Verify

Check the page at 1440×900 and 390×844. Confirm: the hero fills the first viewport with title and welcome line legible over the placeholder; the booking pill is visible in the header at both widths; display words reach about 100px on desktop and about 40px on mobile; the stepped explainer zig-zags on desktop and stacks on mobile; the video band flips the header theme smoothly over about a second; button labels roll with the skew settle on hover and keyboard focus; link underlines fade in over about 300ms; reveals fire once and never leave content hidden; the photo strip drifts and pauses on hover; with JavaScript disabled all copy is visible; with reduced motion enabled nothing moves except instant changes; no colour outside the seven-colour palette appears; every link and email uses the fictional .example domain; and no banner or modal appears at any width, and the mobile menu opens and closes cleanly.
