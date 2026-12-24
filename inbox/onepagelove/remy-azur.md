---
title: Remy Azur — Brand and Website Designer
sourceUrl: https://www.guillaume.works/
siteType: Portfolio
author: tole
tags: one-page, portfolio, blue, typography, glass-pills
---

# Remy Azur — Brand and Website Designer

## Role

You are a senior front-end designer-engineer rebuilding a single-screen
personal portfolio page for a fictional brand and website designer. The page
is a poster, not a brochure: one saturated colour field, one short statement
of practice at the top, one enormous name anchored to the bottom, and one row
of frosted-glass pill links underneath it. Everything else — navigation,
project grids, footers, forms — is deliberately absent. Your job is to
reproduce that restraint exactly: the composition, the type scale, the
letter-by-letter entrance, the glass pills with their black fill sweep, the
custom cursor dot, and the living animated background behind it all, using
only the fictional copy and measured values in this specification.

## Goal

Produce one self-contained page that fills exactly one viewport on desktop
with no scrolling, reads in under five seconds, and sends the visitor
elsewhere through four pill links. The visitor should remember three things:
the blue, the size of the name, and the calm confidence of a designer who
needs nothing else on the page. The fictional subject is Remy Azur, a senior
brand designer, web designer and site-builder developer, and co-founder and
co-creative director of a fictional studio called Studio Lagon. All copy,
names and destinations below are fictional placeholders; the layout, palette,
type behaviour and motion timings are the measured substance of the replica.

## Rules

- One page, one screen. On desktop the document must not scroll; the whole
  composition lives inside a single viewport height.
- Fictional copy only. Use the exact fictional text given in this
  specification. Do not invent project names, client lists, testimonials,
  prices, dates or statistics, because the page has none.
- Links are placeholders. Pill destinations use `.example` addresses only,
  for example `https://typefaces.remy-azur.example/` and
  `mailto:hello@remy-azur.example`. Never use a real domain or a real
  person's address.
- No cookie banner, consent bar, newsletter popup, chat widget, preloader
  screen or age gate of any kind. The page opens directly on the blue field.
- No images of people, no project thumbnails, no logos other than the giant
  typographic name itself. The only visual media is the animated background
  scene, represented as a labelled placeholder layer (see §2).
- Colours come only from the measured palette in §1. Do not add accent
  colours, gradients between brand colours, or drop shadows on text.
- Type is specified by character, not by named commercial typefaces. Choose
  freely available equivalents matching the descriptions in §1.
- Motion timings come only from the Motion Table in §8A. Anything marked
  "not recorded" must be implemented without an invented duration claim —
  either omit it or use a plain, unobtrusive default and do not present the
  number as measured.
- Respect `prefers-reduced-motion`: with reduced motion requested, all text
  is visible immediately, the entrance does not play, the background scene
  does not load, and the custom cursor is removed.
- The page must remain fully legible and usable with JavaScript disabled:
  text visible, pills clickable, blue field present. JavaScript only adds
  the entrance, the width-fitting of the name, the background scene and the
  cursor dot.

# Replica Specification

## §1 Palette and type

### Palette (measured)

The page is built from three measured hex values plus translucent white
glass layers. Use no other colours.

| Role | Value | Where it appears |
| --- | --- | --- |
| Field blue | `#0172E0` | Full-page background; the single dominant colour |
| Paper white | `#FCFEFD` | All text, the cursor dot, focus outlines |
| Ink black | `#000000` | The fill that sweeps up inside a pill on hover/focus |
| Glass fill | white at 14% opacity | Pill background |
| Glass border | white at 32% opacity | 1px pill border |
| Glass highlight | white at 28% opacity | Inset top highlight inside each pill |

The blue is a bright, slightly cyan-leaning primary blue — closer to a
swimming-pool or signal blue than to navy. It covers the entire viewport
edge to edge with no margins, bands or sections of another colour. Text is
an almost-white with the faintest cool tint, never pure grey. Black appears
only transiently, as the hover fill inside the pills; at rest there is no
black anywhere on the page.

### Type character

Two type voices, both sans-serif, both used at a single weight each:

1. **Statement and pill voice** — a clean, neutral grotesque sans in a
   medium weight (around 500), with even stroke, modest apertures and no
   decorative terminals. It carries the opening statement and the pill
   labels. Letter-spacing is very slightly tight (about −0.01em) and line
   height is tight: 1.0 for the statement, about 1.05 for pill labels.
