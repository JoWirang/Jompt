---
title: Mira Solen — Motion Design Engineer
sourceUrl: https://www.atom63.io/
siteType: Portfolio
author: tole
tags: portfolio, motion design, design engineering, dark, essay
---

# Mira Solen — Motion Design Engineer

## Role

You are a front-end engineer rebuilding a single-page personal portfolio for a fictional motion design engineer. Build it as one self-contained page with semantic HTML, modern CSS, and a small amount of vanilla JavaScript for the menu overlay, copy-email feedback, theme toggle, and scroll reveals. No framework is required; if you use one, the rendered result must match this specification exactly.

## Goal

Recreate the feeling of a quiet, dark, essay-like portfolio that reads like a well-typeset letter but behaves like a living product: a slim top bar, a warm greeting with inline portrait and company chips embedded in the sentence, a long first-person narrative with hoverable inline references, small live-widget grids, a logo-and-identity index by year, an "off the clock" personal section with a spinning record, and a technical footer that reports build, viewport, local time, and visitor details. Every name, company, product, place, and sentence below is fictional and must be used as written; do not substitute real brands or real people.

## Rules

- Fictional content only: the person is Mira Solen, her mark is SOLEN, her employer is Northpay, her previous employer is Orbital Systems, and she lives in the fictional coastal city of Port Ellery. Contact email is hello@mirasolen.example and every outbound link points to a `.example` address.
- Dark theme is the default. A light theme may exist behind the toggle, but the first paint must be the dark palette in §1.
- Media is shown as labelled placeholder boxes (for example `[Portrait photo]`, `[Album cover]`, `[Logo mark]`) with the aspect ratios given per section. Do not hotlink stock photography.
- Inline chips inside sentences (portrait, company marks, project names) are part of the typography: small rounded pills sitting on the text baseline, not separate cards.
- Dashed hairline grid guides frame the content column, with tiny corner ticks where sections meet. Keep them subtle.
- No cookie banner, no newsletter popup, no chat widget, no hero video, no carousel, no pricing, no testimonials.
- Motion must follow §8A exactly. Anything marked "not recorded" must not be invented; use a plain fade or no animation instead.
- Respect `prefers-reduced-motion`: collapse all durations to effectively zero and stop the record spin and marquees.
- The page scrolls as one document; the top bar stays fixed. Do not add scroll-jacking or pinned scenes.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used as CSS custom properties:

- Page background: `#141416` — near-black with a faint warm-neutral cast, flat, no gradient.
- Primary text: `#ededf0` — soft off-white for headings and body copy.
- Panel surface: `#1c1c1f` — cards, popovers, and the menu overlay sit one step lighter than the page.
- Muted surface: `#28282c` — inline chips, pill buttons, and quiet fills.
- Secondary text: `#a0a0a6` — captions, meta labels, footer readouts, and de-emphasised prose.
- Accent: `#5096ff` — a clear product blue reserved for focus rings, the active menu state, small status dots, and link underlines on hover. It never fills large areas.
- Hairline border: `#4a4a50` — dashed grid guides and card outlines, usually rendered at reduced opacity via colour mixing so they read as whispers, not rules.

Type is set in a neutral humanist sans-serif with a clean, product-UI character: even stroke, open apertures, tabular figures for the footer readouts. Headings use the same family at medium weight with tight letter-spacing rather than a display face; the personality comes from size contrast and the inline chips, not from a novelty font. A monospace companion with a dotted, technical character is used sparingly for keyboard hints, build hashes, and tiny uppercase labels. Body copy is comfortable reading size (roughly 17–19px on desktop) with generous line-height around 1.6; the greeting headline is roughly 40–56px; section labels are 11–12px uppercase mono with wide tracking; footer meta is 12–13px. Radius language: pills are fully round, cards use a large soft radius (about 16–24px), inline chips use about 0.4em radius so they scale with the sentence, and small widget tiles use about 10–14px.

## §2 Top bar

