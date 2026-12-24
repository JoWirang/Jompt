---
title: Mira Velo — Folio
sourceUrl: https://quynh.moe/
siteType: Portfolio
author: tole
tags: portfolio, dark, panels, motion, monospace
---

# Mira Velo — Folio

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-viewport designer portfolio as a faithful, self-contained web page.
You care about typographic scale, panel choreography, staggered character
reveals, a custom cursor, and a light/dark inversion that feels like a
physical flip of the whole stage rather than a settings toggle. Every
timing you implement must come from the motion table in this specification;
where a timing is marked "not recorded", choose a restrained equivalent and
do not present it as measured.

## Goal

Build the homepage of "Mira Velo", a fictional product and web designer with
seven years across product, web, motion and design systems. The page is not
a scrolling document: it is a fixed stage, exactly one viewport tall, split
into framed panels. A slim header carries three navigation words and an
email address. The main stage pairs an introduction panel with a selected
work panel listing seven fictional projects. A small circular "orbit clock"
sits near the centre of the stage with characters arranged around it. Along
the bottom edge sit two quiet monospace controls: one inverts the colour
scheme of the entire stage, the other toggles ambient sound. A fine film
grain drifts over everything, and a small dot cursor follows the pointer,
expanding with a label over interactive elements.

The visitor should feel they have opened a designer's instrument panel:
near-black frame, warm off-white paper panels, one hot orange accent,
oversized grotesque headlines, tiny monospace labels, and reveals that
cascade character by character. Nothing on the page should look like a
generic template, a marketing landing page, or a blog.

## Rules

- Fictional content only. The designer, projects, companies, places and
  copy in this specification are invented; do not substitute real brands,
  real people, or real product names anywhere.
- Contact details use `.example` addresses only, for example
  `hello@miravelo.example`. Never use a real-looking domain.
- Media is represented by clearly labelled placeholder boxes (for example
  "[Placeholder: phone mockup, chat interface, portrait 3:4]"). Do not hotlink
  external images and do not generate photographic content.
- No cookie banner, consent bar, newsletter popup, chat widget, or
  promotional modal of any kind.
- The stage is one viewport tall on desktop; the page body does not scroll.
  Long content scrolls inside its panel only.
- Respect `prefers-reduced-motion`: disable the grain loop, character
  cascades and panel flips, and present final states immediately.
- All interactive elements are real links or buttons with visible focus
  states. The custom cursor supplements, never replaces, native focus.
- Colour values are limited to the measured palette in §1. Do not introduce
  additional brand colours; project placeholder boxes may use muted tints
  derived from the palette neutrals plus the single orange accent.
- Type is described by character only. Use a bold neo-grotesque sans for
  display and body, and a neutral monospace for labels, the clock, and
  controls. Do not embed or name proprietary typefaces.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, homepage only):

- Frame black `#070707` — the outer frame, loader ground, and the dark
  scheme's page ground. The browser chrome colour matches it.
- Warm paper ink `#fef3ee` — headline and body text on dark grounds; a
  slightly peach-tinted off-white, never pure white.
- Pale paper `#fff9f7` — light scheme background and panel paper.
- Espresso ink `#1a0902` — headline and body text on light grounds; a warm
  near-black brown rather than neutral black.
- Signal orange `#ff5610` — the single highlight: active states, small
  markers, hover emphasis.
- Stone ground `#e6e1df` — muted neutral ground behind media placeholders
  and secondary panels.
- Inverted orange `#f3682e` — the highlight as it appears after colour
  inversion, a touch softer than the primary orange.

Supporting neutrals are opacity steps of the two inks: body text on light
is espresso at 60% opacity, disabled text at 30%, dividers are frame black
at 14% opacity, media strokes are espresso at 10% with a 1px weight, and
overlays are black at 30%. On dark, secondary text is warm paper at 60%.

Type system:

- Display face: a bold neo-grotesque sans, tight tracking (about -0.028em
  on panel titles), used for the designer's name, project titles and panel
  headlines. Weights used are regular 400, medium 500 and semibold 600;
  the bold cut carries the first screen.
- Mono face: a neutral monospace at 12px and 14px for navigation labels,
  the orbit clock, bottom controls, years, categories and the email link.
  Letter-spacing is slightly tight (about -0.01em) on the clock.
