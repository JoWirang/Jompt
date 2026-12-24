---
title: Clapboard Cove — Island Film & Post Lab
sourceUrl: https://www.studioalphonse.com/
siteType: Agency & Studio
author: tole
tags: film production, post-production, portfolio, marquee, stickers
---

# Clapboard Cove — Island Film & Post Lab

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-page marketing site for a fictional island film company. Work from this
specification alone. Every name, title, client, and line of copy below is
invented for the rebuild; keep it invented. Do not import real logos, real
film stills, real posters, or real brand artwork: every visual is a labelled
placeholder box with the aspect ratio and subject written inside it.

## Goal

Build one long, loud, playful homepage for **Clapboard Cove**, a fictional
production company and post-production laboratory based on a fictional
tropical island. The page must feel like a sticker-covered production office
wall crossed with a cinema marquee: warm cream paper background, near-black
ink, electric violet, mustard, and dusty rose; enormous uppercase variable
type that stretches and squeezes; a showreel strip wedged between headline
lines; expertise presented as bordered "label" cards like tape labels on
equipment cases; a current-productions showcase; a deep archive drawn as a
shelf of videotape spines; a giant repeated slogan; client logos drifting in
two opposite marquee rows; and a dark contact footer that is revealed at the
end of the scroll. Motion is central — a percentage loader, a full-screen
menu, a labelled custom cursor, a mouse-follow card, and a sticker image
trail — but every timed value must come from §8A, never from guesswork.

## Rules

- One page only. Navigation items are in-page or placeholder links
  (`href="#"` style targets with descriptive labels); do not build subpages.
- Fictional content only: the company is Clapboard Cove, the island is
  "Isle Coraline", all films, clients, and people named below are invented.
- Contact email must be `hello@clapboard-cove.example`. Any other link that
  needs a domain uses a `.example` domain. Never use a real domain.
- Media are labelled placeholder boxes: a bordered rectangle with a centred
  caption such as `[PLACEHOLDER — showreel frame, 2.39:1]`. No external
  images, no stock URLs, no embedded third-party players.
- Colour: use only the six measured hex values in §1. Do not add new hex
  colours anywhere, including shadows, focus rings, and selection.
- Type: one variable sans-serif family with width, weight, and slant axes,
  described by character in §1. Do not name or load a proprietary font; a
  system variable-font stack or a generic variable sans is acceptable.
- Never build a cookie banner, consent bar, privacy pop-up, or any
  accept/decline control. That layer does not exist in this rebuild.
- Respect `prefers-reduced-motion`: stop marquees, the image trail, the
  custom cursor follower, and the loader counter animation (show 100%
  immediately), while keeping all content reachable.
- Keyboard access: the menu button, menu links, arrow links, and the two
  playful section buttons must be real buttons/links with visible focus.
  The custom cursor is decorative and must never hide the native cursor
  for keyboard or touch users.
- No invented timings. If a behaviour is listed as "not recorded" in §8A,
  implement it without a fabricated duration claim in code comments or
  copy; use a sensible transition but do not present it as measured.

# Replica Specification

## §1 Palette and type

Measured palette — exactly these six values, no others:

| Token | Hex | Role |
|---|---|---|
| Paper cream | `#e5e2d6` | Page background, light text on dark, label-card fill |
| Ink | `#292f33` | Body text, borders, dark footer background |
| Violet | `#4f52be` | Primary accent: loader number, cursor label, tape-shelf angles, slogan outline, menu accents |
| Mustard | `#ddab45` | Secondary accent: text-selection background, slogan outline variant, sticker accents |
| Dusty rose | `#ba4f5e` | Tertiary accent: brand rule segment, sticker accents |
| Deep mustard | `#c29230` | Hover/pressed variant of mustard only |

Text selection is mustard background with ink text. Borders are ink, mostly
2px, with 1px hairlines inside label cards and logo cells. Corner radius is
small: about 6px on cards and labels, fully round only on circular sticker
badges and icon discs. Shadows, where used on stickers and trail images, are
a flat offset drop shadow in ink at reduced opacity — a hard 3px vertical
offset with no blur, like a paper sticker lifted off the wall.

