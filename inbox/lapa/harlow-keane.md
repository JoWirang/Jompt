---
title: Harlow Keane — Product Designer Building Creative Tools
sourceUrl: https://benjamin.design/
siteType: Portfolio
author: tole
tags: portfolio, product design, minimal, dark, creative tools
---

# Harlow Keane — Product Designer Building Creative Tools

## Role

You are a senior front-end engineer and visual designer rebuilding a single, extremely minimal personal portfolio homepage for a fictional product designer, Harlow Keane. You work from this specification alone. You do not fetch, copy, or imitate any real person's name, employer, biography, contact details, social handle, logo, imagery, or copy. Every name, company, sentence, link label destination, and contact detail in the build is invented for this fictional person or is a generic placeholder. Where this specification gives a measured value, you use that value exactly; where it says a value was not recorded, you do not invent a precise-looking substitute and present it as measured — you choose a sensible static treatment instead and keep the page honest about it.

## Goal

Build one self-contained homepage that feels like a quiet black room with a few carefully placed objects in it. The entire page is pure black. At the top left sits a tiny geometric mark made of a square, a circle, and a triangle. Below it, a large light-weight white headline in a plain sans says, in invented words, that Harlow leads product at a fictional creative-tools company called Loomfield and builds tools for people who make things on the web. A short mid-grey paragraph underneath explains, again in invented words, that they have spent more than ten years helping that tool grow from a prototyping sketchpad into a full website builder, and that it is now becoming a canvas you can direct with plain language. Two tiny grey text links follow — one to a social feed, one to email — beside a small copyright line. The rest of the page is visual and almost wordless: a two-column grid of large rounded image tiles, including a silver app-icon tile and a glossy bubble tile that appears to magnify interface words, then two further dark empty rounded rectangles, and finally a tiny two-digit figure tucked into the bottom-right corner. There is no navigation bar, no menu, no about page, no case-study index, no footer link columns, and no call-to-action button anywhere. The mood is restraint itself: black, white, greys, silver, generous empty space, and type that whispers rather than shouts. Motion is nearly absent — a short colour transition on the two links and a brief opacity transition on a panel are the only measured movements; everything else is still.

## Rules

- Fictionalise everything: the person is Harlow Keane and the company is Loomfield, both invented. Never use a real designer, a real design-tool company, a real social network name as this person's handle, or any real email address. Generic words such as "product", "creative tools", "canvas", "prototype", and "website builder" are fine.
- One page only: the portfolio homepage. Do not build an about page, a work index, case-study pages, a blog, a contact form, or a newsletter sign-up. The two header links are inert placeholders.
- No cookie or consent banner of any kind, in any language. No announcement bar. No intro loader, splash screen, preloader percentage, or enter gate: the page loads straight into the black hero.
- No real photography, logos, screenshots, app icons, or video files. Every image area is a labelled placeholder media box: a flat dark or silver rectangle with a short caption inside it describing what would sit there, for example "Placeholder: silver app icon tile". Never hotlink an image, and never embed a playing video.
- All links are inert placeholders pointing at example destinations such as `https://harlowkeane.example/` paths or `#` anchors within the page. The only email shown or linked is `hello@harlowkeane.example`. The social link points to `https://harlowkeane.example/social` and is labelled generically.
- Use only the measured hex values listed in §1 for colour. Do not invent additional brand hexes; softer greys may be derived by opacity over the listed colours.
- Typography is described by character, not by proprietary family name: a plain, neutral, humanist sans throughout, from system or open font stacks, light in the headline and regular everywhere else. Do not load a named commercial typeface.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static; do not fabricate millisecond values for it, and do not add scroll reveals, parallax, marquees, or hover lifts that were not measured.
- Respect `prefers-reduced-motion`: with it set, the link colour transition and the panel opacity transition are removed and everything is simply in its final state.
- Keep the page accessible despite its minimalism: semantic landmarks, a single logical heading, visible focus states on the two links, body text with sufficient contrast on black, captions on placeholder boxes, and tiles that are not fake buttons — if a tile is not a link, it must not pretend to be one.
- The build is a single self-contained HTML file with embedded CSS and, at most, a few lines of vanilla JavaScript. No frameworks, no external requests, no analytics, no tracking pixels, no web-font downloads.