- Fluid scale (measured clamps): display clamp(64px, 30.2px + 9.01vw,
  160px); H1 clamp(40px, 28.7px + 3.01vw, 72px); H2 clamp(34px, 26.3px +
  2.07vw, 56px); H3 clamp(28px, 23.8px + 1.13vw, 40px); H4 clamp(24px,
  21.2px + 0.75vw, 32px); H5 clamp(20px, 18.6px + 0.38vw, 24px); H6
  clamp(16px, 15.3px + 0.19vw, 18px). Body line-height is 1.4. Fixed label
  sizes are 24px (large) and 14px (small); body sizes are 16px and 14px.
- Layout constants: outer frame padding 8px; panel padding 32px; panel
  intro padding clamp(24px, 2.38vw, 40px); panel corner radius 8px; panel
  intro title offset clamp(36px, 7.3vh, 80px) from the panel top.

## §2 Stage and frame

The viewport is wrapped in an 8px frame of frame black. Inside it, panels
with 8px rounded corners sit on the frame ground, separated by hairline
gaps so the black shows through as a grid. The stage height is exactly the
viewport height; there is no page-level scrollbar at desktop or mobile
sizes. A full-stage canvas layer carries animated film grain above the
panels but below the cursor; it never intercepts pointer events. The grain
is subtle — a faint monochrome noise that shifts in discrete steps, more
like projected film than television static.

Two colour schemes exist. The default scheme is dark: frame-black ground,
warm paper ink, orange highlight. The inverted scheme swaps to pale paper
ground with espresso ink and the softer inverted orange. Inversion is a
whole-stage transition (see §8A), not an instant class swap, and the
browser chrome colour follows the active scheme. The scheme choice may
persist for the session but must not block first paint.

## §3 Header

A slim header row sits inside the top of the frame, above the panels.
Left: nothing but breathing room and, on some states, a small wordmark.
Centre-right: three navigation links in monospace — "Work", "About",
"Playground" — each paired with a small arrow glyph. The current section's
arrow points one way, the next section's arrow slides in on hover; both
arrows animate their transform over 420ms (see §8A). Far right: the email
address `hello@miravelo.example` in monospace, right-aligned. Link colour
transitions over 200ms ease on hover, moving toward the orange highlight.
Header text is small (12–14px mono) against the huge display type below,
which is the point: the chrome whispers, the work shouts.

On mobile the header collapses into a bottom navigation bar (see §7).

## §4 Introduction panel

The left panel introduces the designer. Near its top, offset by the
measured title clamp, sits an oversized display headline: the designer's
name on one or two lines, for example "Mira Velo" set at display scale,
followed by a one-line role statement in smaller grotesque: "Product & web
designer — seven years across product, web, motion and design systems."
Below, a short paragraph in 16px body text at 60% ink introduces her
nickname and temperament in a playful tone, for example: "Hi, I'm Mira,
nickname Mimi — the night-owl of the studio. I have seven years of
hands-on design industry experience." Keep the tone warm and first-person;
two or three sentences maximum.

Characters of the headline and key lines reveal individually: each
character is wrapped in its own span, starts translated down inside an
overflow-hidden line mask, and rises into place over 620ms with a strong
ease-out curve, staggered by 50ms steps (delays of 0, 50, 100, 150, 200,
250 and 300ms were all observed). The cascade should feel like type being
set by hand, left to right, never a fade.

A portrait placeholder box ("[Placeholder: designer portrait, 3:4, warm
studio light]") may sit in this panel at modest size with a 1px media
stroke and 8px radius. Award or recognition lines, if shown, are tiny
monospace rows, for example "Site of the Day (1)" — keep them generic and
fictional.

## §5 Selected work panel

The right panel is headed "Selected work" in display type, then lists
seven fictional projects. Each project row or card contains: a media
placeholder box with 1px stroke and 8px radius, a project title in H3/H4
grotesque, a monospace meta line "Category · Year", and a two-to-three
sentence description in 14–16px body text at 60% ink. The seven fictional
projects are:

1. "Lumen Chat" — Mobile Application · 2025. An AI-assisted chat platform
   that blends intelligent content creation with conversation, letting
   people draft, illustrate and refine ideas inside one thread.
2. "Pulse Band" — Mobile Application · 2025. A wearable activity tracker
   worn on the finger that pairs with a phone app and syncs daily movement
   in real time.
3. "Orbit Messenger" — Mobile Application · 2021. A messaging interface kit
   with over one hundred screens in light and dark mode, covering text,
   photos, video, files, audio and polls.
4. "Voyara Travel" — Web Application · 2025. A booking platform for hotels
   and flights designed to make planning a trip feel clear and effortless.
5. "Aurel Motors" — Web Design · 2023. A complete website redesign for a
   car maker: vehicle browsing, model comparison, test-drive booking,
   dealer search and after-sales services.
6. "Revline Bikes" — Web Design · 2022. A dramatic rebuild for a big-bike
   brand: model pages, clear pricing across six lines, riding gear, and a
   simple path to service.
7. "Wander Social" — Web Design · 2023. An experience-booking platform for
   tours and day trips, redesigned from homepage to checkout across three
   languages and any screen.

Project titles and meta lines use the same character/line reveal as the
introduction when the panel first enters: 620ms transform, ease-out curve,
staggered 50–200ms. Media placeholders settle with a slower transform —
1400ms with the same family of easing, paired with a 900ms opacity ease —
so images feel like they exhale into place after the type lands. Rows are
separated by hairline dividers at 14% ink. Hovering a project shifts its
title colour over 200ms and may nudge a small arrow; the exact hover
offset is not recorded, so keep it to a few pixels.

The work list scrolls inside its panel if it exceeds the stage height;
the panel itself never grows the page. A thin, unobtrusive scrollbar or
none at all is acceptable, but keyboard focus must remain visible while
tabbing through projects.

## §6 Orbit clock, cursor, and bottom controls

Orbit clock: near the centre of the stage, overlapping the seam between
panels, sits a small circular widget. A monospace time readout (for
example "01 : 27") sits at its centre, and individual characters are
arranged around the circle, each character entering with a 620ms
ease-out rise staggered in 50ms steps from 0 to 300ms. The clock shows the
visitor's local time and updates once per minute; the per-minute update
animation is not recorded. The widget is decorative but must not block
panel content beneath it; keep it small (roughly 90–120px across — exact
size not recorded).

Custom cursor: a small dot follows the pointer with a 300ms transform
transition on the strong ease-out curve, giving it a slight lag-and-settle
feel rather than rigid tracking. Over interactive elements the dot expands
into a ring or pill and may show a short monospace label such as "View".
The label fade timing is not recorded; keep it under 250ms. On touch
devices the custom cursor is absent entirely.

Bottom controls: along the bottom edge of the stage, two monospace text
buttons. Left: "Invert color", with a small arm/lever glyph that rotates
or swings over 700ms on an in-out curve when toggled, while the panel
background colour cross-fades over 620ms on the same curve and a
view-transition style wipe (500ms) carries the whole stage from old scheme
to new. Right-of-centre: "Sound:" followed by an on/off state word;
toggling it enables or disables subtle interface sound. Sound must be off
by default and only start after this explicit user gesture. Neither
control has a filled background; they are quiet text with generous hit
areas, roughly 40px tall.

Film grain: a canvas overlay animates a noise pattern in discrete steps,
340ms per cycle, linear, repeating infinitely, with keyframe steps at
every 10% of the cycle. Opacity is very low. It pauses under
`prefers-reduced-motion`.

## §7 Mobile navigation

At small widths the stage remains one viewport tall. The header links move
to a bottom navigation bar with large touch targets: a "Work" toggle, a
grid of small square buttons, and an invert button. Opening the menu
reveals navigation lines (for example "Work", "About", "Playground",
"Real Life") that indent with a 500ms padding transition delayed 550ms,
while small dot markers in the square grid animate their transform over
460ms on an in-out curve with staggered delays (0, 45, 90 and 135ms
observed). The squares container fades over 200ms ease. Panels stack
vertically; the introduction compresses, the work list takes the remaining
height and scrolls internally. Display type follows the same fluid clamps,
so the name still dominates the first screen.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet
values, then script literals. "Not recorded" means the motion exists or is
implied but no trustworthy duration was captured; do not invent one.

