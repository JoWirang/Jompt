---
title: Framehaven — TV Stands as Furniture
sourceUrl: https://www.pedestal.com/
siteType: E-commerce
author: tole
tags: e-commerce, furniture, video hero, scandinavian, product design
---

# Framehaven — TV Stands as Furniture

## Role

You are a senior front-end designer-developer building a single-page e-commerce homepage for a fictional Scandinavian furniture brand that sells colourful steel TV stands, power accessories, mounts, and cable-management objects. The reference experience is a design-led storefront whose homepage behaves less like a catalogue grid and more like a television: a full-screen video "channel" cycles through campaign films, each with its own headline, while a compact pill navigation floats over the picture. Below the channel, the page calms down into a configurator invitation, a visual journal strip, a retailer line, and a dense utility footer. Reproduce that structure, rhythm, and interaction logic with entirely fictional branding, product names, copy, prices, and imagery placeholders.

## Goal

Build one self-contained, responsive homepage that:

1. Opens on a full-viewport video channel with previous / pause / play / next controls, a channel number readout, and a clickable chapter list of eight campaign headlines.
2. Keeps a slim floating header with wordmark, category menu buttons, a configure link, search, and a cart counter reading "00".
3. Opens mega-menu panels for the stand, power, accessory, and professional ranges, each mixing featured links, grouped product lists with counts, and portrait product cards.
4. Follows the hero with a setup-planner section, an editorial journal strip of named portraits, a retailer statistic line, and a newsletter-plus-links footer.
5. Feels quiet and precise: near-black ink on off-white, small radii, hairline borders, and uniformly gentle 300 ms transitions rather than showy animation.

## Rules

- Fictional content only: the brand is "Framehaven"; every product, person, price, and sentence in this specification is invented. Do not reuse any real brand, product, or campaign names.
- No cookie or consent banner, no marketing popup, and no country-picker gate may be replicated. The page must be fully usable on first paint.
- Media are labelled placeholder boxes (for example "VIDEO PLACEHOLDER — living-room film, 16:9") with the aspect ratios specified; do not hotlink real photography or video.
- Colour values are limited to the measured palette in §1. Do not introduce additional hues except inside placeholder boxes, where a muted descriptive tint may suggest a product colourway.
- Typography is described by character only; use a neutral neo-grotesque sans stack and a tighter display sans for headlines. Do not load proprietary fonts.
- Contact details use `.example` addresses only, for example `hello@framehaven.example`. Links are in-page anchors or `.example` URLs.
- Motion values come from the §8A Motion Table. Anything marked "not recorded" must be implemented with a tasteful default and must not be presented as measured fact.
- The cart, search, and menus are front-end simulations: no checkout, no network calls, no persistence beyond in-memory state.

# Replica Specification

## §1 Palette and type

Measured palette (seven values maximum, used exactly as written):

- Ink near-black `#212121` — primary text, filled buttons, footer text.
- Paper white `#ffffff` — header pills, cards, page background highlights.
- Off-white `#fafafa` — section backgrounds and quiet panels.
- Pale grey `#efefef` — image placeholder fills, hover washes, hairline-adjacent fills.
- Mid grey `#606060` — secondary text, captions, muted labels.
- Light grey `#b3b3b3` — borders, disabled states, placeholder outlines.
- Signal blue `#0a4afd` — sparing accent: focus rings, active channel marker, small links only.

Translucent derivatives of the ink (roughly 5%, 10%, 15%, 65% opacity) are used for hover washes, borders, and underlines; these are opacity steps of `#212121`, not new colours. White at low opacity is used for controls sitting on video.

Type character:

- Interface and body: a clean neo-grotesque sans with even stroke weight, tight-but-readable spacing, sentence case for body copy, and small bold labels for navigation and calls to action. Navigation labels sit around 13–14 px with medium weight; body copy around 15–16 px.
- Display headlines: a slightly condensed, confident grotesque with tight letter-spacing, set large (clamp roughly 40–88 px depending on viewport) and allowed to repeat as a stacked echo behind itself in the hero (see §3).
- Micro-labels: 11–12 px, sometimes uppercase with modest tracking, used for counts, channel numbers, and footer headings.
- Numbers (cart count, channel number, counts beside menu groups) use tabular figures so they do not jitter when they change.

Geometry: a 12-column grid with narrow gutters; corner radius is small and consistent — about 4 px on pills, cards, and buttons, about 8 px on larger panels and video controls. Borders are 1 px hairlines in ink at low opacity. Portrait product imagery uses a 4:5 aspect ratio; hero and film media use 16:9 on wide screens and 9:16 crops on portrait phones; small search-result thumbnails use a roughly 124:156 portrait ratio.

## §2 Header and mega menus

