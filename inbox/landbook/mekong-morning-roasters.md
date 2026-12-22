---
title: Mekong Morning Roasters
sourceUrl: https://capheroasters.com/
siteType: Shopping & Retail
author: tole
tags: coffee, roastery, cafe, ecommerce, editorial
---

# Mekong Morning Roasters

## Role

You are a front-end developer building a single-page marketing and shopping homepage for a fictional specialty coffee roastery with a flagship cafe. Build it as one self-contained page with semantic HTML, modern CSS, and a small amount of vanilla JavaScript for the intro sequence, the mobile menu, image fade-ins, and scroll-triggered line reveals. Do not use a framework, a CSS library, or any external image assets: every photograph, logo, badge, and illustration is a labelled placeholder box with its intended subject written inside it.

## Goal

Recreate the feel of a bold, colour-blocked roastery homepage: a cream page ground, saturated red and bubblegum pink panels, oversized high-contrast serif headlines, small monospace eyebrow labels, wavy underlines on navigation links, and generous editorial spacing. The page should move a visitor through five beats in order — a splash-style hero with a giant wordmark, a short founding statement, a row of press and partner cards, four numbered story rows, and a closing invitation to shop or visit — then a newsletter band and a footer with cafe hours. Everything on the page is fictional: the brand, the founder, the city, the press mentions, and the prices are invented for this replica.

## Rules

- Use only the seven measured colours listed in §1. Do not introduce additional hex colours anywhere, including shadows, borders, and hover states; derive tints with opacity on those same colours instead.
- Describe type by character only. Use a high-contrast Didone-style serif for display text, a clean humanist sans for body copy, a plain monospace for eyebrow labels, and a casual handwritten script for small accent words. System fallbacks in those characters are acceptable.
- All copy below is fictional and should be used as written, or kept equally fictional if lightly reworded. Never substitute a real brand, person, publication, or address.
- Every link points to a fragment on this page or to a `.example` address such as `https://mekongmorning.example/shop`. The only email address is `hello@mekongmorning.example`.
- Media are labelled placeholder boxes: a flat panel in one of the palette colours with a centred caption naming the intended image, for example "[Photo: barista pouring a slow drip over ice]". No external images, no stock URLs, no generated pictures.
- Do not build a cookie banner, consent bar, age gate, chat widget, or pop-up of any kind.
- Motion timings come only from the Motion Table in §8A. Where the table says "not recorded", either omit the animation or make it instant; never invent a duration.
- Respect `prefers-reduced-motion`: with it set, skip the intro sequence entirely, show all text in its final position, and remove transitions.
- Keep the page usable with JavaScript disabled: all copy, cards, and footer information must be present and readable, with images simply shown at full opacity.

# Replica Specification

## §1 Palette and type

Measured palette — exactly these seven colours, nothing else:

| Role | Hex | Use |
|---|---|---|
| Whipped cream | `#fdfaf3` | Page ground, light panels, text on red |
| Signal red | `#ec0533` | Primary colour block, buttons, eyebrow accents, footer band |
| Bubblegum pink | `#f28db9` | Secondary colour block, card panels, newsletter band |
| Dark roast brown | `#362b1c` | Body text, wordmark at rest, dark panels |
| Foam | `#f8f4e9` | Alternate light panel, button hover fill |
| Oat milk | `#e2dad0` | Hairline dividers, muted placeholder fills |
| White | `#fff` | Text on red and brown, card surfaces |

The balance matters more than any single swatch: cream carries the page, red and pink appear as large flat fields rather than small accents, and brown is reserved for text and one dark moment near the footer. There are no gradients. Shadows, where needed, are soft brown at low opacity.

Type scale (fluid, clamped; root sizing assumes a 10px rem base):

