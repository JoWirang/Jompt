---
title: Vantage Court Collection by Alderline
sourceUrl: https://www.theroger.com
siteType: E-commerce
author: tole
tags: tennis, footwear, collection, editorial, sportswear
---

# Vantage Court Collection by Alderline

## Role

You are a senior front-end engineer and visual designer building a single, polished collection landing page for a premium athletic footwear label. You work from this specification alone: every brand name, person, product, price, and story below is fictional, and every photograph or film is a labelled placeholder box that a later asset pass will replace. Match the layout rhythm, typographic scale, colour discipline, and motion behaviour described here as closely as a static build allows, and keep the page fast, accessible, and fully responsive.

## Goal

Build one long scrolling page that sells a tennis-inspired shoe collection co-created with a retired fictional champion, Milo Varen. The page must move a visitor through a clear funnel: a full-bleed hero announcing the collection, an editorial introduction to competition-grade court shoes, a flagship performance model feature with a film placeholder, a short champion quote, an off-court lifestyle model feature, a children's mini-collection teaser, a related-stories carousel, a mission statement, a newsletter signup, and a dense utility footer. Two shopping paths, men's and women's, repeat at every product moment. The tone is calm, confident, and minimal: huge white space, black type, and photography doing the persuading.

## Rules

- Use only the fictional names, copy, and prices in this specification. Do not add real brands, real athletes, real retailers, or real publication names anywhere.
- Every image and film is a labelled placeholder box with its aspect ratio and a short description of the intended shot written inside it. No external image URLs, no stock-photo links, no embedded third-party media.
- Links are inert placeholders pointing at fictional paths such as `/shop/men`, `/shop/women`, `/stories/club-takeover`, or an address ending in `.example`, for example `hello@alderline.example`. Never link to a real store.
- No cookie banner, no consent popup, no discount modal, no chat widget, no exit-intent overlay. The page loads clean and stays clean.
- No prices in a real checkout, no cart drawer logic, no account system. Buttons may show a pressed state but must not navigate away.
- Respect `prefers-reduced-motion`: when it is set, disable entrance fades, carousel sliding, and hover scaling, and show all content in its final state immediately.
- Keep keyboard focus visible at all times with a clear outline in the accent blue, and keep a skip-to-content link as the first focusable element.
- Semantic landmarks throughout: one header, one main, one footer, labelled navigation regions, and a single top-level heading hierarchy that never skips a level for visual effect alone. Where this specification shows display lines at different sizes, style them with classes rather than extra heading levels.

# Replica Specification

## §1 Palette and type

The palette is a strict monochrome system with one functional accent. Measured values, and the only hex values permitted in the build:

- `#fff` — page background, card surfaces, text reversed out of photography.
- `#000` — primary text, primary buttons, footer text, icon strokes.
- `#333` — secondary body text and supporting paragraphs.
- `#666` — captions, meta labels, muted footer links, placeholder-box labels.
- `#e5e5e5` — hairline dividers, card borders, input borders, placeholder-box fills at low emphasis.
- `#f0eceb` — warm off-white panel fill behind the children's teaser and story cards, used sparingly so the page still reads white.
- `#2f7efe` — accent blue reserved for focus outlines, text links inside body copy, and small interactive highlights. It is never a background for large areas and never a button fill.

Do not introduce clay reds, grass greens, or court-surface colours as UI colours; any colour beyond the list above must come from inside the placeholder photography descriptions, not from CSS.

Typography uses three voices, all described by character rather than by name. The primary voice is a clean, neutral grotesque sans with tight letter-spacing on large sizes (about -0.01em to -0.02em), regular weight for body copy, medium for navigation, and bold for headlines and buttons. The secondary voice is a monospace used only for tiny uppercase labels, eyebrows, prices, and footer column headings, with slightly opened letter-spacing. The third voice is an elegant serif, used once, for the champion quote, set large with generous line-height. Type scales fluidly: body copy sits near 16–20px, supporting headlines near 26–42px, section headlines near 42–53px, and the largest display lines near 53–68px, all using clamp-style fluid sizing between phone and desktop widths. Headlines are sentence case, never all-caps, and never letter-spaced wide. Buttons use bold 14–16px sans text. Line-height is tight on display lines (about 1.05) and comfortable on paragraphs (about 1.5).

