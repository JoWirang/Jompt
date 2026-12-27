---
title: Paperfield — Design Studio Portfolio
sourceUrl: https://andmade.jp/
siteType: Portfolio & Agency
author: tole
tags: [portfolio, minimal, typography, index, studio]
---

# Paperfield — Design Studio Portfolio

## Role

You are a front-end developer building the homepage of a small, typography-led design studio. The page is a quiet, paper-coloured index: a fixed-feeling header with a wordmark, four navigation links and a "now playing" music readout; a short manifesto hero; a link into the studio's sound-archive side project; a very long list of project cases that can be read as text rows or flipped into image rows; two news lines; and a sparse footer. Almost everything is black text on an off-white ground, set small, with motion doing the expressive work: lines of type rise out of masks, underlines sweep out and back in, case rows are wiped open by a background-coloured mask, a case counter spins like a slot machine, and characters of the music readout type themselves in one by one. Every image is a labelled placeholder box; you do not fetch real photography, audio, or video.

## Goal

Recreate the feeling of a printed studio index that happens to be alive. The visitor should read the manifesto in under ten seconds, understand that the studio makes identities, brand sites, graphics and special sites with clients rather than for them, then fall into the case list — dozens of rows, each one a date, a title, a category line and a credit line — and be able to flip that list between a dense text mode ("Txt") and an image mode ("Img") without leaving the page. Success means: the ground colour never changes, no card shadows or rounded panels appear, type stays small and precise, the blue accent is rare and electric, and every animation is a mask, a wipe, an underline, or a fade — nothing bounces, nothing scales up playfully, and nothing is decorated for its own sake.

## Rules

- Fictional content only. The studio is "Paperfield", the side project is "Colours of Listening", and every client, project title, award, book, person, and place named on the page is invented by you. Do not use any real studio name, client name, project name, publication, or social handle anywhere.
- All media are labelled placeholder boxes: `[IMAGE PLACEHOLDER — case thumbnail, muted duotone]`, `[ALBUM ART PLACEHOLDER — square cover]`, `[LOGO PLACEHOLDER — wordmark]`. Never hotlink or embed real media.
- Any email or link shown in the interface must use a `.example` address, for example `hello@paperfield.example` and `https://paperfield.example/projects`. Social links are plain text labels ("Instagram", "X") pointing at `.example` URLs.
- No cookie banner, consent dialog, newsletter modal, chat widget, or tracking prompt of any kind.
- No proprietary font names. Describe type by character only (see §1) and use system or openly licensed equivalents.
- Colour is restricted to the measured palette in §1 — seven hex values maximum. Do not invent additional hex values; use opacity variations of palette colours for intermediate tones, including the 50%-black hover states.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate — never present an estimate as measured.
- The scrollbar is hidden (both axes of chrome) while the page still scrolls normally; horizontal overflow is clipped. Keyboard focus must remain visible even though the scrollbar is not.
- Sound is opt-in and represented only by the readout UI in §3. Nothing autoplays audibly; the replica may simulate the readout with fictional track data and no actual audio file.
- Respect `prefers-reduced-motion`: replace mask rises, wipes, slot-digit spins, and the ticker with instant states or short fades.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours; use opacity for everything else):

| Role | Hex | Usage |
|---|---|---|
| Ground / paper | `#f6f6f4` | Page background everywhere, theme colour, the mask colour that wipes case rows open, selection-adjacent surfaces |
| Ink | `#000000` | All primary text, hairlines, the mobile menu pill background, thumbnail wipe backing |
| Paper white | `#ffffff` | Text on the black pill, inverted footer/menu states, album-art placeholder ground |
| Electric blue | `#0022ff` | Rare accent: selection text colour, occasional link/border emphasis, focus ring. Never a background wash |
| Mid grey | `#757575` | Secondary metadata, muted labels, disabled states |
| Light grey | `#d9d9d9` | Selection background, placeholder fills, faint dividers |
| Dusty pink | `#dd82a3` | One-off soft accent inside case-thumbnail placeholder treatments only; never in chrome or type |

