---
title: Puddle Parade — Playful Sleep-Parade Streetwear Shop
sourceUrl: https://moblinks.fr/
siteType: E-commerce
author: tole
tags: streetwear, e-commerce, playful, animation, fashion
---

# Puddle Parade — Playful Sleep-Parade Streetwear Shop

## Role

You are a front-end developer building a single-page e-commerce homepage for a fictional independent streetwear label. The page should feel like a cheerful cartoon parade that happens to sell clothes: oversized rounded display type, warm cream and amber colour fields separated by wavy edges, product photography presented as big soft-edged cards, and springy elastic motion everywhere. Build the homepage only. Product, collection, about, policy and checkout destinations are out of scope and should be represented by inert links or clearly labelled placeholder targets, never by invented extra pages.

## Goal

Recreate the structure, visual character and motion behaviour of a playful fashion shop homepage: a slim announcement marquee, a fixed playful header with menu and cart controls, a full-viewport film-style hero with a scroll cue, a latest-arrivals product grid, a sequence of full-bleed collection panels with sticky calls to action, a horizontal-scroll product showcase, a manifesto statement, a social-media section, a newsletter block, and a footer with policy links and a newsletter modal. All brand names, product names, people, prices and copy in this specification are fictional and must be used as written. Media are labelled placeholder boxes, not real photography or video.

## Rules

- Homepage only. Do not build product detail pages, a working cart, checkout, accounts, search results, or policy pages.
- Use only the fictional copy, product names and prices given here. Do not invent additional products, testimonials, reviews, ratings, press quotes, stock counts or delivery promises.
- Colours: use only the seven measured hex values listed in §1. Every other colour must be described in words and derived from those values, plain white, or black at low opacity for shadows and overlays.
- Typography: describe type by character only — a chunky rounded display sans for headings and product names, paired with a plain humanist sans for small utility text. Do not name or load any proprietary typeface.
- No cookie banner, consent banner, consent modal or tracking notice of any kind may appear in the build.
- No real email addresses or external links. Any contact or form example must use a `.example` address, for example `hello@puddleparade.example`.
- Media are labelled placeholder boxes with a short caption inside, for example "Placeholder — hero film still, models mid-jump". Do not hotlink stock imagery.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value yourself but do not present it as measured; never invent a millisecond figure and claim it was observed.
- The newsletter modal is a visual state only: submitting it must not send anything anywhere. Show a friendly inline confirmation instead.
- Keep the page usable with keyboard alone: menu, cart, modal close, and every call to action must be reachable and visibly focused.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum:

- Warm cream `#fff2df` — the dominant page background, card text on dark panels, and the newsletter modal surface.
- Parade amber `#ffbf00` — the full-screen menu background, wave dividers, footer field, and hover fill for the newsletter submit button.
- Cocoa brown `#6b3e28` — primary text colour on cream, product names and prices, and footer text.
- Signal red `#e31010` — the menu close pill, form error text, and small accent marks.
- Meadow green `#3dc17a` — one menu-link highlight block and one offset button shadow.
- Bubblegum pink `#ed3475` — one menu-link highlight block.
- Deep parade navy `#254474` — the announcement bar background and the newsletter submit button at rest.

Plain white is used for product-card image wells (a very pale cream tint is acceptable there, described in words only) and for the inner face of the large pill buttons. Black appears only as translucent shadow and as the dimmed overlay behind the open menu. Do not introduce gradients as a design feature; colour fields are flat, and separation between sections is achieved with wavy clipped edges rather than rules or borders.

Type character: headings, product names, prices and menu links use a chunky, rounded, slightly condensed display sans with tight line-height, set very large — the main display size is roughly eight times the root size on desktop, section headings around half that, and product names roughly a third. Small utility text (announcement bar, footer links, form labels) uses the same family at small sizes or a plain sans, never a serif and never a monospace. Letterforms should feel soft and inflated, like balloon lettering, with uppercase used for product names, menu links and short calls to action, and sentence case for manifesto and newsletter copy. Text shadows are used sparingly: a soft offset shadow under hero calls to action and under sticky collection labels so cream type stays legible over imagery.

