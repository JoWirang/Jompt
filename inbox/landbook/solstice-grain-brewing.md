---
title: Solstice Grain Co.
sourceUrl: https://www.drinkmeli.com/
siteType: Shopping & Retail
author: tole
tags: beverage e-commerce, video hero, rotating headline, flip cards, press carousel
---

# Solstice Grain Co.

## Role

You are a front-end developer building a single-page storefront homepage for a fictional small brewery that brews a light grain beer from an alternative grain instead of barley. The page sells cases of the beer and a small line of branded goods, tells the brand story in short editorial blocks, shows press quotes, and ends with news cards, a wholesale call to action, a social strip, and a footer with a newsletter signup. Everything is warm, cream-and-brown, serif-led, and playful, with hand-written script accents and rounded pill buttons.

## Goal

Recreate the structure, rhythm, and motion of a modern direct-to-consumer beverage homepage: an age-verification gate on first load, a rotating announcement bar, a sticky header, a full-bleed looping video hero with a rotating-word headline, a scrolling claims marquee, a scroll-story section with a floating product can, a press-quote carousel, a product grid, flip cards for news, a wholesale banner, a floating music-player pill, and a rich footer. All copy, brand names, product names, prices, places, and quotes below are fictional placeholders written for this build; use them as given and do not substitute real-world brands.

## Rules

- Build one self-contained page (semantic HTML, one stylesheet, one script block or small modules). No external images, fonts, videos, or libraries are required; every visual is a labelled placeholder box (see Media below).
- Never replicate a cookie or consent banner. The only gate is the age-verification overlay described in its section.
- Use only the measured colours listed in §1. Do not invent additional hex values; tints and shades must be derived with opacity from those colours.
- Type is described by character only. Do not name or load proprietary typefaces; pick freely available faces that match the character notes.
- All links are in-page anchors or `.example` addresses (for example `hello@solsticegrain.example`). Never link to a real domain.
- Media placeholders: every photo, video, product shot, and social tile is a box with a dashed or solid border, a soft cream fill, and a centred label such as `[Video: friends passing cans around a long table]`. Keep the aspect ratios stated per section so layout and motion can be judged without real assets.
- Motion timings come only from the §8A Motion Table. Where the table says "not recorded", use a plain, unanimated state change rather than inventing a duration.
- Respect `prefers-reduced-motion`: stop the marquee, the rotating headline, parallax, and the pulsing dot; show static first states.
- The age gate, drawers, and flip cards must be keyboard operable, with visible focus rings in the brown of §1 and correct `aria-expanded` / `aria-hidden` states.

# Replica Specification

## §1 Palette and type

Measured colours (the complete allowed set):

- Warm cream, the page ground: `#F3F2E9`
- Deep cocoa brown, text, borders, and filled buttons: `#513A31`
- Near-black ink, used in overlay panels and small print: `#222222`
- Soft black for headings on light grounds: `#1A1A1A`
- White, cards and reversed text: `#FFFFFF`
- Signal green, reserved for the music-player live dot only: `#1DB954`

The page alternates cream sections with white cards and occasional full-bleed brown bands. Brown text sits on cream; cream or white text sits on brown. Borders are hairline brown at low opacity, except buttons and cards, which use a full-strength brown outline. There are no gradients except a soft dark scrim over the hero video so the headline stays legible.

Type character, three voices:

- Display serif: an old-style serif with bracketed serifs and a slightly bookish, editorial feel, used lowercase for big headlines. Hero headline clamps roughly between 3rem and 5rem; section headlines clamp roughly between 2.5rem and 4rem; card titles sit near 1.5rem. Tight line-height (about 1.05) and slightly negative letter-spacing on the largest sizes.
- Hand-written script: a casual brush script, used sparingly for accents — the rotating word in the hero, small asides over section headlines, the "click me" hint on flip cards, and the social handle in the footer. It always appears larger than the surrounding text, roughly 1.4 times the size it accompanies.
- Geometric sans: a clean, rounded geometric sans for body copy, navigation, buttons, prices, and form fields. Body text is 1rem with 1.6 line-height; small print and eyebrow labels are 0.75rem to 0.875rem, uppercase with wide letter-spacing for eyebrows.