Text selection is part of the design: selected text turns electric blue on light grey with a faint red/green/blue channel-split text shadow (half-opacity primary colours at a `0.04em` offset). Reproduce it; it is one of the few moments of colour on the page.

Type character, three voices only:

1. **Grotesque sans (primary)** — a neutral, slightly tight neo-grotesque character: flat terminals, even colour, no rounded corners. Weights 400 and 500 only; 500 carries headings, nav, and case titles, 400 carries metadata. Sizes are small and scaled by a global `--scale` factor (see Responsive): hero manifesto `28px` at scale 1 on desktop, `22px` on mobile, line-height `1.05`, letter-spacing about `-0.28px`; section link `18px` desktop / `15px` mobile at line-height `1.5`; body and case text `14px`; metadata, dates, and the music readout `12px`; occasional display numerals up to `30px`, `50px`, `60px`, `70px` at scale 1 for oversized index figures. Letter-spacing is slightly negative throughout (`-0.28px` to `-1.2px` scaled at display sizes; small positive `0.48px`–`0.8px` only on spaced micro-labels). Text is optically trimmed (cap-height to alphabetic baseline) so lines sit tight against their masks — emulate with `text-box-trim` where supported and tight line-height elsewhere.
2. **Typewriter mono (labels)** — a slab-serif typewriter monospace, used sparingly for footer micro-labels such as "Inquiries" and "Social", letter-spacing about `-0.6px` to `-0.7px` scaled. It should feel like a typed annotation on the printed index, not like code.
3. **Japanese-capable sans fallback** — the stack must include a clean Japanese sans so mixed-script lines render at the same weight and size; in the fictional replica all copy is English, but keep the fallback in the stack and do not let it change Latin metrics.

Layout constants measured from the reference: content column `1218px` wide at the `1440px` scale breakpoint, offset from the left by `198px` (times the grid scale) on desktop, so the page reads as a wide left margin with the index starting well into the viewport; right-edge elements are inset by a computed amount that keeps them aligned to the content column's right edge plus `24px`. Header elements stick at `top: 24px`; the "Made Here" case header sticks at `top: 30px`. Mobile uses a 12-column grid with `8px` side margins, column width `(100vw - 16px) / 12`. Corners are square almost everywhere; the only radii are `15px` and `30px` pills (mobile menu pill, toggle chips). Hairlines are `1px` (underline thickness `0.5px`–`1px`). Breakpoints measured in the stylesheet are `40rem`, `48rem`, `64rem`, `80rem`, and `96rem`, with the large-screen layout switching at `64rem` (1024px); the fluid scale system is anchored at `1440px` with damping `0.7` (see Responsive).

## §2 Header — wordmark, navigation, music readout

A sticky header row, `top: 24px`, no background bar, no border, no shadow — text floats directly on the paper ground:

- **Wordmark** at the far left (`24px` grid-scaled inset): the fictional studio name as a text wordmark or `[LOGO PLACEHOLDER — wordmark]`, linking home. On load it may be drawn in with a stroke-draw effect (see §8A, randomised canvas draw) — keep it subtle and finish within about a second.
- **Navigation** starting at the content column's left edge (`198px` grid-scaled): four links in `14px` medium grotesque, comma-separated as running text — "Projects, About, Studies, Contact" — each link carrying the signature underline-sweep hover (§8A row: 700ms). The commas are part of the typography; do not replace them with gaps, bullets, or pills. "Projects" is the current page and may keep its underline at rest.
- **Music readout** at the right edge, right-aligned, `12px` medium: at rest it reads "No music playing." When a fictional track is "playing", the readout shows the track title and artist as a horizontally ticking line (see §3) and a small equaliser glyph (seven vertical bars, `13px × 8px`, bar heights stepping 8-6-4-2-4-6-8) appears as a toggle. The readout characters reveal one by one on change (250ms per character, 25ms stagger, sliding in from `-2px`).
- **Scroll hint**: a small "Scroll" label with the equaliser/sound toggle appears near the bottom right while the hero is in view and fades out once scrolling begins (fade in 500ms, out 300ms, ease-out; exact trigger offset not recorded).