Layout rhythm: sections are full-bleed colour fields. Between several of them sits a wave divider — a shallow scalloped edge, about five root units tall on mobile and about fifteen on desktop — so cream, amber and photographic panels appear to pour into one another. Side margins are narrow on mobile (roughly one and a half root units) and generous on desktop (roughly eight root units). Corners are generously rounded throughout: product image wells have very large radii, buttons are full pills, and the newsletter modal is a heavily rounded rectangle.

## Announcement marquee

A slim navy bar sits at the very top of the page, roughly three and a half root units tall, with cream text at a small size. Inside it, a single short announcement — "Free parade-day shipping over €90" — repeats as a marquee that drifts continuously sideways, the repeated phrases separated by wide horizontal padding so the loop reads as a slow ticker rather than a dense crawl. The bar is part of the document flow at the top; when it is present, the page content is pulled up beneath the fixed header so the hero still fills the first viewport. The marquee must pause or become static for users who prefer reduced motion, and the repeated text must be hidden from assistive technology except for one readable instance. The exact marquee loop duration was not recorded; keep the drift slow and constant with no easing pulses.

## Fixed header

A fixed header overlays the top of the page, about eight root units tall on mobile and about twelve and a half on desktop. It contains three elements spread across the width: a "MENU" toggle on the left, the "Puddle Parade" wordmark centred or left-of-centre as a chunky rounded logotype placeholder, and a "CART" control on the right with a small badge showing the item count (use "0" in the static build) sitting inside a little bag-shaped outline. Header text is cream with a soft shadow so it reads over the hero film, and the whole header is pointer-transparent except for its three controls, so it never blocks hero interaction. Menu and cart labels are set in the display face at a large size — noticeably bigger than typical navigation — because the header is part of the cartoon character of the page. Hovering or focusing an animated header control scales it up gently (see §8A). The cart control is inert in this build: activating it may open a simple empty-cart panel or do nothing, but it must not navigate to a checkout.

## Full-screen menu overlay

Activating MENU opens a full-viewport overlay. Behind it, the page dims under a translucent black layer. The menu panel itself is a flat parade-amber field filling the screen, scrollable internally with its scrollbar hidden. In its top-right corner sits a signal-red pill labelled "Close" in cream display type. Centred in the panel is a vertical stack of very large cream links, each on its own line with tight line-height: "Shop everything", "Our story", "Social parade", and "Contact". Behind each link, a coloured block — cocoa brown, meadow green, bubblegum pink and deep navy in rotation — sits rotated and scaled to zero at rest. On hover or keyboard focus, the block springs in behind the word: it rotates upright, rises into place and scales to full size while fading in, and the other links dim slightly so the hovered word pops. This is the signature interaction of the menu and must use the measured timings in §8A. A film-background layer inside the menu can fade in behind the links at low opacity; in this build use a labelled placeholder panel that fades in the same way, with its placeholder image starting slightly over-scaled and settling to normal scale. Closing the menu reverses the fade and returns focus to the MENU toggle. The menu must trap focus while open and close on the Escape key. No consent or preference controls of any kind belong in this menu.

## Hero film section

The hero fills the first viewport height on a cream background that is mostly covered by a full-bleed film placeholder: a labelled box reading "Placeholder — hero film, friends dancing in oversized sleepwear" that behaves like a muted looping background film. Small film controls sit in a corner — play/pause and mute/unmute toggle buttons with text labels — and in this build they toggle their own labels and a paused state on the placeholder rather than controlling real media. Centred near the bottom of the hero, above a generous bottom padding, is the scroll cue: a pill or text button reading "Scroll to discover" in cream display type with a soft shadow. The cue starts hidden and fades/slides in once the hero has settled, and activating it smooth-scrolls to the latest-arrivals section. The hero call to action is pointer-transparent as a wrapper, with only the cue itself clickable. On load, hero elements should arrive with the elastic, slightly overshooting character described in §8A — elements pop in with a spring rather than a plain fade — but the exact entrance choreography of individual hero elements was only partially observed, so keep the sequence simple: film placeholder first, header controls next, scroll cue last. Do not add a headline over the hero film beyond the wordmark in the header; the film itself is the headline.