A fixed slim bar, about 56px tall, spans the viewport with the page background at slight translucency and a hairline bottom edge. Left side: the wordmark "SOLEN" in medium-weight sans, a slash separator in secondary text, and the current location label "Index". Right side: a round icon button (theme toggle, shown as a small circle glyph in a muted pill) and a pill button labelled "Menu" with a keyboard hint chip reading "Ctrl K" (on touch devices the hint shows a command symbol instead). The bar's contents sit inside the same centred column as the essay, so the wordmark aligns with the first line of prose. Buttons are muted-surface pills with primary text; on hover their background lightens one step. Pressing Ctrl/Cmd+K or clicking Menu opens the overlay described in §9.

## §3 Greeting hero

Below the bar, inside the dashed-guide column, the page opens with a greeting set as two large lines: "Hello, my name is" followed by an inline portrait chip (a small rounded rectangle, about 1.6em wide, containing `[Portrait photo]`) and the name "Mira", then a second line "a.k.a. SOLEN" with the mark emphasised. Directly under it, a role line reads "Motion at" plus an inline company chip `[Northpay mark]` and the word "Northpay", all on one baseline. To the right of the role line (stacked below on mobile) sits a small press card: a muted panel with a tiny uppercase label "Press", the headline "Orbital Systems Design · Apr 2026", and a one-line summary about a former motion storyteller turning to design systems and prototyping. Beside or beneath the press card are two miniature live counters in mono type: "Site visitors" with a number, and "Commits this week" with a number; both are fictional static values with a small accent status dot. A wide portrait placeholder `[Self-portraits: Mira Solen]` with a caption link and an outward arrow sits under the greeting, aspect ratio about 3:2, corners softly rounded.

## §4 Essay — practice and systems

The core of the page is a single-column essay, maximum width roughly 680–720px, left-aligned, with paragraphs separated by generous space and no subheadings interrupting the flow. Section changes are marked only by a small mono label with a leading slash, such as "/ Practice". The opening paragraph states the thesis: "I design and build in code, for systems, products, and brands. Motion and CGI are where I came from, and they still shape how I craft interfaces and tell stories." Subsequent paragraphs, each two to five sentences, cover: five years at Orbital Systems on a desktop design-system team owning coded components, documentation sites, and AI-assisted workflows; rebuilding a fictional desktop environment, "ElleryOS", in the browser as a shared prototyping canvas; a side project called "Pocket Cursor" about getting the environment right before moving fast; earlier motion work leading interaction choreography for fictional products (Lumen Recall, Canvas Image Studio, Ink Anywhere, and the Ellery shell), each product name rendered as an inline hover chip; brand work directing CGI wallpapers for fictional programmes; and a first job at a fictional studio, "Frame & Field", making procedural CGI where form comes from rules instead of keyframes. Inline chips throughout use the muted surface, 0.9em text, medium weight, slight vertical offset so they sit on the baseline, and fade to 70% opacity on hover. Hovering a chip may open a small popover card with a one-line description; the popover is a panel-surface card with soft radius and a hairline border.

## §5 Widget grids

Twice in the essay, the prose pauses for a live-widget grid: a two-column grid with 12px gaps inside the column width, each cell a square-ish tile with 10–14px radius, hairline border, and panel or muted surface. Tiles contain miniature interface mock-ups drawn with placeholder boxes and skeleton bars: a fake window with traffic-light dots, a settings list, a colour-token swatch row, a tiny chart, an avatar stack, a toggle row. The widgets are decorative proof-of-craft; they are not links and carry no captions. One grid follows the design-system paragraphs (components and documentation), the other follows the open-source paragraph (packages and writing). On narrow screens the grid stays two columns but tiles shrink proportionally; nothing overflows the column.

## §6 Craft history and teaching

The essay continues with the origin story: daily 3D renders posted publicly, growing a following on two fictional platforms (write "14k+ on Pictogram" and "15k+ on Folio", both as inline chips), one piece, "Procedural Bloom", noted as curated. A teaching paragraph mentions an open video course on procedural landscape generators and one-to-one mentoring with "70+ sessions" on motion and career transitions. Then the open-source paragraph: the public version of the desktop environment, "ElleryOS", anyone can run and take apart; a personal design system, "SOLEN Design System", explored at real scale from foundations to tooling; packages and long-form writing published in the open. The tone stays plain and first-person throughout; no bullet lists, no bold lead-ins, no marketing superlatives.

