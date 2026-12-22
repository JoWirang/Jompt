---
title: Kinetic Fable Studio
sourceUrl: https://rxkstudio.com/
siteType: Agency & Studio
author: tole
tags: studio, portfolio, kinetic-type, awards, minimal
---
# Kinetic Fable Studio

## Role
You are a senior front-end developer and interaction designer rebuilding a single-page digital-studio portfolio as a faithful layout and motion study. All names, project titles, client names, counts, locations, and copy in this specification are fictional placeholders. Build the experience described here, not a copy of any real brand, person, project, or text.

## Goal
Create one long, typography-led homepage for a fictional independent digital studio. The page should feel like a poster that keeps unfolding: a fixed-feeling top bar, an enormous stacked-word hero, a kinetic strip of playful project phrases, five large selected-work entries that can open detail overlays, a short experience statement, and a footer with a giant greeting and social links. The visitor should understand within seconds that this is a design studio, then be pulled downward by scale, repetition, and movement rather than by dense explanation.

## Rules
- Use only fictional copy from this prompt. Do not introduce real studio names, real designer names, real client names, real project names, or real award-body names.
- Every link must point to a placeholder address on the `.example` domain, for example `https://kinetic-fable.example/work`. Do not link to any real external site.
- Media must be neutral placeholder boxes with a short label such as `Project still 01` or `Looping project film`. Do not hotlink images or video, and do not invent photographic content.
- Do not build a cookie banner, consent bar, newsletter modal, chat widget, pricing table, contact form, blog index, or account system. None of those belong on this page.
- Keep the palette to the measured colours listed in §1. Do not add accent colours, gradients, drop shadows, or rounded-card styling to compensate for placeholder media.
- Motion timings must come only from the §8A Motion Table. Where the table says `not recorded`, either keep the change instant or describe it without inventing a millisecond value.
- Respect `prefers-reduced-motion`: stop looping label rolls and hover-only reveals, and make every overlay reachable and closable by keyboard.
- The page must remain fully readable with JavaScript disabled except for overlays and hover film swaps, which should degrade to the still placeholder and a normal placeholder link.

# Replica Specification

## §1 Palette and type
### Palette
Use exactly these measured colours and no others:
- Ink: `#171717` — primary text, rules, and the darkest ground.
- Paper: `#f4f3ed` — the warm off-white page ground and light text on ink.
- Mint wash: `#d4eae0` — the pale green alternate ground used when the page theme flips between sections.
- Soft charcoal: `#2d2d2d` — a secondary dark ground, slightly lifted from the ink.
- Pure black: `#000` — reserved for the deepest media placeholder areas and overlay scrims at reduced opacity.

The design is essentially two-tone with a theme flip. Large areas are either paper with ink type, mint wash with ink type, or charcoal/ink with paper type. Colour change is a whole-field event, never a small decorative accent: when a section changes theme, its entire background changes and the type inverts with it. Do not use colour for buttons, badges, underlines, or icons; hierarchy comes from size, weight, and inversion alone.

### Type character
Use a clean grotesque sans-serif in the character of a neutral neo-grotesque: even stroke, tight apertures, no visible personality in individual letterforms, personality supplied entirely by scale and stacking. Do not name or load a specific commercial font; a system grotesque stack is acceptable. Two weights only: bold (700) for display lines and medium (500) for running text and labels.

Display type is uppercase, centred, and set with a very tight line-height of 0.8, so stacked lines nearly touch and read as a solid block. The main hero scale is fluid, roughly `clamp(10px, 8.33vw, 160px)`; secondary display lines are roughly `clamp(25px, 5.83vw, 300px)` at the same 0.8 line-height. A few oversized kinetic words reach about `24vh`. Running text and header labels are medium weight at roughly `clamp(16px, 1.52vw, 300px)` with normal line-height. Letter-spacing stays at the font default; the tightness comes from line-height and scale, not tracking.

### Grid and shape
Lay the page out on a 12-column grid with a 20px gutter and 20px side margins on small screens, switching to a fluid gutter and margin of about 1.4vw on larger screens. Corners are square: no border-radius was measured anywhere, so media boxes, overlays, and buttons all keep sharp 90-degree corners. Borders, where present, are hairlines in the current ink/paper colour. There are no shadows and no elevation system; layers are separated only by inversion and overlap.