## Latest arrivals grid

Directly below the hero, on cream, sits the "Latest arrivals" section. It is at least one viewport tall including its wave divider, with large top and bottom padding so the grid breathes. A big cocoa-brown display heading, "Latest arrivals", introduces a product grid: two columns on mobile with narrow gutters and margins, four columns on desktop with wider gutters and generous side margins. Four fictional products appear, in this order:

1. "Cloudstep Socks" — €18 — placeholder: folded pastel socks on a pale background.
2. "Big Parade Tee" — €52 — placeholder: oversized cream T-shirt with a chest emblem.
3. "Surprise Pyjama Set" — €78 — placeholder: two-piece sleep set, mystery colourway.
4. "Puzzle Cap" — €39 — placeholder: cocoa cap with interlocking-piece embroidery.

Each product card is a vertical stack, centre-aligned: a square image well with very large corner radius, pale cream fill, internal padding, and the product placeholder contained inside it; below it the product name in large uppercase display type in cocoa brown, and below that the price in a smaller display size. The whole card is one link. On hover or focus the card scales up slightly and smoothly (see §8A) — a gentle swell, not a lift with shadow. Cards should reveal on scroll with a staggered elastic pop, each card offset by a short stagger after its neighbour; the measured stagger range is in §8A. There are no badges, ratings, colour swatches or quick-add buttons on the cards.

## Collection panels

After the grid come three full-bleed photographic collection panels, each at least a viewport tall, each a labelled placeholder image filling the panel edge to edge, separated by wave dividers:

1. "New collection" — placeholder: group portrait in matching sleep-parade outfits.
2. "Every detour becomes a doorway — drop live now" — placeholder: friends mid-laugh on a city rooftop at dusk.
3. "Accessories" — placeholder: flat-lay of caps, socks and tote bags.

Each panel carries a sticky call-to-action block that stays pinned near the bottom of the viewport while its panel scrolls past, then releases at the panel's end. The block is centre-aligned cream text with a soft shadow: the collection name in medium display type, and beneath it a "Shop now" link in smaller display type. The "Shop now" link has a double underline treatment: one line rests fully drawn beneath the text, and on hover the resting line retracts to one side while a second line draws in from the other side, producing a continuous sweeping underline (measured timings in §8A). The links are inert placeholders in this build. Portrait placeholder thumbnails may appear as small overlapping stickers at a panel edge; if used, keep them decorative and labelled as placeholders. Do not add prices, product names or body copy to these panels — name plus "Shop now" only.

## Grab the uniform — horizontal showcase

A cream section headed "Grab the uniform" contains a horizontal product showcase driven by vertical scrolling. The section is a tall scroll region — its height scales with the number of products — inside which a sticky, viewport-height stage pins while the product row translates sideways as the user scrolls, so the three featured products parade past one by one. On desktop each product occupies about half the viewport width, with large left padding before the first and extra right padding after the last; on mobile each product takes the full viewport width. Each featured product is a large square-ish stage: a decorative shape behind a contained product placeholder occupying most of the stage, then centred cocoa-brown meta text below — the product name in very large uppercase display type, the price beneath it, and a "Shop now" pill button below that with top margin. Feature these three, in order: "Big Parade Tee" €52, "Puzzle Cap" €39, "Cloudstep Socks" €18. Above or before the row, a repeated marquee-style ribbon reads "Certified sleep-parade garments!" twice in sequence, drifting sideways. The sideways translation is scroll-linked with linear easing (no spring), so the row tracks the scrollbar exactly; the ribbon drift duration was not recorded. For reduced-motion users, present the three products as a simple vertical stack or a natively scrollable row instead of scroll-jacking. The showcase must never trap the page: scrolling past its region continues to the manifesto.