# Replica Specification

## §1 Palette and type

Measured palette — use these seven values and no other hexes:

- Pure black `#000` — the page background everywhere, header to footer, with no gradient, vignette, or section tint. The black is absolute and uninterrupted; the design's confidence comes from leaving it empty.
- White `#fff` — the headline, the geometric logo mark's shapes where they read brightest, and the strongest small text. Used sparingly so it stays luminous against the black.
- Mid grey `#999` — the intro paragraph and other secondary reading text. This is the workhorse grey: clearly legible on black, clearly subordinate to the white headline.
- Darker grey `#666` — the two tiny header links and the quietest labels. They should feel almost like footnotes, present but never competing with the headline.
- Near-black `#070707` — the fill of the large empty rounded rectangles and the darkest tile surfaces, only a breath lighter than the page so their edges are sensed more than seen.
- Charcoal `#212121` — tile borders, hairline separations, and the slightly lighter dark surfaces inside the grid.
- Graphite `#303030` — the lightest dark tone, reserved for the silver-grey iconography's shadow side, placeholder caption text on dark tiles, and the tiny footer figure's neighbourhood of tones. Silver itself is achieved with white and `#999` at reduced opacity over these charcoals, not with a new hex.

Colour behaviour: there is no accent colour at all — no lime, no blue, no brand pop. The hierarchy is purely tonal: white for the one statement, `#999` for the explanation, `#666` for the exits, and a staircase of near-blacks for the objects. If a visitor squints, the page should read as black, one white block of type, one grey block, and a grid of dark rounded shapes. Do not introduce colour to "liven it up"; the absence of colour is the design.

Typography, by character:

- Headline: a plain neutral sans at a light-to-regular weight, large — roughly 48px on desktop — with very tight letter-spacing (around −0.05em) and a line-height just under 1 (around 0.95), set in white, left-aligned, broken across two short lines. It should feel like a sentence someone said quietly in a large room, not a poster.
- Intro paragraph: the same plain sans at regular weight, about 18px, letter-spacing slightly tight (around −0.02em), line-height about 1.3, in `#999`, constrained to a narrow measure so it forms a compact block of roughly four lines under the headline.
- Links and small labels: the same sans at a tiny size, roughly 12px, regular weight, in `#666`, with generous space between the two links so each reads as its own small exit sign.
- Copyright line and footer figure: tiny sans, roughly 12px or smaller, in the darkest legible grey, treated as marginalia rather than content.
- No uppercase eyebrow labels, no letterspaced kickers, no serif italics, no display face. One family character does everything; size, weight, and grey value create all the hierarchy.

Layout rhythm: a single left-aligned column for the header text with wide black margins, then a two-column grid of large tiles with consistent gutters, then the two empty rectangles, then a long fall of black to the footer figure. Vertical spacing is generous to the point of emptiness — sections are separated by darkness, not dividers. Tile corners are generously rounded, around 20px radius. Nothing is sharp-cornered except the tiny square in the logo mark, and nothing casts a visible shadow; depth comes only from the near-black tonal steps.

## §2 Header — mark, headline, paragraph, links

The header occupies the top of the page on pure black, left-aligned, with no navigation bar, no menu button, and no wordmark text. Its elements, in order:

1. **Geometric mark.** At the top left, a small logo-like cluster of three plain shapes — a square, a circle, and a triangle — drawn as inline SVG or CSS shapes in white and silver-grey tones. It is roughly the height of a line of body text, sits alone with black space around it, and is not a link (or, if made a link, points to `#` and is labelled for assistive technology as the home mark). Do not reproduce any real company's logo; three generic geometric primitives are the whole idea.
2. **Headline.** Below the mark, with a large gap of black, the single `h1` in large light white type across two lines, in invented words along the lines of: "I lead product at Loomfield. Building tools for makers." Keep it to two short declarative beats — a role, then a purpose — with no exclamation, no adjective pile-up, and no highlighted word. The second beat may sit on its own line.
3. **Intro paragraph.** Directly under the headline, a narrow block of `#999` text at about 18px, three to four sentences in invented words: more than a decade spent on the same tool; its growth from a prototyping toy into a builder for real, expressive websites; and its current turn toward a canvas that responds to plain-language direction. Write it plainly and personally, first person, no marketing superlatives, no statistics, no client names.
4. **Two text links.** Beneath the paragraph, two tiny `#666` text links on one line or stacked closely: a social link labelled generically, for example "Social posts", pointing to `https://harlowkeane.example/social`, and an email link labelled "Email", pointing to `mailto:hello@harlowkeane.example`. They have no underline at rest, no icon, no pill background, and no arrow glyph. Their only behaviour is the measured colour transition on hover and focus (see §8A); they brighten toward white rather than changing hue.
5. **Copyright line.** Near the links, a tiny copyright line in the darkest grey: a copyright symbol or a styled letter C followed by the current year, for example "© 2026". It is marginalia, set small enough to be found rather than read.

There is nothing else in the header: no availability badge, no location line, no portrait photograph, no scroll indicator, and no button. If the header feels unfinished, it is correct.

## §3 Work grid — two image tiles

Below the header, after a long stretch of black, the main content is a two-column grid of two large rounded tiles, equal in width, separated by a consistent gutter, each tile much taller than it is wide or roughly square-to-portrait, with corners rounded at about 20px. The tiles carry no titles, no dates, no category labels, and no captions beneath them — the imagery is expected to speak alone, which in this build means each tile is a labelled placeholder media box with its caption inside it.

- **Tile one — silver app icon.** A dark charcoal tile (`#212121` or `#070707` fill) holding a centred silver-grey rounded-square app-icon shape, drawn with flat tones from the palette (white and `#999` at reduced opacity over charcoal) so it reads as a brushed-metal icon floating on black. Caption inside the placeholder, in small graphite text: "Placeholder: silver app icon tile". No real product icon, glyph, or letterform may be drawn on it; a plain silver rounded square with a subtle tonal split is enough.
- **Tile two — glossy bubble.** A dark tile holding a large glossy transparent-looking bubble or lens shape — an ellipse with a soft white highlight, built from radial gradients of white at low opacity over near-black — that appears to magnify interface words passing beneath it. The magnified words are part of the imagery, not page text: render a few blurred, enlarged generic interface words inside the bubble area as part of the placeholder artwork, or simply caption the box "Placeholder: glossy bubble magnifying interface words" and draw the bubble empty. Either way, the words must not be real interface copy from any product, and the bubble does not move, follow the cursor, or react to hover in this build.

The tiles look clickable — large, object-like, evenly spaced — but they are inert: clicking does nothing, they are not links, they have no hover lift, scale, shadow change, or cursor change beyond the default. Do not wrap them in anchors and do not give them button semantics. Their stillness is part of the page's character.

## §4 Still panels — the looping-clip stand-ins

The grid area also contains still panels standing in for short looping clips: muted, silent, endlessly repeating product vignettes that in this build never play. Render them as additional dark rounded placeholder boxes in the same grid rhythm — flat `#070707` or `#212121` fills with a centred short caption each, for example "Placeholder: looping product clip, shown as a still". There is no play button, no progress bar, no poster photograph, and no `<video>` element. If a panel needs a hint of content, use abstract shapes only: a pale rectangle suggesting a canvas, a row of small grey pills suggesting a toolbar, a cursor arrow drawn as a simple triangle. Keep every panel wordless apart from its placeholder caption, and keep the captions in small `#303030`-on-dark or `#666` text so they read as production notes, not as design copy. The panels align to the same two-column grid and gutter as the image tiles so the whole main area reads as one calm field of rounded dark objects on black.

## §5 Empty rectangles

Below the tiles and panels sit two further dark empty rounded rectangles, side by side in the same two-column rhythm, filled with `#070707` so they are barely distinguishable from the page, corners rounded at about 20px, containing nothing at all — no caption, no icon, no placeholder text, no border stronger than a whisper of `#212121`. They read as reserved space: work not yet shown, or simply breathing room given shape. Resist the urge to label them "coming soon" or to put a plus sign in them. In the accessibility tree they are decorative and hidden. Their height roughly matches the tiles above so the grid's rhythm continues even where content stops, and after them the page returns to uninterrupted black for a long stretch.

