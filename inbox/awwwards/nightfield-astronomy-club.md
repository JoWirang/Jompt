---
title: Nightfield Astronomy Club
sourceUrl: https://starpartysl.com/
siteType: Shopping & Retail
author: tole
tags: astronomy, events, live-sky, monochrome, storefront
---

# Nightfield Astronomy Club — Replica Specification Prompt

## Role

You are a front-end developer rebuilding a single-page storefront for a fictional neighbourhood astronomy club. Build one self-contained page that recreates the layout, visual character, content structure, and interaction behaviour described below. Every name, date, price, coordinate, and line of copy in this specification is fictional placeholder content written for the rebuild; use it as written or replace it with equivalent invented content, but never substitute real-world brands, real event listings, or real product photography.

## Goal

The page introduces a monthly public star-party club and sells exactly one piece of club merchandise. Its centrepiece is a near-full-viewport live-sky hero: a draggable planetarium-style sky panel with a starfield, a day/night mode that follows the sun and can be overridden by hand, a live local clock with coordinates, and a countdown to the next gathering. Below the hero sit a short events section, a single product card with quick-add controls, and a footer with navigation, a mailing-list field, and policy links. The whole page is strictly monochrome — black on white by day, white on black by night — with square corners everywhere and one deliberately retro pop-up window as the only splash of colour.

## Rules

- One page only. Navigation items may point to placeholder addresses on the reserved `.example` domain (for example `https://nightfield.example/shop`); do not build the destination pages.
- No cookie banner, consent bar, or privacy pop-up of any kind, in any language.
- No real logos, photographs, maps, or embedded third-party sky services. Every image is a labelled placeholder box (a bordered rectangle with a centred caption such as "Placeholder: club wordmark" or "Placeholder: hoodie product photo"). The live sky itself is drawn locally with canvas or CSS dots; it must not load an external planetarium.
- Square corners: buttons, inputs, cards, popovers, and image frames all use a 0px border radius. The only round shapes are the day/night toggle track and its knob, plus small circular icon buttons.
- Colour is rationed. Outside the retro help pop-up, the page uses only black, white, and greys derived from black at reduced opacity.
- Headings are uppercase, tightly tracked, and set in a thin, high-contrast serif. Body text is small. Nothing on the page is bold for emphasis except prices and button labels where specified.
- Motion is restrained and functional: colour cross-fades for day/night, a sliding toggle knob, fading panels, sliding drawers. No parallax, no scroll-jacking, no auto-playing carousels, no entrance choreography beyond what the motion table lists.
- The clock, date, and countdown must actually run. The day/night mode must actually switch the palette, the header logo placeholder, and the sky rendering.
- Keep every interactive control keyboard-focusable with a visible focus outline, and give icon-only buttons accessible labels.

# Replica Specification

## §1 Palette and type

Measured palette (six values; everything else on the page is black or white at an opacity):

- `#000000` — ink. Text, borders, primary buttons, and the entire night-mode background.
- `#ffffff` — paper. Day-mode background, night-mode text, primary button text by day.
- `#c0c0c0` — retro pop-up face grey, used only inside the "What am I looking at?" window.
- `#808080` — retro pop-up shadow edge, used only for that window's bevel.
- `#000080` — retro pop-up title-bar navy, start of its title gradient.
- `#1084d0` — retro pop-up title-bar blue, end of its title gradient.

Derived greys, expressed as opacity rather than extra hex values: body text sits at roughly 81% black on white (and the mirror in night mode); hairline borders at about 6–13% black; muted labels at 55% opacity; the panel close button is white text on black at 30% opacity. A light grey section background (black at roughly 4% over white) separates the events block from the hero. Button hover states darken the black fill slightly rather than introducing a new colour. Status colours for stock or errors are not part of the visible design and should not be invented.

Type character, described rather than named:

