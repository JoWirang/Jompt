---
title: Northlight Practice — A Scrolling Design Studio
sourceUrl: https://experiencelab.publicisgroupe.jp
siteType: Agency & Studio
author: tole
tags: agency, oversized-type, scroll-story, client-index, playful-stickers
---

# Northlight Practice — A Scrolling Design Studio

## Role

You are a front-end developer and interaction designer rebuilding a single-page agency site as a faithful, self-contained web page. Work from this specification only; invent the fictional studio, people, clients, address, and contact details exactly as named below, and use placeholder media from `https://placehold.co` or CSS-drawn shapes where photographs, logos, stickers, or video would otherwise be required.

## Goal

Recreate the feeling of a bold, typography-first design studio homepage: a long grey scrolling canvas, black display type at poster scale, one hot-pink accent, playful sticker motifs, a showreel block, an index of five clients, a roster of twenty-one people, and a giant contact footer. The page should feel like a printed poster that learned to move — every section is mostly type, whitespace, and one or two media tiles.

## Rules

- One page only, with in-page anchors for About, Clients, Studio, and Contact; no routing, no extra pages.
- Use only the fictional names and details in this prompt. Contact links point to `hello@northlight.example` and `https://northlight.example`.
- No cookie banner, consent dialog, newsletter popup, or marketing overlay of any kind.
- Keep the palette to the measured colours in §1; do not introduce gradients except a soft pink blur behind the intro mark.
- Respect `prefers-reduced-motion`: replace springs, tickers, and blinking with instant states.
- All interactive elements must be keyboard reachable with a visible focus ring in the pink accent.

# Replica Specification

## §1 Palette and type

Measured palette (use no others): near-black `#000` for text and dark blocks, hot pink `#ff016c` for the dot, sticker accents, hover fills, and focus rings, light grey `#d0d0d0` as the page background, white `#fff` for reversed type and media cards, charcoal `#171717` for secondary dark surfaces, and mid-grey `#bababa` for hairlines and muted captions. The page background is the light grey throughout; sections alternate grey, black, and pink-tinted blocks rather than white.

Type: display face "Space Grotesk" (fallback sans-serif) for everything large; "Inter" only for small UI captions if needed. Hero and section headlines run at roughly 106–115px on desktop with 125% line-height, tightening to about 37–43px for supporting lines and 16px for nav captions. Client names and the contact headline use the same display size as the hero. Uppercase is reserved for nav captions and small section eyebrows; headlines are sentence case with tight letterforms and generous line breaks, one phrase per line.

## §2 Header and clock

A transparent sticky header sits over the grey canvas: a compact logo mark at the left (a black square with a pink dot), centred or right-aligned uppercase links — ABOUT, CLIENTS, STUDIO, CONTACT — and a live clock button reading the studio city plus the current time, with the colon blinking. A small theme icon sits beside the clock. The header has no background bar or shadow; links are plain black text that gain a pink underline or fill on hover. On mobile the links collapse behind a three-line hamburger in a grey pill, and a compact header variant repeats at the foot of the page.

## §3 Intro and hero

The page opens with an intro moment: an oversized stretched wordmark for "Northlight" fills the viewport width, a soft pink blurred disc glows behind it, and small playful stickers — a round doll, a cat, a flower, a fish, a sushi roll — are scattered at slight rotations around the type. A single pink dot punctuates the composition. After the intro settles, the hero statement appears in stacked display lines: "Hi, we are Northlight, a dedicated hub in Portmere, specialising in customer strategies & top-notch design solutions for clients across the region." Words arrive line by line; some lines start far off-canvas (hundreds of pixels left, right, above, or below) and slide into place. A horizontal ticker strip of repeated short phrases runs above and below the hero on mobile, and a single ticker runs on desktop.

## §4 Showreel

Below the statement sits a wide video container, roughly 16:9, showing a muted looping showreel with a poster frame of studio work. On desktop the reel is flanked by narrow left/right caption columns; on mobile it stacks full-width between two ticker strips. The reel autoplays muted and loops, pauses when off-screen, and carries no visible player chrome, captions, or play button. Surrounding it are tall spacer zones (half to one-and-a-half viewport heights) so the reel and the following client index reveal through scroll rather than appearing immediately.

## §5 Client index

The Clients section is an index of five fictional clients — Harbor Bank, Velvet Cola, Northwind Motors, Aster Insurance, and Pico Toys — each rendered as a huge display-type row separated by hairlines, with a small media tile (still, animated image, or short muted clip) attached to the row. Rows reveal one at a time as the visitor scrolls through a pinned, sticky sequence: the section heading stays fixed while client names and tiles pass. Hovering a row flips its text colour and nudges its tile; the row itself is not a link to a case-study page. A grey backdrop panel sits behind the whole index, contrasting with the pink accent used for the active row's marker dot.

## §6 Team roster