## §6 Footer — the small figure

The footer is almost nothing: at the bottom right of the page, after a long fall of black, a tiny two-digit figure — for example "26" — set in small sans in a very dark grey, roughly the size of the copyright line or smaller. It is not a link, has no label, and explains itself to no one; treat it as a year fragment or edition number and leave it unexplained. There are no footer link columns, no social icons, no legal paragraph, no "back to top", and no repeated wordmark. The bottom-left corner stays empty black. The page simply ends, the way a quiet room ends at a wall.

## §8A Motion Table

Motion is limited to the rows below. The first two rows are measured; everything else is explicitly not recorded and must stay static. Do not add entrance animations, scroll reveals, parallax, cursor effects, or hover transforms anywhere on the page.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Link colour transition | Hover / focus on a header link | The two tiny header text links (social and email) | 150ms | 0ms | cubic-bezier(0.44, 0, 0.56, 1) | Colour only: the link brightens from `#666` toward white. No underline sweep, no movement, no background change. Confirmed both in measured CSS and in rendered capture on desktop and mobile viewports. Removed under reduced motion. |
| 2 | Panel opacity transition | State change on a grid panel | A single dark panel element in the work grid | 200ms | 0ms | ease-in-out | Opacity only, observed on an unidentified panel div during rendered capture at both viewports; the exact trigger was not isolated, so apply it only as a gentle opacity settle if a panel's state changes, and never as a looping or entrance effect. Removed under reduced motion. |
| 3 | Image fade-in on load | Page load | Grid tiles and panels | Not recorded | Not recorded | Not recorded | Images were impressionistically seen to fade in slowly over a few seconds, but no duration could be measured. Render tiles and panels at final opacity immediately; do not invent a fade duration. |
| 4 | Bubble magnification movement | Mouse move over the bubble tile | Glossy bubble tile | Not recorded | Not recorded | Not recorded | No movement was observed. The bubble is a still image in this build; it must not follow the cursor or animate. |
| 5 | Looping clip playback | Page load | The clip panels | Not recorded | Not recorded | Not recorded | The clips did not visibly play during observation. Build still placeholder panels only; no video element, no autoplay, no loop. |
| 6 | Tile click response | Click on a grid tile | The two image tiles | Not recorded | Not recorded | Not recorded | Clicking produced no navigation and no visible change. Tiles are inert and non-interactive. |
| 7 | Scroll reveal | Scrolling | Any section | Not recorded | Not recorded | Not recorded | Nothing was observed to reveal, rise, or fade on scroll. Content is simply present. |
| 8 | Header entrance | Page load | Mark, headline, paragraph, links | Not recorded | Not recorded | Not recorded | No staggered entrance was measured. The header is present immediately at final state. |

General motion character: near-total stillness. The single deliberate interaction is a 150ms colour brightening on two tiny links; the single ambient transition is a 200ms opacity settle on a panel. Everything else — tiles, bubble, clips, scrolling, loading — is static, and that stillness is a design feature to preserve, not a gap to fill.

## Responsive

The layout was captured at two sizes: a desktop viewport of 1440×900 and a phone viewport of 390×844, and the page is tall at both — roughly four thousand pixels of mostly black at desktop height and slightly taller on the phone, because the grid stacks. Measured breakpoints in the source styles fall near 390px, 600px, 900px, and 1100px; treat those as the natural seams, but design fluidly between them and do not claim intermediate sizes were individually verified.