Typography character: a single grotesque variable sans with three axes —
width (condensed to very expanded), weight (hairline to black), and slant.
The personality comes from pushing the axes to extremes rather than from
multiple families:

- Hero headline: uppercase, weight 900, width axis at its widest (about
  200), size about 3.5vw, line-height about 1.2 per line, tight letter
  spacing, no wrapping inside a line on desktop.
- Section headings: uppercase, size about 6vw, weight around 200 with the
  width axis squeezed to about 50 (tall, narrow, poster-like), line-height
  1 to 1.5. A two-line variant stacks two words with the second indented.
- Menu items: uppercase, about 4vw on desktop, weight about 700 at width
  about 90; on hover the weight drops toward 100 and the width opens
  toward 100, so the word visibly thins and stretches. The current page
  item is slanted (slant about −10) at weight 100.
- Slogan: uppercase, about 8vw, weight 900, width about 200, slant about
  −10, line-height 1, never wrapping.
- Loader number: about 6vw, weight 900, width about 142, violet, right
  aligned, followed by a percent sign.
- Body and labels: 16px base, line-height about 20px; expertise row labels
  are small uppercase; arrow links are uppercase, weight about 600, width
  about 200.
- Brand lockup: two stacked words; the top word smaller with a three-stripe
  rule (rose, mustard, violet segments beside three ink strokes), the
  bottom word larger. Letterforms in the lockup may vary width per word —
  the effect is a hand-set poster, not a uniform logotype.

Layout constants: content column about 90vw centred; section spacing about
12vh; label-card internal padding about 2vw; expertise cards about 38vw
wide on desktop; the archive tape item width about 80vw for its expanded
state; sticky header height about 10vh on desktop.

## §2 Loader and page transition

On first load (desktop widths above 991px) a full-viewport loader covers
the page: cream background, a small line of text at the top such as
"Welcome to the cove" and "loading…", and a huge violet percentage counter
climbing from 0 to 100. Scrolling is locked while the loader is up and is
released after the counter sequence (see §8A for the measured counter
duration and the scroll-release delay). The loader is pointer-transparent
once finished and must never trap the page if scripts fail: without
JavaScript, no loader is shown and content is simply visible.

Internal links play an exit wipe before navigation, with a measured delay
before the browser leaves (§8A); placeholder links may demonstrate the wipe
then cancel navigation, keeping the timing constant. Menu items navigate
after a shorter measured delay (§8A). Resize hides any stuck transition
layer. Wipe geometry was not recorded — use a simple cream/violet sweep.

## §3 Header and full-screen menu

A sticky header bar, about 10vh tall on desktop, cream background, holds
the brand lockup on the left and a menu button on the right. The menu
button is unusual: two horizontal ink strokes above the letters M-E-N-U
stacked vertically, each letter on its own line, set in the widest,
heaviest type. The button is about 5vw wide on desktop; on hover its left
padding grows slightly, nudging the stack (§8A records the rendered
padding transition). It is a real `<button>` with an accessible name such
as "Open menu".

Activating it opens a full-screen fixed menu (highest layer, above the
loader) with a dark or violet field and six large uppercase items stacked
and centred: Home, Production, Post-Production Lab, Production Services,
About, Contact. Each item carries a sticker cluster — small rotated
placeholder badges such as `[STICKER — clapperboard]`,
`[STICKER — drone]`, `[STICKER — bandage]`, `[STICKER — juggling pins]`,
`[STICKER — round logo]` — that appears beside the word, fully opaque for
the current item and revealed on hover/focus for the others. Menu item
hover thins and stretches the type as described in §1; the transition is
measured in §8A. A close button with two crossing strokes sits in a
corner; opening the menu locks body scroll, closing restores it. Escape
closes the menu and returns focus to the menu button.

## §4 Hero

The hero sits on cream, pulled up slightly under the sticky header, and is
built as a tall sticky composition (the hero block is roughly 270vh of
scroll travel on desktop, with the headline group sticking near the top).
The headline is four stacked lines of the wide black type:

