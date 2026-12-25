---
title: Sorrel Current — Independent Design Studio
sourceUrl: https://apresentforce.com/
siteType: Agency & Studio
author: agot
tags: portfolio grid, lavender ground, video tiles, spring motion, design studio
---

# Sorrel Current — Independent Design Studio

## Role

You are a senior front-end designer and motion engineer. Build a complete, self-contained, single-page portfolio home page for Sorrel Current, a fictional independent, women-led design studio that builds brands and websites. Every studio name, client, project, place, and line of copy in this specification is invented for the build. Use labelled placeholder media wherever imagery or film is described; never hotlink, trace, or reproduce real photography, logos, artwork, or moving image.

## Goal

The page is a poster followed by a wall of work. A full-bleed photographic hero fills the first screen, a single magenta sentence underneath states who the studio is, two pill links sit at the lower right, and then ten large moving-image project tiles run in two columns to the bottom of the page with no footer ceremony. The visitor should feel the confidence of a studio that lets the work occupy nearly every pixel: type is scarce, margins are thin, colour comes from the projects themselves, and the only chrome is a lavender ground, a magenta voice, and two navigation pills. The primary action is to open a project; the secondary action is the About pill.

## Rules

- One page only. Project tiles and the About pill may point to placeholder destinations on the reserved example domain; there is no routing, account system, checkout, or form anywhere in this build.
- The ground is pale lavender from the first pixel to the last. White appears inside the hero image area and as navigation text on the active pill; black appears only in small caption text. Magenta is the single voice colour.
- Type is deliberately rationed: one statement sentence, two navigation words, and per-project captions. No section headings, no service list, no testimonial block, no footer columns.
- Each project tile is a muted, looping, inline video placeholder with a coloured backing panel visible while it loads, wrapped in one large link with an accessible name that includes the fictional project title and discipline.
- Motion is springy and brief: the hero words and statement settle with a soft overshoot on load, tiles and captions are simply present as the visitor scrolls, and hover states are colour and scale whispers rather than choreography. Every animation needs a reduced-motion fallback that lands on the final state.
- Nothing may depend on a paid library or a site builder. Plain CSS, the Web Animations API, and a small script are sufficient; a free spring-animation library is an acceptable substitute, never a requirement.
- Keep the page keyboard usable: visible focus rings in magenta, tiles reachable in reading order, and navigation pills that announce the current page.

# Replica Specification

## §1 Palette and type

Palette, as exact hex values measured from the design tokens and rendered page:

- Ground lavender: #e9daf1. The body, the statement band, and the work area all sit on this value; the work area header layer renders it at ninety percent opacity over the same ground, so the seam is invisible.
- Voice magenta: #d01ce4, used for the statement sentence and the inactive navigation word. A brighter sibling, #ea2bff, appears in token definitions for link states, and #ec40f2 appears as a tile-adjacent accent; keep the statement itself at #d01ce4.
- Caption ink: #1f1f1f for project titles, with pure #000000 reserved for the smallest text.
- Paper white: #ffffff, used for the hero words over the photograph and for the active navigation word on its magenta pill.
- Warm neutral: #ebe9e6, with a deeper step #dfdad7, used in placeholder imagery and hairlines.
- Project backing colours, one per tile, drawn from the token set: blush pink #ffbced, signal red #fe4f4f, pale apricot #ffe4bc, coral #f97e57, mint #bbfadb, soft violet #9f9cff, sky #9cc8ff, butter yellow #e9ea99, lilac grey #cdb1f8, and cream #f5ebeb. Two tiles were measured with backing panels at #ffbced and #fe4f4f in the first row, #ffe4bc in the second, and coral #f97e57 plus a mint near #1ff2cd lower down; assign the remaining token colours so no two neighbours match.
- Deep accent tokens available for placeholder artwork only: burnt orange #c27d2e, olive gold #ab9009, moss #756200, wine #570019, oxblood #4f0000 and #3a0101, plum-black #260118, rust #c33e00, tangerine #f8671d, and ochre #a97700. These never touch type or chrome.

Type system:

- One grotesque sans family does everything, in a regular weight with tight, even colour; a neutral grotesque with tabular figures is the right stand-in, falling back to the system sans stack. A second, slightly more editorial grotesque appears in the navigation words. A monospace face is defined in the tokens but is not visible on this page; do not introduce it.
- Statement sentence: 48px at desktop, line height about 1.2, magenta, left aligned, occupying about 1683px of the 1920px viewport across two lines. At a 390px mobile viewport it resolves to 40px.
- Hero words over the photograph: 24px, white, regular weight, each word its own element so the phrase can assemble word by word.
- Navigation words: 24px, the active word white on magenta, the inactive word magenta on lavender.
- Project captions: title at about 16px to 24px in caption ink, discipline label uppercase at 10px to 13px with roughly 0.1em letter spacing. Token sizes measured on the page are 10px, 13px, 16px, and 24px, with the statement stepping outside the scale at 48px.
- Layout: an 8px outer inset at the very top for the hero image, then a work grid with 40px side margins, two columns of 888px at a 1920px viewport, a 64px column gap, tiles 563px tall, and a row pitch of about 660px, leaving roughly 97px per row for caption text beneath each tile. Five rows of two tiles make ten projects. Total page height at desktop is about 4421px; at mobile about 4188px with no horizontal overflow.
- Corners are square or nearly so. Pills are the only fully round shapes. There are no card shadows on the chrome; depth comes from the moving images themselves.

## §2 Hero photograph and assembling words

The first element is a full-bleed placeholder photograph, 1912px wide and 732px tall at desktop, inset 8px from the viewport edges, showing a bright studio scene with people at work, described in alt text and captioned as a placeholder in the build. It is the only still image on the page; everything below it moves. Near the bottom centre of the photograph, at about 636px from the page top, five white words at 24px assemble into the studio's short declaration of presence, spaced as individual elements across roughly 265px, from x 827px to x 1092px at desktop. Each word starts displaced downward by a different amount, the later words lower than the earlier ones, and rises into line with a spring that slightly overshoots before settling, so the phrase lands like a row of dominoes righting themselves. The words are present in the accessibility tree as one phrase, not five fragments.

## §3 Statement sentence and navigation pills

Directly under the photograph, starting at about 742px, the statement sentence runs at 48px magenta across nearly the full width, two lines, about 115px tall: a single sentence saying the studio is independent, women-led, and builds brands and websites, ending with the studio name. Write fresh copy for this build in that shape; do not borrow phrasing. The sentence is the page's only headline and carries the heading level for the document.

At the lower right of the statement band, around y 880px to 952px, two navigation pills sit side by side: Work, the current page, white text on a magenta pill about 126px wide and 72px tall in its hit area, and About, magenta text on the lavender ground, about 92px wide. The words sit at 24px with generous padding, and the pair is right aligned to the 40px work-grid margin. There is no logo lockup, no menu button, and no header bar; these two pills and the statement are the entire chrome. On scroll the pills do not stick; they belong to the statement band and scroll away with it.

## §4 Work grid, first row

The work area begins at about 1000px. Row one holds two tiles, each 888px by 563px, left tile at x 40px, right tile at x 992px, both at y 1063px. Each tile is one link wrapping a muted, looping, autoplaying inline video placeholder over a coloured backing panel, blush pink #ffbced on the left and signal red #fe4f4f on the right, so a slow connection shows colour, never a hole. Beneath each tile, a caption block gives the fictional project title in caption ink and one or two discipline labels in uppercase micro type, for example digital product design on the left and web design plus brand identity on the right. The fictional projects for this row are a magazine's web edition and a small consumer brand, renamed for this build. Hovering a tile scales the moving image very slightly inside its frame and deepens the caption ink; focus shows a magenta ring around the whole tile.

## §5 Work grid, second row

Row two sits at about y 1724px, same geometry. The left tile is a health product's brand film and the right tile is a theatre company's campaign film, both renamed, with backing colours from the token set such as mint #bbfadb and soft violet #9f9cff. Captions follow the same title-plus-discipline pattern, disciplines spanning brand identity, web design, and campaign work. Videos pause when far off-screen and resume when they return, so at most a few tiles move at once.

## §6 Work grid, third row

Row three sits at about y 2383px. The left tile is a preschool's playful identity in motion, the right tile a magazine puzzle product, renamed for this build, the right backing measured at pale apricot #ffe4bc. Caption disciplines include illustration, product design, and brand identity. Tile aspect stays constant at 888 by 563 regardless of the placeholder content, which is cropped to fill.