- At 1440×900: the header text sits in a left-aligned column with wide black margins; the headline is near 48px across two lines; the paragraph measure is narrow; the work grid is two equal columns with large rounded tiles; the empty rectangles continue the two-column rhythm; the footer figure sits bottom-right after a long black fall.
- At 390×844: everything stacks into a single column. The mark, headline, paragraph, and links keep their order and left alignment, with the headline scaling down proportionally while keeping its tight spacing and two-beat break. Tiles, panels, and empty rectangles become full-width, one per row, keeping their roughly 20px corner radius and the same gutter as vertical spacing. The page grows taller, not denser — do not shrink the black gaps to save space.
- Between those sizes, collapse the two-column grid to one column below roughly 900px and let type scale fluidly; treat intermediate behaviour as sensible engineering, not verified observation.
- The two header links keep a touch target of at least 44px tall on the phone layout through padding, even though the visible text stays tiny. No horizontal scrollbar at either captured size; the black background extends edge to edge with no white overscroll showing.

## What does not exist

- No cookie, consent, or privacy banner, in any language, at any point.
- No navigation bar, menu, hamburger, or site index of any kind.
- No about page, work index, case studies, blog, or second page of any kind.
- No contact form, newsletter sign-up, booking widget, or email capture.
- No call-to-action button, availability badge, or "hire me" prompt.
- No portrait photograph, client logos, testimonials, awards list, or statistics.
- No playing video, autoplay media, animated bubble, cursor follower, or parallax.
- No scroll reveals, entrance animations, marquees, loaders, or preloader percentages.
- No footer link columns, legal text, social icon row, or back-to-top control.
- No accent colour, gradient background, drop shadows, or decorative illustration.
- No real person's name, employer, handle, or email; no real product icon or interface copy.
- No external fonts, icon fonts, third-party scripts, analytics, or tracking.

## Build

Deliver one self-contained HTML file. Structure it semantically: a header containing the geometric mark (inline SVG of a square, circle, and triangle), the single `h1`, the intro paragraph, a small nav or list holding the two links, and the copyright line; a main element containing the work grid — two image-tile placeholder boxes, the still clip panels, and the two empty decorative rectangles; and a footer containing only the small two-digit figure, right-aligned. Style with embedded CSS using custom properties for the seven measured hex values from §1, a system sans stack, fluid type with the headline near 48px on desktop, a two-column grid collapsing to one column below roughly 900px, and tile corners near 20px radius. Implement exactly two transitions: the 150ms link colour transition with cubic-bezier(0.44, 0, 0.56, 1), and the 200ms ease-in-out opacity transition available to a grid panel; remove both under `prefers-reduced-motion`. Placeholder boxes are divs with flat palette fills and centred small captions; the silver icon and glossy bubble are drawn with CSS gradients using only palette tones at reduced opacity. Tiles and empty rectangles are plain divs with no interactive semantics; the empty rectangles are `aria-hidden`. Links point to `https://harlowkeane.example/social` and `mailto:hello@harlowkeane.example` only. No JavaScript is required; if any is included, it must not add motion, tracking, or external requests. No external requests of any kind.

## Verify

Before finishing, check the build against this list:

- The page is pure black `#000` from edge to edge, loads straight into the header, and shows no loader, banner, menu, or gate.
- The header contains exactly: geometric mark, one white headline near 48px in two beats, one `#999` paragraph, two tiny `#666` links, and a small copyright line — nothing else.
- Hovering or focusing either link brightens its colour over exactly 150ms with cubic-bezier(0.44, 0, 0.56, 1), with no underline sweep or movement.
- The grid holds two large rounded tiles (silver app icon, glossy bubble), still clip panels with placeholder captions, and two completely empty dark rectangles, all inert to clicks and hover.
- No video plays, the bubble does not move, nothing reveals on scroll, and tiles appear at final opacity immediately.
- Only the seven measured hex values from §1 appear; silver is white and grey at opacity, and there is no accent colour anywhere.
- The footer is a single tiny two-digit figure at the bottom right, with no links or legal text.
- The person is Harlow Keane and the company is Loomfield throughout; contacts use `.example` only, and no real name, employer, handle, or product appears.
- At 1440×900 the grid is two columns; at 390×844 everything stacks in one column with no horizontal scrolling and link touch targets of at least 44px.
- With `prefers-reduced-motion` set, both transitions are removed and the page is completely still.
- Keyboard users can reach both links with a visible focus state, and decorative rectangles are hidden from assistive technology.
- There is no cookie banner, form, button, pop-up, or second page anywhere in the build.