- Display title: `clamp(64px, 7.5vw, 108px)`, line-height 0.96, letter-spacing −0.04em, high-contrast serif. Used once, for the hero wordmark line.
- H1: `clamp(36px, 5vw, 72px)`, line-height 1.0, serif.
- H2: `clamp(28px, 3.6vw, 48px)`, line-height 1.1, letter-spacing −0.04em, serif.
- H3: `clamp(24px, 3vw, 36px)`, line-height 1.1, serif.
- H4: `clamp(22px, 2vw, 28px)`, line-height 1.2, serif.
- Body large: `clamp(22px, 2vw, 32px)`, line-height 1.2, letter-spacing −0.03em, sans. Used for the founding statement and numbered-row copy.
- Body: `clamp(14px, 1.25vw, 18px)`, line-height 1.4, sans.
- Body small: `clamp(12px, 1vw, 14px)`, line-height 1.4, sans.
- Eyebrow: `clamp(10px, 0.9vw, 12px)`, line-height 1.1, letter-spacing 0.05em, uppercase sans.
- Eyebrow mono: 10px, line-height 1.2, letter-spacing 0.1em, uppercase monospace. Used for numbers, hours, and footer labels.
- Script accent: `clamp(20px, 1.8vw, 24px)`, line-height 1.1, handwritten script, used sparingly for one or two words inside a headline.

Layout rhythm: side padding steps from 28px on small screens through 48px to 128px on wide screens. Section vertical padding is large — roughly 72px to 128px — so each colour block breathes. Cards and image panels use a 10px corner radius; buttons and badges are fully rounded pills. Hairline dividers are 1px oat milk.

## §2 Header

A slim header bar, about 84px tall, sits at the top on the cream ground and stays visible as a simple static bar (no shrink-on-scroll behaviour was observed). Layout is three zones: navigation links on the left, the wordmark centred, and utility links on the right.

- Left links, in eyebrow style with a wavy underline on hover: "Shop", "Visit Us", "Order Pickup".
- Centre: the fictional wordmark "Mekong Morning" set in the display serif at roughly 24–28px, inside a placeholder-free text lockup; beside it, a small script word "roasters" may sit as an accent.
- Right links: "Wholesale", "Our Story", "Contact", and a "Cart" link with a small count badge reading "0".
- On narrow screens the left and right link groups collapse behind a "Menu" button on the left; the wordmark stays centred and the cart stays on the right. Tapping "Menu" opens a full-width stacked panel under the header with the same links in large serif rows; tapping again, or pressing Escape, closes it.
- The header participates in the intro sequence (§3): it begins translated up out of view and settles into place. With reduced motion or no JavaScript it is simply present.

## §3 Splash hero

The hero is a full-viewport cream panel built around a giant centred wordmark, designed as a brief splash that resolves into a normal hero.

- Centre stage: the words "Mekong Morning" in the display title size, dark roast brown, stacked on two lines if needed, with the script accent "roasters" tucked at the lower right of the wordmark. At load the wordmark starts enlarged and centred in the viewport; during the intro it scales down and travels up into the header position while a subtitle fades in beneath it.
- Subtitle, body large, centred, max-width about 720px: "From the delta, for the world — small-batch Southeast Asian specialty coffee, roasted weekly in Riverton."
- Behind and below the type, a wide photographic panel (placeholder: "[Photo: iced coffee in a tall glass against a red wall, condensation, bright daylight]") starts slightly scaled and offset, then settles to its resting frame, roughly a 16:10 crop with 10px radius, spanning the content width inside the 128px side padding on desktop.
- A circular rotating-style badge placeholder overlaps the photo's top-right corner: a pink disc, about 120px across, captioned "[Badge: est. 2019 — small batch]". It scales in with the rest of the intro. Any continuous rotation was not recorded, so keep the badge still after it arrives.
- Two pill buttons sit under the subtitle: a solid red "Shop Our Coffee" and an outlined brown "Visit our Café". Hover behaviour is specified in §8A.
- The intro plays once per session: a returning visitor in the same session sees the settled hero immediately. The first scroll gesture, a click, or a short idle wait can trigger it early; the exact idle delay is not recorded, so trigger on load after fonts settle, and also on first interaction if it has not run yet.
- Headline lines reveal with a masked rise: each line starts translated below an overflow-hidden mask and rises into place, staggered line by line (timings in §8A).

## §4 Founding statement

A centred cream section with very large vertical padding (about 108px) and wide side padding.