## §2 Header bar
A slim bar sits at the top of the page, aligned to the grid padding. On the left, the fictional studio wordmark `Kinetic Fable©` in medium running text. Near it, a small location/time label such as `GMT+1` may sit as a quiet secondary item; keep it textual, never a live clock widget with blinking separators. The bar carries no navigation menu, no hamburger, and no call-to-action button: this is a one-page poster, and the header is a signature, not a nav system. The header text inverts with the section theme beneath it. Background and fill colour changes on theme flip are slow whole-field fades (see §8A), so the header should cross-fade rather than snap.

## §3 Hero — stacked-word statement
The first screen is dominated by a centred, uppercase, bold statement built from stacked lines, each line holding one or two very large words. Fictional copy, set exactly in this stacked rhythm:

```
KINETIC FABLE
IS THE DIGITAL
STUDIO OF A
FICTIONAL
DESIGNER
```

Each word is built from two stacked copies of itself (an upper copy and an under copy) inside an overflow-hidden line mask, so words can roll vertically within their line. This doubled-word construction is the signature device of the page: it recurs in the kinetic strip, project titles, and footer links. At rest only one copy is visible; on hover or during the intro sequence the pair translates upward by one line height, swapping which copy shows. The roll uses the measured button-label animation in §8A (550ms with a springy overshoot easing) where it is triggered by a control; for the hero intro itself the duration is not recorded, so do not invent one — either reveal the lines instantly on load or reuse the same roll without claiming a separate timing.

Below the stacked statement, one short centred paragraph in medium running text, fictional copy: `Constantly striving to make exceptional experiences and tell your story in a meaningful way.` Keep it to two lines at desktop width. Under it, a `Scroll` control: a text button whose label is doubled (`Scroll` over `Scroll`) inside a mask, rolling upward on hover with the 550ms animation, and smooth-scrolling to the kinetic strip when activated. The scroll behaviour's own duration is not recorded.

## §4 Disciplines, collaborators, and award counts
Immediately after the hero statement, still in the opening theme, three quiet text groups appear in running text, arranged across the grid rather than as cards:

1. Disciplines list, one per line or as a flowing run: `Art Direction`, `Web Design`, `UX/UI Design`, `Branding`, `Motion Design`, `Web Development`.
2. A collaborators line naming fictional partner types rather than real firms, for example: `Northlight Media`, `Paperplane Agency`, `Immersive Field`, `Basic Form`, `Studio Index`, `Thoughtlab`, `Friday Society`, ending with `And more...`. All of these are invented; keep them invented.
3. Award counts as large numerals with small labels, fictionalised: `4 Fable Awards`, `7 Site Honours`, `2 Design Citations`, `8 Gallery Picks`. Set the numerals noticeably larger than the labels, but far smaller than the hero display type.

These groups have no boxes, icons, logos, or dividers beyond whitespace and grid alignment. They read as the fine print of a poster. No hover effect is recorded for them; keep them static.

## §5 Kinetic strip — playful phrases
The next section is a kinetic typographic strip: a sequence of very large uppercase phrases, each phrase a button-like row that fills the width, with words again built from doubled copies in line masks. Fictional phrases, in order:

- `Have a break`
- `Hire us`
- `Name your layers`
- `Good morning ^^`
- `How to make a mill`

Each phrase is set at display scale (the oversized rows reach roughly 24vh) and centred. Hovering a phrase rolls its words upward within their masks, swapping the doubled copies; the roll is the same 550ms overshoot animation recorded for button labels. Phrases may alternate theme (paper, mint wash, charcoal) so the strip reads as stacked colour bands. These rows are playful dead ends: activating one may do nothing, or may open the selected-work section below, but it must not navigate to a real site. If a destination is needed, use a `.example` placeholder. Do not add explanatory subtext under the phrases; their abruptness is the joke and the design.

## §6 Selected work — five entries and detail overlays
### The list
A `Selected Work` heading in display type introduces five numbered entries. Each entry shows a two-digit index (`01`–`05`), a fictional project title in large type, and a large media area. Fictional entries:

1. `01 — Lowlight Land`
2. `02 — Paper Museum`
3. `03 — The Organist`
4. `04 — Friday Society`
5. `05 — Meadow Sound`

Each media area is a layered placeholder composition: a background still box, a foreground still box, a greyscale still box, and a muted looping film box, stacked so that hovering the entry cross-fades between layers. In the build, represent these as four labelled placeholder boxes (`Project still`, `Project film`, `Greyscale still`, `Background still`) with the film box on top at rest or revealed on hover. The greyscale layer's filter transition is measured at 400ms ease (see §8A); the opacity cross-fade between still and film is also 400ms. On touch devices, where hover does not exist, show the film box statically and rely on tap to open the overlay.

