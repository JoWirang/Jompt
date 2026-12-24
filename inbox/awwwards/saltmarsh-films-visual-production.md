---
title: Saltmarsh Films — Visual Production Studio
sourceUrl: https://www.bittercreek.studio/
siteType: Agency & Studio
author: tole
tags: production studio, music film, hero slider, editorial, motion
---

# Saltmarsh Films — Visual Production Studio

## Role
You are a senior front-end engineer and motion designer building a single-page homepage for a fictional visual production studio. Work from this specification only; invent no extra pages, and do not copy any real studio, artist, client, project, person, or copy from anywhere else.

## Goal
Build a homepage that feels like a film slate crossed with an editorial index: a full-viewport hero slider of four featured films, a manifesto statement whose words compress and expand on scroll, a featured-projects index, a services list, a team and directors roster, and a footer with a live clock. The mood is stark, confident, and culture-led — mostly white and near-black, punctuated by one acid-lime accent, with oversized tight-tracked type and small monospace metadata everywhere.

## Rules
- One page only. Navigation items (Studio, Work, Directors, Contact) are in-page anchors or inert links; do not build sub-pages.
- All brand names, people, projects, clients, locations, dates, runtimes, and copy in this brief are fictional placeholders — use them as written or replace them with equally fictional equivalents. Never use real names.
- Every film still, poster, portrait, and video is a labelled placeholder box (for example `[Placeholder: hero film still, 16:9, singer in a wood-panelled studio]`). No external media, no stock URLs, no hotlinked images.
- Email and external links use `.example` domains only, for example `hello@saltmarshfilms.example`.
- No cookie banner, consent dialog, newsletter popup, or marketing modal of any kind.
- Motion timings come only from the §8A Motion Table. Where it says "not recorded", choose a tasteful value but do not present it as measured.
- Respect `prefers-reduced-motion`: disable the preloader sweep, slider auto-advance, cursor follower, and scroll-linked word squeeze; show final states immediately.
- Keep the custom cursor supplementary: the native cursor stays usable, all controls remain keyboard-focusable with a visible focus ring, and the slider is operable by keyboard and touch swipe.

# Replica Specification

## §1 Palette and type
Measured palette (use only these six colours; tints via opacity of black or white):
- Paper white `#fff` — page background, text on dark sections.
- True black `#000` — selection background, deepest overlays, text at full strength.
- Soft black `#222` — primary dark surface (preloader, footer, dark panels) and body text.
- Acid lime `#e3ff73` — the single brand accent: primary buttons, active slider number, hover fills, small highlights. Text on lime is always soft black.
- Hairline grey `#ddd` — rules, dividers, inactive metadata borders.
- Off-white `#fafafa` — subtle panel and hover-row background.

Type, by character only:
- Primary: a neutral neo-grotesque sans (humanist-neutral, tight apertures, even stroke), weights 400/500/700. Headings use weight 500, line-height 1.0, letter-spacing about -0.03em. Display size around 7rem, H1 around 5rem, H2 around 4rem, H3 around 3rem, scaling down fluidly; body 1rem, large text 1.25rem, small text 0.875rem.
- Secondary: a monospace companion of the same family character, used for eyebrows, project codes, runtimes, the clock, button micro-labels, and footer metadata. Uppercase, small, slightly letterspaced.
- Selection is black background with white text. Scrollbars are visually hidden while scrolling still works. Tap highlight is transparent.

Layout system: a wide container with small side padding (about 0.75rem gutters on the preloader and frame), a 12-column-feel grid, hairline dividers between rows, and generous vertical rhythm. Corners are square or near-square; nothing is pill-shaped except small tags if needed. Buttons are rectangular blocks whose background fill sweeps in on hover (see §8A).

