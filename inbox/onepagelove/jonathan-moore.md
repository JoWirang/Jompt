---
title: Ellis Hart — Design Engineer Portfolio
sourceUrl: https://jonathanmoore.com
siteType: Portfolio
author: tole
tags: portfolio, dark, monospace, minimal, one-page
---

# Ellis Hart — Design Engineer Portfolio

## Role

You are a front-end developer building a faithful one-page personal portfolio for a fictional design engineer. Recreate the layout, rhythm, typography character, colour system, and motion behaviour described below. All names, companies, projects, dates, and copy in this specification are fictional placeholders; use them as written rather than substituting real brands or real people.

## Goal

Produce a single dark, narrow-column page that reads like a technical dossier: fixed monospace chrome bars at the top and bottom edges, a quiet statement of practice, a horizontally draggable strip of project artefacts, and a vertical list of career roles with status markers and expandable duration readouts. The page should feel precise, archival, and calm, with motion that is subtle and measured rather than theatrical.

## Rules

- One page only; no routing, no extra templates, no account or checkout flow.
- Dark theme is canonical. A hidden keyboard shortcut may toggle a light theme, but the page must load dark by default regardless of system preference.
- No cookie or consent banner, no newsletter popup, no marketing modal.
- Media are labelled placeholder boxes with captions; do not hotlink real photography.
- Contact links use `.example` addresses only, for example `hello@ellishart.example`.
- Respect reduced-motion preferences: reveals, blinking, pinging, and pointer-follow effects must settle instantly or stop.
- Keep the content column narrow and centred at every viewport width; never widen into a multi-column marketing grid.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Near-black warm background: `#0b0809`
- Paper white for the light theme background: `#f8f7f5`
- Primary text white: `#ffffff`, used at full strength for headings and statement copy, and at reduced opacity steps (roughly 80, 60, 40, 20, and 10 percent) for secondary text, labels, borders, and dotted rules.
- Burnt-orange accent: `#c84a2d`, reserved for the active-status marker and small emphasis.
- Muted sage accent: `#6b8e65`, used for selection highlight, focus outlines, divider end caps, and secondary emphasis.
- Slate-blue accent: `#5683d2`, used only for a draft or beta status marker.
- Clay-brown accent: `#a14b3a`, used only for an archived status marker.

Type is a two-voice system. Body and statement copy use a clean humanist sans-serif with tight letter-spacing (about -0.02em), regular weight, and generous line-height around 1.6. All chrome, labels, captions, dates, and metadata use a monospace face, mostly uppercase, small sizes between 10px and 12px, with letter-spacing near zero for labels and about 1px for strip captions. Statement text sits near 18px on small screens and 20px on wider screens. Role titles are modest sans headings, not display type; the visual weight comes from spacing and rules, not oversized headlines. The wordmark at the top of the column is a small inline vector logotype, roughly 24px tall on phones, drawn as simple letterforms with a chevron detail.

Layout tokens: content column maximum 640px, side padding 1.5rem, section gap 92px on desktop and 48px at or below 768px, role gap 64px on desktop and 28px on smaller screens, header margin 80px on desktop collapsing to 1rem at or below 480px. Corner radius is essentially square: 0 to 4px on frames, pill radius only for status dots. Borders are hairlines at low white opacity.

## §2 Fixed chrome bars and rails

Two fixed bars frame the viewport, one at the very top and one at the very bottom, each about 28px tall with 8px vertical and 10px horizontal padding, a near-opaque background matching the page colour at roughly 92 percent opacity, and monospace 10–12px uppercase text. The top bar carries, left to right: a small lead glyph, a dotted leader line, the person's name as the page's single top-level heading, a blinking block cursor after the name, a row of dot separators, a live clock readout in hours, minutes, and seconds, and a small end cap glyph. The bottom bar mirrors the construction with a lead glyph, a dashed leader, a small coordinates-style readout such as `41.2000° N 073.9000° W`, and an end cap. Thin vertical rails run down the left and right edges of the viewport. A soft gradient fade sits under the top bar and above the bottom bar so content dissolves into the background as it scrolls beneath the chrome; the bottom fade is about 110px tall on smaller screens. A very subtle film-grain overlay covers the whole page at low opacity and never intercepts pointer events.

The name in the top bar may marquee-shift horizontally on a slow loop when it overflows its slot, translating left, holding, and returning. The clock updates once per second. Neither bar contains navigation links; they are instrumentation, not a menu. The bottom-right corner carries one small monospace game button labelled `PLAY`; it is a playful extra, not part of the portfolio flow, and the page must remain fully usable if it is omitted or left inert.

## §3 Hero wordmark and ambient canvas

The content column opens with generous top padding (header margin plus about 36px). Behind the upper part of the column sits an ambient canvas layer with a vignette that fades its edges into the background; it is decorative, low-contrast, and must not reduce text legibility. In front of it, a small vector wordmark links back to the top of the page. There is no hero headline, no portrait photograph, no call-to-action button, and no scroll indicator beyond the chrome itself. The restraint is the point: the statement section follows directly.