1. "A film production"
2. "company & cinema,"
3. then a showreel strip,
4. "& post-production lab"
5. "based on Isle Coraline" — preceded by a small animated flag badge
   placeholder (`[PLACEHOLDER — animated island flag, looping]`, a short
   looping vector-style animation; its loop length is in §8A).

The showreel strip is a 90vw-wide, 2.39:1 placeholder box labelled
`[PLACEHOLDER — showreel video, muted autoplay loop]`, representing a
muted, looping, autoplaying background video with a poster frame. It
begins transparent and offset lines begin translated vertically (measured
initial states in §8A) and settle into place as the intro plays. A small
"Learn more" link and a "scroll to discover" hint sit at the hero edges.
Scattered around the hero are rotated sticker placeholders at varied
scales (about 0.65 to 0.85) with the hard offset shadow: round logo,
clapperboard, square logo in violet, square logo in mustard, globe,
island badge, juggling pins, bandage, drone. They are decoration:
`aria-hidden`, no links, and they must not cover headline text on narrow
screens — hide or shrink the cluster below tablet width.

## §5 Expertise label cards

Heading "Expertise" in the tall narrow section type. Below it, three
expertise blocks, each a bordered label card (2px ink border, 6px radius,
cream fill, generous padding) that sticks while the next scrolls over it
on desktop (sticky, top offset about 25vh). Each card has a title row with
a bottom rule, then ruled rows of small uppercase services, then an arrow
link "Discover ↗" (see §9 for the arrow-link behaviour). Fictional
content:

1. **Film & Cinema Production** — rows: Writing / Development /
   Pre-production / Production / Post-production.
2. **Post-Production Lab** — rows: Post-production coordination /
   Picture edit, VFX & colour grading / Motion design & title sequences /
   Subtitling, mastering & delivery.
3. **Production Services** — rows: Edit-suite rental / Grading-suite
   rental. This card's title is set larger, like a rental sign:
   "RENTAL — edit & grading suites".

Cards are about 38vw wide, alternating alignment; on mobile full-width,
stacked, stickiness optional.

## §6 Current productions

A section heading button reading "Now / Shooting" across two lines (the
second line indented), paired with a small animated projector-light
placeholder (`[PLACEHOLDER — projector light animation]`). The heading is
a button because it carries a cursor label (see §10); activating it may
toggle the projector placeholder's playing state. Its animation length is
in §8A.

Three current productions are showcased as large poster cards, each with a
status tag, a category tag, a title, a poster placeholder (square and
wide crops), and a "Discover ↗" arrow link:

1. Status "In production", category "Fiction" — **The Night Ferry**.
2. Status "In cinemas", category "Fiction" — **Salt & Cinder**.
3. Status "In development", category "Documentary" — **Grandma's
   Motorbike**.

Cards sit left, centre, and right in a loose row on desktop and stack on
mobile. Poster placeholders are labelled with the fictional title and
crop, e.g. `[PLACEHOLDER — poster, The Night Ferry, 1:1]`.

## §7 Archive tape shelf

Below the showcase, a long archive list styled as a shelf of videotape
cases: 33 rows, newest first, spanning 2025 back to 2017. Each row shows
the year (or an "In progress" tag for unfinished work), the fictional
title in vertical writing mode on the tape spine on desktop (reading
bottom-to-top, clamped to two lines), a wide 1920×802-style still
placeholder, a small client-logo placeholder, and a small round company
badge placeholder. The shelf is capped top and bottom by violet angled
wedges — big rotated violet blocks forming a chevron mouth above and a
violet base below, so the list looks poured into a violet hopper.

