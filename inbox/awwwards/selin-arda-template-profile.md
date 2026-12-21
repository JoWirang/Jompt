---
title: Selin Arda — Template Creator Profile
sourceUrl: https://easyfast.design/
siteType: Portfolio
author: tole
tags: creator profile, website templates, dark interface, template grid, agency portfolio
---

# Selin Arda — Template Creator Profile

## Role

You are a senior front-end engineer and visual designer rebuilding one creator profile page for a fictional website-template designer named Selin Arda. The page lives inside a generic template marketplace: a cover image, a circular avatar, the creator's name and short positioning line, a compact row of credentials and audience figures, a tab-and-sort toolbar, and a grid of seventeen free website templates, followed by a small community navigation strip. You work from this specification alone. You do not fetch, copy, or imitate any real person's profile, any real marketplace or website platform, any real template catalogue, or any real social account. Every person, place, template name, figure, and link in the build is invented for this fictional profile or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a quiet static treatment instead and leave the timing unclaimed.

## Goal

Build one self-contained profile page that feels like a calm, professional storefront for a single prolific template maker. The mood is dark, tidy, and exhibition-like without being a directory: a near-black page, light text, grey secondary labels, one small blue-green price badge, and a grid of colourful template thumbnails doing all of the visual shouting. Type is a clean plain sans-serif throughout, with a large bold creator name, small meta labels, and a monospace flavour reserved for code-adjacent tags. Corners are softly rounded, buttons and tabs are pills, the avatar is a circle, and nothing on the page autoplays, loops, or demands attention. The visitor should understand in five seconds who this creator is, what standing they hold in the marketplace, roughly what custom work costs, how many people follow them, and that seventeen templates are available to take for free. Motion is restrained to the point of near-invisibility: thumbnails settle in as they are scrolled to, controls tint gently on hover, and that is essentially all.

## Rules

- Fictionalise everything: the creator is Selin Arda, based in the invented coastal city of Port Lumen. Do not name any real person, marketplace, website platform, template, social network, city, or country anywhere in the build. Generic words such as "template marketplace", "microblog", "creator website", "community", and "expert agency" are fine.
- One page only: the creator profile. Do not build a marketplace directory, a category browser, a search results page, a template detail page, a checkout, a sign-up flow, or an account area. Every link and button is an inert placeholder.
- No cookie or consent banner of any kind, in any language, even though such banners exist on pages of this kind. No announcement bar, no intro loader, no splash screen, no percentage counter, no enter gate: the page loads straight into the profile hero.
- No real photography, avatar artwork, cover artwork, template screenshots, logos, or badge artwork. Every image area is a labelled placeholder media box: a flat coloured panel with a short caption describing what would sit there, for example "Placeholder: template thumbnail — Northloop". Never hotlink an image and never embed external media.
- All links are inert placeholders pointing at example destinations such as `https://selinarda.example/` paths or `#` anchors within the page. Any contact detail uses a `.example` domain only, for example `studio@selinarda.example`.
- Use only the measured hex values listed in §1 for interface colour. The template thumbnails are the one exception in spirit: they are colourful placeholder panels whose hues may be described in words and derived by opacity, but do not introduce additional measured-looking brand hexes for the interface chrome.
- Typography is described by character, not by proprietary family name: a clean grotesque sans for display and interface text, a plain humanist sans for body copy, and a monospace for code-adjacent labels, all from system or open font stacks.
- Motion timings come only from the Motion Table in §11. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, thumbnail fade-ins, the skeleton pulse, and hover transitions are removed and content is simply visible and still.
- Keep the page accessible: semantic landmarks, one top-level heading, a logical reading order, visible focus states on every control and tile, sufficient contrast for light text on the dark page, alt-style captions on placeholder boxes, and real buttons where the specification calls for buttons.
- The build is a single self-contained HTML file with embedded CSS and, at most, a small amount of vanilla JavaScript for scroll-triggered thumbnail reveal. No frameworks, no external requests, no analytics, no tracking pixels.

# Replica Specification

## §1 Palette and type

Measured palette — use these values and no other interface hexes:

- Near-black `#171717` — the page background in the dark scheme, the deepest field on the page, against which the cover panel, cards, and thumbnails sit.
- Raised charcoal `#1f1f1f` — card and toolbar surfaces lifted one step above the page, and the fill of quiet placeholder panels.
- Soft panel grey `#2e2e2e` — borders, dividers, the skeleton placeholder bar, and the resting edge of pills and tiles.
- White `#fff` — the creator name, primary labels, tile names, and text on filled pills; the brightest ink on the page.
- Mid grey `#999` — secondary meta text, the tagline, creator attribution under each tile, and inactive tab labels.
- Dim grey `#666` — tertiary labels, disabled-looking controls, and the quietest footer text where mid grey would still be too present.
- Signal green `#0d6` — the small blue-green price badge in the meta row and nothing else at full strength; it is a pinpoint accent, never a field behind body text.

Colour behaviour: the page is dark with light text by default and adapts to a light colour scheme when the visitor's system asks for one — in the light scheme the same neutrals invert in spirit, with a pale page, dark text, and the same grey hierarchy and green badge. The interface chrome itself is almost entirely neutral; all saturation lives inside the seventeen template thumbnails, which are colourful placeholder panels in varied hues described in words (warm amber, deep teal, coral, violet, sky, and so on) at comfortable opacity over the charcoal surfaces. Hover states shift background, border, shadow, colour, or opacity by one quiet step; nothing flashes, inverts dramatically, or changes hue. The price badge is the only element allowed to look like a signal.

Typography, by character:

- Creator name: a large, bold, clean grotesque sans, tight line-height, white, the single largest text on the page. Measured display sizes on pages of this kind run up to about 30px for the name, with a 28px step just below it; the name should feel like a profile headline, not a marketing hero — confident but compact.
- Tagline: one short sentence in the plain sans at a comfortable reading size, around 15–16px, in mid grey, sitting directly under the name and wrapping to at most two lines.
- Meta row: small plain sans labels, roughly 13–14px, mixing white and mid grey, separated by quiet dots or spacing; the price sits inside its green badge in a slightly stronger weight.
- Tabs, sort controls, and buttons: small medium-weight sans, around 13px, sentence case, inside pill shapes; the active tab is white on a raised surface, inactive tabs are mid grey.
- Tile names: medium-weight sans at about 14–16px in white; the creator attribution beneath is smaller, around 12–13px, in mid grey.
- Tags and code-adjacent labels: a monospace at about 10–12px for the small tag on each tile and any figure that should feel tabular, such as the follower count.
- Footer navigation: small sans, around 13px, mid grey at rest.

Measured text-size steps available to the system run 10px, 11px, 12px, 13px, 14px, 15px, 16px, 20px, 28px, and 30px; compose the page from these steps rather than inventing a parallel scale. Corners follow a measured radius family: 5px for the smallest chips, 8px for buttons and small controls, 16px for cards, 20px for large panels and thumbnails, and a fully round 9999px for pills and the circular avatar. Use the larger radii generously — the page should feel soft-edged everywhere except hairline dividers.

Layout rhythm: a single centred content column with comfortable side margins on desktop; the hero block, toolbar, and grid share the same column width so the profile reads as one aligned sheet. Vertical spacing is modest and regular — this is a working profile, not a landing page — with the largest gap between the hero and the toolbar, and a steady gutter between tiles.

## §2 Hero — cover, avatar, and identity

The page opens with no marketplace header bar. The first element is a wide cover panel spanning the content column: a rounded placeholder media box, roughly three-to-one in proportion, filled with a muted colourful wash and captioned "Placeholder: cover image". It carries no text, no logo, and no call to action; it is atmosphere only.

Overlapping or immediately beneath the cover's lower edge sits the identity block. On one side, a circular avatar placeholder, 80×80px, captioned for assistive technology as "Placeholder: portrait of Selin Arda", rendered as a flat panel with initials or a simple geometric mark rather than a face. On the other side, or aligned to the right of the same row, sit three quiet controls: two small circular social link placeholders — one for a microblog account, one for the creator's own website — drawn as generic glyphs in circles with accessible names such as "Microblog (placeholder)" and "Creator website (placeholder)", both pointing at `.example` destinations; and a ghost icon button labelled for assistive technology as "More actions", showing a simple ellipsis glyph. None of these controls opens a menu, leaves the page, or does anything at all in this build.