## §7 Work grid, fourth row

Row four sits at about y 3042px. The left tile is a civic archive platform with a mint backing measured near #1ff2cd, the right tile a fashion event microsite with coral #f97e57 backing, both renamed. Disciplines include web design, app design, and art direction. By this depth the page has offered no other content, and that restraint is the point: do not insert interstitial text, quotes, or calls to action between rows.

## §8 Work grid, fifth row and page end

Row five sits at about y 3701px and ends the page near 4421px. The left tile is an illustration portfolio piece, the right tile a word-game product whose caption notes that its case study is in progress, both renamed. After the final captions the page simply ends on lavender; there is no footer, no contact block, no social row, and no back-to-top control. If a closing element is required for semantics, use an empty footer landmark with no visible content.

## §8A Motion Table

Sources are labelled per row. CDP means the timing was captured from the rendered page in a headless browser session. In the standard load variant, seven animation events were recorded: six genuine 1000ms spring animations and one zero-duration artefact, which is excluded from the genuine count. A domcontentloaded variant with a hover-and-scroll sweep recorded no further events, confirming that scrolling and hovering start no timed animations on this page. CSS means a value measured in the served styles; the stylesheet contains no transition or animation declarations at all, which is itself a finding: all motion is script-driven. JS means a literal measured in the served script bundles. The free alternative for every row is the Web Animations API with a sampled spring easing; a free spring library may replace the sampling.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero words, transform and opacity | Each word displaced downward, later words lower, rising into a straight line with a slight overshoot past rest before settling | 1000ms, no delay, words start together and differ by distance rather than delay | Rendered as a sampled spring easing, a linear() curve rising to about 1.0152 at fifty-seven percent then relaxing to 1; implement as a spring with stiffness near 530 and damping near 56, or reuse a sampled curve | None, load only | Web Animations API; free alternative is a spring library | Words appear in line immediately, no travel | CDP and JS |
| 2 | Page load | Statement sentence, transform and opacity | Settling rise with the same soft overshoot as the hero words | 1000ms, no delay | Same sampled spring curve, peak about 1.0152 | None | Web Animations API; free alternative is a spring library | Sentence present at once | CDP |
| 3 | Page load | Navigation pills, transform and opacity | Short settling rise into the statement band | 1000ms, no delay, counted among the six genuine captured springs | Same sampled spring curve | None; pills scroll away with the band afterwards | Web Animations API; free alternative is a spring library | Pills present at once | CDP |
| 4 | Scroll | Project tiles and captions, all properties | No entrance animation; tiles are present and their videos already loop as they enter | No timed duration; a hover-and-scroll capture variant recorded zero additional events | Not applicable | Native scroll only, no pin, no scrub, no parallax | None needed | Identical, since nothing moves on scroll | CDP |
| 5 | Continuous in view | Tile videos, playback | Muted loop, cropped to the 888 by 563 frame, coloured backing behind | Loop length set by each placeholder clip; pause off-screen, resume in view | Not applicable | Playback follows visibility only | Native video element | Show the poster panel and do not autoplay | CSS and JS |
| 6 | Hover and focus | Tile image scale and caption colour | Image scale 1 to about 1.02 inside the frame, caption ink deepens | About 400ms, the tween duration measured in the page script | Script tween ease near cubic-bezier(0.27, 0, 0.51, 1) is the measured default curve in the runtime bundle | None | CSS transition; free alternative is the same transition | Colour change only, no scale | JS |
| 7 | Hover and focus | Navigation pill colour swap | Inactive word magenta on lavender to white on magenta, and reverse | About 200ms, the default tween duration measured in the runtime bundle | Cubic-bezier(0.27, 0, 0.51, 1), measured | None | CSS transition | Instant swap, still legible | JS |
| 8 | Page load, secondary | Supporting spring settles in page script | Small elements settle with varied spring constants rather than one curve | Spring stiffness values measured at 90, 124, 194, 224, and 530, damping at 24, 29, 32, 34, 56, 60, and 64; durations resolve near 1000ms to 1100ms, with one 500ms and one 400ms tween | Spring physics, rendered as sampled linear() curves | None | Web Animations API with sampled curves; free alternative is a spring library | Final states immediately | JS and CDP |
| 9 | Resize | Whole layout, geometry | Tiles, statement, and pills reflow between breakpoint bands | Instant; no animated layout transitions were captured | Not applicable | Scroll position preserved by the browser | CSS only | Identical | CSS |