- Headings (h1–h6 and anything styled as one): a thin, elegant, high-contrast serif with delicate hairlines and a light-to-medium weight (around 100–500), always uppercase, letter-spacing tightened to about −0.03em, line-height 1.0. Sizes: h1 scales fluidly from 2.75rem to 3rem, h2 is 2.5rem, h3 is 1.5rem, h4 is 1.25rem, h5 is 1.125rem, h6 is 0.875rem.
- Body and interface text: a plain, neutral sans at a small base size — paragraph text is 0.75rem with 1.4 line-height and no extra letter-spacing. Labels in the hero ticker are 12px, uppercase, tracked out to 0.2em, at 55% opacity. The retro pop-up uses 11px monospace-flavoured text to sell the old-desktop joke. Numbers in the clock and countdown use tabular figures so the width never jumps.
- The wordmark in the header is an image placeholder roughly 237px wide and 100px tall on desktop (189×80px on mobile), swapping between a dark-on-light and light-on-dark version with the sky mode.

## §2 Header

A slim header bar sits above the hero, transparent over the sky at the top of the page, with its text and logo placeholder inverting between day and night modes. Left: the club wordmark placeholder. Centre or right: four text navigation links in small uppercase — "Shop", "Our Universe", "Cosmic Happenings", "Make Contact" — pointing at `.example` placeholder addresses. Far right: an account link ("Account"), a search icon button, and a cart button showing a bag icon with a count badge reading 0. On narrow screens the navigation collapses behind a menu button that opens a full-width drawer (see §7); the logo placeholder shrinks to its mobile size. A "Skip to content" link is the first focusable element. The header itself does not animate on scroll; only its colours cross-fade when the sky mode flips.

## §3 Live-sky hero

The hero occupies at least 85–90% of the viewport height. Its background is the live sky: a locally drawn starfield/planetarium panel filling the whole hero, showing scattered stars, a few constellation lines, and small star labels, draggable horizontally so dragging left or right pans the sky. In night mode the sky is black with white stars; in day mode it inverts to a white sky with dark markings. A soft gradient fade along the bottom edge blends the sky into the page background colour behind the ticker row, so text stays readable over the stars.

Floating content panels may sit over the sky (for example a small bordered announcement panel); each panel carries a tiny square close button in its top-right corner (white "✕" on translucent black, 11px). Closing a panel fades it out and then removes it from layout. Panels and their borders cross-fade their colours with the day/night switch.

Bottom-right of the hero, above the ticker, sits a small bordered button labelled "WHAT AM I LOOKING AT?" in uppercase. It toggles the retro help pop-up described in §4.

## §4 Retro help pop-up

Clicking "WHAT AM I LOOKING AT?" opens a 260px-wide window styled like a 1990s desktop dialog, anchored to the bottom-right of the hero just above the ticker. It has a light grey face (`#c0c0c0`), a bevelled border (white on the top and left edges, `#808080` on the right and bottom, 2px each), and a hard 1px offset black shadow with no blur. The title bar is a left-to-right gradient from `#000080` to `#1084d0` with white 11px text reading "Virtual Sky" and a small square close button at its right end. The body, in 11px monospace-flavoured text, reads: "See exactly where the planets, stars, and constellations are above the club field — live, right now. Just drag the screen from left or right." The pop-up starts hidden, toggles on repeated clicks of its button, and closes from its own close button. No entrance animation is specified for it; it simply appears and disappears.

## §5 Hero ticker: clock, coordinates, countdown, day/night toggle

A three-column ticker row is pinned to the bottom of the hero with 32px side padding and 24px bottom padding, sitting over the gradient fade. It does not block dragging the sky except on its interactive toggle.

- Left column: the day/night toggle (below), then a location label in small tracked uppercase ("Maplewood Ridge, CA" as fictional copy), a large live clock in heading type showing hours, minutes, and seconds in tabular figures, the current date beneath it, and a coordinates line in the form "34.1200° N · 118.3100° W" (fictional values).
- Centre column: intentionally quiet — it may hold a centred label or remain empty so the sky stays the focus.
- Right column, right-aligned: a "COMING SOON" label, the next gathering's date in heading type, and a live countdown line beneath it (days, hours, minutes, seconds remaining).

The clock updates every second. The countdown updates on the same tick. Before the first tick, the clock shows a "--:--:--" placeholder and the date fields show an em dash.

Day/night behaviour: on load, the page estimates the sun's altitude for the club's fictional coordinates and picks day mode while the sun is up, night mode otherwise, re-checking once a minute. The toggle is a pill-shaped switch with a circular knob carrying a sun icon in one state and a moon icon in the other, flanked by "Day" and "Night" labels whose opacity swaps with the state. Clicking it flips the mode manually for the rest of the visit and pauses the automatic sun check until reload. Flipping the mode cross-fades the hero background, text, panels, header, and logo placeholder between the black-on-white and white-on-black schemes, and re-renders the sky inverted.