## Manifesto statement

A quiet cream section carries one centred statement in large cocoa-brown display type, set in uppercase with tight leading and generous margins: "Just remember that every win, every loss and every detour becomes a doorway. So keep dreaming, and keep chasing the missing piece." Below it, a smaller sign-off line reads "Puddle Parade — dreams, worn out loud". No buttons, images or links belong in this section. Words or lines may reveal with a gentle staggered rise as the section enters the viewport, using the stagger range in §8A; if that cannot be done accessibly, a single soft fade is acceptable. Keep the statement as real text, not an image of text.

## Social parade section

A cream section with very large vertical padding (about two wave-heights top and bottom) headed "#Social parade" in cocoa-brown display type. Beneath the heading, a repeated ribbon of the phrase "March with the parade" repeats many times in a row and drifts sideways as a marquee, echoing the announcement bar at a much larger scale. Below the ribbon, a row or grid of square placeholder tiles labelled "Placeholder — community photo" suggests a social feed; six tiles is a good count. Tiles have rounded corners consistent with the product wells. No real social handles, follower counts, platform logos or external links: if a handle is shown, use the fictional "@puddleparade.example". The marquee loop duration was not recorded; keep it slow, constant and linear, and static under reduced motion.

## Newsletter block and modal

The footer area begins with a newsletter invitation on the amber footer field: a heading "Join the newsletter and dream bigger" in cocoa-brown display type, and an email form — a pill-shaped email input and a pill submit button. The submit button rests in deep parade navy with cream text, and on hover or focus fills with parade amber while its text turns cocoa brown, using the measured colour-transition timing in §8A. The input is wide on desktop (roughly fifty root units) and narrower on mobile (roughly twenty-three). Separately, a newsletter modal exists as a fixed overlay: a heavily rounded cream card, at most about seventy-eight root units wide, centred on a dimmed backdrop, containing a placeholder image at the top, the heading "What's good, captain?", the line "Join our newsletter for early drops, parade-day discounts and lots of surprises.", the same email form, and a large pill button labelled "Join now!". A close control dismisses it. In this build the modal should be openable from the newsletter heading or a clearly labelled button, must trap focus while open, close on Escape, and on submit show an inline thank-you message without sending data anywhere. Invalid email input turns the field text signal red and shows a short error line. The modal's entrance timing was not separately recorded; use a soft fade-and-rise consistent with §8A and do not claim a measured duration for it. This modal is a marketing signup only — it must not contain consent checkboxes, preference toggles or legal small print beyond a single fictional line such as "One email a month. Unsubscribe any time."

## Footer