- Eyebrow mono, red, centred: "OUR STORY IN ONE SIP".
- Statement in body-large serif-leaning type, centred, max-width about 900px, balanced wrapping: "Mekong Morning is Riverton's first roastery devoted to Southeast Asian specialty coffee. Our beans come from trusted farming families across the delta highlands and nearby islands, and every batch is roasted in small lots at our flagship cafe on Lantern Street."
- A single text link under it, eyebrow style with wavy underline: "Read our story".
- No image in this section; the whitespace is the design.

## §5 Press and partner cards

A cream section, side padding stepping 28px → 36px → 48px → 128px, vertical padding about 84px.

- Section heading row: H2 "In good company" on the left, and a short body paragraph on the right: "A few kind words and favourite neighbours from our first five years."
- A grid of four cards: one column on small screens, two columns from the medium breakpoint up. Each card is a flat panel — alternating pink, foam, red, and oat milk fills — with 10px radius, an image placeholder in a near-square crop (about 383:418) at the top, then an H3 headline, one or two lines of body copy, and a "Read More" eyebrow link.
- Fictional card content, in order:
  1. Pink card. Placeholder "[Photo: cafe counter with a row of drippers]". H3 "A national award shortlist". Copy: "Honoured to be named a semifinalist for an outstanding beverage programme at a fictional national food award." Link "Read More".
  2. Foam card. Placeholder "[Photo: partner bakery shelf with coffee bags]". H3 "The Corner Bakery & Market". Copy: "One of our longest-running coffee partners, pouring our house blend two streets from the roastery." Link "Read More".
  3. Red card, cream text. Placeholder "[Photo: iced coffee beside a breakfast plate]". H3 "Riverton's 40 iconic bites". Copy: "Our condensed-milk iced coffee made a fictional city magazine's list of essential things to eat and drink." Link "READ MORE".
  4. Oat milk card. Placeholder "[Photo: sandwich cut in half on a tray]". H3 "The best sandwiches in town". Copy: "Our pickled-carrot and herb sandwich got a mention in a fictional food journal's city guide." Link "READ MORE".
- Cards have no shadow and no border; the colour change between neighbours does the separation. Hover behaviour for cards was not recorded beyond the general link and button transitions in §8A, so do not add lift or scale effects.

## §6 Numbered story rows

A cream section with four horizontal rows separated by 1px oat-milk hairlines. Each row is a three-part grid on desktop: a monospace number, a body-large statement, and an eyebrow link aligned right. On mobile the parts stack: number, statement, link.

1. "01" — "Mekong Morning is minority-owned and woman-led, founded and run by Mara Lin." — link "Our Story".
2. "02" — "Every coffee is roasted in small batches at our Lantern Street cafe in Riverton." — link "Shop coffee".
3. "03" — "Our signature blends are poured by partner cafes and restaurants across the country." — link "Find our coffee in stores".
4. "04" — "The cafe is open Wednesday to Monday, 8am–4pm. Closed Tuesdays for roasting." — link "Visit".

Row padding is about 32px vertical. The numbers are eyebrow mono in red. Statements use body-large size with tight letter-spacing. Links carry the wavy underline on hover. Rows reveal on scroll with the masked line rise described in §8A; if that cannot be implemented cleanly, show them statically rather than inventing a different effect.

## §7 Experience split and newsletter

Two stacked bands close the main content.

Experience split: a two-column grid on medium screens and up (single column stacked on mobile), each column about 560px tall at medium widths and 700px at large widths.

- Left column: a full-bleed image placeholder, "[Photo: hands holding a warm cup over a cafe table, morning light]", no radius, filling the column. The image fades in on load per §8A.
- Right column: a pink panel with centred content and 128px side padding on desktop. Eyebrow mono "TASTE IT YOUR WAY", H2 "Experience our coffee", body copy: "Our signature small-batch coffee can be enjoyed in our Riverton cafe, or shipped straight to you — whole bean or ground to order. Subscriptions start at $18 a bag, pause anytime." Two pill buttons: solid red "Shop Our Coffee" and outlined brown "Visit our Café".

Newsletter band: a red panel, cream text, centred, vertical padding about 84px.