Buttons are fully rounded pills (999px radius) with a brown outline; the primary variant is filled brown with cream text, the secondary is transparent with brown text. Cards use a generous radius of about 3rem on large editorial panels and a smaller radius near 20px on product cards. Inputs are pill-shaped with a brown hairline border. Circular icon buttons are perfect circles.

## §2 Age-verification gate

On first load, a centred overlay panel covers the page: cream card, brown outline, large radius, the wordmark at top, the line "please confirm your age to enter", the question "are you 21 or older?", and two pill buttons side by side — a filled "Yes" and an outlined "No". A small-print line under the buttons reads "by entering this site you are agreeing to the terms of service and privacy policy", with the two policy names as underlined links to `.example` addresses. Choosing "Yes" dismisses the overlay and reveals the page; choosing "No" replaces the panel content with a polite refusal message ("sorry, you must be of legal drinking age") and no way through. Remember the choice for the session only. The overlay sits above everything except nothing; the page behind it is inert while it is open. Button hover states shift border and background colour over 200ms (see §8A). The entrance animation of the panel itself was not recorded; show it without a fabricated entrance effect.

## §3 Announcement bar and header

A slim brown bar runs across the very top with cream text. It cycles between two short messages — "ship a case for $4.99" and "find solstice near you →" — each a link, with small "Previous" and "Next" arrow buttons at the left and right edges. Messages cross-slide: the outgoing message leaves over 250ms and the incoming one arrives over 400ms, both with the easing curves in §8A. Auto-advance on a slow timer and pause on hover or focus; the exact auto-advance interval was not recorded, so pick a calm interval and note it in a comment as a build choice, not a measured value.

Below it, a sticky cream header: wordmark centred on desktop, primary navigation split around it ("Buy Beer", "Buy Goods", "About" on one side; "Our Beer", "Our Story", "Find Us", "Wholesale" on the other), and icon buttons for search, account, and cart with a small item-count badge. The header background and text colour transition over 200ms when it gains a solid background on scroll, and the whole header slides away and back over 200ms with visibility toggling when scrolling down and up. On mobile the navigation collapses behind a hamburger button opening a full-height drawer; search and cart open slide-over drawers from the right. Drawer slide timings were not recorded; use the 300ms ease-in-out family already in the table for panel-adjacent transitions only where §8A assigns it, otherwise change state plainly. The cart drawer shows an empty state ("Your cart is empty", "Continue shopping" pill) and a newsletter mini-form offering a first-order discount with an email field and a "Sign Me Up" button.

## §4 Video hero with rotating headline

The hero is a full-viewport-width, roughly full-height section. Background: a muted, looping, autoplaying video placeholder box labelled `[Video: golden-hour table scene, cans being passed and poured]`, covered by a soft dark scrim. Centred over it, the headline reads "a beer for" followed by a rotating script word that cycles through five phrases: "curious drinkers", "story collectors", "culinary renegades", "balance seekers", "taste makers". Each phrase enters with a 480ms ease animation and leaves with a 380ms ease animation (rising and fading; see §8A), one phrase visible at a time, the script word set larger than the serif words around it. Under the headline, two pill buttons: filled "Buy Our Beer" and outlined cream "Find Our Beer". A small scroll cue may sit at the bottom edge; its motion was not recorded. On mobile the headline stacks, the script phrase takes its own line, and the buttons stack full-width. The video placeholder must keep a 16:9-ish crop on desktop and a taller crop on mobile so the headline never collides with the buttons.

## §5 Claims marquee

Directly under the hero, a cream strip carries a continuously scrolling row of short claims separated by small star or dot glyphs: "made from millet", "no sugar ever", "naturally gluten free", "4.2% ABV", "woman owned", "non gmo". The row also interleaves small square image placeholders labelled `[Photo: can detail]`, `[Photo: grain in hand]`, and similar. The whole strip translates horizontally in a seamless loop: measured at 22100ms per loop on desktop and 18117ms on mobile, linear, infinite (see §8A). Duplicate the content once so the loop has no visible seam, hide the duplicate from assistive technology, and pause the scroll on hover. Text is the geometric sans, lowercase, brown on cream, with the claims set at about 1.25rem.

## §6 Scroll story with floating can