## §2 Preloader and page frame
On first visit in a session only, show a fixed full-screen preloader in soft black: a grid of six vertical panels that sweep in width from 0% to 100% in random order, hold briefly with the studio wordmark and a small monospace counter, then sweep back out to reveal the hero (timings in §8A). Remember it for the session so in-page navigation does not replay it. Behind it, the page frame is minimal: no visible scrollbar, a fixed header (below), and content sections separated by hairlines rather than cards or shadows.

## §3 Header and menu
Fixed header, transparent over the hero, blending or inverting so it stays legible over both white and dark imagery. Left: the wordmark "Saltmarsh" in the primary sans, medium weight. Right: a vertical stack of four small menu items — Studio, Work, Directors, Contact — right-aligned, each with an underline that draws in on hover using the 400ms underline transition in §8A (the pseudo-element underline is the single most repeated motion on the page). On mobile the same stack stays, smaller, top-right; there is no hamburger panel in this specification. The header must not cover hero titles: reserve top padding in the hero.

## §4 Hero film slider
Full viewport height. Four slides, one visible at a time, each a full-bleed film still placeholder with a dark gradient overlay for legibility, plus a smaller inset still placeholder offset to one side on desktop. Each slide carries:
- A monospace project code (for example `MR01`) top area.
- A very large two-line title (artist or subject name, then the film title), for example "Mara Vale / Live from the Glasshouse", "The Hartley Brothers / Two Chairs, One Microphone", "Nocturne Club / Oh, Mercy!", "Vince Marlowe × FRAME Magazine".
- A "View Project" button (lime fill sweep on hover).
- Metadata row: location (for example "London, UK" style but fictionalised, e.g. "Northport, UK"), year, category (Music / Longform / Shortform), and runtime in `MM:SS` monospace.
- A "Swipe" hint in monospace on touch layouts.

Slide navigation is a numbered index (01–04) with the active number in lime and inactive titles dimmed; the incoming headline translates and clip-path-reveals with the 400ms / 200ms-delay transition in §8A, while the outgoing one dims to inactive. Clicking a slide's title area opens a detail popup panel over the hero: two columns — left a synopsis paragraph, right a credits list (Director, Director of Photography, Producer, Editor, Colourist, and so on, all fictional names) — with category tags listed above it and a clear close control. The popup is part of the hero, not a separate page. Auto-advance timing is not recorded; if you add it, pause on hover, focus, popup open, and reduced motion. Drag/swipe between slides on touch; arrow keys when the slider is focused.

Below the slider, a hero intro strip: the one-line positioning statement "We are a visual production studio shaped by the scenes we film, built to move people." set large, with the copyright line, city, and a live monospace clock (`HH:MM:SS`, updating every second) beside it.

## §5 Manifesto squeeze statement
A tall section headed by a small monospace eyebrow "Our mission", repeated as a faint echo behind the main line. The statement — "We capture the culture that shapes the talent you work with" — is set in display-size type split into individual words across several lines. As the reader scrolls through the section, words horizontally squeeze (scaleX down, tracking tightens) and release in sequence, so the sentence physically compresses and breathes; the exact scroll-linked timing is not recorded, so tie it smoothly to scroll progress with no easing jumps. Under it, a "More about us" text link with the standard underline draw. Keep the words readable at both extremes and fully readable with reduced motion.

## §6 Featured projects index
Eyebrow "Featured projects" (again with a faint echoed duplicate). Five project rows in an editorial index. Each row: a wide still placeholder (16:9) with a centred monospace "watch" label repeated as a small marquee-like strip on hover, then a metadata line — location, fictional title (for example "DJ Turntable — Turn It Up", "Rae at the Winter Awards", "MOTIF fashion film" — invent your own), year, monospace code (for example `DM03`), and category (Music / Shortform / Commercial). Rows alternate alignment on desktop (some indented, some full width) to break the grid, separated by hairlines. Hovering a row scales its still slightly and slides the metadata; the row-level transform uses the 600ms button/row transition in §8A. A "View all work" button closes the section. The whole row is one link target with an accessible name.