Honest caveats for this table: capture was headless, with no live human browsing, so hover behaviour is inferred from script literals rather than observed, and the exact assignment of the six captured springs to individual elements is reconstructed from geometry and script constants, since the capture names elements only by generated class. The zero-duration seventh event is an artefact and is not counted as genuine motion. No consent, loader, spinner, or skeleton animation was present to exclude. Because the stylesheet declares no transitions or keyframes, any row not labelled CDP should be read as script-measured, and the spring constants are the honest specification: reproduce the feel with stiffness and damping, not with a guessed cubic curve, except where a measured curve is given.

## Responsive

Breakpoint bands measured in the served styles: 2400px and above, 1600px to 2399px, 1440px to 1599px, 1280px to 1439px, 810px to 1279px, and 809px and below. The design is fluid inside each band, with the hero photograph, statement, and tile grid scaling to the viewport rather than snapping to a fixed container.

- At 1920px wide: hero 1912 by 732, statement 48px across about 1683px, tiles 888 by 563 in two columns with 40px margins and a 64px gap, page about 4421px tall.
- Between 810px and 1279px: two columns persist with narrower tiles, the statement wraps to three lines, and the navigation pills remain at the lower right of the statement band.
- At 809px and below: one column. Tiles span the width minus margins, captions sit beneath each tile, the statement resolves to 40px at a 390px viewport, hero words stay centred over the photograph, and mobile emulation measured no horizontal overflow with a page height near 4188px. The two pills remain side by side and right aligned; if space tightens, they wrap under the statement rather than shrinking their text.
- Touch devices: hover scale is replaced by focus and active states, videos remain muted and inline, and tap targets are the full tiles.
- Reduced motion: hero words, statement, and pills appear in final position with no spring travel, tile videos show poster panels instead of autoplaying, and hover becomes colour only.

## What does not exist

- No footer, contact block, social links, newsletter form, or back-to-top control.
- No services section, process section, team grid, testimonial, client logo wall, awards list, or pricing.
- No menu overlay, search, filter, or category tabs; Work and About are the only navigation.
- No case-study content on this page; tiles link outward to placeholder destinations.
- No dark mode, no second accent colour in the chrome, no serif display type, and no drop shadows on tiles or pills.
- No scroll-triggered reveals, parallax, pinned scenes, marquees, counters, or cursor effects; scrolling starts no timed animation, as the capture variant confirmed.

## Build

Build one self-contained page with three landmarks: a hero region with the photograph and assembling words, a statement band with the headline sentence and the two navigation pills, and a work region containing ten project links in reading order. Define the lavender ground, magenta voice, caption ink, and the ten tile backing colours as custom properties. Each tile is a link wrapping a figure: a muted, looping, inline video placeholder with a poster panel in its backing colour, plus a caption with title and uppercase discipline labels. Use an intersection observer only to pause and resume tile videos, never to reveal content. Run the load springs with the Web Animations API, sampling a spring of stiffness about 530 and damping about 56 into a linear() easing over 1000ms, applied to the hero words with per-word starting offsets, the statement, and the pills. Hover and focus transitions use the measured 200ms and 400ms tweens with cubic-bezier(0.27, 0, 0.51, 1). Placeholder media are gradient or solid panels in the backing colours with centred labels and descriptive alt text; the hero placeholder is a bright gradient panel labelled as a studio photograph. Keep script small and dependency-free, and honour the reduced-motion setting in both script and styles.

## Verify

- At 1920px wide, the hero is 1912 by 732, the statement is 48px magenta across two lines, tiles are 888 by 563 with 40px margins and a 64px gap, and the page ends near 4421px with no footer.
- At 390px wide, the statement is 40px, tiles stack in one column, and nothing overflows horizontally.
- On load, six spring settles run for 1000ms with a visible slight overshoot; scrolling and hovering start no new timed animations beyond the short hover tweens.
- With reduced motion, everything is in final position immediately and tile videos show posters.
- Keyboard order runs statement, Work, About, then the ten tiles, with a magenta focus ring visible on each.
- Every colour resolves to the palette in the first section, every duration and easing resolves to the motion table, and no real studio, client, project, logo, or copied sentence appears anywhere.