Corners are mostly square. Photography and placeholder boxes have no rounding. Buttons are fully rounded pills. Small chips and inputs use a modest radius near 8px. Shadows are absent except for a very soft elevation under the sticky header once the page has scrolled, and under story cards on hover if any.

## Header and navigation

A slim sticky header sits at the top in white with a hairline bottom divider. At the left, a compact wordmark placeholder reading "ALDERLINE" in bold grotesque letters. In the centre on desktop, a horizontal navigation row: New arrivals, Men, Women, Kids, Sports, Stories. At the right, three icon buttons with text labels for assistive technology: Search, Account, Bag, with the bag showing a small count badge that starts at zero and is hidden when empty. Below the main bar, a thin announcement strip in black with white 12px text reading "Free returns within 60 days, no questions asked."; the strip runs as a very slow ticker (see §8A) with a pause/display control. For phone widths the centre navigation collapses behind a hamburger button on the left, the wordmark centres, and only Search and Bag remain on the right. The header height is about 64px on desktop and 56px on phone. Navigation links underline on hover; the underline grows from the left. The header never changes colour over the hero; it stays white from the first pixel.

## Hero: the collection announcement

The hero is a full-bleed photographic panel, roughly viewport height on desktop and about 70 percent of viewport height on phone, filled with a placeholder box labelled "Placeholder photograph, 16:9 — low angle across a hard court at dawn, a pair of white court shoes in the foreground, net tape crossing the frame, soft morning haze." A dark gradient scrim rises from the bottom third so white text stays legible. Bottom-left, inside a generous page gutter, sits the eyebrow in monospace uppercase: "ALDERLINE × MILO VAREN". Below it the display headline, two lines maximum: "The Vantage Court Collection". Below that a single supporting line in 18–20px: "High performance. Timeless style. Unmistakably Varen." Below that, two pill buttons side by side: a white filled pill with black text, "Shop men's", and an outlined white pill with white text, "Shop women's". For phone the buttons stack full-width. No carousel, no video autoplay, no scroll indicator arrow; the hero is one still, confident frame.

## Editorial introduction: competition-grade court shoes

Directly under the hero, a white editorial block with large vertical padding. A two-column layout on desktop: the left column holds a section headline, "Competition-grade tennis shoes", at about 42–53px; the right column holds one paragraph in `#333` at 18px: "Feel the momentum shift under your feet. Our high-performance court shoes, co-created with Milo Varen, pack a second generation of upgrades into every stitch. From slow clay to fast hard court, get ready to move like weather." Under the paragraph, a text link with a small arrow, "Own the hard court", in black bold with an underline offset. For phone the columns stack, headline first. The block ends with a hairline divider in `#e5e5e5` spanning the content width.

## Flagship feature: Courtline Pro 3

A feature section for the flagship performance model, laid out as an asymmetric editorial grid. The dominant element is a large placeholder photograph, portrait-leaning at desktop (about 42 percent of viewport width) labelled "Placeholder photograph, 4:5 — single white performance shoe mid-stride on a blue-grey hard court, laces taut, shadow sharp." Beside it a smaller square placeholder, about 25 percent of viewport width, labelled "Placeholder photograph, 1:1 — macro detail of the engineered mesh upper and stitched sidewall." Text sits in the remaining column: eyebrow "FLAGSHIP PERFORMANCE", headline "Courtline Pro 3", then a three-beat display line "Speed. Agility. Control." followed by one sentence: "An elite court shoe, engineered for hard-court performance." A fictional price in monospace, "$215", sits under the sentence, then the paired pill buttons again, this time black filled "Shop men's" and black outlined "Shop women's". A "Play film" button with a circular play glyph sits over the large photograph's lower corner; activating it swaps the placeholder for a labelled film placeholder box reading "Placeholder film, 16:9 — 30-second product film, rally footage intercut with sole-unit close-ups", with a close control returning to the still. No real video file is loaded. For phone the grid becomes a single column: headline block first, large photograph, then the square detail, then buttons stacked.