The Studio section lists twenty-one fictional people by first name only — Ana, Bruno, Cleo, Dario, Elsa, Finn, Gaia, Hugo, Ines, Jonas, Kira, Liam, Mina, Noah, Opal, Pavel, Rosa, Santi, Tara, Umar, and Vera — set in a multi-column grid of large display type under a sticky heading. Names are separated by slashes in some rows, giving the roster a typeset, poster-like rhythm rather than a card layout. There are no portraits, job titles, or biographies; the names themselves are the visual content, and hovering a name tints it pink.

## §7 Contact footer

The Contact section closes the page with a grid: a giant "Say hello" style headline, the fictional address "Unit 4, Lantern Wharf, Portmere PM1 2AB", the email `hello@northlight.example`, and a fictional phone number in international format. A gold lion-like emblem sticker and the pink dot motif reappear as decoration. On mobile the contact block restacks into a single column with its own compact header, and the page ends on the grey background with no footer link farm, social icons row, or legal small print beyond a single line.

## §8A Motion Table

Durations below are measured values only; anything not observed is marked not recorded. Spring entries list the measured duration the animation actually ran, with its delay.

| Trigger | Element | Effect | Duration |
|---|---|---|---|
| Load | Clock colon | Opacity blink, hard steps between visible and hidden, infinite | 1000 ms, steps(1) |
| Load | Logo mark | Scales from 1.4 and near-zero opacity to natural size and full opacity, spring with bounce, after a long delay | 1000 ms, delay 5000 ms |
| Load | Header / nav block | Rises from 105–250px below into place, spring with no bounce | 4000 ms, delay 6000 ms |
| Load | Hero graphic marks | Appear/settle spring | 800 ms, delay 0 ms |
| Load | Intro overlay panels | Tween with cubic-bezier(0.12, 0.23, 0.5, 1) | 1000 ms, delay 6000 ms |
| Load | Stretched wordmark container | Slow spring settle (stiffness 46, damping 30) | 3340 ms, delay 7000 ms |
| Load | Pink blur / overlay | Very slow heavy spring drift (stiffness 18, damping 30) | 7490 ms, delay 6700 ms |
| Load / scroll | Headline characters (desktop) | Per-character spans animate in a stagger, delays stepping by 50 ms from 0 to 950 ms | 400 ms each |
| Scroll | Section blocks and tiles | Reveal animations observed at several lengths | 200 ms, 700 ms, 1600 ms (desktop), 2200 ms (mobile) |
| Scroll | Wordmark container | Long scroll-linked movement | 10000 ms |
| Scroll | Reveal panel | Tween with cubic-bezier(0.12, 0.23, 0.5, 1) | 2500 ms |
| Idle | Ticker strip | Linear infinite marquee loop | 18240 ms per loop |
| Hover | Client / roster text spans | Opacity transition | 100 ms |
| Hover | Tiles and stickers | Transform transition | 200 ms |
| Hover | Row / button backgrounds | Background-colour transition | 300 ms |
| Hover | Hover-text headings | Colour transition, ease | 300 ms |
| Click | Clock / theme button | Background and colour state change | 300 ms |
| Click | Mobile hamburger menu open/close | Panel slide | not recorded |
| Hover | Client row media swap timing | Tile content change | not recorded |

## Responsive

Breakpoints cluster at 480px, 810px, 1280px, and 1920px. At desktop widths (1440×900 reference) the header is a single transparent row, headlines sit near 106–115px, the showreel has side caption columns, and the client index and roster use multi-column grids; total page height is roughly twelve viewport heights. At mobile widths (390×844 reference) the nav becomes a hamburger, tickers appear at both top and bottom of the hero, the showreel and client rows stack full-width, supporting type drops to the high-30px range, and the contact grid becomes one column; the page remains about twelve viewport heights tall. Between 810px and 1280px, type and tiles scale fluidly rather than jumping. Nothing is hidden on mobile except the desktop side columns; every section remains reachable by scrolling.

## What does not exist

There is no cookie or consent banner, no newsletter signup, no search, no case-study sub-pages, no blog, no pricing table, no testimonial carousel, no portrait photography of the team, no social-media icon row, and no footer sitemap. Client rows do not open detail views. The clock does not open a timezone picker. Do not add any of these.

## Build

Build a single static page (semantic HTML, one stylesheet, one small script) with sections in order: header, intro/hero, showreel, client index, team roster, contact. Implement the clock with a one-second interval and a CSS blink on the colon. Use IntersectionObserver for scroll reveals with the durations in §8A, CSS transitions for hover states, and a duplicated-content marquee for the ticker. Stickers and the logo mark can be inline SVG shapes in black, pink, and gold. Placeholder media tiles should use muted, abstract imagery so the type stays dominant. Keep the grey background on the body element itself so overscroll matches the page.

## Verify

Check at 1440×900 and 390×844: the header stays transparent and sticky, the clock colon blinks once per second, hero lines settle without overlap, the ticker loops seamlessly, all five client rows and twenty-one names are present, hover states respond within the table's durations, the contact details match this prompt exactly, no banner or popup appears, and keyboard focus is visible on every link and button. Confirm the page works with motion reduced and with JavaScript disabled (content still readable, clock static).