Below that row, the creator name "Selin Arda" appears as the page's single top-level heading in the large bold grotesque. Directly beneath it, the tagline: one short invented sentence along the lines of "Website templates and custom builds for ambitious product teams." Keep it to a single sentence, plainly worded, in mid grey. It is positioning, not a sales pitch, and it is the only sentence of prose in the hero.

## §3 Meta row and actions area

Beneath the tagline, a single meta row carries four items in order, separated by quiet spacing or middot dividers, wrapping gracefully if the column narrows:

1. **Expert Agency** — a standing label, in white or near-white, marking the creator's vetted status in the marketplace.
2. **Port Lumen** — the invented home city, styled as a link but inert, pointing at an `.example` destination.
3. **From $8K** — the custom-work price floor, set inside the small signal-green badge so it reads as a data chip rather than prose. The figure is invented for this fictional profile.
4. **1,240 Followers** — a button showing the invented follower count, the number set in the tabular monospace flavour and the word in plain sans. It is inert: clicking it opens no list, follows nobody, and changes no state.

Below the meta row sits the actions area: a reserved strip roughly 60×30px in spirit, rendered as a quiet rounded skeleton placeholder bar in soft panel grey, gently pulsing (see §11), with a caption for assistive technology such as "Profile actions placeholder". This is deliberate. Pages of this kind reserve this space for account-dependent actions that only appear for signed-in visitors; the static profile shows the reserved space, not invented buttons. Do not add a hire button, a follow button, a message button, or any other call to action here — the absence is part of the design being replicated, and the follower count above is the only audience control on the page.

## §4 Toolbar — tabs and sort

A toolbar row separates the hero from the grid. On the left, the profile tabs: a pill group in which "Templates" is the active tab, shown white on a raised charcoal surface, and any sibling tabs are present only as quiet inactive labels if needed to balance the row — the profile being replicated is, in substance, a single-tab page, and "Templates" is the tab that matters. The tab row may fade at its trailing edge with a soft mask where it would overflow on narrow widths. On the right, the sort control: a pill button labelled "Sort" with the current ordering shown as "Latest" on wider layouts, for example "Sort · Latest" or a "Latest" label beside a "Sort" button. Both the tabs and the sort control are inert in this build: they announce themselves correctly to assistive technology, they respond to hover and focus with the quiet transitions in §11, but clicking them reorders nothing and navigates nowhere. There is no search field in the static profile toolbar; do not invent one. The toolbar's job is to frame the grid as a sorted catalogue, not to function as one.

## §5 Template grid — overview

Below the toolbar, the catalogue itself: seventeen template tiles in a regular grid, three across on a wide desktop column, stepping down as the column narrows. Every tile has the same anatomy, and the repetition is the point — the grid should read as one maker's shelf, uniform in structure and varied only in thumbnail colour and name:

- A thumbnail placeholder panel in a 4/3 proportion, softly rounded at the large radius, filled with a distinct colourful wash described in words, and captioned "Placeholder: template thumbnail — {name}". The whole tile behaves as one large link target in spirit, but the link is inert and points at an `.example` path.
- Beneath the thumbnail, a row holding the template name in white medium-weight sans on the left and a small monospace tag reading "Agent-ready" in dim grey on the right, marking templates prepared for automated site-building tools.
- A second row holding the creator attribution "Selin Arda" in mid grey on the left and a "Free" link in white or near-white on the right, the word that carries the whole commercial proposition of the page.

All seventeen templates are free; there are no paid tiles, no price labels on tiles, and no badges beyond the "Agent-ready" tag and the "Free" link. Thumbnails settle in with a gentle fade as each tile scrolls into view (see §11); tiles already visible on load are simply present. Keyboard focus on a tile lifts its thumbnail by a barely perceptible 3px and shows a clear focus ring, so the grid is fully navigable without a pointer. Hovering a tile may deepen its shadow or brighten its border by one step, using the same quiet timing family as the buttons; it must not scale the thumbnail, reveal hidden actions, or swap the image.

## §6 Tiles one to nine

The first nine tiles, in order, with invented names and thumbnail moods described in words. Each follows the anatomy in §5 exactly; only the name and the placeholder wash change.