### The detail overlay
Activating an entry opens a full-screen detail overlay for that project. The overlay contains, in order: the studio wordmark, a `Close` control (doubled label, rolling on hover), the project title at display scale, an `Info` label with one or two sentences of fictional description, a `Role` list (for example `Concept`, `Art Direction`, `Design`, `Motion`), an `Awards` line (fictional honours or `N/A`), a `Dev` credit line with an invented name or `Executive Agency`, a `Visit` placeholder link to a `.example` address (omitted for the first entry, which instead shows `Soon`), and a `Next` control that advances to the following project's overlay. The overlay theme inverts against the list behind it. Opening and closing transitions are not recorded; do not invent durations — use an instant swap or the measured 400ms opacity fade, labelled as such. `Close` must return focus to the entry that opened the overlay, `Next` must cycle through all five projects and wrap from the fifth back to the first, and the Escape key must close the overlay.

Write fictional info copy for each project, two sentences maximum, in a flat descriptive tone. Example for the first entry: `Lowlight Land is an experience for a small online community. Four hundred members will be lifted into a shared virtual place.` Invent equivalent copy for the other four; never reuse real project descriptions.

## §7 Experience statement and footer
After the work list, a centred statement at secondary display scale, fictionalised: `Over 15 years of experience in the design industry, crafting websites and design work for clients of all sizes.` The statement is built from doubled lines like the hero, so it can roll as it enters the viewport; the entry trigger and duration are not recorded, so keep it static or roll it with the measured 550ms label animation without claiming a scroll-triggered timing.

The footer opens with a small `Say hello` label and a fictional location line such as `Northfield (near the river)`. Then a row of social links — `Twitter`, `Instagram`, `LinkedIn`, `Savee`, `Email` — each a doubled-label roll on hover (550ms) and each pointing to a `.example` placeholder, with `Email` as a `mailto:hello@kinetic-fable.example` link. The footer closes with a credit line, `Coded by` plus an invented name, also doubled for the roll effect. The footer ground is the inverse theme of the statement section above it, and the theme change cross-fades slowly (1000ms background transition, see §8A).

## §8A Motion Table
Evidence order used here: rendered capture first, then measured stylesheet values, then script literals, then impression. In the rendered desktop capture, 18 genuine animation starts were observed: 10 runs of the button-label roll and 8 runs of the greyscale filter transition. The mobile capture recorded 0 animation starts, so no mobile-specific motion is claimed. No script-literal durations or easings were found. Anything not listed with a measured value is `not recorded` and must not be given an invented millisecond figure.

| # | Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| 1 | Doubled button/link label (`Scroll`, `Close`, social links, kinetic phrases) on hover or activation | Inner label pair translates upward by 100% of one line height inside an overflow-hidden mask, swapping the visible copy | 550ms | cubic-bezier(0.16, 0.03, 0.08, 1.55) | Rendered capture: 10 starts; stylesheet keyframes translate from 0 to translateY(100%), infinite iteration count in stylesheet, observed as single runs per trigger |
| 2 | Project media greyscale layer on hover | Filter transition on the greyscale still (colour to greyscale or reverse) | 400ms | ease | Rendered capture: 8 starts; stylesheet `transition: filter .4s` |
| 3 | Project media still/film layers on hover | Opacity cross-fade between stacked still and film boxes | 400ms | not recorded (stylesheet gives duration only) | Stylesheet `transition: opacity .4s`; not separately isolated in capture |
| 4 | Whole-section theme flip (background) | Background colour cross-fade between paper, mint wash, and charcoal grounds | 1000ms | not recorded | Stylesheet `transition: background 1s` (two rules) |
| 5 | Header/icon fill on theme flip | Fill colour cross-fade | 1000ms | not recorded | Stylesheet `transition: fill 1s` |
| 6 | Hero stacked-word intro reveal | Lines reveal within their masks on load | not recorded | not recorded | Not isolated in capture |
| 7 | Overlay open / close / next | Full-screen detail overlay swaps | not recorded | not recorded | Not isolated in capture |
| 8 | Scroll control smooth-scroll | Page scrolls to kinetic strip | not recorded | not recorded | Control observed; scroll timing not measured |
| 9 | Experience statement entry roll | Doubled lines roll on entering viewport | not recorded | not recorded | Not isolated in capture |