Fictional archive entries (year — title), inventing client names freely:
2025 — The Crushed Hour; 2025 — Salt & Cinder; 2024 — Bathroom Tiles
(commercial); 2024 — Manifesto for the South; 2023 — Island Air 2023;
2022 — The Chicken Spot; 2022 — Drum Dance; 2022 — Island Gift Box;
2022 — Fashion Week Film; 2021 — Fan Club 2; 2021 — Lovelace Bakery;
2021 — Fried Chicken, Island Style; 2020 — Fan Club 1; 2020 — Market
Gardeners; 2020 — Fibre Launch; 2020 — The Recipe; 2019 — The Couple
(car film); 2019 — It Just Works; 2019 — Insulation; 2018 — Director's
Cut; 2018 — Cooking Oil; 2018 — Tezi Shoes; 2018 — The Puddle;
2018 — Island Air 2018; 2018 — Ethnic Market; 2018 — Lingerie Film;
2017 — One-Euro Offer. Plus three "In progress" rows at the top:
The Night Ferry, Grandma's Motorbike, and The House of Spiders.
A final arrow link reads "All our productions ↗".

Hovering a row may reveal or enlarge its still; the exact hover geometry
was not recorded, so keep any reveal simple, keep the title and year
always readable, and do not claim a measured duration for it (§8A).

## §8 Slogan, clients, and contact footer

**Slogan.** A 50vh cream band, overflow hidden, filled with the repeated
line "We'll fix it in post." set in the huge slanted wide type, repeated
so it overflows both edges, in ink with a violet-outlined copy layered
over it (4px text stroke, transparent fill) and a mustard-outlined
variant. Drift duration was not recorded — keep lines still or reduced-motion-safe.

**Clients.** Heading "Clients". Two marquee rows of client logo cells
drift in opposite directions, looping seamlessly. Each cell is a 16:9
box, about 11vw wide in the first row and 18vw in the second, cream fill,
1px ink side borders, small radius, holding a centred fictional logo
placeholder such as `[LOGO — Island Air]`, `[LOGO — Dairy Co-op]`,
`[LOGO — Power & Light]`, `[LOGO — Supermarket Group]`,
`[LOGO — Car Company]`, `[LOGO — Fried Chicken]`, `[LOGO — Telecom]`,
`[LOGO — Yoghurt Brand]`, `[LOGO — Island TV]`, `[LOGO — Bakery]`,
`[LOGO — Ferry Line]`, `[LOGO — Coffee Roasters]`. Each row's list is
duplicated so the loop is seamless; duplicates are `aria-hidden`. The
marquee animation names, durations, and the mobile slowdown are measured
in §8A — use exactly those values. A floating card (about 28vw × 8vw,
centred in the section) follows the mouse within this section with
velocity-based rotation (§8A); it holds a sticker cluster placeholder.
It must not block clicks on the logos and is hidden on touch devices.

**Contact footer.** A dark ink panel, full viewport height on desktop,
fixed behind the page so the cream content scrolls up and reveals it at
the end; on mobile it becomes a normal relative block. It contains: three
contact icon discs (map pin, phone, envelope) as placeholder glyphs; a
copy-email control showing `hello@clapboard-cove.example` with a "copy"
label that changes to "copied!" after activation; social links labelled
Video Channel, Social Page, and Photo Feed (all `.example` targets);
a "Legal notice" link; a copyright line "Clapboard Cove ©" with an
auto-updating year; and a credit line "Site by J. Marlowe" (fictional).
Above the footer text, a giant company wordmark placeholder spans the
width, surrounded by the sticker cluster again, plus a big clapperboard
sticker. The image-trail effect (§10) is active over this final region.

## §9 Arrow links and buttons

The recurring "Discover ↗" link is a two-line roller: the label is
duplicated in a clipped column and hovering rolls the first copy up and
the second into place, with a 3D perspective tilt origin at the top. The
rendered colour/outline transition on these links is measured in §8A
(350ms). The roll's own duration was not separately recorded; do not
invent one in copy. An inverted variant (cream text) is used on dark
backgrounds. Focus state must show the same rolled state or an equivalent
visible outline.

## §10 Cursor label and image trail

**Custom cursor label.** On fine-pointer devices, hovering elements with
a cursor label shows a small violet pill (cream text, about 0.15em
radius, padding about 0.3em 0.75em) that follows the pointer with a
smoothed lag and displays a playful line. Two labelled targets exist: a
clapperboard button near the expertise/showcase area labelled
"Lights! Camera! Action!" and the "Now Shooting" heading button labelled
"Light, please?". Near the right edge the pill flips to the other side of
the pointer, and near the bottom it flips above. The pill fades in/out
with the measured opacity transition, and its follow smoothing and flip
tween are measured in §8A. Native cursor artwork also changes by context
(default, text, hover) — represent this with standard cursor styles only;
do not load cursor image files.