1. **Lumen One** — a warm amber wash, suggesting a bright single-page launch site.
2. **Northloop** — a deep teal wash with a cooler, northern feel.
3. **Fieldnote** — a soft sage wash, quiet and editorial.
4. **Atlas Mono** — a near-monochrome slate wash with one restrained accent.
5. **Triad** — a coral wash, bold and geometric in spirit.
6. **Council** — a sober navy wash, formal and institutional.
7. **Viola** — a violet wash, the most saturated panel in the first rows.
8. **Harrow** — an earthy rust wash, grounded and agricultural in mood.
9. **Parcel** — a cheerful sky wash, light and logistical.

Names are set exactly as written, in sentence or title case as shown, with no subtitles, descriptions, category labels, or dates on any tile. The attribution under each of these nine reads "Selin Arda", the tag reads "Agent-ready", and the link reads "Free", without variation.

## §7 Tiles ten to seventeen

The remaining eight tiles complete the shelf of seventeen, in order:

10. **Glidepath** — a smooth gradient-feeling wash from sky to pale mint.
11. **Quartet** — a warm cream wash with four implied blocks of colour.
12. **Kiteframe** — a bright red-orange wash, playful and airborne.
13. **Mesa** — a dusty terracotta wash, flat-topped and southwestern in mood.
14. **Beacon** — a deep ink wash with a single bright focal glow.
15. **Sable** — a dark chocolate-brown wash, the moodiest panel in the grid.
16. **Vaporline** — a pale lavender-grey wash, almost mist.
17. **Pulsework** — an electric blue wash, energetic and technical.

The grid ends cleanly after the seventeenth tile: no load-more button, no pagination, no "related creators" rail, no newsletter box, and no call to action. Seventeen tiles, then the footer strip. If the final row is incomplete at a given column count, leave the empty space empty; do not stretch the last tile or insert a filler card.

## §8 Community navigation strip

At the foot of the page, a slim navigation strip closes the profile. On one side, a "Go back" pill button with a simple left-arrow glyph, inert. In the middle or to the right, three quiet text links — "Experts", "Showcase", and "Help" — in mid grey, pointing at `.example` destinations. A small generic community mark, a simple geometric glyph beside the word "Community", may anchor the strip as a trigger-looking button, but it opens nothing. The strip is visually subordinate to everything above it: smaller type, dimmer colour, separated from the grid by a hairline divider in soft panel grey. There is no copyright line, no legal text, no social row, and no sitemap footer; the community strip is the whole ending.

## §9 Interaction and state

The page is a portrait, not an application, and its interaction model is correspondingly small. Every control is present, labelled, focusable, and inert:

- The social link placeholders, the city link, the "Free" links, the tile links, and the footer links point at `.example` destinations or `#` anchors and perform no navigation in the build.
- The "More actions" button, the followers button, the sort control, the tabs, and the "Go back" button are real buttons with correct accessible names; activating any of them changes nothing, opens nothing, and submits nothing.
- There is no search field, no filter, no working sort, no follow or hire flow, no sign-in, and no form of any kind on the page.
- The only stateful behaviour is presentational: thumbnails fade in as they enter the viewport, the reserved actions bar pulses gently, controls tint on hover and focus, and the focused tile lifts by 3px. Nothing is stored, remembered, or sent anywhere.
- Scrolling is ordinary document scrolling. There is no scroll-jacking, no pinned sequence, no parallax, and no infinite loading; the page ends after seventeen tiles and the footer strip.

## §10 Accessibility and semantics

Structure the page with landmarks: a main element containing the hero, toolbar, and grid as sections with accessible names, and a footer or navigation landmark for the community strip. The creator name is the only top-level heading; tile names may be marked up as lower-level headings or as plain text inside their links, but the heading order must never skip or repeat the top level. Placeholder media boxes carry captions that a screen reader can reach, either as visible small text or as an accessible name on a figure element, and purely decorative washes are hidden from assistive technology. Focus must be visible on every interactive element against the dark background, with a ring that does not rely on colour alone. Light text on the near-black page and mid grey secondary text must both meet comfortable contrast for their sizes; the green badge's text must remain legible at its small size. Touch targets for the tabs, sort control, followers button, and footer links should be at least 44px tall on narrow layouts, even where the visual pill is slimmer, by way of padding. The page must remain fully readable with images absent, with JavaScript disabled, and under reduced motion, because in this build there is nothing essential that motion or imagery carries.