2. **Name voice** — a heavy, wide, extra-bold display sans (around 700 or
   heavier in feel), with tight letter-spacing (about −0.02em) and a line
   height of 0.9. It is used for exactly one word: the designer's first
   name, set enormous. Choose a display face whose letterforms stay open
   and friendly at huge sizes rather than condensed or high-contrast.

Fallback stacks end in a system sans. Text rendering is antialiased and
optimised for legibility. There is no italic, no uppercase tracking style,
no small print anywhere on the page; hierarchy is created purely by size:
statement, then name, then pills.

### Type scale (measured behaviour)

- Statement: fluid, from about 26px up to about 54px, scaling with viewport
  width (roughly 3.6vw), capped so the paragraph never exceeds about 1180px
  or 92% of the viewport width.
- Name: not a fixed size. It is fitted by script so the single word spans
  the full content width exactly, edge to edge, aligning with the outer
  edges of the pill row below it. A provisional size around 120px is only a
  pre-script placeholder.
- Pill labels: fluid, from about 20px up to about 47px (roughly 3.2vw) —
  unusually large for links, nearly as assertive as the statement.

## §2 Background scene layer

Behind everything sits a full-viewport animated 3D scene layer: fixed
position, covering the whole width and height of the screen, stacked above
the solid blue field but below all text. In the original behaviour one of
several prepared scenes is chosen at random on each load, so repeat visits
may show a different abstract composition over the same blue. The scene is
decorative only: it is hidden from assistive technology, never intercepts
pointer events meant for links, and contains no text, buttons or readable
imagery.

For the replica, implement this as a labelled placeholder layer: a
full-viewport canvas or scene container marked in code as
"animated background scene placeholder", filled with a slow, abstract,
blue-family motion treatment of your choosing (for example soft drifting
forms or a gentle gradient shimmer in tints of the field blue). Do not
imitate any specific artwork, character or object. The exact scene content,
its internal animation timings and its reaction to the pointer are
**not recorded**; keep the treatment subtle enough that white text over it
stays perfectly legible at all times. If the scene fails to load, or reduced
motion is requested, the page simply shows the flat field blue — that flat
state is a first-class version of the design, not an error state.

## §3 Overall layout

The screen is a vertical flex column, centred horizontally, text centred,
with fluid padding: roughly 18–34px at the top, 24px at the sides, and
24–48px at the bottom. The statement sits at the top. A large empty blue
expanse occupies the middle — this emptiness is the design, so do not fill
it. The name and the pill row form a bottom group pushed to the foot of the
viewport by automatic top margin, separated from each other by a fluid gap
of roughly 14–34px. The bottom group spans the full content width.

There is no header bar, no logo in a corner, no menu button, no footer.
The first thing on the page is the statement; the last thing is the pill
row. On desktop the body hides overflow so no scrollbar appears and the
composition cannot scroll. The measured desktop page height equals the
viewport height exactly (900px at a 1440×900 viewport), confirming the
single-screen intent.

## §4 Opening statement

At the top, centred, one paragraph in the statement voice:

> I'm a senior brand designer, web designer and site-builder developer.
> Co-founder & Co-creative Director at Studio Lagon

The paragraph wraps to roughly three lines at desktop widths, near the full
content width, with tight line height so the lines stack like a block of
poster type. The studio name at the end is an inline link. The link is not
coloured differently; it is distinguished by an underline with a small
offset (about 0.06em) and a thickness of about 0.06em, so it reads as part
of the sentence first and a link second. On hover or keyboard focus the
whole link fades to 65% opacity (see §8A). On focus it also gains a 2px
paper-white outline offset by 3px. Its destination is a placeholder:
`https://studio-lagon.example/`, opening in a new tab with safe rel
attributes.

Every word of the statement is split into individual letter spans by script
for the entrance animation (§8A). Words must never break across lines
mid-word because of the splitting: each word is wrapped so it stays intact,
with letters as inline blocks inside it, and a small bottom padding
(about 0.15em) on each word wrapper so descenders are not clipped while
letters rise through the word's overflow mask.

## §5 The name

Directly above the pill row, one heading containing a single word:

> Remy

Set in the heavy display voice, centred, non-selectable, with line height
0.9 and tight letter-spacing. Its size is computed by script: measure the
word at a reference size, then scale the font size so the word's width
exactly equals the content-box width of the bottom group. Recompute on
window resize (throttled through an animation frame), once webfonts have
finished loading, and once more on full page load, so the fit is correct
after font swap. The result is a name that touches both side margins —
flush with the left edge of the first pill and the right edge of the last
pill — at every viewport width. The name is also letter-split, and its
letters rise in during the entrance (§8A). It is the page's only heading
and its visual anchor; nothing competes with it.