| # | Element / trigger | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---|---|---|---|---|---|
| 1 | Headline and panel characters on entry | Rise from masked line, transform | 620ms | 0–200ms in 50ms steps | cubic-bezier(0.16, 1, 0.3, 1) | Rendered, both viewports |
| 2 | Work panel slots on entry | Rise, transform | 620ms | 0ms and 200ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered, desktop |
| 3 | Orbit clock characters on entry | Rise, transform | 620ms | 0–300ms in 50ms steps | cubic-bezier(0.16, 1, 0.3, 1) | Rendered, both viewports |
| 4 | Film grain canvas, ambient loop | Noise shift, steps at each 10% | 340ms, infinite | 0ms | linear with steps(1) keyframes | Rendered + stylesheet |
| 5 | Custom cursor dot following pointer | Transform lag/settle | 300ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered, desktop |
| 6 | Header nav arrows on hover/state | Transform slide | 420ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered, desktop |
| 7 | Header and project links on hover | Colour change | 200ms | 0ms | ease | Rendered + stylesheet |
| 8 | Invert colour: stage wipe | View-transition old/new crossfade | 500ms | 0ms | linear (per-keyframe easing in stylesheet) | Rendered, desktop |
| 9 | Invert colour: panel background | Background-colour cross-fade | 620ms | 0ms | cubic-bezier(0.65, 0, 0.35, 1) | Rendered, desktop |
| 10 | Invert control lever glyph | Transform swing | 700ms | 0ms | cubic-bezier(0.65, 0, 0.35, 1) | Rendered, desktop |
| 11 | Project media placeholders on entry | Transform settle + opacity | 1400ms transform, 900ms opacity | not recorded | cubic-bezier(0.22, 1, 0.36, 1) / ease | Stylesheet |
| 12 | Panel/page overlap transition | Old and new panels overlap-slide | 1400ms | 0ms | cubic-bezier(0.4, 0.3, 0, 1) | Stylesheet |
| 13 | Mobile nav dot markers on open | Transform | 460ms | 0, 45, 90, 135ms | cubic-bezier(0.65, 0, 0.35, 1) | Rendered, mobile |
| 14 | Mobile nav line indent on open | Padding-left | 500ms | 550ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered, mobile |
| 15 | Mobile nav line marker | Transform | 350ms | 650ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered, mobile |
| 16 | Mobile nav squares container | Opacity | 200ms | 0ms | ease | Rendered, mobile |
| 17 | Mobile icon path morph | Transform | 600ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered, mobile |
| 18 | Small UI fades (labels, overlays) | Opacity, sometimes with visibility | 200–360ms | 0–140ms | ease / cubic-bezier(0.22, 1, 0.36, 1) | Stylesheet |
| 19 | Cursor label show/hide | Opacity/scale | not recorded | not recorded | not recorded | Implied only |
| 20 | Orbit clock minute update | Text change | not recorded | — | — | Implied only |
| 21 | Sound toggle state change | Label swap | not recorded | — | — | Implied only |
| 22 | Project hover media zoom | Transform | not recorded | — | — | Implied only |

Ambient decorative loops also exist in the stylesheet for small mascot-like
elements (float 5600ms, bob 2800ms, seek 4600ms, wink 3400ms, ping 1800ms,
type 1100ms, wave 1200ms, ripple 2200ms, breathe 3200ms, all ease-in-out
or similar, infinite). They belong to secondary pages and are optional on
the homepage; if used, keep them tiny and disable under reduced motion.

Script-side animation literals cluster around 200–700ms with occasional
900–1800ms hero moves, consistent with the table; no additional distinct
timing needs to be implemented beyond the rows above.

## Responsive

Breakpoints measured in the stylesheet: max-width 1200px (minor), 900px
(main tablet shift, many rules), 600px (phone), plus a 601–900px band and
min-width 901px rules. Behaviour to implement:

- Above 900px: two-panel stage, header row on top, bottom controls,
  custom cursor, orbit clock overlapping the panel seam.
- 601–900px: panels narrow, display type follows the fluid clamps, panel
  padding reduces toward 24px; the work list remains internally
  scrollable.