## Champion quote

A centred quote section on white with very large vertical padding. The serif voice appears here and only here: a large quotation, about 32–42px, centred, maximum width near 820px: "Whether you are chasing the next level or just love a Sunday hit with friends, there is a court shoe here with your name on it." Attribution below in monospace uppercase small text: "MILO VAREN — RETIRED CHAMPION, COLLECTION CO-CREATOR". Under the attribution, one centred paragraph in `#333`: "Explore the full Vantage Court collection, discover the hidden details that make every pair special, and find the perfect match for your game." No portrait photograph, no signature graphic, no star rating. The restraint is the point.

## Off-court introduction and the Freehand model

A second editorial block mirrors the first but flips the columns: paragraph on the left, headline on the right on desktop, stacking headline-first on phone. Headline: "Off-court shoes". Paragraph: "Crisp, clean lines, and the performance to match. A winning combination of comfort and style, these are the sneakers to reach for when the match is over and the statement begins." Text link: "Play outside the lines".

Below it, the lifestyle model feature uses the same asymmetric grid as the flagship, mirrored horizontally. Large placeholder labelled "Placeholder photograph, 4:5 — cream lifestyle sneaker worn with tailored trousers on pale stone steps, late-afternoon light." Square detail placeholder labelled "Placeholder photograph, 1:1 — suede toe cap and tonal stitching close-up." Text column: eyebrow "OFF-COURT", headline "Vantage Freehand", display line "Court-born style, made for movement beyond the baseline." Fictional price "$165" in monospace, then black filled "Shop men's" and black outlined "Shop women's" pills. A "Play film" control is not repeated here; the still photography carries this section.

## For little legends: children's teaser

A warm panel in `#f0eceb` spanning the full content width with modest internal padding and square corners. Left-aligned headline "For little legends" at about 32–42px, one supporting sentence: "From future finalists to mini tastemakers, the collection brings the same clean lines to little feet." A single black pill button, "Shop kids'". To the right on desktop, a row of three small square placeholder boxes, each labelled with a child's shoe colourway description, for example "Placeholder photograph, 1:1 — kids' shoe in white and gum." For phone, the panel stacks: headline, sentence, button, then the three squares in a horizontally scrollable row with visible overflow so the scroll affordance is obvious.

## Related stories carousel

A white section headed "Related stories" at about 32–42px, with previous and next circular outline buttons aligned to the right of the heading on desktop and below it on phone. Three story cards are visible at desktop width, each a portrait placeholder photograph at 3:4 with a headline beneath in bold 18px and a monospace category label above the headline. The fictional stories are: category "PROFILE", headline "Milo Varen is ready to make his mark all over again", placeholder "Placeholder photograph, 3:4 — champion portrait against a practice wall, racket resting on one shoulder."; category "COMMUNITY", headline "A neighbourhood club takeover, one court at a time", placeholder "Placeholder photograph, 3:4 — juniors and veterans sharing a public court at golden hour."; category "COLLABORATION", headline "Inside the Alderline × Studio North capsule", placeholder "Placeholder photograph, 3:4 — folded apparel and footwear arranged on a studio table." Cards advance one at a time with the arrow buttons, and the track can also be dragged or swiped. Disabled arrow states at either end are shown at reduced opacity and are not focusable. Each card is a single link to a fictional story path. For phone, one card shows at a time with the next card peeking at the right edge.

## Mission statement

A centred text block with large padding. One paragraph at 24–32px, maximum width near 760px: "Our mission at Alderline is to ignite the human spirit through movement. Inspired by athletes. Built with obsessive engineering. Move with us." A bold underlined text link beneath: "Learn more". No imagery, no statistics, no logos.

## Newsletter signup