## §6 Events and product sections

Below the hero, a light-grey section introduces the club's calendar. A large uppercase serif heading reads "COSMIC HAPPENINGS", with a one-line subheading in small body text: "What's happening with the club this month!" Under it, an event list with at least one row: the event name and date in heading-adjacent type ("Nightfield Star Party: Nov. 14th, 2026 8PM" as fictional copy) and a status or ticket link on the right reading "TBA", pointing at a placeholder address. Rows are separated by hairline borders; there are no cards, shadows, or images in this section.

Next, a single product card presents the club's one item of merchandise. The card is square-cornered with a 1px hairline border and contains: a labelled placeholder box for the product photo ("Placeholder: zip hoodie product photo", portrait aspect), the product name as an h3 ("Nightfield Zip Hoodie" as fictional copy), a price ("$72.00" as fictional copy), and two quick-add controls — an "Add" button and a "Choose" button for picking a size. On desktop the quick-add controls appear over or beneath the photo; on mobile the quick-add row is hidden and tapping the card is the path to the product. The card links to a `.example` placeholder product address. Only one product exists; do not invent a catalogue grid, ratings, reviews, or sale badges.

## §7 Cart, search, account, and menu drawers

The header's cart button opens a cart drawer sliding in from the side. In its empty state it shows an uppercase heading "Your cart is empty", a line inviting the visitor to log in to check out faster (with a "Log in" link to a `.example` placeholder), and a "Continue shopping" button. The search icon opens a search overlay with a "Search" heading, a text input, a "Clear" button, and a results area that can list the single product with its price and a "View all" link. The account link leads to a placeholder sign-in address; no account page is built. On mobile, the menu button opens a full-viewport-width drawer listing the four navigation links plus account and cart entries. Drawers and overlays slide and fade; their exact timings are in the motion table. Focus moves into an open drawer and returns to its trigger on close, and the Escape key closes any of them.

## §8 Footer

The footer is plain and text-led on the page background, separated from the sections above by a hairline. It contains: an "EXPLORE" heading with the Shop / Our Universe / Cosmic Happenings links repeated; a mailing-list block headed "THE STARS ARE ALIGNING…" with an email input and a submit button (submitting shows a short confirmation message in place; nothing is sent anywhere); a social line with the club's handle as a placeholder link ("@nightfieldclub" pointing at a `.example` address) and text links labelled Instagram, TikTok, and Spotify, all pointing at `.example` placeholders; and a legal row with "© 2026 Nightfield Astronomy Club", a "SITE CREDIT." link, and "Policies", "Event Disclaimer", "Privacy Policy", and "Terms of Service" links, again all placeholders. A large "LOOK UP" sign-off in heading type may close the page. No payment icons, app badges, or address block.

## §8A Motion Table

Rendered observation: on desktop, the only genuine site motion captured was the floating panels' close buttons transitioning their background colour over 200ms with ease (two buttons). Loading-skeleton pulses from account/checkout components were excluded as artifacts and are not part of the design. On mobile, no animation events were captured, so the motion evidence below is desktop-rendered plus measured CSS; mobile motion is not separately recorded. The page's load event timed out in both viewports while the content itself rendered, so treat any load-time entrance behaviour as not recorded.

Measured CSS and script timings (homepage styles only; anything not listed here was not observed and must not be given an invented duration):

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Day/night flip | Hero background and text | background-color and color cross-fade | 600ms | ease |
| Day/night flip | Hero ticker row | color and background-color cross-fade | 600ms | ease |
| Day/night flip | Floating panels and their borders | background-color, color, border-color cross-fade | 600ms | ease |
| Day/night flip | Toggle knob | slides left/right within the pill track | 350ms | ease |
| Day/night flip | Sun/moon icons and Day/Night labels | opacity swap | 250ms | ease |
| Hover/state change | Panel close button | background-colour transition (rendered, desktop) | 200ms | ease |
| Panel close click | Floating hero panel | opacity fades to 0, pointer events off, removed from layout after the fade | 300ms | ease |
| Menu/cart drawer open and close | Drawer panel | transform slide with visibility and opacity | 200ms | ease |
| Drawer submenu open | Submenu list | slide/fade keyframe entrance | 200ms | ease-in-out |
| Generic interface animation | Small UI elements (badges, icons) | scale/opacity keyframes | 125ms | ease-in-out |
| Hover | Buttons and links | colour/background transitions in the 100–300ms range | 100–300ms | ease / ease-out |
| Clock | Hero clock and countdown | text updates once per second, no visual transition | 1000ms interval | none |
| Sun check | Automatic day/night mode | re-evaluates sun altitude once per minute | 60000ms interval | none |