Notes for the builder: the 550ms label roll has a springy overshoot easing whose final control point exceeds 1, so the label slightly overshoots before settling; preserve that character and do not replace it with a plain ease-out. The 400ms media transitions are plain and unhurried. The 1000ms theme fades are deliberately slow, so scrolling between sections feels like the room lighting changing. Do not add parallax, marquee auto-scroll, cursor followers, page-transition wipes, or loading spinners; none were recorded.

## Responsive
Measured breakpoints in the homepage stylesheet: `max-width: 500px`, `max-width: 900px`, `max-width: 1024px`, `min-width: 1025px`, `max-width: 1280px`, and `min-width: 1440px`, plus a `pointer: fine` query that gates hover-dependent behaviour. Fluid type does most of the responsive work: display lines scale with viewport width via the clamp values in §1, and the grid gutter/margin switch from fixed 20px to about 1.4vw.

At desktop width (around 1440×900) the page is a long scroll of roughly four viewport heights: hero, kinetic strip, work list, statement, footer. At mobile width (around 390×844) the same sections stack in the same order at roughly three viewport heights; display words still fill the width because they are viewport-scaled, media boxes become full-width, and the disciplines/collaborators/counts groups stack vertically instead of sitting across the grid.

Honest limits: the mobile capture recorded no animation starts, so hover rolls and media cross-fades are desktop, fine-pointer behaviours only; on touch, labels show their first copy and media shows the film box statically. Exact intermediate layouts between 500px and 1280px were not individually verified beyond the breakpoint list above, so interpolate sensibly: keep the 12-column grid, stack the three fine-print groups below 900px, and never let a display word overflow its mask. The header never collapses into a hamburger at any width, because there is no navigation to collapse.

## What does not exist
- No navigation menu, hamburger, or sitemap footer.
- No cookie or consent banner of any kind.
- No contact form, newsletter signup, or booking widget; contact is a single email placeholder link.
- No pricing, services detail pages, case-study pages, or blog; project detail lives only in the overlay.
- No client logo wall; collaborators are named in plain text only.
- No testimonials, team grid, office photography, or map.
- No search, filters, sorting, or pagination on the work list; five entries, fixed order.
- No dark-mode toggle; theme flips are authored per section, not user-controlled.
- No loading screen, preloader percentage, or intro gate; the hero is the first thing shown.
- No rounded corners, shadows, gradients, or accent colours anywhere.

## Build
Build a single static page (one HTML file with embedded or linked CSS and a small script) implementing, in order: header bar, hero stacked statement with doubled-word masks, intro paragraph and `Scroll` control, disciplines/collaborators/award-count fine print, kinetic phrase strip, `Selected Work` list of five entries with layered placeholder media, five detail overlays with Close/Next/Visit controls, experience statement, and footer with doubled-label social links. Use semantic landmarks (`header`, `main`, `section`, `footer`), real `button` elements for rolls and overlay controls, and `aria-expanded`/`aria-controls` wiring for overlays. Placeholder media boxes must carry visible labels and `role="img"` with an accessible name. All links use `.example` addresses. Keep the stylesheet to the five measured colours, square corners, the 12-column grid, fluid clamp type, and the §8A timings exactly as tabled.

## Verify
- Palette audit: search the built files for hex colours; only the five measured values from §1 may appear.
- Copy audit: search for any real studio, person, client, project, or award-body name; none may appear. Every external link must be on a `.example` domain or a `mailto:` to one.
- Motion audit: hover the `Scroll` control, a kinetic phrase, and a footer link; each label rolls upward in about 550ms with a slight overshoot. Hover a project entry; the greyscale layer transitions in about 400ms. Scroll between themed sections; backgrounds cross-fade over about 1000ms. No other timed animation should exist.
- Overlay audit: open each of the five overlays, advance with `Next` through all five and back to the first, close with the `Close` control and with Escape, and confirm focus returns to the opening entry.
- Responsive audit: check roughly 1440×900 and 390×844; no horizontal scrolling, no display word clipped by the viewport edge, fine-print groups stacked on mobile, header still a plain signature bar.
- Reduced-motion audit: with `prefers-reduced-motion` enabled, label rolls and cross-fades are disabled and all content and overlays remain usable.
- Absence audit: confirm there is no cookie banner, nav menu, form, logo wall, rounded corner, shadow, or gradient anywhere on the page.