The footer sits on a flat parade-amber field (a cream variant exists; use amber here) with cocoa-brown text, top padding of about one wave-height and small bottom padding. It contains the newsletter block described above, then a row of policy and information links in display type: "Our story", "Terms of sale", "Returns", "Privacy", "Legal notice" — all inert placeholder links. A final sign-off line reads "From Puddle Parade, with gigantic love". A decorative row of interlocking puzzle-piece shapes may run along the footer's edge as a labelled placeholder graphic. No payment icons, app-store badges, address blocks or real contact details; the only contact example allowed is `hello@puddleparade.example`.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet transitions, then script animation literals, then visual impression. Anything not observed is marked "not recorded" and must not be given an invented millisecond value in the build notes. No loader, spinner or consent artifact is counted as genuine motion, and no consent control is ever activated.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Animated buttons and header controls, hover/focus | Scale up to about 1.1× | 800ms | cubic-bezier(.165,.84,.44,1) | Rendered capture and measured stylesheet transition |
| Product cards, hover/focus | Scale up to about 1.05× | 800ms | cubic-bezier(.165,.84,.44,1) | Rendered capture and measured stylesheet transition |
| Menu link highlight block, hover/focus | Rotated, lowered, zero-scale block rotates upright, rises and scales to full while fading in | 400ms transform; 100ms opacity after 150ms delay | cubic-bezier(.6,.04,.98,.335) transform; cubic-bezier(.39,.575,.565,1) opacity | Rendered capture and measured stylesheet transition |
| Menu links, sibling hover | Non-hovered links dim | 300ms opacity | cubic-bezier(.39,.575,.565,1) | Rendered capture and measured stylesheet transition |
| Menu film background, menu open | Placeholder layer fades in; inner image settles from about 1.2× scale to 1× | 400ms opacity; 800ms transform | cubic-bezier(.39,.575,.565,1); cubic-bezier(.19,1,.22,1) | Rendered capture and measured stylesheet transition |
| Collection "Shop now" underline, hover | Resting underline retracts one way while a second draws in from the other side | 500ms retract; 600ms draw after 50ms delay | cubic-bezier(.77,0,.175,1) | Rendered capture and measured stylesheet transition |
| Large pill button, hover | Inner face shifts a fraction toward its offset shadow; text gains a soft glow | 1000ms transform; 500ms text-shadow | cubic-bezier(.19,1,.22,1); cubic-bezier(.39,.575,.565,1) | Rendered capture and measured stylesheet transition |
| Large pill button, active/pressed | Inner face moves onto the shadow position; shadow fades out | 1000ms transform; 200ms opacity | cubic-bezier(.19,1,.22,1); cubic-bezier(.39,.575,.565,1) | Rendered capture and measured stylesheet transition |
| Newsletter submit button, hover/focus | Background and text colours swap navy/cream to amber/cocoa | 250ms | cubic-bezier(.39,.575,.565,1) | Rendered capture and measured stylesheet transition |
| Section and panel reveals on scroll | Elements pop/rise in with elastic overshoot, staggered across siblings | 800–1600ms per element; 40–100ms stagger | Elastic-out family, varying strength | Script animation literals |
| Menu and overlay entrances | Timeline pops with elastic overshoot, some elements on a 500–700ms power ease | 500–1400ms | Elastic-out and power-family eases | Script animation literals |
| Horizontal showcase row | Sideways translation locked to vertical scroll | Scroll-linked, no fixed duration | Linear (none) | Script animation literals plus sticky-stage layout |
| Wave/panel clip reveals | Clip-path and transform settle as panels enter | 1000ms transform and clip-path; 200ms opacity | cubic-bezier(.19,1,.22,1); cubic-bezier(.39,.575,.565,1) | Rendered capture and measured stylesheet transition |
| Announcement marquee | Continuous sideways drift of repeated text | not recorded | Linear (assumed constant; not measured) | Layout evidence only |
| Social ribbon and uniform ribbon marquees | Continuous sideways drift | not recorded | Linear (assumed constant; not measured) | Layout evidence only |
| Hero film placeholder | Looping muted film behaviour; play/pause and mute toggles | not recorded | not recorded | Markup evidence only |
| Scroll cue entrance | Fades/slides in after hero settles | not recorded | not recorded | Initial hidden state measured; timing not recorded |
| Newsletter modal entrance | Fade-and-rise of the card | not recorded | not recorded | Layout evidence only |
| Page-load entrance order | Film, header controls, then scroll cue | not recorded | Elastic character per script literals | Partially observed |

General motion character: springs and elastic overshoot dominate entrances; hovers are long, smooth and decelerating (800–1000ms is normal here, far slower than typical UI); colour changes are comparatively quick at 250ms; scroll-linked movement is strictly linear. Respect `prefers-reduced-motion` by removing elastic pops, marquee drift and scroll-jacking while keeping all content reachable.

## Responsive