Not recorded: any entrance animation for the retro help pop-up, any scroll-triggered reveal timing for the events or product sections, marquee or slideshow behaviour (none is visible on this homepage), and page-transition timing between this page and others. If you add any of these, keep them at or under the durations above and do not claim they were measured.

## Responsive

The layout breakpoint that matters is 750px: at 749px and below the page is in its mobile arrangement, at 750px and above in its desktop arrangement, with secondary refinements around 990px and 1200px for wider screens. On mobile: the header navigation collapses into the full-width menu drawer, the logo placeholder shrinks from 237×100px to 189×80px, hero side panels that are sized to zero width on mobile are hidden entirely, the ticker columns compress (labels stay on one line; the centre column may drop out), the product card's quick-add row is hidden, and the retro pop-up keeps its 260px width anchored to the right edge. Heading sizes step down through the fluid h1 clamp and the fixed scale in §1 rather than a separate mobile scale. Tablet widths between the mobile breakpoint and desktop were not separately observed; treat them as the desktop arrangement with narrower padding, inferred from the breakpoints above rather than verified.

## What does not exist

- No cookie or consent banner, and no privacy pop-up.
- No product catalogue, collection grid, filters, sorting, or second product.
- No prices other than the single product price, no sale or discount badges, no ratings or reviews.
- No blog index, article pages, about page, or contact page — those destinations are placeholder links only.
- No checkout, account dashboard, or order tracking; the cart exists only as the empty-state drawer.
- No embedded third-party sky map, weather widget, map embed, video, or audio.
- No newsletter modal or exit-intent pop-up; the only pop-up is the retro help window.
- No colour photography, gradients (outside the pop-up title bar and the hero's bottom fade), drop shadows (outside the pop-up's hard offset shadow), or rounded cards.
- No footer payment icons, app-store badges, or physical address block.

## Build

Build a single static page with semantic landmarks (header, main, footer), one h1, and the section order above: header, live-sky hero with ticker, events, product, footer, plus the drawer and pop-up overlays. Draw the sky on a canvas with a few hundred stars, a handful of constellation polylines, and small labels; support pointer drag to pan horizontally and re-render inverted in day mode. Compute sun altitude from the fictional coordinates with a standard solar-position approximation; re-check every 60 seconds until the visitor flips the toggle manually. Run the clock and countdown on a one-second interval with tabular numerals. Keep all state in memory; no storage, no network calls, no external fonts or images — use local system serif and sans stacks that match the character described in §1, and labelled placeholder boxes for every image. Placeholder links use the `.example` domain; the mailing-list form validates the email shape locally and confirms in place.

## Verify

- Load the page: the hero fills most of the viewport, the sky is draggable, the clock ticks every second in tabular figures, and the countdown to the fictional next gathering is counting down.
- Flip the day/night toggle: knob slides, icons and labels swap, and hero, header, panels, and logo placeholder cross-fade between black-on-white and white-on-black; the sky inverts.
- Click "WHAT AM I LOOKING AT?": the retro grey window with the navy-to-blue title bar appears above the ticker; its close button and a second click on the toggle button both hide it.
- Close a floating hero panel: it fades out and leaves no gap or invisible click target.
- Open and close the cart drawer, search overlay, and (at mobile width) the menu drawer; Escape closes each and focus returns to the trigger.
- Resize through 749px/750px: navigation collapses to the drawer, the logo placeholder shrinks, quick-add hides, and no horizontal scrollbar appears at 390px width.
- Check the palette: outside the retro pop-up, only black, white, and opacity greys appear; every corner except the toggle pill and knob is square.
- Confirm there is no cookie banner, no external request, and no real brand, date, price, or photograph anywhere on the page.
