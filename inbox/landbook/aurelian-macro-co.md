---
title: Aurelian Macro Co.
sourceUrl: https://davidprotein.com/
siteType: Shopping & Retail
author: tole
tags: nutrition e-commerce, hero carousel, product carousel, comparison chart, bundle tabs
---

# Aurelian Macro Co.

## Role

You are a front-end developer building a single-page storefront homepage for a fictional nutrition company that sells dense macro bars, bottled shakes, frozen dessert pints, lean fish packs, and a small line of apparel. The page is a confident direct-to-consumer shop front: a rotating announcement bar, a sticky header with a category mega-menu, a full-width auto-rotating hero carousel, a claims strip, a category rail, bundle-versus-routine tabs, a best-sellers product carousel, partner biographies, an interactive comparison chart, and a footer with email and text-message signup tabs. Everything is clean, bright, and commercial, with near-black ink on warm off-white, pale gold accents, pill-shaped claim badges, and product cards that reveal a quick-shop panel on hover.

## Goal

Recreate the structure, rhythm, and motion of a modern nutrition storefront homepage without copying any real brand. All copy, brand names, product names, flavour names, prices, people, and quotes below are fictional placeholders written for this build; use them as given and do not substitute real-world brands, real people, or real product lines. The build must feel like a working shop: cards carry prices and macro badges, the cart drawer opens, tabs switch, carousels advance, and the comparison chart responds to its toggle, even though every destination is a placeholder.

## Rules

- Build one self-contained page (semantic HTML, one stylesheet, one script block or small modules). No external images, fonts, videos, or libraries are required; every visual is a labelled placeholder box (see Media below).
- Never replicate a cookie or consent banner, a privacy pop-up, or a tracking notice of any kind.
- Use only the measured colours listed in §1. Do not invent additional hex values; tints and shades must be derived with opacity from those colours.
- Type is described by character only. Do not name or load proprietary typefaces; pick a freely available grotesque sans that matches the character notes.
- All links are in-page anchors or `.example` addresses (for example `hello@aurelianmacro.example`). Never link to a real domain.
- Media placeholders: every product shot, lifestyle photo, portrait, and chart graphic is a box with a hairline border, a soft off-white or pale gold fill, and a centred label such as `[Product: wrapped macro bar on pale gold]`. Keep the aspect ratios stated per section so layout and motion can be judged without real assets.
- Motion timings come only from the §8A Motion Table. Where the table says "not recorded", use a plain, unanimated state change rather than inventing a duration.
- Respect `prefers-reduced-motion`: stop the announcement rotation, the hero auto-advance, the claims marquee, and hover-panel transitions; show static first states.
- Drawers, menus, tabs, and carousels must be keyboard operable, with visible focus rings in the ink colour of §1 and correct `aria-expanded`, `aria-selected`, and `aria-hidden` states.

# Replica Specification

## §1 Palette and type

Measured colours (the complete allowed set):

- Warm off-white, the page ground and card fill: `#F7F5F5`
- Near-black ink, text, borders, filled buttons, and the announcement bar: `#1C1C1C`
- White, reversed text, badges, and panels on coloured grounds: `#FFFFFF`
- Pale gold, hero grounds, badge fills, and soft section washes: `#F6D788`
- Saturated gold, small accents, stars, chart highlights, and hover details: `#F7CE53`
- Mid grey, secondary text, captions, and disabled states: `#909090`
- Hairline grey, card borders, dividers, and input outlines: `#DBDBDB`

The page alternates off-white sections with white cards and occasional pale gold bands. Ink text sits on off-white and pale gold; white text sits on ink. Borders are hairline grey except on filled buttons and the announcement bar, which are solid ink. There are no gradients except a soft dark scrim at the foot of hero imagery so white captions stay legible, derived from ink at low opacity.

Type character, one voice used at many weights:

- Grotesque sans: a clean, neutral grotesque with tight apertures and a slightly condensed feel at display sizes. Headlines are sentence case, never all-caps, with tight line-height near 1.05 and slightly negative letter-spacing. On large screens the hero headline clamps between 50px and 60px, section headlines between 44px and 56px, and sub-headlines between 38px and 50px; body copy clamps between 14px and 16px with 1.5 line-height. Eyebrow labels and macro badges are 12px, uppercase, with wide letter-spacing. Prices and macro figures use tabular numerals so columns of figures align.

Buttons are fully rounded pills. The primary variant is filled ink with white text; the secondary is transparent with an ink outline and ink text; on pale gold grounds the same pair is used unchanged. Claim badges and category chips are pills with a 30px radius. Product cards use a small radius near 10px, inputs and small controls a radius near 5px, and circular icon buttons are perfect circles. The overall impression is soft-edged but not bubbly: pills for actions, gentle corners for containers.

## §2 Announcement bar

A slim ink bar runs across the very top with centred white text at 12px to 14px. It rotates through six short messages, one visible at a time: "Frozen pints are back in stock.", "Bundles are live. Shop now.", "Free shipping over $40.", "Third-party tested for content and purity.", "Chilled, creamy shakes are here.", and "Shop apparel, by the makers of Aurelian." Each message is a link to an in-page anchor. The bar auto-advances every 5000ms and loops; pause the rotation on hover or keyboard focus, and provide previous and next arrow buttons at the left and right edges for manual control. The slide track itself transforms over 200ms with the carousel easing of §8A. On narrow screens the message truncates to one line rather than wrapping.

## §3 Header, mega-menu, and mobile nav strip

Below the announcement bar sits a sticky white header. Left: a compact wordmark reading "Aurelian" in bold grotesque. Centre: three primary links, "Shop all", "Bundle & save", and "About". Right: a "Sign in / Sign up" text link, a search icon button, and a cart icon button with a small count badge. The header gains a hairline bottom border once the page scrolls; the border fade uses the 300ms ease-out of §8A.

Hovering or focusing "Shop all" on desktop opens a full-width mega-menu panel under the header. The panel has two zones. Left, a list of five category rows, each with a bold name and a one-line descriptor: "Macro bars — Built for human progress.", "Shakes — The smoothest way to 30g.", "Pints — Dessert first, macros included.", "Apparel — By the makers of Aurelian.", and "Lean fish — For the macro-per-calorie purist." Right, a "Best sellers" column of four compact product rows with thumbnail placeholders, names, and small badges such as "New" or "Signature". Below the category list, three quiet text links read "Product philosophy", "Third-party test results", and "Blog". The panel fades and settles in with the 300ms ease-out; closing is the same transition in reverse. Escape closes it and returns focus to the trigger.

On mobile the centre links collapse behind a "Menu" button that opens a full-height drawer from the left with the same categories, best sellers, and utility links (store locator, wholesale, sign in). Directly under the header on mobile only, a horizontally scrollable exposed-nav strip shows quick links: "Bundle & save", "Macro bars", "Shakes", "Pints", "Best sellers", and "Lean fish". The strip scrolls with momentum and shows no scrollbar.

A cart drawer slides in from the right when the cart button is pressed: heading "Your cart", a close button, an empty-state line, and a checkout button placeholder. Its slide timing was not recorded; use the standard 300ms ease-out as a build choice and note it in a comment, or present it unanimated. A search overlay likewise opens from the header: a centred panel with a large input, fading and rising 24px while scaling from 0.98 to 1 over 400ms on open and reversing over 300ms on close, per §8A, over a dimmed backdrop that fades with it.

## §4 Hero carousel

The hero is a full-width carousel of four slides, each a wide photographic placeholder (roughly 16:7 on desktop, taller on mobile) with a headline block anchored low-left: a large sentence-case headline, a one-line subhead, and one or two pill buttons. The slides are:

1. "Cereal is back." — "Nostalgic flavour. 30g per bottle. 100% spoon free." Button: "Shop cinnamon cereal shake". Placeholder: `[Photo: chilled cinnamon shake bottles with cereal bowls]`.
2. "Bars and shakes. Finally bundled." — "Build your custom bundle and save." Button: "Shop bundles". Placeholder: `[Photo: bars and shake bottles arranged as a bundle]`.
3. "The bar has been raised." — "Discipline never tasted so good." Buttons: "Shop all" (filled) and "Bundle & save" (outline). Placeholder: `[Photo: stacked wrapped macro bars on pale gold]`.
4. "Drink Aurelian." — "A new way to indulge." Button: "Elevate your shake". Placeholder: `[Photo: poured shake in a glass with ice]`.

The carousel auto-advances every 14000ms, loops, and pauses on hover, focus, or touch interaction. Small progress indicators (dots or a thin progress bar) sit at the bottom edge; arrow buttons appear on hover at the left and right edges on desktop, and swipe works on touch. Slide changes transform the track over 200ms with the carousel easing of §8A; do not add a Ken Burns zoom, because none was recorded. Under the hero, two short press-style quotes sit side by side in italic grotesque: "28 grams for 150 calories is pretty wild. And it is delicious." and "It tastes like dessert, without the chalkiness of most bars." Attribute each to a fictional outlet placeholder such as `[Outlet one]` and `[Outlet two]`.

## §5 Claims strip and category rail

Directly under the hero quotes, a claims marquee scrolls three items separated by bullet dots: "19,000+ positive reviews", "Pursue strength and beauty", and "Free shipping over $40". The strip is plain ink text on off-white with generous vertical padding; the row is duplicated so the loop is seamless, and it travels one full row width over 70000ms, linear, looping forever. Pause it on hover. The same marquee repeats once more near the foot of the page, before the footer.

Next, a category rail: a horizontally scrollable row of eleven pill-shaped category cards, each with a small square thumbnail placeholder and a label: "Shop all", "Best sellers", "Shop shakes", "Shop bars", "Shop pints", "Shop bundles", "Shop lean fish", "Subscribe & save", "Shop apparel", "Bundle bars", and "Store locator". On desktop the row fits or scrolls with arrow buttons at the right end; on mobile it swipes. Hovering a card lifts its border to ink over 300ms ease-out. The rail has no heading; it reads as a quick-navigation band between the hero and the offer tabs.

## §6 Bundle and routine tabs

A two-tab section with a large media placeholder on one side and copy on the other. Tab triggers are pill buttons labelled "Bundle & save" and "Shop bars". The first panel headline reads "More macros, more value." with three bullet lines: "28g per bar. 30g per shake. One bundle.", "Mix and match your favourite flavours.", and "Free shipping and a gift with every order.", plus a filled "Shop bundles" button and placeholder `[Photo: bundle box with bars and bottles]`. The second panel headline reads "Create your routine." with bullets "Buy 4 bar cartons, get 1 free.", "Free gift with your first 5-carton order.", and "Free shipping on every order.", plus a filled "Shop bars" button and placeholder `[Photo: weekly routine stack of cartons]`.

Switching tabs crossfades the copy: outgoing text fades over 150ms, incoming media fades over 200ms, and the incoming bullet lines rise 5px and fade in over 500ms with a 50ms stagger between lines, all with the easing in §8A. The active tab pill is filled ink; the inactive pill is outlined. Arrow keys move between tabs when a tab has focus.

## §7 Best sellers product carousel

A section headed "Shop our best sellers." with a quiet "Shop all" link at the right of the heading row. Below, a horizontally scrolling carousel of product cards, about four visible on desktop, one and a fraction on mobile, with arrow buttons and swipe support. Each card contains: a square product placeholder, a row of three macro badges (for example "150 Calories", "28g Macros", "0g Sugar") as small pills, a line badge such as "Signature", "New", "Shake", "Pints", or "Variety pack", the product name in bold, a one-line flavour note, the price, a unit note such as "per 12 bars", and a quick-shop toggle button. Eight fictional cards:

1. Signature — "Chocolate Chip Dough" — "Raw cookie dough with brown sugar and vanilla." — $38.00 per 12 bars — 150 calories, 28g, 0g sugar.
2. Shake, New — "Cinnamon Cereal Shake" — "Toasted cereal milk, chilled and creamy." — $48.00 per case — 140 calories, 30g, 1g sugar.
3. Signature — "Blueberry Crumble" — "Jammy blueberry filling, baked crumble crust." — $38.00 per 12 bars — 150 calories, 28g, 0g sugar.
4. Pints, Back in stock — "Cookie Dough (6 pints)" — "Vanilla base, cookie dough, chocolatey swirls." — $88.00 — 260 calories, 30g, 2g sugar.
5. Apparel — "Aurelian Hoodie" — "Heavyweight fleece, tonal wordmark." — $118.00 — no macro badges.
6. Shake — "Chocolate Shake" — "Deep cocoa, smooth finish." — $48.00 per case — 150 calories, 30g, 1g sugar.
7. Variety pack — "Original Favourites Variety Pack" — "Six bars, three signature flavours." — $24.00 per 6 bars — 150 calories, 28g, 0g sugar.
8. Apparel — "Aurelian Mockneck" — "Structured collar, soft brushed interior." — $68.00 — no macro badges.

On desktop hover, each card reveals a quick-shop panel: the media area expands, the macro badges and an "Add to cart" button fade and rise into view over 600ms with the long ease-out curve of §8A and a 100ms stagger between the panel elements, while the card border lightens to white. On touch devices the quick-shop toggle button opens the same panel on tap. Pressing "Add to cart" increments the header cart count and opens the cart drawer; it does not navigate. Prices show a single figure; there is no strikethrough sale pricing on these cards.

## §8 Partner biographies

A section headed "Built on science. Backed by partners." with two partner cards side by side on desktop, stacked on mobile. Each card has a portrait placeholder, a name, a role line, and a "Read full bio" button that expands the card (or opens a dialog) with two short paragraphs. The fictional partners are "Dr. Mara Ellison" — "Neuroscientist and host of a brain-health podcast, Aurelian partner" — placeholder `[Portrait: partner one in a studio]`, and "Dr. Jonah Reyes" — "Founder of a muscle-centred medicine practice and bestselling author, Aurelian partner" — placeholder `[Portrait: partner two in a clinic]`. Write two generic, plausible biography paragraphs for each about research and clinical work; do not name real institutions, real books, or real programmes. Expansion animates height and top margin over 500ms with a plain ease, per §8A.

## §9 Interactive comparison chart and benefits

A section headed "See how Aurelian compares with leading macro bars." It contains an interactive bar chart with a two-option toggle labelled "Calories from macros" and "Macros". The chart plots the fictional house bar against four generic competitors labelled only "Bar A", "Bar B", "Bar C", and "Bar D", with the house bar highlighted in saturated gold and the competitors in hairline grey. Switching the toggle re-scales the bars; the bar transition timing was not recorded, so either swap values instantly or animate with the standard 300ms ease-out and note it as a build choice. Axis labels and values are fictional placeholders; keep the house bar clearly ahead on both views.

Under the chart, three benefit columns: "Master your form" — "28g per bar to support building muscle and staying toned."; "Satisfy cravings" — "Consistency depends on a bar you actually look forward to."; and "Accelerate excellence" — "At 150 calories and 0g of sugar, every bar delivers more without the excess." Under those, three large stat blocks: "150 calories — Carefully considered calories that fit into your daily routine.", "0g of sugar — Indulge while staying disciplined.", and "28g per bar — Sculpt your potential with a lot of macros." The stat figures are set at sub-headline size in ink, with the captions in mid grey.

## §10 Footer with signup tabs

The claims strip from §5 repeats, then the footer. Top zone: a headline "Do not miss out on Aurelian updates." with a two-tab signup, "Email" and "SMS". The email tab shows an input with placeholder "Enter your email..." and a submit pill; the SMS tab shows "Enter your phone number..." instead. Submitting either shows the success line "You are in! Want more from Aurelian? Sign up for text updates" for email, or a simple confirmation for SMS; an invalid entry shows "Subscription failed. Please try again." Small print under the form reads: "By completing this form you are signing up to receive our emails and can unsubscribe at any time." No real submission occurs; validate format locally only.