- H2 "Get news and updates".
- One line of body copy: "First taste of new harvests, cafe nights, and subscription openings. One email a month, no noise."
- An inline form: an email input with placeholder "Email Address" and a cream pill button "Sign up". On submit, prevent navigation and swap the form for a short confirmation line: "You're on the list — see you at first pour." Validation is basic: require a non-empty value containing "@".
- The form posts nowhere; it is a front-end replica only.

## §8 Footer

A dark roast brown footer with cream text, generous top padding, and a three-column link area above a bottom bar.

- Top row: the wordmark in display serif at H2 size on the left, with the script accent "roasters"; on the right, a short line: "Roasted in Riverton, poured everywhere." plus the email `hello@mekongmorning.example` as a mail link.
- Column one, eyebrow mono heading "VISIT US": "Lantern Street, Riverton" / "214 Lantern Street, Unit B" / "Riverton, RV 10412" / "Wednesday – Monday, 8am – 4pm".
- Column two, heading "SHOP": "All", "Coffee", "Merch", "Coffee Subscriptions".
- Column three, heading "ABOUT": "Our Story", "Careers", "Contact Us", "FAQ", "Café Menu", "Catering", "Retail Locator", "Wholesale".
- Bottom bar, separated by a hairline in cream at low opacity: "© 2026 Mekong Morning. All rights reserved." on the left; "Privacy" and "Terms" links on the right, pointing to `.example` addresses.
- Footer links use the same wavy-underline hover as the header. No social icons were verified, so use text links only: "Instagram" and "TikTok" as eyebrow links beside the email.

## §8A Motion Table

Timings below reconcile three evidence levels: rendered observation at desktop (1440×900) and mobile (390×844) viewports, measured stylesheet values, and script literals. Rendered evidence wins where it exists. No consent, spinner, or preloader artefacts were present in the observed motion, so nothing was excluded on that basis; every observed event was an image or page fade listed here. The splash intro itself did not fire inside the rendered capture window, so its timings are script-literal values and are labelled as such.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Image finishes loading | Every photograph placeholder image | Opacity 0 → 1 fade-in | 300ms | ease-out | Rendered, both viewports (37 desktop, 41 mobile events) |
| Page state change | Whole page body | Opacity transition | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered, both viewports |
| Hover / focus | Buttons (background, border, text colour) | Colour swap to foam or outline variant | 150ms | default ease | Measured stylesheet |
| Hover / focus | Red and dark buttons | Opacity dip | 150ms | default ease | Measured stylesheet |
| Hover | Navigation and text links | Wavy underline appears | not recorded | not recorded | Observed visually; no timing measured |
| Intro start (once per session) | Header bar | Slides down from translated-up position | 1200ms | expo.inOut | Script literal |
| Intro start | Hero wordmark | Scales down and travels into header position, colour settles to dark roast brown | 1200ms | expo.inOut | Script literal |
| Intro start | Hero subtitle | Fades in (auto-alpha) | 1200ms | expo.inOut | Script literal |
| Intro start | Hero photo panel and badge | Settle from offset/scaled to resting frame | 1200ms | expo.inOut | Script literal |
| Intro, offset 500ms | Hero headline lines | Masked rise, line by line, 80ms stagger between lines | 700ms per line | expo.inOut (timeline default) | Script literal |
| Scroll into view | Section headline lines | Masked rise, staggered | not recorded | power3.out family observed in script; exact pairing not recorded | Script literal, partial |
| Toggle | Mobile menu panel | Open/close | not recorded | not recorded | Behaviour observed; timing not measured |
| Any | Badge rotation, marquee, parallax, card hover lift | — | not recorded | not recorded | Not observed; do not add |

Implementation notes: the image fade is the page's signature micro-motion — placeholders should start transparent and fade in over 300ms ease-out once "loaded" (for placeholder boxes, trigger the fade when they enter the viewport or immediately on DOM ready for above-the-fold boxes). The intro is a single timeline with a shared 1200ms expo.inOut default; only the headline lines run shorter (700ms) with the 80ms stagger starting half a second in. A generic 300ms power2.out fade exists in the script for small show/hide elements and may be used for the newsletter confirmation swap. Everything else stays still: this design's energy comes from colour and type, not continuous animation.

## Responsive