## §4 Statement section (§ 00.a)

A section label row in monospace uppercase muted text shows a section index on the left, such as `§ 00.a`, and a short path-like label on the right, separated by space, with no rule line. Below it, the statement is three to four short paragraphs of 18–20px sans copy at 1.6 line-height. Fictional copy along these lines: the person is a design engineer and founder working where creativity, product, and technology meet; for over a decade the work has centred on online commerce; currently leading product design for agent-assisted shopping at a fictional payments company; previously leading design and engineering at a fictional beauty brand; builder of a premium storefront theme used by tens of thousands of merchants, custom apps, and a fraud-detection tool. A closing paragraph invites challenging or imaginative work and gives the fictional contact address inline. Inline company names inside the statement are subtle text links with an underline whose colour transitions on hover; they do not change colour dramatically.

Beneath the paragraphs, a contact nav row presents four bracketed monospace links in uppercase, for example `[ EMAIL ]`, `[ SOCIAL ]`, `[ CODE ]`, `[ PROFILE ]`, spaced evenly or left-aligned with gaps. Hovering a contact link shifts its background or text colour over about 200ms. All destinations are `.example` placeholders.

## §5 Artefacts strip (§ 01.a)

The second section, labelled `§ 01.a`, contains a horizontally draggable strip of eight project artefacts that bleeds beyond the 640px column to the full viewport width while keeping its first item aligned with the column edge. Each item is a tall frame, about 400px high on desktop, with width derived from its aspect ratio, a hairline border, and a faint translucent white fill. Inside each frame place a labelled placeholder box describing the fictional artefact, for example `Placeholder — storefront redesign still`. Under each frame, a caption row in 10px uppercase monospace shows a bracketed year such as `[ 2026 ]` in the faintest text step, followed by a project title that truncates with an ellipsis rather than wrapping. Fictional titles might include a beauty-brand refresh, an AI shopping assistant, a gallery store, a shade-matching tool, a redacted project, a customer brand sequence, and an interactive campaign sequence, spanning recent years back to the 2000s.

The strip uses a grab cursor, switching to grabbing while dragged, allows vertical page scrolling on touch devices while horizontal drags move the strip, and disables text selection during drag. Each frame is a real button for keyboard access, with a visible sage focus outline offset by 2px. Clicking a frame may open a simple lightbox-style enlargement; if implemented, keep it minimal, dismissible with Escape, and free of marketing content. Items reveal on load with a slight scale from 0.92 to 1 combined with a fade, transform origin at the bottom centre.

## §6 Roles list (§ 01.b)

The third section, labelled `§ 01.b`, lists five career roles as articles separated by large vertical gaps. Each role header is a positioning context for four small corner marks, one at each corner, drawn as tiny L-shaped ticks. On pointer entry the marks fade to about 40 percent opacity and drift a few pixels following the pointer position within the header, easing with a lerp factor near 0.18 per frame; on leave they return to resting offsets about 20px outward and fade out. Keyboard focus inside the header produces the same marks centred, without pointer tracking.

Inside the header, a title row places the organisation name as a modest sans heading on the left, optionally as a text link, and a monospace date range on the right, such as `2026–` with a fading dash for ongoing roles or `2019–2026` for closed ones. Below, a role row shows the job title in muted text on the left and a status pill on the right: a small dot plus an uppercase monospace label in brackets, for example `[active]`, `[archive]`, or `[beta]`. Active uses the burnt-orange accent and its dot emits a slow ping ring that scales up and fades; archive uses clay brown; beta uses slate blue. A divider follows: a lead glyph, a dotted leader line made of 1px radial-gradient dots spaced 8px apart, and a sage end cap, all about 28px tall.

The role description is two to three sentences of body copy. The footer row shows a small monospace reference code on the left, such as `REF: a1b2c3d`, and a duration readout on the right, such as `DURATION: ±4 mo`, rendered as a button. Clicking the duration toggles an expanded live counter in days, hours, minutes, and seconds since the start date, ticking once per second for ongoing roles; clicking again collapses back to the month count. The swap animates: old text fades and rises 3px out over about 120ms, new text fades in dropping from 3px over about 180ms. Fictional roles: a payments company (active, product design for agent-assisted commerce), a beauty brand (archive, design and engineering lead), a theme studio (active, one person serving many small businesses), a fraud-tool startup (beta, return-abuse detection), and an interactive agency era (archive, three studios over thirteen years). Keep revenue and client claims fictional and modest in tone.

## §7 Light theme and hidden shortcut