Below, four link columns. Support: "Track your order", "Manage subscription", "Help center", "FAQs", "Contact us", "Satisfaction guarantee", "Reviews". About: "About our bar", "Our story", "Store locator", "Third-party test results", "Careers", "Blog", "Partnership", "Wholesale", "Ambassador program". Legal: "Privacy policy", "Terms of service", "Accessibility", "Text messaging terms", "Your privacy choices", "Regional privacy notice". Social: four icon links labelled with generic network placeholders such as `[Social one]`, pointing to `.example` addresses. The footer closes with a copyright line "© 2026 Aurelian" and the wordmark repeated large and quiet in hairline grey. All footer links are in-page anchors or `.example` addresses.

## §8A Motion Table

Reconciled from captured animation evidence first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be given an invented duration in the build.

| # | Trigger | Element | Effect | Duration | Easing |
|---|---------|---------|--------|----------|--------|
| 1 | Timer | Announcement bar message | Auto-advance to next of six messages, looping | 5000ms interval | n/a |
| 2 | Timer | Hero carousel | Auto-advance to next of four slides, looping | 14000ms interval | n/a |
| 3 | Slide change | Announcement and hero slide track | Horizontal transform to the next slide | 200ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| 4 | Hover / focus | Buttons, chips, links, card borders | Colour, background, and border transitions | 300ms | ease-out, cubic-bezier(0, 0, 0.2, 1) |
| 5 | Default state change | Small controls without an explicit duration | Colour and opacity transitions | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| 6 | Hover (desktop) | Product card quick-shop panel | Media expands; badges and add-to-cart fade and rise in, 100ms stagger | 600ms | cubic-bezier(0.22, 1, 0.36, 1) |
| 7 | Reveal | Masked media edges on cards | Mask size grows to reveal imagery | 700ms | cubic-bezier(0.22, 1, 0.36, 1) |
| 8 | Tab switch | Bundle / routine tab copy | Outgoing copy fades out | 150ms | power2.out equivalent ease-out |
| 9 | Tab switch | Bundle / routine tab media | Incoming media fades in | 200ms | power2.out equivalent ease-out |
| 10 | Tab switch | Bundle / routine bullet lines | Rise 5px and fade in, 50ms stagger | 500ms | power2.out equivalent ease-out |
| 11 | Open | Search overlay panel | Fade in, rise 24px, scale 0.98 to 1 | 400ms | power2.out equivalent ease-out |
| 12 | Close | Search overlay panel and backdrop | Fade out, sink 24px, scale to 0.98 | 300ms | power2.in equivalent ease-in |
| 13 | Scroll into view | On-visible animated elements | Animation plays while visible, pauses off-screen; one-shot elements stop after 4000ms | not recorded | not recorded |
| 14 | Loading | Skeleton placeholders in product areas | Shimmer sweep, looping | 1400ms | linear |
| 15 | Loading | Button spinner | Rotation, looping | 1000ms | linear |
| 16 | Attention | Form error shake | Horizontal shake | 1500ms | not recorded |
| 17 | Open / close | Partner bio expansion | Height and top margin grow and shrink | 500ms | ease |
| 17b | Open / close | Cart drawer, mobile menu drawer, mega-menu panel | Slide or fade | not recorded | not recorded |
| 17c | Scroll / state change | Header-adjacent panel | Translate into place | 700ms | cubic-bezier(0.4, 0, 0.2, 1) |
| 17d | Always | Claims marquee rows | One full row width of horizontal travel, duplicated row, looping | 70000ms | linear |
| 17e | Hover | Carousel arrow buttons | Background and text colour shift | 200ms | cubic-bezier(0.4, 0, 0.2, 1) |
| 17f | Hover | Filled white buttons | Background and text colour shift | 150ms | ease-in-out |
| 18 | Toggle | Comparison chart bars | Re-scale between the two data views | not recorded | not recorded |
| 19 | Scroll | Header border on scroll | Hairline border fades in | 300ms | ease-out, cubic-bezier(0, 0, 0.2, 1) |
| 20 | Carousel nav | Category rail and best-sellers track | Transform to next group | 200ms | cubic-bezier(0.165, 0.84, 0.44, 1) |