The header never gains a background on scroll. Elements that must stay legible over case thumbnails use `mix-blend-mode: exclusion` rather than a backing panel.

## §3 Now-playing behaviour (simulated)

The studio page quietly reports what is playing in the studio. In the replica this is a simulation with fictional data — no real audio, no external service:

- States: idle ("No music playing.") and playing (fictional title — artist, for example "Paper Boats — The Field Recordings"). A sound on/off toggle (the equaliser glyph) switches between muted and audible-simulated states; toggling crossfades the readout over `300ms`–`500ms` ease-out.
- When the playing title is wider than its slot, it tickers: the line repeats with a `32px` gap and translates left by exactly one copy's width, linear, infinite, at a speed of one copy-width per `distance / 26` seconds (i.e. roughly 26px per second). When it fits, it sits still, right-aligned.
- When playing, a square `[ALBUM ART PLACEHOLDER — square cover]` may stick below the header at the content column's left edge; it fades with the readout (`500ms`). Keep it small and square; it is an annotation, not a hero image.
- Coordinates/microcopy easter egg: small mono readouts (for example a fictional latitude/longitude) may type in character by character with the same 250ms/25ms char-reveal. Optional, but if included it must use invented coordinates.

## §4 Hero — "What Matters" manifesto

Below the header, generous empty paper, then the manifesto block aligned to the content column:

- A small eyebrow label "What Matters" in `12px` regular grotesque, line-height `1.5`, which rises `24px` and fades in over `500ms` with `cubic-bezier(0, 0, 0.2, 1)` when the hero activates.
- The manifesto itself as the page's single `h1`, `28px` desktop / `22px` mobile, weight 500, line-height `1.05`, letter-spacing `-0.28px` scaled, black, maximum width the content column. Fictional copy in the same register, two sentences, for example: "We find the part that matters and give it a clear shape. When every decision is made on purpose, the work keeps its value for years." Each line of the headline is masked: lines start translated down `135%` inside overflow-hidden line boxes and rise to rest over `900ms` with `cubic-bezier(0.22, 1, 0.36, 1)`, staggered `110ms` per line after a `120ms` initial delay. This line-rise is the page's signature entrance — get the mask tight so descenders are clipped during the rise and fully visible at rest.
- No hero image, no call-to-action button, no badge row. The empty paper above and below the manifesto is the design; do not fill it.

## §5 "Who we are" and the sound-archive link

Directly under the manifesto, a two-part row:

- Left: an `18px` medium link "Who we are" with a small arrow glyph (`12px × 10px`) beside it, underline-sweep on hover, pointing to the fictional about page (`https://paperfield.example/about`). On mobile it is `15px` with an `8px` gap to the arrow.
- Right (or below on mobile, right-aligned `13px`): a short fictional description of the studio's side project, for example "A sound archive that turns everyday listening into colour." followed by the project name as an underline-sweep button, "Colours of Listening". Activating it is a button, not a link — in the replica it may toggle the simulated now-playing state in §3 or open a placeholder panel; it must not navigate to a real service.
- The block fades/rises in with the same `500ms` `cubic-bezier(0, 0, 0.2, 1)` treatment, delayed after the manifesto lines (exact delay for this block not recorded; the measured pattern on neighbouring blocks is `450ms`–`750ms`).

## §6 "Made Here" — case counter and Txt/Img toggle

The case index opens with a sticky sub-header (`top: 30px`, z-index above rows, paper ground or exclusion blend so rows pass beneath it):