- At or below 600px: stacked panels, bottom mobile navigation with square
  buttons and dot markers, no custom cursor, headline still at display
  scale via the clamp minimums, touch targets at least 40px.
- The stage is exactly one viewport tall at every size; internal panel
  scrolling absorbs overflow. Test at 1440×900 and 390×844 at minimum —
  both were captured and both show the fixed-stage behaviour with the
  same character-reveal system.
- `prefers-reduced-motion` rules are extensive in the source (many
  components); mirror that: grain off, cascades instant, inversion instant
  or a short fade, cursor dot rigid or hidden.

Honest limits: exact panel column proportions, orbit clock diameter, and
cursor label styling were not measured; choose proportions that keep the
introduction narrower than the work panel on desktop. Secondary pages
(About, Playground, project detail) are out of scope for this homepage
build beyond their nav labels.

## What does not exist

- No page-level scrolling, hero video, or full-bleed photographic hero.
- No cookie/consent banner, newsletter form, chat widget, or popup.
- No pricing, testimonials carousel, client logo wall, or blog index on
  the homepage.
- No hamburger menu on desktop; navigation is three visible words.
- No gradients as decoration (a subtle liquid/gradient word treatment may
  exist on secondary pages; keep the homepage flat).
- No drop shadows beyond hairline strokes and the frame itself.
- No autoplay sound; sound starts only from the explicit toggle.
- No real brand names, real project screenshots, or real contact details.

## Build

Deliver one self-contained page (HTML with embedded CSS and JS is fine, or
a small component structure if the stack demands it). Structure:

1. Frame wrapper (8px padding, frame-black ground) containing header,
   stage grid (introduction panel + work panel), orbit clock overlay,
   bottom controls, grain canvas, cursor elements.
2. Character-splitting helper that wraps headline characters in masked
   spans and applies the 620ms rise with 50ms stagger steps on load.
3. Work list rendered from a data array of the seven fictional projects;
   placeholder boxes labelled with the intended media.
4. Inversion toggle that flips scheme variables, runs the 500ms wipe and
   620ms background cross-fade, swings the lever over 700ms, and updates
   the browser chrome colour.
5. Sound toggle, off by default, label reflecting state; actual audio is
   optional and must be subtle interface ticks only.
6. Orbit clock reading local time, characters on a circle, centre readout
   updating each minute.
7. Custom cursor with 300ms transform lag, expanding with a label over
   links, buttons and project rows; disabled on touch and reduced motion.
8. Mobile bottom navigation at ≤600px with the dot-marker and line-indent
   animations from the motion table.
9. Film grain canvas at low opacity, 340ms stepped loop, pointer-events
   none, paused when the tab is hidden or reduced motion is preferred.

Keep the code dependency-light: no animation library is required, since
every timing above is expressible with CSS transitions/animations and a
small amount of JS for splitting, clock, cursor and toggles.

## Verify

- Load at 1440×900: stage fills the viewport exactly, no page scrollbar,
  header shows Work / About / Playground plus the `.example` email,
  headline characters cascade in 620ms rises with visible 50ms stagger,
  seven projects listed with meta lines, orbit clock visible at the seam,
  grain subtly moving, bottom controls read "Invert color" and "Sound:".
- Click "Invert color": whole stage wipes over about 500ms, panel
  backgrounds cross-fade over 620ms, lever swings over 700ms, text remains
  legible in both schemes, orange shifts to the softer inverted value.
- Hover header links: arrows slide over 420ms, colour eases over 200ms.
  Move the pointer: cursor dot trails with a 300ms settle and expands over
  interactive elements.
- Load at 390×844: stacked panels, bottom navigation present, opening it
  animates dot markers (460ms, staggered) and indents lines (500ms after
  550ms delay), no custom cursor, no horizontal overflow.
- Enable reduced motion: grain stops, characters appear in final position,
  inversion is instant or near-instant, nothing loops.
- Keyboard only: tab order reaches nav, email, each project, and both
  bottom controls with visible focus; Enter/Space toggles work.
- Search the delivered files: no real brand or person names, no
  placeholder domains outside `.example`, no external image URLs, no consent banner markup.