**Image trail.** Over the final region of the page (desktop widths of
992px and up), moving the mouse spawns sticker placeholder images at the
pointer, cycling through a set of about ten stickers. A new sticker
appears after the pointer travels a threshold distance (one twelfth of
the viewport width), pops in from slightly small and transparent, and
older stickers fall downward while fading out. The pop-in, fall, delay,
easing, trail length, and cleanup cadence are all measured in §8A.
Stickers are `aria-hidden`, pointer-transparent, capped at about
260×160px, with the hard offset shadow. The trail stops when the pointer
leaves the region and never runs on touch or reduced-motion.

**Smooth scrolling.** On desktop widths above 991px, wheel scrolling is
smoothed with a lerp-based scroller that starts after a measured delay
following load (§8A). Anchor jumps and keyboard scrolling must still
work; if smoothing would fight the sticky hero or label cards, prefer
native scrolling — the visual result matters more than the mechanism.

## §8A Motion Table

Evidence order used: rendered capture events first, then measured
stylesheet values, then script literals. Anything not observed is marked
"not recorded" and must not be given an invented millisecond value.

| # | Trigger | Element | Effect | Duration / easing (measured) |
|---|---|---|---|---|
| 1 | Page load (desktop >991px) | Loader percentage | Counts 0 → 100, integer steps | 3000ms, ease-in-out (power2 family) — script literal |
| 2 | Page load | Body scroll lock | Scroll locked, then released | Released at 5000ms (desktop) — script literal |
| 3 | Page load | Smooth scroller | Initialises after delay; lerp 0.07, wheel multiplier 0.7 | Delay 3500ms — script literal |
| 4 | Internal link click | Page transition wipe | Exit wipe, then navigation | Navigation delay 1500ms — script literal; wipe geometry not recorded |
| 5 | Menu item click | Menu link | Delayed navigation | 500ms — script literal |
| 6 | Hover | Menu button | Left padding grows, stack nudges | 300ms, cubic-bezier(0.645, 0.045, 0.355, 1) — rendered |
| 7 | Hover/focus | Arrow links ("Discover ↗") | Colour and outline transition; label rolls (roll timing not recorded) | 350ms, cubic-bezier(0.645, 0.045, 0.355, 1) — rendered |
| 8 | Hover | Menu items | Type thins (weight 700→100) and widens (width 90→100) | 300ms, cubic-bezier(0.165, 0.84, 0.44, 1) — stylesheet |
| 9 | Always (clients section) | Logo marquee row 1 | Translates 0 → −100% of list width, seamless loop | 18000ms linear infinite desktop; 34000ms at ≤768px — rendered + stylesheet |
| 10 | Always (clients section) | Logo marquee row 2 | Translates −100% → 0, opposite direction, seamless loop | 18000ms linear infinite desktop; 34000ms at ≤768px — rendered + stylesheet |
| 11 | Hover labelled target | Cursor pill | Fades in/out | Opacity 200ms ease — rendered |
| 12 | Mouse move | Cursor pill | Smoothed follow (quick-tween, power3 ease); flips side near right/bottom edges | Flip/offset tween 900ms power3 — script literal; follow lag not recorded as ms |
| 13 | Mouse move in clients section | Floating card | Follows pointer; rotation from horizontal velocity (delta ÷ 4), eases back to 0 after pointer stops | Follow 1000ms power4 — script literal; rotation reset begins 66ms after last move |
| 14 | Mouse move, final region, ≥992px | Trail sticker | Pops in: opacity 0→1, scale 0.8→1 | 200ms — script literal; easing not recorded |
| 15 | Trail ageing | Trail sticker | Falls 400px downward while fading to 0, then hides | 1000ms, delay 500ms, power3-out — script literal |
| 16 | Trail bookkeeping | Trail system | Spawn threshold = viewport width ÷ 12; trail length 8; stale check every 100ms; stop threshold 300ms | Script literals (cadence, not tween durations) |
| 17 | Intro (desktop ≥992px) | Hero headline lines | Start translated +4rem vertically (one line −4rem), settle to place | Initial states measured; duration not recorded |
| 18 | Intro | Showreel strip | Starts at opacity 0, fades in | Initial state measured; duration not recorded |
| 19 | Always | Island flag badge | Looping vector animation | Loop about 2002ms — declared in markup |
| 20 | Click | Clapperboard button | Vector clap animation plays | About 5005ms — declared in markup |
| 21 | Click | Projector light (Now Shooting) | Vector light animation plays once | About 2002ms — declared in markup |
| 22 | Generic hover states | Buttons/links site-wide | Opacity fades | 300ms linear (opacity) and 200ms variants — stylesheet |
| 23 | Generic state changes | Interactive elements | All-property transitions | 300ms; 350ms cubic-bezier(0.645, 0.045, 0.355, 1); 400ms cubic-bezier(0.785, 0.135, 0.15, 0.86) — stylesheet |
| 24 | Video placeholder state | Showreel poster overlay | Fades out once playing, with delay | Delay 200ms — stylesheet; fade duration not recorded |
| 25 | Scroll | Expertise label cards | Sticky stacking | Scroll-driven; no duration (not recorded) |
| 26 | Scroll | Hero composition | Sticky headline over tall scroll travel | Scroll-driven; no duration (not recorded) |
| 27 | Hover | Archive tape rows | Still reveal/enlarge | Not recorded |
| 28 | Always | Slogan lines | Possible slow drift | Not recorded — keep static unless reduced-motion-safe |

