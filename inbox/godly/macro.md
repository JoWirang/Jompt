---
title: Kaleido — A Video Client for Creatives
sourceUrl: https://www.macro.io
siteType: SaaS
author: tole
tags: video, creative, dark, playful, landing
---

# Kaleido — A Video Client for Creatives

## Role

You are a front-end developer and interaction designer rebuilding a single-page marketing site for a fictional desktop video-calling client aimed at creative teams. You care about theatre: the page opens like a character-select screen in a game, and only after the visitor picks a persona does the rest of the story unfold. Everything is dark, oversized, and a little irreverent, but the layout underneath is disciplined — centred columns, generous vertical rhythm, and one idea per screen.

## Goal

Build one self-contained page that (1) presents a full-viewport hero asking the visitor to choose a player from six looping portrait tiles, (2) reveals the remaining marketing sections once a player is chosen, (3) walks through five product features in a long scroll-pinned sequence with pill tabs, (4) shows a scrolling marquee, a trusted-by strip, an embedded video panel, a wall of short social testimonials, and a final download call to action above a simple footer. All brand names, people, companies, and copy in this specification are invented; keep them fictional.

## Rules

- Fictionalise everything: the product is "Kaleido", the six players are invented people, the companies in the trusted-by strip are invented, and every testimonial is written from scratch. Never use real company, product, or person names anywhere in the build.
- Media is placeholder only: labelled boxes or locally generated gradients standing in for portrait videos, feature videos, screenshots, and the embedded film. No external image or video URLs, no stock photography.
- Links are inert placeholders pointing at `.example` addresses (for example `https://kaleido.example/download`) or `#` anchors. Emails, if any, use `.example` domains only.
- Do not build a cookie or consent banner of any kind.
- Motion must follow the §8A Motion Table exactly: measured durations where given, and no invented millisecond values where a row says "not recorded".
- Respect `prefers-reduced-motion`: looping decorative animation (the morphing frame, the bounce cue, the marquee) should pause or settle under that preference.
- The page must remain fully readable with JavaScript disabled up to the hero; the character-select gate is an enhancement, and the feature copy must exist in the document rather than being fetched.

# Replica Specification

## §1 Palette and type

The page is near-black throughout, with white text and a small family of charcoal panel tones. Measured colours, and the only hex values to use, are:

- Page background: `#000`
- Primary text and light surfaces: `#fff`
- Raised panel / tooltip surface: `#212121`
- Deep panel: `#111`
- Card surface: `#1a1a1a`
- Lighter card surface: `#272727`
- Muted slate accent (secondary text, hairlines): `#94a3b8`

Colour otherwise arrives through imagery, not flat fills: an animated psychedelic gradient texture fills the word "creatives" in the hero headline (background-clip: text), fills the primary download pill, and washes the thin announcement bar at the very top. Placeholder gradients should be saturated and swirling — magenta, cyan, lime, and violet blending — rather than a tasteful two-stop fade. Feature artwork introduces its own bright filter colours (described in words only: a mustard yellow, a vivid green, a violet, and a sky blue) used as translucent overlays on video tiles.

Type is set in a characterful display sans — slightly condensed, tight tracking, semibold to bold — for headlines, the wordmark, tab pills, and testimonial headings. A light monospace with wide letter-spacing, uppercase and small, is used for eyebrow labels such as the "choose your player" prompt. Body copy falls back to a neutral system sans. Headline scale is dramatic: the hero runs from roughly 48px on small screens to about 96px on desktop with a 90% line-height, section headings around 36–60px, and body text 14–16px, often at 70% white opacity for supporting paragraphs.

## Announcement bar and header

A thin bar, about 48px tall, sits at the very top over the gradient texture darkened by a half-opacity black overlay. Centred inside it: a tiny 16px logo mark, then one line of white medium-weight text announcing that the product has joined a fictional larger company, ending with an underlined "read the story" link. Keep the sentence short enough to fit one line on desktop; on narrow screens it may wrap to two.