## §11 Motion Table

Motion is limited to the rows below. Durations and easings are measured values where given; anything marked "not recorded" must not be given an invented millisecond value.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Thumbnail fade-in | Scrolling a tile into the viewport | Template thumbnail panels, seventeen in total | Not recorded | Not recorded | Not recorded | Thumbnails load and fade in as the page is scrolled. No measured duration belongs to this fade, so render tiles at their final state or use an obviously generic reveal without claiming a timing. Disabled under reduced motion. |
| 2 | Button and link hover | Hover or focus | Pill buttons, the "Free" links, the sort control, the "More actions" button, the "Go back" button | 150ms | 0ms | cubic-bezier(.4,0,.2,1) | Background colour, box shadow, text colour, and opacity ease together over 150ms. The change is a quiet one-step tint, never a flash. |
| 3 | Tile focus lift | Keyboard focus on a tile | The focused tile's thumbnail | 140ms | 0ms | cubic-bezier(.4,0,.2,1) | The thumbnail translates up by 3px while its tile holds keyboard focus, with a visible focus ring. Pointer hover does not lift the tile. |
| 4 | Tab hover | Hover or focus | Profile tabs and footer navigation links | 150ms | 0ms | cubic-bezier(.4,0,.2,1) | Background and text colour ease over 150ms; the active "Templates" tab does not change. |
| 5 | Followers button hover | Hover or focus | The "1,240 Followers" button | 100ms | 0ms | cubic-bezier(0,0,.2,1) | Opacity eases to about 0.8 on hover and focus, and back on leave. The count itself never animates or ticks. |
| 6 | Meta and social link hover | Hover or focus | The city link and the two circular social placeholders | 150ms | 0ms | cubic-bezier(.4,0,.2,1) | Opacity eases to about 0.8, matching the followers treatment at the slower step. |
| 7 | Actions skeleton pulse | Page load, continuous | The reserved actions placeholder bar | 2000ms, infinite | 0ms | ease-in-out | The bar breathes gently between two close grey tones on a two-second cycle, signalling reserved space without demanding attention. It never resolves into buttons in this build, and it is still under reduced motion. |
| 8 | Tab-row edge mask | Layout overflow on narrow widths | The profile tab row | 200ms | 0ms | Not recorded | Where the tab row would overflow, its trailing edge fades under a soft mask; the mask transition is measured at 200ms. Purely presentational. |
| 9 | Page entrance | Page load | Hero, toolbar, and grid | Not recorded | Not recorded | Not recorded | No entrance choreography was measured. The page is simply present on load, with only the thumbnail fade of row 1 as tiles arrive. No loader precedes it. |

General motion character: everything is brief, soft, and functional. Hover and focus feedback lives between 100ms and 150ms on a single shared easing curve; the only spatial movement on the page is a 3px focus lift; nothing bounces, overshoots, marquees, or parallaxes, and the skeleton pulse is the only loop. If a proposed animation is not in this table, it does not belong on the page.

## Responsive

The desktop profile layout is the observed reference. A phone-sized layout was not visually verified for this profile, so treat the narrow behaviour below as a faithful engineering collapse of the desktop design, not as a claimed observation, and design fluidly between sizes.

- Wide desktop: the centred column holds the cover panel, identity block, meta row, toolbar, and a three-across tile grid in one aligned sheet, with the sort control opposite the tabs and the social controls opposite the avatar.
- Measured breakpoint steps available to the system include 390px, 640px, 800px, 1024px, 1200px, 1280px, and 1400px, alongside light-scheme, reduced-motion, and hover-capability queries; compose the collapse from these steps rather than inventing a parallel set.
- Narrow widths: the cover panel keeps its wide proportion and shrinks with the column; the avatar and social controls stay on one row if they fit and wrap without overlap if they do not; the meta row wraps onto two lines with the price badge and follower count intact; the toolbar keeps "Templates" and the sort control on one row, with the tab row fading under its edge mask if space runs out; the grid steps down from three across to two, then to one, keeping the 4/3 thumbnail proportion and the two text rows under each tile.
- At every width: no horizontal scrolling, no truncated template names, touch targets at least 44px tall where controls are tapped, and the footer strip wraps its links without crowding the "Go back" button.
- The light colour scheme is honoured at every width by inverting the neutral hierarchy while keeping the green badge and the colourful thumbnails.