A two-column block separated by hairlines above and below. Left column: headline "Stay in the loop" and one sentence, "Exclusive offers and product previews, once in a while, never more." Right column: an email form with a visible label "Email", a single input with placeholder "you@post.example", a required-field note, and a black pill submit button "Subscribe". Below the form, small print in `#666` at 12px explaining that subscribing accepts a fictional privacy notice, that data is handled by fictional service providers, and that unsubscribing is possible at any time via a link in every message, with a "Privacy notice" text link. Submitting with a valid address replaces the form area with a confirmation line, "Thank you for subscribing. Please check your inbox for the latest news." Submitting empty or invalid shows an inline error in plain language, "Please enter a valid email address", and moves focus to the input. No real submission leaves the page.

## Footer

A dense utility footer on white with a hairline top divider, organised as four link columns on desktop collapsing to stacked accordion groups on phone. Column headings in monospace uppercase: "Help & support" with Chat, Become a member, Trade in, Refer a friend, Gift cards, Store locator, Sitemap; "About Alderline" with Design lab, Careers, Investors, Press and media, Affiliates, Backstage; "Legal" with Terms and conditions, Privacy policy, Accessibility, Imprint, Vulnerability reporting, Do not sell my personal information, Supply chains act, Modern slavery act, Community discounts; and a fourth column headed "Follow" listing social channels as text links: Photo feed, Short clips, Professional network, Activity log, Video channel. Beneath the columns, a bottom row with "© Alderline 2026" on the left and a region selector button reading "United States — English" on the right. Footer links are `#333` at 14px, darkening to `#000` with underline on hover. No app-store badges, no payment icons, no newsletter repeat.

## §8A Motion Table

Timings below were measured from rendered animation events (CDP capture at 1440×900 desktop and 390×844 mobile). Only measured rows carry a duration; anything not observed in the capture is marked "not recorded" and must not be given an invented duration. Image-loading / skeleton-loader artifacts seen during capture are excluded and must not be built. The overall character is restrained: short fades and colour changes for interface elements, one very slow announcement ticker, and nothing that bounces or spins.

| Element / trigger | Effect | Duration | Easing / notes |
| --- | --- | --- | --- |
| Announcement ticker, ambient loop | Slow linear ticker movement, repeating | 222640 ms per cycle on desktop; 180640 ms per cycle on mobile | Linear, infinite; pause control fades as below |
| Ticker pause / display button, hover or state change | Opacity change | 200 ms | Ease |
| Header logo and navigation sections, first load (desktop) | Fade in | 250 ms, after a 100 ms delay | Ease per keyframe |
| Header logo, first load (mobile) | Slide in from top | 250 ms, after a 400 ms delay | Ease per keyframe |
| Mobile navigation bar, first load | Slide in from bottom | 250 ms, after a 400 ms delay | Ease per keyframe |
| Desktop navigation panel, open | Slide (transform) with fade | 300 ms | Ease-out |
| Navigation text wrapper, hover | Underline grows (background-size change) | 300 ms | Ease |
| Icon paths in navigation / buttons, hover or state change | Transform change | 300 ms | Cubic-bezier(0.87, 0, 0.13, 1) |
| Icon buttons, hover and press | Background colour and background position change together | 200 ms | Ease |
| Media / carousel controls, hover or reveal | Opacity change | 300 ms | Ease-in-out |
| Hamburger bars, toggle (mobile) | Bar position (top) change | 250 ms, after a 100 ms delay | Ease |
| Hamburger bars, toggle (mobile) | Bar transform change | 250 ms, after a 500 ms delay | Ease |
| Hamburger bar, toggle (mobile) | Opacity change | 250 ms, after a 100 ms delay | Ease |
| Mobile navigation overlay, open | Opacity fade | 200 ms | Ease |
| Mobile navigation overlay and its close control, shown | Opacity fade | 250 ms | Ease-in |
| Stories carousel track, arrow or swipe | Track slides one card | not recorded | No track-slide event was captured; do not invent a duration |
| Film placeholder, open and close | Placeholder swap with fade | not recorded | A plain fade is acceptable; no duration is claimed |
| Footer accordion / collapsible, toggle | Height expands and contracts | not recorded | Not observed in the capture |
| Newsletter confirmation / error, submit | Message replaces or appears under the form | not recorded | Announce politely to assistive technology |
| Hero entrance, first load | Headline and buttons fade in | not recorded | No loader, no spinner, no staged reveal sequence is specified |
| Image / card reveal, entering viewport | Opacity fade | not recorded | Only image-loading fades were captured, and those are excluded above |