Below it, the header row is transparent and floats over the hero. Left: the wordmark "Kaleido" in bold display type, capitalised, linking home. Right: a nav of pill-shaped items — "Join the community", "About", and a filled "Download" pill whose background is the animated gradient texture with black text. The first two pills are transparent and gain a 10%-opacity white wash on hover; the download pill gains a soft white glow shadow on hover. On small screens only the community link remains visible next to the wordmark; About and Download hide. The whole header is absolutely positioned so the hero fills the first viewport beneath it.

## Hero — choose your player

The hero occupies at least one full viewport height, content centred in a column with large vertical padding. The headline reads "A video client for creatives" in uppercase display type, broken after "client", with "creatives" filled by the animated gradient texture instead of solid white. Under it, the monospace eyebrow "CHOOSE YOUR PLAYER" in light, wide-tracked capitals.

Below the eyebrow, six player tiles sit in a grid: three columns on small screens, six across on large, inside a container about 768px wide. Each tile is a button containing a 96×96px looping muted portrait video (placeholder box labelled with the player's name and "looping portrait") clipped to an imperfect, hand-drawn-feeling circle — slightly wobbly edges, not a geometric circle — with a faint white halo ring scaled just outside the clip. Alternate tiles are offset vertically (odd tiles pushed down, even tiles up) so the row zig-zags playfully rather than lining up. Under each portrait, the player's first name in semibold. The six invented players: "Rin", who treats a music app like a social feed; "Bea", who reviews films the minute the credits roll; "Noor", who always finds the good stuff at the thrift store; "Sol", who asks everyone for their birth chart; "Ivo", the designated driver with uncanny spatial awareness; and "You", whose tile shows a mirrored placeholder for the visitor's own camera. Each biography is present as screen-reader-only text on the tile, and hovering a tile surfaces its biography in a small dark tooltip card (`#212121`, rounded, about 160px wide) floating above the portrait. Clicking any tile selects that player: the hero fades out and the rest of the page (below) fades in, with the chosen player's portrait carried through the feature sequence as a recurring character. Until a player is chosen, the sections below are not shown — this gate is the page's central conceit, so preserve it, but make sure keyboard users can tab to and activate every tile.

## Scrolling marquee

Immediately after the reveal, a full-width marquee band scrolls the phrase "you have never called like this before" repeatedly in lowercase semibold display type, separated by small star or spark glyphs, moving steadily leftwards in a seamless loop. It is decorative: mark it aria-hidden and provide the phrase once as visually hidden text. The band sits on the black background with no border, acting as a palate cleanser between the hero and the feature sequence.

## Feature sequence — five pinned chapters

The core of the page is a very long scroll section (many viewport heights) with a sticky full-screen stage pinned inside it. As the visitor scrolls, five feature chapters cross-fade on the stage, and a row of pill tabs pinned near the top of the stage tracks progress: "Canvas", "Expressions", "Airtime", "Collab mode", and "Rooms". The active pill is filled with a 10%-opacity white wash at full opacity; inactive pills sit at half opacity. Clicking a pill scrolls to that chapter. Each chapter is a two-column split on desktop — text on one side (chapter heading in 36–60px display type, then one or two short paragraphs at 70% white), artwork on the other — stacking in reverse order (artwork above text) on small screens.

Chapter one, Canvas: heading "Made just for you"; copy explains that you can join any call from Kaleido even if everyone else uses a plain client, that how you look here is how you appear to everyone, and that meetings are customised on a fluid canvas. Artwork is a looping placeholder video panel about 512px wide showing a free-form arrangement of video tiles.

Chapter two, Expressions: heading "Break out of the box"; copy about expressing yourself through filters, fun shapes, and zany reactions, with artist collaborations releasing custom reaction packs and themes in-app. Artwork is a looping placeholder video framed with generous padding, overlaid with the bright filter colours described in §1.

Chapter three, Airtime: heading "Let's hear it from the back"; copy: everyone deserves a seat at the table, and tile sizes adjust based on how much each person is engaging, steering conversation in a more inclusive direction. Artwork layers the chosen player's portrait tile (about 40% width, positioned upper-left of centre) over a placeholder scene, with a decorative overlay frame on top; hovering the portrait hides and shows a tracer outline.

Chapter four, Collab mode: heading "Shape how you collaborate"; copy about letting your bezels breathe with a lightweight view for getting work done while present on the call. Artwork is a placeholder screenshot of a slim side-panel call view with the player's tile docked at the bottom centre, again with the hover tracer behaviour.

Chapter five, Rooms: heading "There's always room for more"; copy: your best meetings are not always on your calendar — grab friends or teammates and use Rooms, starting a conversation or dropping in to say hey with one click. Artwork is a placeholder screenshot of a rooms list, labelled as such.

## Trusted-by strip and film panel

After the pinned sequence, a centred section: a small uppercase eyebrow along the lines of "cool humans are using Kaleido at", then a row (wrapping on small screens) of invented company wordmarks in muted white — for example "Northwind", "Helios", "Fable & Co", "Driftline", "Kite Systems", and "Moonjar" — set as plain text logotypes in varied weights, never as images of real brands. Below that, a 16:9 embedded-film panel with large rounded corners (about 24px radius) and a centred circular play button; in the replica this is a labelled placeholder box ("product film, 16:9") with a play glyph, and activating it may swap in a simple "film placeholder" message rather than loading any external embed.

## Testimonials — what people are saying

A section headed "What people are saying" in large capitalised display type, centred, with the heading occupying the middle of a three-column masonry-style grid on desktop (single column on mobile). Around it sit six short social-post cards on the charcoal surfaces (`#1a1a1a` / `#272727`), each with a small round avatar placeholder, an invented display name and handle (for example "Mara Voss, @maravoss"), and one or two lines of enthusiastic copy written for this replica — praise for the redesign, the collab mode feeling like a game changer, starting to enjoy meetings, a creative drought broken. One card is slightly larger and carries a "Read more" link. Under the grid, a centred underlined link invites the visitor to see more posts. Cards have comfortable padding, rounded corners, and left-aligned text; the grid gaps are wide (about 40px) so the wall feels airy rather than dense.

## Final call to action and footer

The closing section centres a huge heading, "What are you waiting for?", a one-line subtitle inviting the visitor to see what meetings could be like with Kaleido, and a large gradient-filled download pill ("Download for desktop") with black bold text. The section has tall vertical padding so the page ends on a breath, not a cram.

The footer is minimal: the wordmark, a handful of small muted links (About, Download, Community, Privacy) pointing at `.example` addresses, and a one-line fictional copyright notice. No newsletter form, no social icon row beyond simple text links, no sitemap columns.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals; anything not observed is "not recorded" and no duration is invented.

| Trigger | Element | Effect | Duration |
|---|---|---|---|
| Page load | Hero block | Fades from transparent to opaque | 800 ms (script literal) |
| Player tile click | Hero block | Fades out as the revealed page fades in | 800 ms (script literal) |
| Chapter becomes active | Chapter text column | Fades in while rising 20px | 600 ms, ease-out (script literal) |
| Chapter becomes active | Chapter artwork column | Fades in after a short delay | 800 ms with 100 ms delay (script literal) |
| Scroll | Pinned feature stage | Chapters cross-fade and tab pills update as scroll progresses through the long pinned section | not recorded |
| Continuous | Marquee band | Phrase translates leftwards in a seamless linear loop | 50000 ms per loop (script literal default) |
| Continuous | Animated video frame outline | Clip-path morphs through a sequence of star/blob polygon shapes, ease-in-out, infinite | 2500 ms per cycle (rendered capture, both viewports) |
| Continuous (reduced-motion permitting) | Bounce cue element | Translates up by a quarter of its height and back, infinite | 1000 ms per cycle (rendered capture, both viewports) |
| Hover | Player tile halo ring | Ring scales from 1.0275 resting state with an ease-in-out transform transition | 500 ms (measured stylesheet) |
| Hover | Player biography tooltip | Fades in while rising 8px into place above the tile | 200 ms (measured stylesheet utility) |
| Hover | Nav pills | Background wash / glow shadow transitions | 500 ms on the download pill (measured stylesheet utility); not recorded for plain pills |
| Hover | Portrait tile in Airtime / Collab chapters | Tracer outline hides on enter, shows on leave | not recorded |
| Load (revealed page) | Film panel wrapper | Fades in while rising 30px, circ-out easing, after a delay | 1200 ms with 500 ms delay (script literal) |
| Any state change | Generic transition utility elements | Colour, opacity, transform, and shadow transitions with a standard ease curve | 150 ms (rendered capture as a transform transition; also the stylesheet utility value) |
| Tab pill click | Pinned stage | Scrolls to the chosen chapter | not recorded |

Rendered capture at 1440×900 and 390×844 confirmed the looping bounce cue (1000 ms), the morphing clip-path frame on the selected player portrait (2500 ms), and a 150 ms transform transition, in both viewports. Selecting a player tile during capture is what brought the morphing frame on stage, confirming the gate behaviour described above. Rows without a rendered or measured value remain "not recorded".

## Responsive

The layout was inspected at desktop (1440×900) and mobile (390×844) viewports. Breakpoints observed in the stylesheet are 640px, 768px, 1024px, and 1280px. Below 640px: the header keeps only the community link, the hero headline drops to about 48px, player tiles form a three-column grid with the zig-zag offsets preserved, chapter splits stack with artwork above text, the tab pills remain in a centred row, and testimonials collapse to one column. At 1024px and up: player tiles form a single row of six, the hero is exactly one viewport tall, and chapters use the two-column split. The pinned feature stage is full-screen at every size; on short viewports chapter text must scroll within its column rather than clipping. Anything between the captured sizes follows the breakpoint rules above; intermediate widths were not separately verified.

## What does not exist

- No pricing table, plan comparison, or checkout anywhere on the page.
- No sign-up form, email capture, or account creation flow; the only conversion action is the download pill.
- No blog, changelog, help centre, or documentation section on this page.
- No cookie or consent banner in the replica, and no analytics or tracking scripts.
- No real photography, real logos, real testimonials, or external embeds; all media is labelled placeholder.
- No light mode or theme toggle; the page is dark at every viewport.
- No secondary navigation, mega-menu, or breadcrumb trail.

## Build

Build a single static page (one HTML file with embedded or companion CSS and a small script) implementing: the announcement bar and floating header; the gated hero with six zig-zag player tiles, imperfect-circle clips, halo rings, biography tooltips, and screen-reader biographies; the reveal-on-select behaviour carrying the chosen player into the feature chapters; the marquee; the long scroll-pinned five-chapter feature sequence with progress pills that are also clickable; the trusted-by strip and 16:9 film placeholder; the testimonial wall; the final call to action; and the minimal footer. Use only the seven measured hex values from §1 plus described gradient/filter colours in placeholder artwork. Keep all copy fictional, all links on `.example` domains, and all motion faithful to the §8A table.

## Verify

- Load the page: announcement bar, header, and hero fill the first viewport; sections below are hidden until a player tile is activated by mouse, touch, and keyboard.
- Select each of the six players in turn (reloading between) and confirm the reveal works and the chosen portrait appears in the Airtime and Collab chapters.
- Scroll the full feature sequence: the stage stays pinned, all five chapters appear in order, tab pills track progress, and clicking each pill lands on its chapter.
- Hover every player tile and nav pill; confirm tooltip, halo, wash, and glow behaviours and that durations match §8A.
- Check 1440×900 and 390×844 layouts against the Responsive section, including the three-column tile grid and stacked chapters on mobile.
- Search the built files for real brand or person names, non-`.example` external links, and any hex value outside the §1 list; all must come back clean.
- Enable reduced-motion and confirm looping decorative animation settles.