Pressing the `i` key, without modifiers and while not typing in a form field, toggles a light theme: background becomes paper white `#f8f7f5`, text steps invert to black at matching opacity levels, chrome bars follow, and the choice persists in local storage. There is no visible theme switcher button. The page must not read the operating system's colour-scheme preference; dark is always the first-visit default. Accent colours stay the same in both themes.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked not recorded; do not invent timings.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Statement paragraphs, contact nav, section blocks | Fade in from opacity 0 with slight rise | 850ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture |
| Page load | Artefact strip items | Fade in, scale 0.92 to 1, origin bottom centre | 850ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture |
| Page load | Chrome rails and edge fades | Fade in from opacity 0 | 850ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture |
| Page load | Role list items | Fade and rise, slower than other reveals | 1275ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture |
| Continuous | Name in top chrome bar | Marquee translate left, hold, return | 12000ms loop | cubic-bezier(0.45, 0, 0.55, 1) | Measured stylesheet |
| Continuous | Block cursor after name | Opacity blink 1 to 0.25 to 1 | 1000ms loop | ease-in-out | Rendered capture |
| Continuous | Active status dot | Ping ring scale 1 to 2.75, opacity 0.75 to 0 | 1800ms loop | cubic-bezier(0, 0, 0.2, 1) | Rendered capture |
| Hover / focus | Contact links, inline links, buttons | Background, text colour, underline colour, and shadow shift | 200ms | ease | Rendered capture |
| Hover | Artefact frame | Border and background emphasis | 150ms | ease | Measured stylesheet |
| Pointer enter / move / leave | Role header corner marks | Fade to 0.4 opacity, drift up to 4px following pointer, lerp 0.18 per frame | 220ms fade | ease-out | Rendered capture and script literal |
| Click | Duration readout | Text swap out, rise 3px, fade | 120ms | ease-in | Script literal |
| Click | Duration readout | New text in, drop from 3px, fade | 180ms | ease-out | Script literal |
| Interval | Clock and expanded duration | Text update | every 1000ms | n/a | Script literal |
| Scroll | Content under chrome bars | Gradient fade masking, no parallax | not recorded | not recorded | Observed structure |
| Drag | Artefact strip | Horizontal translation following pointer | not recorded | not recorded | Observed structure |
| Load | Ambient hero canvas | Ambient motion character | not recorded | not recorded | Not observed in detail |

Reduced-motion handling: stylesheet media queries and script checks disable or instant-complete the reveals, blink, ping, and pointer-follow effects.

## Responsive

Verified structure at desktop 1440×900 and mobile 390×844 widths, with stylesheet breakpoints at 768px, 640px, and 480px. At or below 768px the section gap drops from 92px to 48px, the role gap from 64px to 28px, and the bottom fade shortens to about 110px. At or below 480px the header margin collapses to 1rem and the wordmark shrinks to about 142×24px. The content column is always the lesser of 640px and the viewport minus 3rem of side padding, so on phones the statement, roles, and labels run nearly full width with comfortable margins. The artefact strip bleeds to the viewport edges at every width and remains horizontally draggable with touch; frame height may reduce on small screens so captions stay visible. Chrome bars stay fixed and single-line at all widths; the clock and coordinates remain legible in monospace. Intermediate widths between the tested sizes were not separately verified, and landscape phone behaviour is not recorded.

## What does not exist

- No top navigation menu, hamburger, or footer link columns.
- No hero headline, portrait, testimonial, logo wall, pricing, or call-to-action band.
- No blog index, case-study pages, or contact form; contact is plain links only.
- No cookie or consent banner, no popup, no chat widget.
- No visible theme toggle; the light theme is keyboard-only.
- No social feed embeds, maps, or third-party widgets.

## Build

Build a single static page with semantic landmarks: fixed chrome as complementary asides, one main column, section labels as second-level headings, role titles as third-level headings. Implement the reveal cascade with an initial hidden state removed after load, staggered by small per-element delays. Implement the strip drag with pointer events, preserving vertical touch scrolling. Implement corner marks, duration toggle, clock, and the `i`-key theme toggle in vanilla script. Use CSS custom properties for the palette, opacity text steps, spacing, and reveal timing so the light theme is a variable swap. Placeholder boxes carry visible labels and descriptive alternative text. Ensure focus outlines are visible on every interactive element and that the duration button exposes its expanded state.

## Verify

- Load at 1440×900 and 390×844: dark background, centred 640px column, both chrome bars fixed, clock ticking, cursor blinking.
- Statement, strip, and roles reveal once on load with the 850ms ease; no element stays invisible if script fails.
- Drag the artefact strip with mouse and touch; vertical page scroll still works on touch.
- Hover and keyboard-focus a role header: corner marks appear and follow or centre; they disappear on leave or blur.
- Click a duration readout: expanded counter ticks each second; click again to collapse.
- Press `i`: light theme applies and persists on reload; press again to return to dark.
- Enable reduced motion: reveals settle instantly, blink and ping stop, corner marks do not drift.
- Check that no real brand names, real email addresses, or non-`.example` links appear anywhere.