## §7 Logos and identities index

A section labelled "/ Logos & identities · 2019–2026" introduces a compact index of fictional identity projects. Each row or tile shows a small square placeholder `[Logo mark]`, the project name, and the year in secondary mono text: "Anselm 2026", "Elaro 2026", "SOLEN 2026", "Holovita 2025", "Nexa Labs 2025", "Zhiman 2025", "SOLEN 2025", "Yunshi 2024", "SOLEN 2022", "SOLEN 2020", "Hydeout 2019". Present them as a tidy multi-column grid of quiet tiles on the muted surface with soft radius; hovering a tile lightens its background and lifts the mark slightly. The repeated SOLEN entries across years are intentional — a personal mark redesigned over time — so keep all four.

## §8 Off the clock

A section labelled "/ Off the clock" closes the essay with personal texture. Paragraphs cover: being an absolute cat person; dense pixel-art games taking the rest of the evening (fictional titles "Moonacre Valley" and "Tidepool Diver"); music as a hobby, collecting records, with a shelf of album placeholders `[Album cover]` and one record shown as a circular disc that spins continuously (see §8A) beside a note that a fictional pop group stays on repeat; atmospheric science-fiction films and a running favourites list; and a closing line: based in Port Ellery, always down for coffee about design, code, or anything else. Keep this section visually identical to the essay — same column, same type — with only the record disc and album row as visual breaks.

## §8A Motion Table

Timings below are reconciled from rendered observation first, then measured stylesheet values. Durations are milliseconds. "Not recorded" means the motion exists but no trustworthy duration was observed; do not invent one.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover / press | Inline chips, pill buttons, icon buttons | Opacity, background-colour, and transform feedback | 150ms | cubic-bezier(0.2, 0, 0, 1) |
| Hover | Secondary controls | Background-colour shift | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click | Menu button / overlay items | Panel and item entrance (scripted) | 200ms | ease-out |
| Click | Menu overlay container | Scale/translate settle (scripted) | 400ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Scroll into view | Essay blocks and media | Rise 18px while fading in, fill both | 420ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Idle loop | Vinyl record disc | Full 360° rotation, linear, infinite | 8000ms per revolution | linear |
| Idle loop | Art plate / portrait backdrop | Slow vertical drift between -5% and +5% translate | not recorded | linear |
| Idle loop | Marquee rows (where present) | Horizontal translate by -100% minus gap, infinite | not recorded | linear |
| Mobile tap | Menu sheet | Translate into place | 320ms | cubic-bezier(0.05, 0.7, 0.1, 1) |
| Mobile tap | Menu sheet backdrop | Opacity fade | 240ms | cubic-bezier(0.2, 0, 0, 1) |
| Mobile tap | Sheet items | Transform and opacity entrance | 450ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Mobile tap | Small controls | Scripted press feedback | 120–160ms | ease-in / ease-out |
| Mobile tap | Emphasis element | Scale settle | 500ms | cubic-bezier(0.3, 0, 0, 1) |
| Copy email | Email button label | Label swaps to a confirmation, then back | not recorded | not recorded |
| Theme toggle | Whole page | Colour cross-fade between dark and light palettes | not recorded | not recorded |

Notes: loading shimmer on placeholder media exists in the original but is a loading artifact — do not replicate it as a design feature; placeholders are static. No parallax, no cursor follower, and no scroll-linked scaling were observed. All hover feedback is fast and standard-eased; the only slow motion on the page is the record and the art drift.

## §9 Menu overlay and elsewhere