## What does not exist

- No cookie, consent, or privacy banner, in any language, at any point.
- No marketplace header bar, directory, category browser, search field, or search results.
- No hire button, follow button, message button, or any call to action in the actions area; the reserved placeholder bar stands instead.
- No paid templates, tile prices, ratings, download counts, dates, or descriptions on tiles.
- No template detail pages, checkout, sign-up, sign-in, account area, or form of any kind.
- No real names, places, templates, platforms, social networks, logos, photographs, screenshots, or badge artwork; placeholder media boxes only.
- No related-creators rail, load-more button, pagination, newsletter box, chat widget, pop-up, or timed overlay.
- No autoplay, looping video, marquee, parallax, scroll-jacking, or pinned sequence.
- No copyright line, legal text, or sitemap footer beyond the community navigation strip.
- No external fonts from a proprietary foundry, no icon font, no third-party scripts, analytics, or tracking.

## Build

Produce one self-contained HTML file. Structure it semantically: a main element containing the hero section (cover placeholder, avatar placeholder, social placeholders, "More actions" button, the "Selin Arda" heading, tagline, meta row with the green price badge and followers button, and the gently pulsing reserved actions bar), the toolbar section ("Templates" tab and sort control), and the grid section with seventeen tile articles in the order given in §6 and §7, followed by the community navigation strip as a footer. Style with embedded CSS using custom properties for the seven measured hex values from §1, the measured text-size steps, and the measured radius family. Build every image area as a captioned placeholder panel with a flat wash derived from the palette by opacity or described in words; the seventeen thumbnail washes vary in hue as described per tile. Implement hover and focus transitions at exactly the Motion Table timings — 150ms for buttons, tabs, and meta links and 140ms for the 3px tile focus lift on cubic-bezier(.4,0,.2,1), 100ms for the followers button on cubic-bezier(0,0,.2,1), and the actions skeleton pulse at 2000ms ease-in-out infinite — and remove them all under `prefers-reduced-motion`. If a scroll reveal is used for thumbnails, keep it generic and unclaimed, or omit it and render tiles at their final state; either is faithful. All links point to `#` anchors or `https://selinarda.example/` paths; the only email shown anywhere, if one is shown at all, is `studio@selinarda.example`. No external requests of any kind.

## Verify

Before finishing, check the build against this list:

- The page loads straight into the cover and identity block with no banner, loader, gate, or marketplace header.
- The creator is Selin Arda of Port Lumen throughout, with the invented tagline, "Expert Agency" standing, green "From $8K" badge, and inert "1,240 Followers" button.
- The actions area is a reserved placeholder bar pulsing at 2000ms ease-in-out; there is no hire, follow, or message button anywhere.
- The toolbar shows the active "Templates" tab and a sort control reading "Latest", with no search field.
- Exactly seventeen tiles appear, in the order Lumen One, Northloop, Fieldnote, Atlas Mono, Triad, Council, Viola, Harrow, Parcel, Glidepath, Quartet, Kiteframe, Mesa, Beacon, Sable, Vaporline, Pulsework, each with a 4/3 placeholder thumbnail, an "Agent-ready" tag, the "Selin Arda" attribution, and a "Free" link.
- The footer strip holds the "Go back" button, the "Experts", "Showcase", and "Help" links, and the generic "Community" mark, and nothing else.
- Only the seven measured hex values from §1 appear as interface colours; thumbnail hues are washes described in words.
- Hover and focus timings match the Motion Table exactly, the tile focus lift is 3px over 140ms, and reduced motion stills everything.
- Every image area is a captioned placeholder box; there are no external image, font, script, or stylesheet requests.
- No real person, place, platform, template, or social network is named anywhere; all links use `.example` destinations.
- The grid collapses cleanly on narrow widths with no horizontal scrolling, and the light colour scheme inverts the neutrals while keeping the badge and thumbnails.
- There is no cookie banner, form, pop-up, marquee, video, or working control anywhere in the build.