Both rendered passes recorded the marquees, menu-button and arrow-link
transitions, and (desktop) the cursor-pill fade. No loader/spinner/consent
artefact was counted as motion evidence.

## Responsive

Breakpoints measured in the stylesheet: 991px, 767px, and 479px, plus a
768px rule that slows the client marquees. Behaviour:

- **Above 991px (desktop):** full experience — loader counter, smooth
  scrolling, image trail, cursor pill, sticky hero and label cards,
  vertical tape-spine titles, fixed reveal footer, marquees at 18000ms.
- **991px and below:** loader counter and smooth scrolling do not run;
  image trail is off (it requires ≥992px); tape titles switch from
  vertical to horizontal; the contact footer becomes a normal relative
  block instead of a fixed reveal; menu type grows relative to viewport
  (about 6vw); header height shrinks in steps (about 7rem, then 6rem,
  then 4rem at the smallest widths).
- **768px and below:** client marquees slow to 34000ms per loop; logo
  cells widen to about 30vw with 8px radius; the clients stage height
  reduces.
- **767px and below:** hero lines may wrap (line-height about 1.9rem);
  expertise cards and production cards stack full-width; arrow links
  grow to about 2.5em tap-friendly size.
- **479px and below:** arrow links about 3.4em; menu button about 10vw;
  sticker clusters shrink or hide so they never overlap text.

Capture honesty: desktop (1440×900) and mobile (390×844) passes were both
rendered; intermediate widths were not, so breakpoint behaviour there is
stylesheet-derived. Loader, trail, and cursor are desktop-only by design.

## What does not exist

- No cookie banner, consent bar, or privacy pop-up of any kind.
- No real company name, real film titles, real client logos, real
  people, or real contact details — everything is fictional, and the
  only email is on a `.example` domain.
- No subpages: production, lab, services, about, and contact are menu
  labels and in-page sections only.
- No shop, cart, checkout, pricing table, booking form, or account area.
- No blog, news list, search box, or newsletter form.
- No embedded third-party video player, map, or social feed; the
  showreel and social links are labelled placeholders.
- No dark-mode toggle; the cream/ink scheme is fixed, with the dark
  contact footer as the only inverted region.
- No testimonials carousel, FAQ accordion, or statistics counter band
  (the only counter is the loader percentage).
- No hamburger icon in the conventional three-line form — the menu
  button is two strokes over vertically stacked M-E-N-U letters.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, one