The header is fixed, transparent over the hero, and organised as a 12-column row roughly 48 px tall with small outer padding. Left: the wordmark "Framehaven" as a compact text logo. Centre-left: a row of pill buttons — "TV Stands", "Power", "Accessories", "Pro" — each with 10 px horizontal padding, small radius, and a translucent ink wash on hover; the active pill inverts to ink background with white text. Right: a "Configure" link, a search icon button, and a cart button showing the word "Cart" beside a two-digit counter "00" in tabular figures. On scroll past the hero the header gains a white, slightly translucent background so text stays legible over pale sections; the change is a 300 ms colour/background transition (see §8A).

Each category pill opens a mega-menu panel directly beneath the header, spanning most of the viewport width with a white background, small radius, and a hairline border. Panel layout, left to right:

- A "Featured" column of bold links (for example "News", "Most Popular", "Explore TV Stands", "E-Gift Card").
- One or two grouped product columns. Each group has a small heading, a list of product names, and a right-aligned count (for example "Shop all — 14"). The TV Stands panel lists five fictional stands with a one-line descriptor each: "Orbit — Configure — Three sizes", "Halo — Shop — Ten colours", "Petal — Shop — Three colours", "Loop — Shop — Two colours", "Ranger — Shop — Four colours".
- A row of portrait product cards (4:5 placeholder boxes) with the product name and descriptor beneath; hovering a card lightens the image area slightly and shifts the label colour toward mid grey over 300 ms.

The Power panel groups "Power & connectivity" (Power Strips, Power Cable, Power Split, Power Adapter, Plug-In Lamp, Power Base) and "Cable Management" (Cable Stand, Cable House, Cable Villa, Power Tower, Cable Bagel, Cable Assemblies). The Accessories panel groups "Mounts" (Hook Mount, Remote Box Mount, Stream Box Mount, Console Box Mount, Handheld Mount, Controller Mount) and "Accessories" (Stand Shelves, Soundbar Bracket, Cable Assemblies, Power Tray, Power Shell, Wheels). The Pro panel groups "Pro Series" and "Resources" (Retailers, Planner Files, 2D/3D Files, Image Bank, Assembly Instructions, About, Contact). Only one panel is open at a time; clicking another pill swaps panels, clicking the active pill or pressing Escape closes it, and the panel content cross-fades rather than sliding.

Search opens an overlay panel with a large text input, a "Suggested" row of small portrait result cards (thumbnail, name, category), a "Trending right now" list, and a "See all results" link; a close button sits top-right. Typing filters the suggested cards by name in memory. The cart button opens a right-hand drawer titled "Your cart" with a close button, an empty state ("Your cart is empty — Start adding products."), a "Maybe you would like" row of two product cards, a dispatch-date line, a terms checkbox, and "View cart" / "Checkout" buttons with a total of "€0". Adding a product from any card increments the header counter with leading-zero formatting and lists the item in the drawer; no real checkout occurs.

## §3 Hero video channel

The hero fills the viewport (100svh) with a full-bleed video placeholder: a 16:9 living-room film frame on desktop, a 9:16 crop on portrait phones. A subtle dark overlay (ink at roughly 20% opacity with a fine grain texture suggestion) keeps white text legible. Eight fictional campaign chapters rotate as "channels":

1. "Designed from every angle"
2. "New colours. Same silhouette."
3. "Orbit Legacy Edition — console bundle"
4. "Same Orbit. Just taller."
5. "Power gems for tidy desks"
6. "A shelf that defies gravity"
7. "Built for freedom to move"
8. "Packed. Powered. Away."

The active chapter headline is set very large in white, stacked as a three-line echo: the same sentence repeated three times with decreasing opacity, so it reads as a typographic stack over the film. Beneath or beside it, a chapter index lists all eight headlines as small white links; the active item is fully opaque and underlined with a 1.5 px rule offset by about 4 px, inactive items sit at reduced opacity and brighten on hover over 300 ms. A control cluster in a corner shows the label "Channel", a three-digit readout ("001" through "008", tabular), and square 40 px buttons with 8 px radius and translucent white backgrounds for Previous, Pause/Play, and Next. Previous/Next step through chapters and wrap around; Pause freezes rotation and swaps its icon to Play. Chapters also auto-advance on a timer (interval not recorded — choose a calm default around 6 seconds and pause it while the user hovers the chapter list or has pressed Pause). Switching chapters cross-fades the media placeholder and headline stack; the exact cross-fade duration was not recorded, so use the site's dominant 300 ms ease-out opacity transition. Each chapter's placeholder box is labelled with its scene, for example "VIDEO PLACEHOLDER — moss-green stand in a sunlit living room, 16:9" and a second colourway variant such as "burnt-red stand against a pale wall". A small logo-animation placeholder may play once in a corner on load; if implemented, keep it silent, brief, and non-blocking.