## §7 Services, about, team and directors
Services: a large-type list, one service per line with a monospace index — Branded Content, Commercials, Music Videos, Show Visuals, Live Streaming, Multicam Live Session — followed by a category summary line "06 — Shortform / Longform / Music". Hovering a service line fills it lime or shifts it horizontally with the 600ms transition; lines are separated by hairlines.

About: eyebrow "Shaped by the scene", the positioning statement repeated large, a category strip (Shortform / Longform / Music), a year range such as "2018 — 2025", and two paragraphs of fictional studio copy: deep knowledge of talent and the communities around them; directors and writers with culturally rooted perspectives; content that feels true to the artist and the brand. A portrait/still placeholder sits beside the text.

Team and directors: two roster blocks. "Team" lists three fictional names in large type; "Directors" lists four. Hovering or focusing a name reveals a small portrait placeholder and a one-line role note beside it (fade only; duration not recorded). A "Careers" line with a `#` marker and an "Editor" opening line follows, linking to `careers@saltmarshfilms.example`.

## §8 Footer
Soft-black footer. Top row: services recap in small type (Branded Content, Music Videos, Show Visuals, Live Streaming, Multicam, Live Session), a "Site by Studio North" credit line, and contact email `hello@saltmarshfilms.example`. Bottom: an enormous wordmark spanning the full width, the copyright line "© 2025", city "Northport, UK", and the live monospace clock again, ticking every second. A giant outlined or solid index numeral may sit behind the footer columns at low opacity. No social icon row is required; if added, use text links to `.example` addresses only.

## §8A Motion Table
Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything else is "not recorded" — do not invent a measured value for it.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Hover / focus | Menu items, text links, service lines (`::after` underline) | Underline draws in via transform | 400ms | cubic-bezier(0.25, 1, 0.5, 1) | Rendered, most frequent event; delays of 0ms, 100ms and 400ms all observed across instances |
| 2 | Slide change | Hero headline (active and inactive states) | Transform plus clip-path reveal, inactive headline dims | 400ms, delay 200ms | cubic-bezier(0.25, 1, 0.5, 1) | Rendered on desktop |
| 3 | Hover | Buttons: background fill and label (`btn-bg`, `btn-el_text` pattern) | Fill sweeps, label shifts | 600ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered on desktop and mobile |
| 4 | Hover / scroll into view | Index rows and split metadata rows | Horizontal transform settle | 600ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered on desktop and mobile |
| 5 | Pointer move over labelled targets | Custom cursor disc with text label | Opacity fade in/out; position follows pointer with a power3-style follow | 300ms fade | ease-out (fade); power3 (follow) | Rendered fade; script literal for follow |
| 6 | First load in session | Preloader: six grid panels | Panel widths 0% → 100% in random order, background fades in, then widths back to 0% | 800ms per sweep, stagger 65ms random | power2.in in, power2.inOut out, power1.out background | Script literal |
| 7 | Scroll into view | Split headline lines | Clip-path polygon reveal, lines stagger | 500ms, stagger 50ms | expo.out | Script literal |
| 8 | Page load | Split intro lines | Clip-path reveal, longer settle | 1000ms, stagger 50ms | expo.out | Script literal |
| 9 | Scroll into view | Rich-text paragraphs | Opacity fade | 300ms | power3.out | Script literal |
| 10 | Slide / popup change | Hero stills | Scale from 1.2 to 1 within a clipped frame | 800ms default | expo.out | Script literal |
| 11 | Always | Smooth scrolling | Inertial smooth-scroll layer driven by the animation ticker | not recorded | not recorded | Script literal (presence only) |
| 12 | Always | Footer and hero clock | Time text updates | every 1000ms | n/a | Script literal |
| 13 | Scroll | Manifesto word squeeze | Words scaleX compress/release with scroll progress | not recorded | not recorded | Observed structure; timing not recorded |
| 14 | Hover | Team/director name | Portrait placeholder and role note fade | not recorded | not recorded | Structure only |
| 15 | Auto-advance | Hero slider | Advance to next slide | not recorded | not recorded | Not observed; optional, see §4 rules |
| 16 | Loading indicator | Spinner (only if a video placeholder needs one) | Rotation loop | 800ms linear infinite | linear | Measured stylesheet keyframes; keep out of the hero |