A long cream section tells the story in two movements. First, an oversized two-line serif headline, "beer done / differently", with a script aside. Then two text-and-image rows: "best enjoyed with friends" with a paragraph about passing cans around a room and turning a good night into a story, beside a portrait image placeholder `[Photo: friends around a kitchen island]`; and "kind to tomorrow-you" with a paragraph about the gluten-free, sugar-free recipe being easy on the system, beside `[Photo: morning light, empty glasses]`. A second oversized headline follows across three lines: "beer that / loves / you back", with the middle word in script. Throughout this section, a product-can placeholder `[Product: single can, front label]` is fixed in the viewport and drifts as the visitor scrolls, fading in and out at the section boundaries with a 200ms ease opacity transition. The can's scroll-linked travel path was not recorded as a timed animation; implement it as scroll-position interpolation (no invented duration) and remove it entirely under reduced motion and on small screens if it would cover text. Rows alternate image side on desktop and stack image-first on mobile.

## §7 Press carousel

A white or cream band headed by a small eyebrow, "as seen in". One large serif pull-quote is shown at a time, centred, with the quoting outlet's fictional name beneath it in small uppercase sans. Five quotes rotate, along the lines of: a wellness magazine praising a beer that feels as good as it tastes; a food journal noting the alternative grain; a city weekly joking about not feeling bloated; a drinks columnist admitting surprise at the body and complexity; and a nutrition newsletter pointing out the potassium, sodium, and protein on the label. Invent outlet names in that spirit; never use real publication names. Under the quote, five dot or numbered controls ("Go to item 1" through "Go to item 5" for assistive technology) and previous/next arrow buttons. Quote changes animate over 1200ms with the easing in §8A; the first change after load was also observed at 500ms with a softer curve — use 1200ms as the steady-state value and treat the 500ms as a first-transition variant. Navigation buttons fade over 200ms on hover and disabled states. Auto-advance slowly, pause on hover, focus, or manual navigation; the interval was not recorded.

## §8 Product grid ("the solstice market")

A section headed "the solstice market" in lowercase serif with a script accent, containing a grid of four product cards: "The Picnic Tablecloth" (sale price shown with a struck-through original), "The Canvas Beer Bag", "The Doodle Cooler", and "Solstice Millet Beer" with a "From" price and a "Choose options" button instead of "Add to cart". Prices are fictional, in the $28–$110 range, formatted to two decimals. Each card: square image placeholder `[Product photo: …]`, title, price row, and a pill action button. Cards sit in a dynamic grid whose cells parallax vertically against scroll — a scroll-timeline animation, linear, with no fixed duration (recorded duration is scroll-driven; see §8A) — so neighbouring columns drift at slightly different rates. One cell may be hidden below the medium breakpoint to keep the grid balanced. Product images cross-fade and scale very slightly on hover over 200ms; the quick-buy button fades and rises over 150ms. A centred "Go Shopping" pill sits under the grid. Grid is four columns on wide desktop, two on tablet, one or two on mobile depending on card width.

## §9 News flip cards ("what's new")

A section headed "what's new" with three large flip cards. Each card front is a full-bleed image placeholder with a script caption ("new state opening", "crispy fish night", "beach bag ready") and, on touch devices, a small script "click me" hint that fades over 200ms. Activating a card flips it in 3D to a cream back carrying a serif headline, a short paragraph, and a text link: one announcing arrival in a fictional neighbouring state and where to find the beer; one about a fictional seafood restaurant serving beer-battered fish and chips made with the gluten-free beer; one about a limited crocheted beach bag made with a fictional maker. The flip is a 650ms transform with the easing in §8A, rotating on the vertical axis, with backface hidden. Cards flip on click and on Enter/Space when focused, and flip back on a second activation. Three columns on desktop, one stacked column on mobile, each card keeping a portrait aspect ratio.

## §10 Wholesale banner and social strip

A full-bleed brown band with a large cream serif headline split over two lines, "want solstice / on your menu?", and an outlined cream pill, "Wholesale Inquiries", linking to a `.example` address. Below it, a social section: the handle "@drinksolstice" in large script, a one-line motto about balance in glasses and zero regrets in the morning, and a row of square social-tile placeholders labelled `[Social photo: …]`. Tiles widen slightly on hover with a 500ms ease-in-out width transition (desktop only; disable where hover is unavailable). No real social network names or logos appear anywhere; the tiles are generic.