## §4 Setup planner section

Directly under the hero, a pale section on `#fafafa` introduces the configurator. Left column: a small eyebrow "TV Stands / Power / Accessories", a display headline "Planning your perfect TV setup?", one supporting sentence ("Framehaven Studio helps you size, colour, and cable-plan the whole wall before you order."), and a filled ink button labelled "Configure" with white text and small radius; hovering darkens the button background over 300 ms. Right column: a 16:9 film placeholder labelled "VIDEO PLACEHOLDER — planner walkthrough" with a "Watch the film" text button beneath it. Below, two wide link cards sit side by side — "Workspace Essentials" and "Cable Management" — each a tall (roughly 112 px) pale panel with the label top-left and an arrow bottom-left, brightening on hover. Clicking Configure opens a simple in-page planner mock: choose a stand (Orbit / Halo / Petal), a size (Small / Medium / Tall), and a colourway from a row of colour dots; a summary line updates with a fictional price (for example "Orbit Medium — Moss — €449") and an "Add to cart" button that feeds the cart drawer from §2.

## §5 Journal strip

An editorial section headed "Perspectives" with the standfirst "Framehaven Perspectives is a visual journal of homes, studios, and screens from the Framehaven universe." and an underlined "Explore all" link. Below, a horizontal strip of portrait cards (4:5 placeholders) each captioned with a fictional person's name — for example "Elin Lindqvist", "Noah Berg", "Mara Jensen", "Tomas Holm", "Asta Nyholm", "Freja Lund" — suggesting contributor stories. The strip scrolls horizontally with hidden scrollbars on desktop and swipe on touch; cards lighten slightly on hover (opacity wash, 300 ms). One wider poster card (portrait, labelled "POSTER PLACEHOLDER — objects of desire") anchors the start of the strip. No article pages are required; cards are links to `#` anchors with descriptive aria-labels.

## §6 Retailers and newsletter

A compact band states "240+ retailers — 20+ countries" in display type with a "Find one near you" underlined link. Beneath it, a newsletter block: the sentence "Get updates on products, upcoming launches, and exclusive drops.", an email field with a visible "Email" label and a "Mandatory" hint, a name field with the same treatment, and a "Sign up" button. Submitting with a valid address shows an inline confirmation ("Thanks — you're on the list.") without any network request; an invalid address shows an inline error in signal blue or ink with an icon, never colour alone. A small rating line reads "4.8 on Trustmark" beside a "Change Country" button that opens a simple list of fictional market/currency pairs (for example "International — EUR", "Denmark — DKK", "United Kingdom — GBP", "United States — USD"); selecting one updates the button label and the planner prices' currency symbol only.

## §7 Footer

The footer is dense, pale, and utility-first, arranged in columns on the 12-column grid:

- "Services": Assembly Instructions, Terms & Conditions, Returns, Shipping, Privacy Policy, FAQ, Video Guides, Legal Guarantee. (No cookie-settings link is required; do not add consent tooling.)
- "Framehaven": Contact, Careers, Universe, Retailers, Press, Image Bank, Framehaven B2B, E-Gift Card.
- "Follow us": YouTube, Pinterest, Facebook, Instagram, LinkedIn.
- A collaboration card: "Wanna collab?" with a mailto link to `collab@framehaven.example`.
- Bottom row: the "4.8 on Trustmark" rating, a "Change Country" button, and a "Payment Methods" label with simple text badges (Visa, Mastercard, Amex, PayPal) rendered as bordered pills, not logos.

Footer links are small (13 px), ink coloured, and shift to mid grey on hover over 300 ms. Column headings are small bold labels. The footer ends with a hairline rule and a copyright line "© 2026 Framehaven ApS — fictional demonstration storefront."

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. The rendered capture recorded only CSS transitions — no keyframe animations and no Web Animations API entries were observed in either viewport — so the motion language is uniformly short colour, background, visibility, and opacity transitions at 300 ms.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover / focus | Header pills, menu buttons | Background wash and text colour shift | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Hover | Text links, footer links, nav items | Colour shift toward mid grey | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Hover | Filled buttons, pale link cards | Background-colour shift | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Menu / panel open-close | Mega-menu panels, drawers, overlays | Visibility toggle paired with fade | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Image load / chapter change | Hero and card images | Opacity fade-in | 300 ms | cubic-bezier(0, 0, 0.2, 1) (ease-out) | Rendered capture |
| Hover | Portrait product cards, journal cards | Slight opacity lightening of image area | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Default utility transition | Small interactive elements | Colour/background/border/fill/stroke shift | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet |
| Script-driven tweens (menus, planner) | Panels and summary elements | Transform/opacity tweens | 300–600 ms typical literals | power3.out dominant; power2.inOut secondary | Script literals only, not rendered |
| Hero auto-advance interval | Channel rotation timer | Chapter change | not recorded | not recorded | Unobserved |
| Headline echo stack entrance | Hero headline repetitions | Stagger or fade | not recorded | not recorded | Unobserved |
| Scroll-triggered reveals | Sections below hero | Any entrance effect | not recorded | not recorded | None observed in capture |
| Logo animation | Corner logo film | One-shot playback | not recorded | not recorded | Media only, timing unobserved |