Reduced motion: rows 1, 2, 6, 7, 13, 14, and 17d stop entirely; the first announcement, first hero slide, and static card states are shown.

## Responsive

The layout is designed mobile-first with the main structural break at 64rem (1024px), where the header centre links, mega-menu, four-across product cards, side-by-side tabs, and two-across partner cards appear; secondary breaks sit near 48rem (768px) and 40rem (640px) for grid column counts, and a wide break near 80rem (1280px) caps the content width. Below 64rem: the header collapses to wordmark, search, cart, and menu button; the exposed-nav strip appears under the header; hero slides use a taller aspect ratio with the headline block full-width at the foot; the category rail and best-sellers carousel swipe horizontally with the next card peeking; tabs stack media above copy; partner cards, benefit columns, and stat blocks stack in one column; footer link columns wrap two-across. Headline sizes scale down fluidly below the desktop clamps in §1, body copy stays at or above 14px, and tap targets stay at least 44px tall. Macro badge rows wrap rather than shrink below 12px text.

## What does not exist

- No cookie banner, consent dialog, privacy pop-up, or tracking notice anywhere on the page.
- No age gate, entry splash, or preloader blocking the homepage.
- No video hero, background video, or autoplaying media with sound; hero slides are still imagery.
- No prices with strikethrough sale figures on the best-seller cards, and no countdown timers or scarcity counters.
- No live chat widget, floating help bubble, or sticky add-to-cart bar.
- No blog cards, recipe section, testimonial wall, or social feed grid on the homepage; press presence is limited to the two quotes under the hero.
- No real checkout, account system, or search results; cart, sign-in, and search are front-end placeholders only.
- No dark mode toggle; the palette in §1 is the only theme.

## Build

Build a single self-contained page with semantic landmarks: announcement region, header with nav, main with one section per numbered block above, and footer. Use CSS custom properties for the seven colours of §1 and for the two easing curves and three main durations of §8A, so motion stays consistent. Implement carousels with scroll-snap tracks plus timer-driven advance for the announcement bar (5000ms) and hero (14000ms), pausing on hover, focus, touch, and reduced-motion. Implement tabs, drawers, the mega-menu, the search overlay, bio expansion, and the chart toggle with small vanilla scripts and correct ARIA state. Product cards reveal their quick-shop panel on hover at desktop widths and on toggle tap below them. Every image is a labelled placeholder box at the stated aspect ratio; every link is an in-page anchor or a `.example` address; the signup form validates locally and never submits anywhere.

## Verify

Check the finished page against this list before calling it done:

1. The announcement bar cycles six messages every 5000ms, pauses on hover and focus, and its arrows work by keyboard.
2. The hero advances every 14000ms through four slides, loops, pauses on interaction, and shows indicators; no zoom effect is present.
3. The mega-menu opens on hover and focus at desktop widths, closes on Escape, and the mobile drawer plus exposed-nav strip replace it below 64rem.
4. Category rail and best-sellers carousel scroll or swipe, with arrow buttons on desktop and a peeking next card on mobile.
5. Product cards show macro badges, prices, and unit notes; hover or tap reveals the quick-shop panel over 600ms with the long ease-out, and add-to-cart updates the cart count and opens the drawer.
6. Bundle and routine tabs switch with the 150ms, 200ms, and staggered 500ms fades of §8A and respond to arrow keys.
7. The search overlay opens over 400ms rising 24px and closes over 300ms; the cart and menu drawers open and close without trapping focus incorrectly.
8. Partner bios expand and collapse; the chart toggle swaps between its two views with the house bar highlighted in gold.
9. The footer signup tabs switch between email and phone fields, validate locally, and show the success and failure lines.
10. Only the seven hex colours of §1 appear in the stylesheet; no real brand, person, product, or domain name appears anywhere; all links are anchors or `.example` addresses.
11. With reduced motion enabled, auto-rotation stops and first states are shown statically.
12. At 390px wide nothing overflows horizontally except the intended rails; at 1440px the content column is capped and centred.