- Left: the label "Made Here" in `14px` medium, rising `24px` and fading in over `500ms` `cubic-bezier(0, 0, 0.2, 1)` with a `750ms` delay on first activation.
- Beneath or beside it, the case count: a slot-machine digit roll — each digit spins through extra revolutions (`extraSpins: 2`) over `1200ms` and lands on the true count — followed by the word "Cases", for example "27 Cases". The count must equal the number of case rows actually rendered. On mobile the counter and toggle centre in a column with `40px` top margin and `10px` gaps, `13px` medium.
- Right: the view toggle, two text buttons "Txt" and "Img" separated by a hyphen or tight gap (`3px` scaled), `14px` medium. The active mode is full black; the inactive mode is black at 50% opacity, transitioning colour over `300ms` ease-out (hover on the inactive mode also goes to 50%→100% — measured hover is black/50 on links generally; keep the toggle's active state unambiguous for keyboard and screen-reader users with `aria-pressed`).
- Switching modes crossfades/reveals the list (§7); it never reloads the page and never changes the count.

## §7 Case index — text rows and image rows

The bulk of the page: dozens of case rows in reverse-chronological order (the reference runs to roughly thirty cases; render at least twenty-four fictional ones so the index feels like an archive, spanning about a decade of fictional dates).

**Text mode (default).** Each row is pure type on paper, separated by whitespace rather than rules (hairlines only where measured — the underline bars under titles):

- Date in `12px` (for example "May.2026" — month abbreviation, full stop, year, no space), muted or black at reduced opacity.
- Case title in `14px`–`18px` medium grotesque with an underline bar (`1px`, current colour) beneath it. On hover the underline performs the sweep: it exits to the right while collapsing, then re-enters from the left, `700ms` total, `cubic-bezier(0.6, 0.18, 0.17, 0.72)` per half with a step at the midpoint. Multi-line titles sweep per line using a background-size underline (same 700ms timing).
- Category line in `12px`–`14px` regular: comma-separated deliverables, for example "Identity, Brand site, Graphic, Merchandise, Signs, Typeface" or simply "Brand site" / "Special site" / "Corporate site".
- Credit line in `12px`–`14px`: "Art Direction, Design" for most rows; a few rows carry longer credits ("Creative Direction, Art Direction, Design, Direction", "Art Direction, Design, Interior Direction"). Keep credits fictional and consistent.
- Row entrance: each row is covered by a paper-coloured mask (`#f6f6f4`, inset `-1px`) that scales X from 1 to 0 with transform-origin right — i.e. the mask wipes away to the right, revealing the row left-to-right — over `600ms` with `cubic-bezier(0.16, 1, 0.55, 1)`, staggered by row as the list activates or scrolls into view (measured inline delays step through values such as `120ms`, `150ms`, `240ms`, `270ms`, `390ms` in repeating groups; a `30ms`–`150ms` per-row stagger in view order is faithful). Rows not yet revealed are fully masked, not faded.
- Hovering a row dims its siblings slightly (measured dimmed state exists in the row component; exact opacity not recorded — use black at 50% for sibling text and note it as an estimate) while the hovered row stays full black and its underline sweeps. The selected/active row keeps full opacity. On desktop, hovering a row also summons a fixed-position preview panel (pointer-events none, overflow hidden) showing that case's `[IMAGE PLACEHOLDER — case thumbnail, muted duotone]`, fading/transforming in over `300ms`–`500ms` with `cubic-bezier(0, 0, 0.2, 1)` and following the active row; it disappears when the pointer leaves the list. This preview is desktop-only — touch devices get the Img toggle instead.

**Image mode.** Toggling to "Img" replaces the text rows with thumbnail rows:

- Each thumbnail is a labelled placeholder box (`[IMAGE PLACEHOLDER — case thumbnail, muted duotone]`) in a wide aspect, square corners, filled with light grey `#d9d9d9` or a muted duotone treatment using palette colours only (the dusty pink `#dd82a3` may appear here, and only here).
- Thumbnail reveal is a two-stage clip wipe, `800ms` `cubic-bezier(0.65, 0, 0.35, 1)`, paused until the row activates: first a solid colour panel wipes across (clip-path inset from `0 100% 0 0` to full by 40%, holds to 50%, exits to `0 0 0 100%`), while the image itself is revealed in the second half (clipped shut until 50%, then opens to full). Reproduce the overlap — colour first, image chasing it.
- Title/date/category/credit remain as captions in the same type sizes; the toggle back to "Txt" restores text rows with the mask wipe replaying or settling instantly (replay behaviour on toggle-back not recorded; choose replay and note it).
- A vertical variant of the underline sweep exists for side labels: `600ms` `cubic-bezier(0.16, 1, 0.55, 1)`, sweeping down or up depending on scroll direction, offset `-5px`. Use it for any vertical index markers you include; do not invent a different vertical treatment.

**News lines.** Between the hero block and the case index (or directly above it), two dated news rows in `12px`–`14px`: date, then a fictional announcement with underline-sweep link, for example "Nov.16,2026 — National Typography Annual 2027, On Screen, Selected" and "Sep.1,2026 — The Art Director's Approach (book)". Dates here use the "Mon.D,YYYY" format. Links point to `.example` URLs. Exactly two items; this is not a blog feed.

## §8 Footer

A sparse footer on the same paper ground, after the last case row, with large top spacing (measured margins run to `270px`–`360px` scaled in places — the page ends with air, not a band):

- Left: "© 2026 Paperfield" in `12px`–`14px` (year may be current), wordmark repeated small.
- Centre/left cluster: micro-label "Inquiries" in the typewriter mono voice, above the email `hello@paperfield.example` in medium grotesque with underline-sweep; activating it copies the address (copy-email behaviour) and/or opens a mailto — if copying, show a brief confirmation in place (confirmation timing not recorded; keep it under two seconds and note it as an estimate). Footer columns are about `72px`–`120px` scaled wide with `12px` gaps on mobile, centred in a column.
- "Social" micro-label in mono, then "Instagram, X" as comma-separated underline-sweep text links to `.example` URLs.
- "Back to top" underline-sweep button, positioned toward the content column's right portion (measured left offset about `696px` grid-scaled on desktop), smooth-scrolls to the top (scroll duration not recorded; use native smooth scrolling).
- The footer may invert (black ground, white text) in the mobile menu state; on the desktop page it stays paper. No newsletter form, no sitemap columns, no legal links beyond the copyright line.

## §9 Mobile menu pill and mobile layout

Below `64rem` the header collapses:

- A fixed pill at bottom centre (`left: 50%`, translateX(-50%), z-index 50, black background, white text, `30px` radius, overflow hidden) labelled "Menu". It is the only black filled element on the page. Tapping it opens a full-screen overlay (paper or black; measured inverted states exist for both) with the four nav links large, the music readout, inquiries email, and social links stacked and centred; closing returns to the pill. Overlay open/close timing was not separately recorded — use `300ms`–`500ms` ease-out fades consistent with the measured system and mark as estimate. A light variant of the pill (paper background, black text) is used over dark sections; on this all-paper page the black pill is the default.
- Mobile hero: manifesto `22px`, eyebrow above it with `40px` top margin, "Who we are" `15px`, side-project description right-aligned `13px` with `30px` top margin. Content padding follows the 12-column / `8px`-margin grid; the `198px` desktop offset does not apply.
- Case counter and Txt/Img toggle centre as described in §6. Case rows stack date/title/category/credit in one column; thumbnails go full grid width.
- The music readout remains visible in the mobile header area; the ticker behaviour is identical. Tap targets for nav, toggle, and pill must be at least `40px` tall even though the type is small — pad the hit area, not the type.

## §8A Motion Table

Evidence priority: CDP-rendered events first, then measured CSS, then JS literals. Durations are milliseconds. "Not recorded" means the value was not observed; do not invent a measured claim for it.

| # | Element / trigger | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---|---|---|---|---|---|
| 1 | Headline lines, hero activation | Rise from translateY 135% inside line masks | 900 | 120 initial, +110 per line | cubic-bezier(0.22, 1, 0.36, 1) | CDP desktop + mobile (delays 120/230/340 desktop) + JS literal |
| 2 | Eyebrow "What Matters" / section labels, activation | Fade + rise 24px | 500 | 0 | cubic-bezier(0, 0, 0.2, 1) | JS literal |
| 3 | "Made Here" label, activation | Fade + rise 24px | 500 | 750 | cubic-bezier(0, 0, 0.2, 1) | CDP desktop + mobile (delays 120/230/340 desktop) + JS literal |
| 4 | Side blocks / descriptions, activation | Fade + rise 24px | 500 | 450–750 | cubic-bezier(0, 0, 0.2, 1) | JS literal |
| 5 | Case row mask, list activation / in view | Paper mask scaleX 1 → 0, origin right (wipe reveal) | 600 | staggered, measured steps incl. 120/150/240/270/390 | cubic-bezier(0.16, 1, 0.55, 1) | CDP mobile (64×) + inline style |
| 6 | Title underline, hover | Sweep out right, re-enter left (scaleX) | 700 | 0 | cubic-bezier(0.6, 0.18, 0.17, 0.72) per half, step at 50% | CDP desktop 9× + mobile 20×, measured CSS keyframes |
| 7 | Multi-line title underline, hover | Background-size sweep per line | 700 | 0 | cubic-bezier(0.6, 0.18, 0.17, 0.72) per half | Measured CSS keyframes |
| 8 | Vertical side-label bar, direction change | Sweep down / up (scaleY, offset -5px) | 600 | 0 | cubic-bezier(0.16, 1, 0.55, 1) | Measured CSS keyframes |
| 9 | Music readout characters, track change | Char reveal: opacity 0→1, x -2px→0 | 250 per char | +25 per char | ease-out | Measured CSS + JS literal |
| 10 | Music ticker, title overflow | TranslateX by one copy width, gap 32px, infinite | copy-width / 26 seconds | 0 | linear | JS literal + measured CSS keyframes |
| 11 | Case counter digits, activation | Slot-digit roll, 2 extra spins | 1200 | 0 | not recorded | CDP desktop 8× + mobile 4× transform 1200 cubic-bezier(0.16, 1, 0.3, 1) + JS literal |
| 12 | Thumbnail colour wipe, image mode activation | Clip-path panel across, hold, exit | 800 (full by 40%, hold to 50%) | paused until active | cubic-bezier(0.65, 0, 0.35, 1) | CDP mobile 6× + measured CSS keyframes |
| 13 | Thumbnail image reveal, image mode activation | Clip-path opens in second half | 800 (shut to 50%, then open) | paused until active | cubic-bezier(0.65, 0, 0.35, 1) | CDP mobile 6× + measured CSS keyframes |
| 14 | Generic fades (readout, album art, scroll hint in) | Opacity | 500 | 0–750 | ease-out | JS literal + utility classes |
| 15 | Scroll hint out / toggle colour / link colour | Opacity / colour | 300 | 0 | ease-out | JS literal + utility classes |
| 16 | Fixed bottom-left readout, state change | Opacity | 400 | 0 | cubic-bezier(0.16, 1, 0.55, 1) | JS literal |
| 17 | Paragraph lines (footer/overlay), activation | Rise from translateY 100% in masks | 700 | +150 per line | not recorded (shared curve variable) | JS literal |
| 18 | Wordmark / line-art draw, load | Stroke draw on canvas, randomised per path | 500–900 (500 + 400×random) | 0–450 random (150 + 450×random in one variant) | ease-out (clip variant) | JS literal |
| 19 | Studies-style mask reveal (side-project panel, if opened) | Clip-path inset 50% → -1px | 700 | 200 | cubic-bezier(0.16, 1, 0.3, 1) | Measured CSS keyframes |
| 20 | Studies-style backdrop settle | Scale 1 → 1.2 | 900 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | Measured CSS keyframes |
| 21 | Studies-style image expand | Scale 0.6667 → 1 | 900 | 0 | cubic-bezier(0.16, 1, 0.3, 1) | Measured CSS keyframes |
| 22 | Studies-style noise flicker | Background-position jumps, infinite | 650 loop | 0 | step-end | Measured CSS keyframes |
| 23 | Menu pill morph, tap (mobile) | Width / corner-radius morph, then fade/slide of contents | 180 width, 460 radius, 320 contents | 460 contents delay in one state | cubic-bezier(0.16, 1, 0.55, 1) pill; cubic-bezier(0, 0, 0.2, 1) contents | CDP mobile |
| 23b | Link colour hover | Colour to 50% | 150 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CDP desktop 100× |
| 23c | Case hover preview (desktop) | Fixed preview panel fade/transform on row hover | 300–500 | 0 | cubic-bezier(0, 0, 0.2, 1) | CDP desktop |
| 24 | Back-to-top scroll | Smooth scroll | not recorded | — | — | not observed |
| 25 | Copy-email confirmation | In-place label swap | not recorded | — | — | not observed |
| 26 | Sibling-row dim on hover | Opacity of non-hovered rows | not recorded | — | — | state exists, value not recorded |

Notes: utility-class transitions on the page cluster at exactly three durations — `300ms`, `500ms`, and `700ms`, almost always ease-out — plus the bespoke curves in rows 1, 5, 6, 12, and 19. If an element's timing is not in the table, pick from that measured set rather than inventing a new duration. CDP note: the utility `ease-out` resolves in rendered events to `cubic-bezier(0, 0, 0.2, 1)` for most 300/400/500/700/900ms fades and rises — use that curve where the table says ease-out for those rows. Rows 19–22 belong to the studies/side-project surface; include them only if you build that panel, and keep the noise flicker subtle and disabled under reduced-motion.

## Responsive

The page scales fluidly rather than jumping: a `--scale` factor anchored at a `1440px` breakpoint with damping `0.7` (`scale = 1 + (raw - 1) × 0.7`) multiplies nearly every size — type (`12px`–`70px` base values), margins (up to `360px` base), gaps, and offsets — so the composition breathes with viewport width while proportions hold. The content column is `1218px` at scale 1 and grows fluidly with the grid scale (`max(1218px, 1218px × grid-scale)`); the left offset is `198px` grid-scaled and right-edge insets are computed from the column so header, readout, and footer stay aligned to the index at any width. Stylesheet breakpoints are `40rem`, `48rem`, `64rem`, `80rem`, `96rem`; the desktop composition (198px offset, comma nav, right-aligned readout) applies from `64rem` up, and below that the mobile composition applies: 12-column grid, `8px` margins, `22px` manifesto, centred counter/toggle, fixed black Menu pill, `15px` "Who we are", right-aligned `13px` side-project text. Hover effects (underline sweep, sibling dim) are gated behind `(hover: hover)` in the measured CSS — on touch devices rows are simply revealed and tappable, with no hover state to get stuck. Honest limits: exact behaviour between `48rem` and `64rem`, landscape phones, and ultra-wide screens beyond the damped scale were not separately verified; the scale formula above is the measured mechanism, so implement it rather than hard-coding per-breakpoint sizes. Never let the sticky "Made Here" header cover a row title, and never let the Menu pill cover the footer email.

## What does not exist

- No hero image, hero video, carousel, or banner of any kind — the hero is two sentences on paper.
- No cards, shadows, gradients-as-decoration, or rounded panels; square corners except the `15px`/`30px` pills.
- No pricing, services grid, team photos, testimonials, client-logo wall, blog feed, or newsletter form.
- No cookie/consent banner, chat widget, social share buttons, or popups.
- No dark mode toggle; black appears only as ink, the Menu pill, and inverted overlay states.
- No search, filtering, or sorting UI for the case index — the only control is Txt/Img.
- No real audio, real album art, or real project imagery — placeholders and simulated readout only.
- No visible scrollbar (it is hidden by design, while scrolling and keyboard navigation still work).

## Build

Single-page site, any modern framework or vanilla modules. Structure: sticky header (wordmark, comma nav, music readout), hero manifesto with masked line-rise, who-we-are/side-project row, news lines, sticky "Made Here" sub-header with slot-digit counter and Txt/Img toggle, case index (text rows and image rows from one data array so the count always matches), footer, and the mobile Menu pill with overlay. Implement the fluid scale system with CSS custom properties exactly as measured (`--scale` with `0.7` damping anchored at `1440px`, `--grid-scale`, content width `1218px`, left offset `198px`), and express sizes as `calc(Npx * var(--scale))` so one formula drives the whole page. Motion: CSS keyframes for underline sweeps, char reveal, ticker, and thumbnail wipes; WAAPI or CSS transitions for mask wipes and line rises using the §8A curves; an IntersectionObserver (or scroll listener) to activate row masks and the counter once, in view order. Fonts: an openly licensed grotesque sans (400/500) plus a typewriter mono for labels, with a Japanese sans fallback in the stack; no proprietary names in code comments either. Accessibility: real buttons for Txt/Img, sound toggle, and Menu with `aria-pressed`/`aria-expanded`; focus ring in electric blue `#0022ff`; the ticker pauses on hover/focus and under `prefers-reduced-motion`; hidden scrollbar must not hide focus position. Performance: the case list is long — render rows as plain DOM (no per-row images in Txt mode), lazy-create thumbnail placeholders in Img mode, and keep mask animations on transform/clip-path only. All copy fictional; all links `.example`; all media labelled placeholders.

## Verify

1. Load: paper ground `#f6f6f4`, header at `top: 24px` with wordmark left, comma nav at the `198px` offset, "No music playing." right-aligned; no banner, no scrollbar, no hero image.
2. Hero: eyebrow rises/fades `500ms`; manifesto lines rise from `135%` masks over `900ms` `cubic-bezier(0.22, 1, 0.36, 1)`, `110ms` stagger after `120ms` delay; type is `28px` desktop / `22px` mobile, weight 500.
3. Underline sweep: hovering any nav, title, or footer link exits the underline right and re-enters from the left in `700ms` with the measured curve; multi-line titles sweep per line.
4. Case index: counter slot-rolls over `1200ms` with 2 extra spins and lands on the true row count; rows reveal by paper-mask wipe `600ms` `cubic-bezier(0.16, 1, 0.55, 1)` in view order; hovering a row sweeps its underline and dims siblings.
5. Txt/Img: toggling to Img plays the `800ms` colour-wipe-then-image clip reveal per thumbnail; toggling back restores text rows; count never changes; `aria-pressed` tracks the active mode.
6. Music readout: switching to a fictional playing track reveals characters at `250ms` each, `25ms` stagger; an over-wide title tickers linearly at about 26px/s with a `32px` gap; idle state reads "No music playing."
7. Selection: selecting text shows electric blue `#0022ff` on light grey `#d9d9d9` with the channel-split shadow.
8. Responsive: at `390px` wide the Menu pill is fixed bottom-centre, manifesto is `22px`, counter/toggle centre, nothing overlaps; from `64rem` the `198px` offset composition applies; resizing scales type and spacing smoothly via the damped `--scale` formula.
9. Footer: mono "Inquiries"/"Social" labels, `.example` email with copy behaviour, "Instagram, X" text links, "Back to top" returns to the hero; no forms, no extra columns.
10. Content audit: no real studio/client/project names, no real media or audio, no cookie banner, every link/email is `.example`, palette contains only the seven measured hex values plus opacity variants.