Implementation notes: keep every hover and panel transition at 300 ms with the standard easing above; reserve the 150 ms utility transition for tiny controls such as icon buttons. Respect `prefers-reduced-motion` by disabling auto-advance and cross-fades. No parallax, marquee, or scroll-jacking was observed; do not add any.

## Responsive

Verified viewports: desktop 1440×900 (page height roughly 5117 px) and mobile 390×844 (page height roughly 4607 px). Stylesheet breakpoints measured at 640, 768, 1024, 1280, and 1536 px, with the large majority of rules switching at 1024 px; hover styles are gated behind a hover-capable media query, so touch devices must not depend on hover to reveal content.

- Desktop (≥1024 px): full 12-column header with centre pill row, mega-menus as multi-column panels, hero headline echo at display size with chapter index visible, planner split into two columns, journal as a horizontal strip, footer in four-plus columns.
- Mobile (<1024 px, verified at 390×844): header compresses to wordmark, icon buttons, and cart counter; category pills move into a menu sheet where each range becomes a full-width tall row (roughly 112 px) with label and arrow; hero media switches to the 9:16 crop, headline scales down, chapter index becomes a compact list under the controls, and Previous/Pause/Next remain 40 px touch targets. Planner stacks headline above film; link cards stack full-width; journal strip swipes horizontally; footer columns collapse to two, then one, with headings retained.
- Intermediate widths between 390 px and 1440 px were not directly captured; interpolate using the measured breakpoints and state this honestly in code comments. Portrait/landscape orientation rules exist in the stylesheet, so the hero crop should respond to orientation as well as width.

## What does not exist

- No cookie or consent banner, no marketing popup, and no country-picker gate blocking first paint.
- No product detail pages, checkout flow, account area, or real search index — cart, search, planner, and newsletter are in-memory simulations.
- No prices on the homepage cards themselves; the only price shown is the fictional planner summary and the cart total.
- No parallax, marquee tickers, scroll-jacking, cursor followers, or keyframe animation loops.
- No dark-mode toggle; the palette is fixed ink-on-off-white with white-on-video hero text.
- No real photography, video, logos, or payment-brand artwork — labelled placeholders and text badges only.
- No blog article pages behind the journal strip, and no retailer directory behind the statistic band.

## Build

Deliver a single self-contained HTML file with inline CSS and JavaScript (no external fonts, images, or libraries required; a small tween helper may be hand-written instead of loading an animation library). Structure it semantically: `header` with `nav`, `main` containing hero, planner, journal, retailers/newsletter sections, and `footer`. Implement state in vanilla JavaScript: active chapter index with auto-advance timer and pause, open mega-menu tracking with Escape-to-close, search overlay filtering, cart array with counter formatting, planner selections updating the summary, newsletter validation, and market selection updating currency symbols. Use CSS custom properties for the seven palette values and the two easing curves. Placeholder media are `div` elements with the specified aspect ratios, pale fills, hairline borders, and centred descriptive labels in mid grey. Ensure focus-visible rings in signal blue, aria-expanded on menu buttons, aria-live polite announcements for chapter changes and cart updates, and full keyboard operability of the channel controls.

## Verify

- Load at 1440×900: hero fills the viewport, headline echo and eight-item chapter index are legible over the placeholder, channel readout shows "001", and Previous/Next cycle through all eight chapters with wrap-around while Pause halts auto-advance.
- Open each of the four mega-menus: only one panel at a time, grouped lists show counts, product cards use 4:5 placeholders, Escape closes, and hover washes transition in about 300 ms.
- Search overlay filters suggested cards by typing; cart drawer starts empty with total "€0"; adding from the planner increments the header counter to "01" and lists the item.
- Planner selections update the summary line and fictional price; newsletter rejects an invalid email inline and confirms a valid one without network traffic.
- Resize to 390×844: hero uses the 9:16 crop, header compresses, menus become full-width rows, controls remain at least 40 px, journal strip swipes, and no horizontal page scroll appears.
- Check that no consent banner, popup, or gate appears; that the only hex colours used are the seven in §1 (plus ink/white opacity steps); that all links are anchors or `.example`; and that with `prefers-reduced-motion` enabled the channel stops auto-advancing.