Two layout regimes were evidenced. Below the desktop breakpoint (around 1024px), the product grid is two columns with narrow margins, the header is about eight root units tall, wave dividers are shallow, the horizontal showcase gives each product the full viewport width, the newsletter input is narrow, and product stage squares are smaller. At and above the breakpoint, the grid becomes four columns with wide margins and gutters, the header grows to about twelve and a half root units, waves deepen, showcase products take about half the viewport width with large leading padding, display type and product names scale up, and hover-only effects (menu highlight blocks, card swell, underline sweep) are gated behind hover-capable, fine-pointer media queries so touch devices do not get stuck hover states. A further small-screen rule disables some hover behaviour at narrow widths. Evidence limits, stated honestly: layout was measured from the homepage stylesheet and rendered at one desktop viewport (1440×900) and one mobile viewport (390×844); intermediate widths, landscape phones, very large monitors and foldable devices were not separately verified, so interpolate sensibly between the two regimes rather than inventing additional breakpoints. Mobile motion events were not recorded (the mobile pass timed out before animation events were collected), so mobile motion follows the desktop timings above rather than separately measured mobile values. The hero and sticky stages use small-viewport-height units so mobile browser chrome does not cause jumps; preserve that behaviour.

## What does not exist

- No cookie or consent banner, modal, toggle or preference centre.
- No working cart, checkout, payment, account, login, search or wishlist.
- No product detail, collection, about or policy pages — only inert placeholder links.
- No reviews, ratings, testimonials, press logos, follower counts or sales figures.
- No real photography, video, social embeds or external links; placeholders and `.example` addresses only.
- No chat widget, popup discount wheel, countdown timer or exit-intent overlay. The newsletter modal is the only overlay besides the menu and the optional empty-cart panel.
- No dark mode. The cream/amber/cocoa scheme is the only scheme.
- No breadcrumbs, filters, sorting controls or pagination on the homepage.

## Build

Build a single self-contained homepage (one HTML file with embedded styles and script is ideal) implementing, in order: announcement marquee, fixed header, full-screen menu overlay, hero film placeholder with controls and scroll cue, latest-arrivals grid of the four fictional products, three collection panels with sticky calls to action, the horizontal "Grab the uniform" showcase with its ribbon, the manifesto statement, the social parade section with ribbon and placeholder tiles, the newsletter block and modal, and the amber footer. Use semantic landmarks, real buttons for toggles, and links only where navigation is implied. Implement the wave dividers with inline SVG or clip-path scallops in the section colours. Implement scroll reveals and the horizontal showcase with a small script using intersection observation and scroll progress; elastic easing may be approximated with a spring-like cubic-bezier or a tiny easing function, but durations and staggers must match §8A. All placeholder media are labelled boxes with visible captions and appropriate `role="img"` labels. Forms validate email shape client-side only and never transmit data.

## Verify

- Header metadata is present and correct, and the page contains no real brand names, product names or external URLs beyond the single source reference in the metadata.
- Exactly the seven palette hex values from §1 appear in the stylesheet; no other hex colours are introduced.
- At 1440×900: four-column grid, deep waves, half-viewport showcase products, sticky collection calls to action pin and release correctly, and the horizontal row tracks scrolling linearly without trapping the page.
- At 390×844: two-column grid, shallow waves, full-width showcase products, no horizontal page overflow, and no stuck hover states after tapping cards or links.
- Menu opens, traps focus, highlight blocks spring in on hover/focus with the §8A timings, siblings dim, Escape closes and focus returns to MENU.
- Product cards swell on hover/focus over 800ms; "Shop now" underlines sweep in both directions; newsletter submit swaps colours over 250ms; invalid email shows red error text; valid submit shows an inline thank-you and sends nothing.
- With reduced motion enabled: marquees are static, elastic pops are removed, the showcase becomes a stack or native scroll row, and every section remains reachable.
- Keyboard-only pass reaches every control with a visible focus indicator, and the scroll cue moves focus or scroll position to the latest-arrivals heading.
- No consent banner or tracking notice appears at any viewport, on load, on scroll, or after any interaction.