Breakpoints measured in the stylesheet: 478px, 640px, 768px, 1024px, 1280px, and 1536px. Behaviour was rendered and verified at 1440×900 (desktop) and 390×844 (mobile); intermediate widths, including tablet, are inferred from those breakpoints and were not separately rendered, so treat the tablet description as breakpoint-inferred rather than observed.

- Desktop (1024px and up): side padding 128px; header shows both link groups; press cards in two columns; numbered rows in three-part grids; experience split side by side at about 700px tall; footer in three columns.
- Medium (768px–1023px, inferred): side padding about 48px; press cards stay two columns; experience columns about 560px tall; numbered rows keep their grid with tighter gaps.
- Small (640px–767px, inferred): side padding about 36–58px depending on section; header collapses to Menu button, centred wordmark, cart.
- Mobile (below 640px, verified at 390px): side padding 28px; single column everywhere; press cards stack; numbered rows stack number, statement, link; experience split stacks photo above pink panel; newsletter form stacks input above button; footer columns stack. Display type clamps down to its 64px floor and still dominates the first screen, which is intended.
- Type is fluid throughout via the clamps in §1, so no separate mobile type scale is needed. Touch targets for links and buttons should be at least 44px tall on mobile even where the visual text is small.

## What does not exist

- No cookie or consent banner, and no privacy pop-up.
- No product grid, prices-per-item listing, or add-to-cart flow on the homepage; shopping happens behind the "Shop" link. The only price mentioned is the fictional subscription starting price in §7.
- No testimonial carousel, logo marquee, or auto-rotating hero slider.
- No search field, account login, or language switcher in the header.
- No video, background video, or animated illustration.
- No sticky add-to-cart bar, exit-intent modal, or chat bubble.
- No blog or journal section on the homepage; press cards link out to `.example` addresses.
- No map embed in the footer; the address is text only.

## Build

Build one HTML file with embedded CSS in a `style` element and embedded JavaScript at the end of the body. Use semantic landmarks: `header`, `nav`, `main`, `section` per numbered part, and `footer`. Define the seven palette colours and the type scale as CSS custom properties on `:root` and reference them everywhere; no other hex values may appear. Use CSS grid for the press cards, numbered rows, experience split, and footer; flexbox for the header, button rows, and newsletter form. Placeholder media are `figure` elements with a palette fill, 10px radius where specified, an aspect ratio matching the crop named in each section, and a centred `figcaption` carrying the bracketed label in eyebrow mono. JavaScript responsibilities, in order: (1) add the loaded class to placeholder figures to trigger the 300ms fade; (2) run the once-per-session intro timeline using the §8A timings, guarded by a session flag and skipped entirely under reduced motion; (3) toggle the mobile menu with `aria-expanded` kept in sync and Escape to close; (4) reveal section headline lines on scroll with an intersection observer, using the masked-rise structure (overflow-hidden wrapper per line) and leaving timing as specified; (5) handle the newsletter submit with the confirmation swap. Keep all animation on `transform` and `opacity` only. The page must remain fully readable with JavaScript disabled and with images absent, since placeholders are the final media.

## Verify

- Open at 1440×900: header shows left links, centred wordmark, right links with cart; hero wordmark dominates, photo panel and pink badge sit below the subtitle; side padding is visibly wide.
- Reload in the same session: the intro does not replay; the hero appears already settled. Clear session storage and reload: the intro plays once, about 1.2 seconds, headline lines rising with a stagger.
- Scroll the full page: every placeholder fades in over roughly 300ms; no element moves continuously; no banner or pop-up appears at any point.
- Hover every button and link: buttons swap colour or dip in opacity quickly (150ms); links gain a wavy underline; nothing lifts, scales, or casts a new shadow.
- Resize to 390×844: Menu button appears, wordmark stays centred, cards and rows stack, experience split stacks, footer stacks, and no horizontal scrollbar appears.
- Tab through the page: focus order follows reading order, focus is visible on links, buttons, and the email input, and the mobile menu opens and closes from the keyboard.
- Enable reduced motion in the operating system or browser: no intro, no fades, all content immediately in final position.
- Search the file: only the seven palette hex values appear; every link is a fragment or a `.example` address; the only email is `hello@mekongmorning.example`; no real brand, person, publication, or street address from any existing business appears anywhere.