## §11 Floating music pill

Fixed to a bottom corner, a small pill labelled "Now Playing" with a pulsing green dot (`#1DB954`, the only place this colour appears) and a plus/minus toggle. Activating it opens a player panel that slides up over 550ms with a springy overshoot curve while fading in over 400ms; a circular vinyl placeholder `[Artwork: playlist cover]` drops in over the same 550ms curve. The pill label's background and text colour transition over 200ms on hover, and the dot pulses on a 2000ms ease-in-out infinite loop. The panel contains only placeholder artwork, a fictional playlist title, and inert play/skip glyphs — no real streaming service name, logo, or embed. On mobile the panel becomes a bottom sheet; a reduced-motion variant removes the slide and pulse.

## §12 Footer

A brown or cream footer in three bands. Top: a newsletter block — script line "we email like we drink: responsibly", serif line "sign up for 5% off your first order", an email input and a "Subscribe" pill; the button fades over 200ms on hover. Middle: link columns headed "Solstice World" (buy beer, buy goods, our story, our beer, find us), "connect" (social handle and email `hello@solsticegrain.example`), and "Help" (faq, contact, shipping & return, wholesale, referral for 10%). Footer links transition underline colour over 200ms. Bottom row: "© 2026 Solstice Grain Co.", "Privacy Policy", "Terms & Conditions", and a small "Site by" credit to a fictional studio. All footer links point to in-page anchors or `.example` addresses.

## §8A Motion Table

Timings below are reconciled from rendered animation capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Auto-cycle | Announcement message (outgoing) | Slide/fade out | 250ms | cubic-bezier(0.55, 0.055, 0.675, 0.19) | Rendered, both viewports |
| Auto-cycle | Announcement message (incoming) | Slide/fade in | 400ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Rendered, both viewports |
| Auto-cycle | Hero rotating script phrase (in) | Rise and fade in | 480ms | ease | Rendered, both viewports |
| Auto-cycle | Hero rotating script phrase (out) | Rise and fade out | 380ms | ease | Rendered, both viewports |
| Continuous | Claims marquee strip, desktop | Horizontal loop | 22100ms | linear | Rendered |
| Continuous | Claims marquee strip, mobile | Horizontal loop | 18117ms | linear | Rendered |
| Scroll | Product-grid cells | Vertical parallax, scroll-timeline driven | not recorded (scroll-driven, no fixed duration) | linear | Rendered + stylesheet |
| Scroll boundary | Floating can in scroll story | Opacity fade | 200ms | ease | Rendered + stylesheet |
| Auto/manual | Press quote change | Crossfade/slide | 1200ms | cubic-bezier(0.55, 0.055, 0.675, 0.19) per keyframe | Rendered, both viewports |
| First change | Press quote change | Crossfade/slide | 500ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Rendered once per viewport |
| Hover/focus | Press navigation buttons | Opacity | 200ms | ease | Rendered + stylesheet |
| Click/tap/Enter | News flip card | 3D rotateY flip | 650ms | cubic-bezier(0.4, 0, 0.2, 1) | Stylesheet |
| Touch hint | "click me" script hint | Opacity | 200ms | not recorded | Stylesheet |
| Hover | Product card image | Opacity + transform | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | Stylesheet |
| Hover | Quick-buy button | Opacity + transform rise | 150ms | ease-in-out | Stylesheet |
| Hover | Social tile | Width widen | 500ms | ease-in-out | Rendered (desktop) |
| Click | Music player panel | Slide up | 550ms | cubic-bezier(0.34, 1.56, 0.64, 1) | Stylesheet |
| Click | Music player panel | Fade in | 400ms | ease | Stylesheet |
| Click | Vinyl artwork in panel | Slide down | 550ms | cubic-bezier(0.34, 1.56, 0.64, 1) | Stylesheet |
| Continuous | Music pill live dot | Pulse | 2000ms, infinite | ease-in-out | Rendered + stylesheet |
| Hover | Music pill label | Background + colour | 200ms | ease | Stylesheet |
| Scroll | Sticky header | Transform + visibility hide/show | 200ms | ease-in-out | Rendered + stylesheet |
| Scroll | Header background/colour | Background + colour | 200ms | ease-in-out | Stylesheet |
| Hover | Buttons (general) | All properties | 200ms | ease-in-out | Stylesheet |
| Hover | Outline/brand buttons | Border + underline colour | 250ms | ease | Rendered + stylesheet |
| Hover | Text links | Colour + underline growth | 300ms | ease-in-out | Stylesheet |
| Hover | Age-gate buttons | Border/background/underline colour | 200ms | ease-in-out (confirm) / ease (decline) | Rendered |
| Focus | Floating form label | Transform | 150ms | ease-in-out | Rendered + stylesheet |
| Hover | Footer newsletter button, footer links | Opacity / underline colour | 200ms | ease | Stylesheet |
| Load | Age-gate panel entrance | — | not recorded | not recorded | Not observed |
| Click | Search/cart/menu drawers | Slide | not recorded | not recorded | Not observed as timed events |
| Auto-advance | Announcement and press timers | Interval between changes | not recorded | — | Not measured |
| Scroll | Floating can travel path | Position interpolation | not recorded (scroll-linked) | — | Not a timed animation |