Under `prefers-reduced-motion`, every row above collapses to an instant state change, and the announcement ticker stops moving.

## Responsive

The layout is designed phone-first in behaviour even where the desktop composition is richer. Breakpoints that matter: below 768px the header collapses to hamburger, wordmark, search, and bag; editorial two-column blocks stack headline-first; feature grids become single columns with full-width photography; the children's squares become a swipeable row; the story carousel shows one card with a peek of the next; footer columns become accordions. Between 768px and 1023px, editorial blocks may sit side by side with narrower gutters, feature photography keeps its asymmetric proportions at reduced width, and the carousel shows two cards. At 1024px and above, the full desktop composition applies: centre navigation, asymmetric feature grids, three story cards, four footer columns. At very wide widths the content column caps and centres rather than stretching edge to edge, while the hero photograph and warm panel remain full-bleed. Type scales fluidly across all widths, buttons never shrink below a 44px touch height, and no horizontal scrolling occurs outside the two intentional swipe rows. Honest limit: the breakpoints and proportions above come from measured stylesheet values (the dominant breakpoint is 1024px, with 768px, 1200px, 1440px, and 1800px also present), and rendered animation behaviour was captured at 1440×900 and 390×844 for §8A, but exact stacking order in the feature grids and the precise hero height at each width were not visually verified, so those should be treated as specified intent rather than observed fact.

## What does not exist

There is no product grid with dozens of cards, no filter sidebar, no size selector, no colourway picker, no price sorting, and no quick-buy overlay on this page; shopping begins only after following a men's, women's, or kids' path. There is no testimonial wall, no press-logo strip, no statistics band, no countdown timer, no sale banner, and no loyalty-points module. There is no embedded real film, no autoplaying background video, no parallax scrolling, no scroll-jacking, and no pinned sequence. There is no cookie or consent interface of any kind, no chat bubble, and no back-to-top button. If a component is not described in this specification, do not invent it.

## Build

Build a single self-contained page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the mobile navigation toggle, the film-placeholder swap, the stories carousel, the footer accordions on phone widths, and the newsletter form states. Use CSS custom properties for the seven permitted hex values and reference them everywhere; no other hex values may appear. Use fluid clamp-based type sizes, a content gutter that grows with viewport width, and aspect-ratio boxes for every placeholder so layout never shifts. Placeholder boxes are flat `#e5e5e5` or `#f0eceb` fills with a dashed inner border and the label text centred in `#666` monospace at 12–13px. Buttons are pills with bold text and a minimum 44px height. Entrance motion, where used, is a gentle fade with a small upward drift triggered when a section first enters the viewport, implemented with an intersection observer and removed entirely under reduced-motion settings. Keep total JavaScript small enough to read in one sitting; no frameworks, no build step, no external fonts, no external requests of any kind.

## Verify

Check the finished page against this list before calling it done. The header is sticky, white, and collapses correctly below 768px. The hero fills the first viewport, its two shopping buttons are legible over the scrim, and they stack on phone. Both editorial blocks, both model features, the quote, the children's panel, the stories carousel, the mission block, the newsletter, and the footer appear in the order specified, with the exact fictional headlines and prices given. Only the seven permitted hex values appear in the stylesheet. Every photograph and film is a labelled placeholder box with an aspect ratio; no external media loads. The carousel arrows disable at both ends and the track responds to swipe and drag. The newsletter shows its confirmation and error states without sending anything. Keyboard focus is always visible, the skip link works, heading order is sane, and reduced-motion settings remove all non-essential movement. Finally, resize from a narrow phone width to a wide desktop width and confirm there is no horizontal overflow, no overlapping text, and no button smaller than a comfortable touch target.