General motion character: two easing families dominate — a soft overshoot-free `cubic-bezier(0.25, 1, 0.5, 1)` at 400ms for text and underlines, and a longer expo-like `cubic-bezier(0.16, 1, 0.3, 1)` at 600ms for fills and rows. Script-driven reveals favour expo.out and power2/power3 curves at 300–1000ms with 50–65ms staggers. Nothing bounces; everything settles.

## Responsive
Breakpoints at 991px, 767px, and 479px. Desktop (1440×900 reference): full hero slider with inset still, alternating project rows, multi-column footer. Tablet (≤991px): hero title steps down, inset still shrinks or drops, project rows go full width. Mobile (390×844 reference): single column, menu stack top-right, hero title wraps to three lines, "Swipe" hint visible, metadata rows wrap under titles, services list stays one per line at reduced size, footer wordmark scales to viewport width, clock remains. Note honestly: the mobile reference pass hit a navigation load timeout yet still rendered the full page (about 4852px tall versus about 6508px on desktop) and produced the same 600ms row/button transitions, so mobile motion values above are rendered, not assumed; fine-grained mobile hero behaviour beyond that is not verified. Touch targets at least 44px; the custom cursor is disabled on touch.

## What does not exist
- No sub-pages: no separate Work, Studio, Directors, or Contact pages — anchors and the hero popup only.
- No video player chrome, play/pause controls, or seek bars in the hero; stills are placeholders with a "watch" label.
- No cookie or consent banner, newsletter form, popup offer, or chat widget.
- No pricing, packages, client logo wall, testimonials, awards strip, blog, or news section.
- No search, filters, or category tabs on the projects index.
- No hamburger menu panel, mega-menu, or breadcrumb.
- No light/dark theme toggle; dark sections are fixed by design.
- No social feed embeds and no real external links — `.example` only.

## Build
Single HTML page with embedded or linked CSS and vanilla JavaScript (a small animation helper is acceptable, but no framework is required). Structure: preloader, header, main (hero slider with popup, intro strip, manifesto, featured projects, services, about, team/directors), footer, cursor element. Implement the slider with transform/clip-path transitions from §8A rows 1–2, buttons with the 600ms fill sweep, split-line reveals with clip-path, scroll-linked manifesto squeeze via IntersectionObserver plus scroll progress (or a scroll library), session-flagged preloader, per-second clock, and a pointer-follow cursor that only appears over elements carrying a cursor label. All media are labelled placeholder boxes with aspect-ratio set in CSS. Semantic landmarks, alt-equivalent labels on placeholders, focus-visible rings in lime on dark and black on light.

## Verify
- Palette audit: only the six hex values in §1 appear; lime is the only saturated colour.
- No real brand, artist, client, person, or project names anywhere; every email/link ends in `.example`; no placeholder uses a real image URL.
- Hero: four slides, numbered index switches slides with the 400ms/200ms-delay headline reveal, popup opens with synopsis and credits and closes cleanly, swipe and keyboard work, auto-advance (if present) pauses on hover/focus/reduced-motion.
- Underlines draw at 400ms with cubic-bezier(0.25, 1, 0.5, 1); button fills and row shifts run 600ms with cubic-bezier(0.16, 1, 0.3, 1); cursor fades at 300ms ease-out.
- Preloader sweeps once per session (800ms, 65ms random stagger) and never replays on in-page navigation; reduced-motion skips it.
- Manifesto words squeeze and release smoothly on scroll and are fully legible at rest and under reduced motion.
- Clock ticks every second in hero strip and footer; layout holds at 1440×900, 991px, 767px, 479px, and 390×844 with no horizontal scroll.
- No cookie banner, popup offer, player chrome, or extra pages exist.