## §6 Pill link row

Below the name, a navigation landmark labelled for assistive technology
("Elsewhere") containing an unordered list of four pill links, distributed
edge to edge across the full content width with space between them and a
fluid gap of roughly 10–20px. The pills stretch to a shared height. Labels,
in order, with fictional destinations:

1. **Typefaces (Atelier)** — `https://typefaces.remy-azur.example/`
2. **Portfolio** — `https://portfolio.remy-azur.example/`
3. **Social** — `https://social.remy-azur.example/`
4. **Email** — `mailto:hello@remy-azur.example`

The first three open in a new tab with safe rel attributes; the email pill
is a plain mail link. Each pill is a fully rounded capsule (border radius
999px) with fluid padding — roughly 12–18px vertical and 22–34px horizontal
— a 1px translucent white border, a translucent white glass fill, a
backdrop blur of about 20px with slightly boosted saturation (about 1.25),
and a soft inset highlight along its top inner edge. The label sits above
the fill layer, in the statement voice at the large fluid size from §1,
centred.

Hover and keyboard focus trigger the signature interaction: a solid black
layer, initially translated just below the pill's clipped interior, sweeps
up to cover the whole pill while the label stays paper-white on top of it.
The pill clips its contents, so the black fill appears to flood upward
inside the glass capsule. Focus additionally shows the 2px paper-white
outline offset by 3px. The sweep timing is in §8A. Note the resting pill is
glass over blue (or over the animated scene), so the backdrop blur must
remain visible at rest; do not give the pill row an opaque background or an
ancestor opacity that would break the backdrop filter.

## §7 Custom cursor

On devices with a fine pointer and motion allowed, the operating-system
cursor is hidden over the page and its links, and replaced by a small
paper-white dot, 12px in diameter, fully round, centred on the pointer
position, stacked above everything, ignoring pointer events itself. The dot
follows the mouse directly, updating its transform on animation frames, and
fades in when the mouse first moves and out when the pointer leaves the
document. It does not grow, stretch, trail, or change shape over links —
it is a plain dot at all times. On touch devices, and under reduced
motion, there is no custom cursor and the native cursor behaviour is
untouched. The fade timing is in §8A; the exact pointer-tracking latency is
not recorded and should simply feel immediate.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals. The entrance timelines are script-driven (letter
spans animated by a timeline library) and were not observed as rendered
animation events in capture; their values below are measured script
literals. Hover transitions were observed in rendered capture on both
desktop and mobile viewports and match the stylesheet values exactly.

| # | Trigger | Element | Effect | Duration | Delay / stagger | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Page load | Statement letters | Rise from 300px below into place, fading in from the hidden start state | 2000ms | 800ms base + 30ms per letter index | easeOutExpo (script easing name) | Script literal |
| 2 | Page load | Name letters | Rise from 300px below into place | 2000ms | 1200ms base + 30ms per letter index | easeOutExpo (script easing name) | Script literal |
| 3 | Page load | Pill list | Whole list rises from 200px below into place | 3000ms | 1200ms base + 30ms per item index | easeOutExpo (script easing name) | Script literal |
| 4 | Hover / focus | Pill black fill layer | Translates from 101% below the pill interior to covering it | 400ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture + stylesheet |
| 5 | Hover / focus | Inline studio link | Opacity fades to 0.65 (and back on leave/blur) | 350ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture + stylesheet |
| 6 | Hover / focus | Pill label colour | Colour transition declared alongside the fill sweep | 350ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | Stylesheet |
| 7 | First mouse move / pointer leaves | Cursor dot | Opacity fades in / out | 250ms | 0ms | ease | Rendered capture + stylesheet |

Notes on the entrance: before the timelines play, and only when motion is
allowed, statement letters start invisible and the pill list starts offset
200px downward; the name letters rise through their word mask. The three
timelines play concurrently on load with the staggered bases above, so the
statement begins first, then the name and pills follow, and the whole
sequence settles within roughly five seconds. Under reduced motion none of
this hidden start state is applied and everything is simply present.

Explicitly **not recorded**: the background scene's internal motion and any
pointer reaction; cursor tracking latency; any scroll behaviour (there is
no scroll on desktop); page-exit or link-click transitions; loading
progress indication (there is none). Do not invent durations for these.