## Responsive

Two rendered viewports anchor this specification: desktop at 1440×900 and mobile at 390×844, both captured with the full page scrollable (roughly 7,300px tall on desktop, 7,900px on mobile). Stylesheet breakpoints cluster at 700px, 750px, 900–1000px, and 1150px; tablet behaviour between the two captured sizes is inferred from those breakpoints, not directly rendered, and should be treated as breakpoint-inferred. Expected behaviour: below about 1000px the header navigation collapses to a hamburger and the product grid drops to two columns; below about 750px the hero headline stacks with the script phrase on its own line, story rows stack image-first, flip cards become a single column, the music panel becomes a bottom sheet, and footer columns stack. The marquee loop is faster on mobile (18117ms) than desktop (22100ms); switch duration at the same breakpoint where the strip's type size changes. The floating can must never cover body text on narrow screens — shrink it, move it to an edge, or hide it below 750px. Touch targets stay at least 44px; the flip-card "click me" hint appears only where hover is unavailable.

## What does not exist

- No cookie or consent banner of any kind.
- No real brand, product, publication, restaurant, retailer, streaming-service, or social-network names, logos, or links; everything named here is fictional.
- No real photography, video, or audio files; all media are labelled placeholders.
- No checkout, payment, account, or search-results functionality; drawers show static empty states and the newsletter forms do not submit anywhere.
- No blog index, product detail pages, or additional routes; this is the homepage only, with in-page anchors and `.example` links.
- No invented motion: any effect marked "not recorded" in §8A ships without a fabricated duration.

## Build

Build a single page with semantic landmarks (`header`, `main`, `section` per numbered block, `footer`), the age gate as a modal dialog, and the drawers and music panel as labelled regions. Implement the announcement cycle, rotating headline, marquee, press carousel, flip cards, floating can, and music pill in vanilla script with timers cleaned up on `prefers-reduced-motion` and on page hide. Keep the marquee and headline loops seamless and pausable. Use CSS custom properties for the six measured colours and the three type voices so the palette stays exact. Placeholder boxes carry their labels as visible text, not only as attributes, so the page reads correctly with no assets at all.

## Verify

- Age gate appears on first load, "Yes" reveals the page, "No" shows the refusal, and the page behind is inert while the gate is open.
- Announcement messages alternate with 250ms out / 400ms in; hero phrases cycle through all five with 480ms in / 380ms out.
- Marquee loops seamlessly at 22100ms on desktop width and 18117ms on mobile width, pauses on hover, and stops under reduced motion.
- Press carousel advances through five quotes at 1200ms, dots and arrows work by keyboard, and auto-advance pauses on interaction.
- Flip cards flip at 650ms by click and keyboard; the "click me" hint shows only on touch.
- Product grid cells parallax on scroll without causing horizontal overflow; quick-buy appears on hover and focus.
- Music pill dot pulses at 2000ms; the panel slides at 550ms with the overshoot curve and closes cleanly.
- Only the six measured hex colours appear in the stylesheet; no real brand names, no real domains, and no consent banner anywhere in the output.
- At 390px wide nothing overlaps, the floating can does not cover text, and all touch targets are at least 44px.