The menu overlay is a centred panel-surface card (a bottom sheet on mobile) with soft large radius, hairline border, and a dimmed backdrop. It lists navigation entries — Index, Writing, Packages, Design System, About — each row with a small mono index number, plus a footer row showing the keyboard hint. Selecting an entry closes the overlay; Escape and backdrop click also close it. Below the essay, a section labelled "/ Elsewhere" lists contact rows: an email row with a copy button showing "hello@mirasolen.example" (clicking copies and briefly confirms), then link rows for professional-network, code-hosting, microblog, portfolio, photo, and mentoring profiles, all pointing to `.example` addresses, each row separated by a hairline and ending with an outward arrow.

## §10 Footer meta

The footer is a technical readout in small mono/secondary type, separated from the essay by a dashed hairline. It shows four labelled values in a row (wrapping to two-by-two on mobile): "/ Build" with a short fictional hash such as "a1b2c3d", "/ Shipped" with "Dec 2026", "/ Engine" and "/ Viewport" with live values filled by script (rendering engine family and current viewport size), "/ Local" with the visitor's local time updating each second, and "/ Visitor" with a coarse fictional location string. The final line reads "© 2026 Mira Solen · SOLEN" in secondary text. Nothing in the footer is a link except, optionally, the wordmark returning to the top.

## Responsive

Desktop (1440×900 observed): centred essay column roughly 680–720px wide inside dashed guides, greeting at full size, press card and counters beside the role line, widget grids two columns, logo index multi-column, footer readouts in one row. Mobile (390×844 observed): the same single column fills the width with comfortable side padding, greeting wraps to more lines with chips still inline, press card and counters stack below the role line, widget grids remain two columns with smaller tiles, logo index reduces columns, the menu becomes a bottom sheet with the 320ms/240ms/450ms motion in §8A, and footer readouts wrap. Breakpoints in the stylesheet cluster around 640px and 768px, with larger steps at 1024px, 1280px, and 1536px; tablet behaviour between 768px and 1024px is breakpoint-inferred (column widens, press card returns beside the role line) rather than directly observed, so keep the transition simple and avoid layout jumps. Hover-only affordances (chip popovers, tile lift) must degrade to plain taps or nothing on touch; no content may be reachable only by hover.

## What does not exist

No cookie or consent banner. No newsletter form, signup wall, or lead magnet. No pricing, plans, or checkout. No testimonials, client-logo marquee of real companies, or awards strip. No blog index, article pages, or pagination — writing is mentioned, not listed. No contact form; email copy and profile links only. No video hero, autoplay media, or sound. No chat bubble, support widget, or social share buttons. No light-theme first paint. No sidebar, no table of contents, no progress bar. No real names, real employers, real products, or real places anywhere on the page.

## Build

Build one page with the sections in order: top bar, greeting hero with press card and counters, portrait placeholder, essay practice/systems, first widget grid, craft history and teaching, open-source paragraph, second widget grid, logos index, off-the-clock with spinning record, elsewhere links, footer meta, and the menu overlay. Define the seven palette colours and the radius scale as custom properties; set the dashed guides with borders using the hairline colour at reduced opacity. Implement inline chips as inline-flex pills aligned to the baseline. JavaScript responsibilities are limited to: opening/closing the menu (button, Ctrl/Cmd+K, Escape, backdrop), copy-email with confirmation feedback, theme toggle, live footer viewport/local-time values, and IntersectionObserver scroll reveals using the 420ms rise-and-fade. The record spin and art drift are pure CSS keyframes. Everything must work with JavaScript disabled except the menu, copy feedback, and live footer values; the essay itself is static HTML.

## Verify

Check at 1440×900 and 390×844: first paint is dark with the §1 palette; greeting chips sit on the baseline without breaking line-height; essay column width and dashed guides align with the top bar; widget grids show two columns at both sizes with no overflow; logo index shows all eleven entries including four SOLEN years; the record completes one revolution in about eight seconds and stops under reduced-motion; hover feedback on chips and pills feels like 150ms standard easing, not slower; menu opens by button and keyboard, closes by Escape and backdrop, and becomes a bottom sheet on mobile; copy-email confirms and reverts; footer viewport and local time update live; no horizontal scrollbar at either size; no real brand or person names appear anywhere; all links use `.example` addresses; and there is no cookie banner or popup of any kind.