## Responsive

One measured breakpoint at 480px and below:

- The body allows vertical scrolling again, giving the composition a little
  breathing room on short screens instead of clipping.
- Side padding tightens from 24px to 16px.
- The statement becomes full width with a fluid size of roughly 22–30px
  (about 6vw).
- The pill row centres its pills instead of spreading them edge to edge,
  with a 10px gap, so the four pills wrap into two rows of two.
- Pill padding becomes a fixed 12px by 18px and pill labels a fixed 20px.
- A long first label may wrap to two lines inside its pill rather than
  forcing the pill wider than the screen.

The name continues to fit the full content width by script at every size,
so on a phone it remains a full-bleed word above the wrapped pills. The
measured mobile capture (390×844) confirmed a page height equal to the
viewport, the statement link near the top, and the four pills arranged as
two rows near the bottom. Between 481px and desktop widths there are no
additional breakpoints; the fluid type and spacing carry the layout. The
custom cursor never appears on touch devices. Hover-only effects (pill
fill sweep, link fade) also respond to keyboard focus, so touch and
keyboard users still get a clear state change on activation focus.

## What does not exist

- No navigation menu, header, footer, sidebar or breadcrumb.
- No project gallery, case-study list, images, video or showreel.
- No about section, biography, services list, client logos or awards.
- No contact form, newsletter signup, booking widget or chat.
- No cookie banner, consent controls, popup or modal of any kind.
- No preloader, percentage counter or intro gate that must be clicked.
- No dark mode toggle, language switcher or theme control.
- No social icons — the pill labels are words only.
- No scroll indicator, back-to-top button or page sections below the fold.
- No secondary pages in scope: every pill leaves the page.

If a builder is tempted to add any of these, the correct move is to leave
the blue empty instead.

## Build

Build a single static page: one HTML document, one stylesheet, one small
script. Structure it as: background scene placeholder layer, cursor dot
element, then a main landmark containing the statement paragraph, and a
bottom group containing the name heading and the pill navigation. Split
statement and name text into word wrappers containing letter spans in
script (preserving the inline link inside the statement, with its underline
applied per letter so it reveals with the entrance). Implement the entrance
with a timeline animation library or equivalent scripted animation matching
§8A rows 1–3; implement hovers and the cursor fade as stylesheet
transitions matching rows 4–7. Fit the name to the content width in script
as described in §5. Load the background scene placeholder only when motion
is allowed, choosing among a few prepared variants at random per load if
you provide more than one. Gate the cursor behind fine-pointer and
motion-allowed checks. Keep the whole page dependency-light: no framework,
no build step required, no external requests beyond fonts and the scene
placeholder.

Accessibility requirements: the statement link and pills are real anchors
with visible focus outlines; the navigation has an accessible label; the
background layer and cursor are hidden from assistive technology; text
contrast is paper-white on the field blue; reduced-motion users get a
static, complete page.

## Verify

- Desktop at 1440×900: no scrollbar; statement at top in about three lines;
  name flush with both side margins and with the pill row edges; four pills
  in one row, edge to edge; page height equals viewport height.
- Reload several times: the entrance replays with statement letters first,
  then name letters, then the pill list rising; total settle within about
  five seconds; no flash of unstyled or misplaced text afterwards.
- Hover each pill: black fill floods upward inside the capsule in about
  400ms, label stays white; moving away reverses it. Tab through the page:
  studio link, then four pills, each with a visible outline and the same
  fill/fade states as hover.
- Hover the studio link: it fades to about two-thirds opacity in about
  350ms, underline intact.
- Move the mouse: only the 12px white dot is visible as cursor; it fades in
  on first move and out when leaving the window; it never changes shape.
- Mobile at 390×844: statement smaller and full width; name still
  full-bleed; pills wrap two-by-two, centred; no custom cursor; page fits
  the viewport height.
- Reduced motion emulated: everything visible immediately, no entrance, no
  scene, no cursor dot, pills still show the black fill on focus (or an
  instant state change), links fully usable.
- JavaScript disabled: blue field, statement, name and pills all present
  and clickable; nothing stuck invisible or offset.
- Palette audit: only `#0172E0`, `#FCFEFD`, `#000000` and translucent white
  glass values appear; no other hex colours anywhere.
- Link audit: every destination is a `.example` address or the fictional
  `.example` email; no real domains, no real names, no consent banner.