script block; a small animation helper is allowed but not required —
CSS transitions plus requestAnimationFrame can cover every row in §8A).
Structure in order: loader overlay; sticky header with brand lockup and
menu button; full-screen menu overlay; hero with headline lines,
showreel placeholder, flag badge, and sticker cluster; expertise label
cards; current productions; archive tape shelf with violet wedges;
slogan band; clients marquees with floating card; spacer that reveals
the fixed contact footer; cursor pill element; trail sticker pool.

Implementation notes:

- Define the six palette tokens as CSS custom properties and reference
  them everywhere; no other hex values anywhere in the file.
- Use `font-variation-settings` for width/weight/slant wherever §1
  specifies axis values, with `font-weight` fallbacks.
- Marquees: duplicate each list once, animate the track with the exact
  §8A durations, `linear`, `infinite`; switch duration at 768px.
- Loader: only above 991px and only when motion is allowed; count with
  an ease-in-out over 3000ms, release scroll at 5000ms, and always
  remove the overlay even if interrupted.
- Menu: toggle a class, lock scroll while open, trap focus loosely
  (focus close button on open, return focus on close), Escape closes.
- Cursor pill and trail: pointer-fine and ≥992px checks in script;
  throttle trail spawns by distance, cap live stickers, clean up on
  leave; both fully disabled under reduced motion.
- Copy-email: use the clipboard API with a fallback that selects the
  text; swap the label to "copied!" and revert after a short pause
  (revert timing not recorded — keep it brief and unclaimed).
- Placeholder boxes: dashed or solid ink border, cream or violet tint
  fill using the palette tokens at opacity, centred caption text naming
  the subject and aspect ratio. Keep captions short enough not to
  overflow small cells.
- Keep the page usable with scripts disabled: loader hidden, menu
  reachable via a `<noscript>`-friendly fallback or plain anchor list,
  marquees static but readable, footer visible in flow.

## Verify

Before calling the build done, check each item:

1. Palette audit: search the built files for hex values — only the six
   §1 values appear, and no proprietary font is named or loaded.
2. Fiction audit: no real brand, film, client, person, or domain
   appears; the only email ends in `.example`; every image is a
   labelled placeholder box.
3. Loader: on a wide viewport the counter runs 0→100 in about 3s and
   scroll unlocks by about 5s; on a narrow viewport or reduced motion,
   content is immediately usable.
4. Menu: opens full-screen, items show stickers, hover thins the type,
   Escape and the close button both close it, focus returns to the
   menu button, scroll locks only while open.
5. Hero: four headline lines with the 2.39:1 showreel placeholder
   between lines two and four; flag badge present; stickers do not
   cover text at 390px width.
6. Expertise: three label cards with ruled rows and arrow links;
   sticky stacking on desktop, clean stack on mobile.
7. Productions: three cards with status, category, fictional title,
   poster placeholders, and arrow links.
8. Archive: 33 tape rows from 2025 to 2017 plus in-progress rows,
   violet wedges top and bottom, vertical titles on desktop only.
9. Slogan band overflows both edges without causing horizontal page
   scroll; outlined copies use violet and mustard strokes.
10. Clients: two marquee rows move in opposite directions, loop
    seamlessly, run at 18000ms on desktop and 34000ms at mobile width,
    and stop under reduced motion; floating card follows the mouse
    without blocking clicks.
11. Footer: dark contact panel reveals at the end on desktop and sits
    in flow on mobile; copy-email shows "copied!"; year updates.
12. Cursor pill appears only over the two labelled targets, flips near
    edges, and never appears for touch or keyboard users.
13. Image trail spawns stickers over the final region on desktop,
    respects the distance threshold and trail length, and is absent
    below 992px and under reduced motion.
14. Motion audit: every timed value in code matches §8A; nothing
    marked "not recorded" is presented anywhere as a measured value.
15. No cookie or consent element exists anywhere in the build.
16. Keyboard walk: header, menu, all arrow links, both playful
    buttons, copy-email, and footer links are reachable with a
    visible focus indicator, in a sensible order.
