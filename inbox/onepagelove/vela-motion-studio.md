---
title: Vela Motion Studio — Creative Web Development
sourceUrl: https://www.frameone.ch/
siteType: Agency & Studio
author: tole
tags: portfolio, creative development, motion design, blue, single page
---
# Vela Motion Studio — Creative Web Development

## Role
Act as a senior creative developer and interaction designer rebuilding a compact, award-calibre portfolio homepage for a fictional independent web-development practice. The practice partners with design studios and agencies, turning supplied visual directions into fast, tactile, motion-rich websites. Treat typography, colour-field changes, edge borders, media behaviour, and scroll pacing as the primary design material; decoration stays minimal and every element earns its place.

## Goal
Build a single scrolling homepage that feels like a confident studio calling card. A visitor should grasp the offer within the opening viewport, browse eight selected projects without leaving the page, scan four services in bordered translucent panels, pass a short marquee interlude, and finish at a large contact call with portrait, availability note, location, email, and social link. The page should feel immersive despite a deliberately small palette: saturated blue, white, black, and translucent white layers.

## Rules
- Build a homepage only. Do not invent extra routes, a blog, a shop, pricing tables, testimonials, client logos, a newsletter form, or a booking flow.
- Use fictional names, projects, copy, and contact details throughout. Email and external links use `.example` addresses only, for example `hello@vela-studio.example` and `https://social.example/vela-studio`.
- Do not add a cookie banner, consent dialog, age gate, newsletter popup, chat widget, or marketing overlay of any kind.
- Media must be labelled placeholder boxes or locally generated abstract placeholders with visible labels such as `[Project video placeholder — residential launch]`. Do not hotlink stock photography and do not pretend a placeholder is a real screenshot.
- Colour values are restricted to the measured palette in §1. Do not introduce extra hues for hover states, charts, badges, or placeholder art; vary opacity, scale, and layout instead.
- Type is described by character only. Do not name or load a proprietary typeface; pick freely licensed faces matching the described sans and serif voices.
- Motion rows in §8A are measured values. Implement those durations and easings where stated. Where a behaviour is described without a millisecond value, its exact timing was not recorded; choose a restrained equivalent and do not present it as measured.
- Keep the experience usable with keyboard focus, reduced-motion preferences, touch input, and narrow viewports. Hover-only affordances need a visible focus or tap equivalent.
- Preserve the colour-field rhythm: light blue opening, dark project field, then blue again for services, interlude, and contact. Background shifts should feel like passing through rooms rather than abrupt page swaps.
- Keep copy short, declarative, and confident. Avoid salesy superlatives, emoji, exclamation marks, and dense paragraphs.

# Replica Specification

## §1 Palette and type
Measured palette, seven distinct values maximum across the build:
- `#fff` — primary foreground text, borders, icons, and edge lines on coloured fields.
- `#000` — dark project-field background and dark theme base.
- `#03a` — saturated cobalt blue used as the light-theme background field. Despite the theme label, this is a deep blue field carrying white text.
- `#ffffff1a` — faint translucent white for hairline outlines around media and service panels.
- `#ffffff4d` — stronger translucent white for pill borders, button borders, and the muted half of gradient-clipped service titles.
- `#ffffff05` — barely visible white wash inside hovered or focused pill buttons.
- `#00000080` — translucent black disc behind the circular media play/pause control.

No other hex values should appear. Selection colour, focus rings, placeholder fills, progress strokes, and scrollbar styling, if styled at all, must reuse the values above. In dark colour-scheme preference, the blue field may deepen toward black while white foreground remains; keep contrast high and never place blue text on black at small sizes.

Typography has two voices. The base voice is a clean neo-grotesque sans, regular and medium weights, tight tracking on display sizes, comfortable line height for body copy. The counter-voice is an elegant light serif with soft bracketed serifs, used for the second word of the wordmark, lead paragraphs, selected heading words, and list details; serif display words sit slightly larger than neighbouring sans words and may be optically offset downward. Small labels are uppercase sans with modest letter spacing. A monospace fallback appears only for tiny technical details if needed; do not build a terminal aesthetic around it.

Fluid scale, described from measured clamps: body text grows from roughly 16px toward 24px; lead serif text from roughly 18px toward 28px; the hero title from roughly 64px toward 252px; section titles from roughly 42px toward 120px; small captions and pills from roughly 12px toward 16px. Use viewport-aware clamps with the same spirit so type scales continuously rather than jumping at breakpoints. Headings use tight leading near or below 1.0, body copy uses relaxed leading, and captions stay compact.

Layout constants: content column maxes near 87rem with fluid side padding; narrow text columns near 35em; the intro statement column clamps roughly between 20rem and 31.25rem. Section vertical padding is generous and fluid. A fixed inset edge border, fluid in thickness, surrounds the viewport in the current foreground colour; content sits inside that border. Corner radius is restrained: about 3px on media and service panels, fully rounded pills and buttons.

A fixed background canvas sits behind content, non-interactive for pointer events, suggesting a subtle animated grain, gradient drift, or light field. Keep it abstract and low contrast so white text stays legible. A custom cursor may appear on fine pointers only: a small difference-blend ring following the pointer, scaling up over links and buttons and compressing while pressed. Never hide the native cursor in a way that harms usability, and disable the custom cursor on touch devices.

## §2 Fixed chrome: edge border, rotated wordmark, scroll cue
Four fixed edge bars form a viewport border: top, left, right, and bottom, each thickness fluid between roughly 10px and 22px, coloured with the current foreground, pointer-events disabled, layered above content. On load, the top, left, and right bars scale in from their respective origins; the bottom bar is present without the same entrance transition. Respect safe-area inset at the bottom on mobile browsers.

Navigation is almost invisible by design. A fixed wordmark link sits at the top-right, rotated 90 degrees so it reads vertically along the right edge, inside the border thickness offset. The wordmark pairs a medium sans first word, "Vela", with a serif second word, "Studio", in a single line. It links back to the intro anchor and smooth-scrolls there. There is no menu button, no list of section links, and no header bar. Padding around the rotated link gives a generous tap target despite its small visual size.

A circular scroll cue is fixed at bottom centre, half-sunk below the viewport edge so only its upper arc and rotating text feel visible. The cue is an SVG circle path carrying repeated uppercase text, "Scroll · Scroll · Scroll · Scroll · Scroll ·", at about 12px with slight letter spacing, inside an 8em square. It links to the works anchor. It starts transparent, fades in after the intro settles, and should fade away or dim after the visitor scrolls meaningfully. Rotation of the circular text, if implemented, is continuous and slow; exact period was not recorded.

## §3 Intro — full-height blue opening
The opening section fills at least the full small-viewport height, centres its content, and carries the blue field with white text. Behind everything, a huge two-line title is centred absolutely, pointer-events disabled, clipped by its wrapper: first line "Vela" in medium sans, second line "Studio" in light serif, slightly larger and offset. Letter spacing is tight, around -0.02em. The title begins transparent and is revealed by script; if scripting fails, content must still become visible rather than staying blank.

Lower in the viewport, a narrow centred statement block holds a serif lead paragraph: "Creative web development partner for agencies and designers — transforming visions into exceptional experiences." Beneath it, an underlined text link reads "Discover Works" and smooth-scrolls to the project section. Link underlines are background-size animated rather than plain text decoration, growing or shifting on hover and focus.

As the visitor begins scrolling, the two title lines drift apart vertically, the statement block moves and fades with scroll progress, and the works section slides up over the tail of the intro with a negative top margin near -25svh. Exact scroll-linked distances and easing for this parallax were not recorded as discrete durations; implement with scroll progress mapping and keep it smooth, reversible, and free of layout thrash. The overall impression is a title that opens like curtains while the dark project field rises into view.

## §4 Selected Works — dark field, eight projects
The works section switches the page field to black. The background-colour change on the main content wrapper is measured at 500ms linear, triggered as sections with different colour themes cross the viewport. White text and the white edge border persist, so the transition reads as the room darkening rather than a theme toggle.

A large section heading pairs sans and serif: "Selected" in sans, "Works" in offset serif, at the fluid section-title scale. Below, a media grid holds eight projects. On wide screens the grid uses two columns with fluid gaps; odd items align toward the right of their cell, even captions may extend wider than their media. Large items cap near a width derived from a 420px height budget and their aspect ratio; small items occupy a fraction of viewport width on desktop and half the column on smaller screens, with square aspect for the smallest tiles. Media objects use cover fitting, 3px radius, and a hairline translucent outline. Captions sit below media at small size: project name, an em-dash-like separator, category, then a short descriptor line, ending with a small external-arrow icon.

The eight fictional projects, in order:
1. "Harbour Residences — Website" — "Residential launch page with an interactive 3D building." Large video placeholder.
2. "Northcloud — Website" — "Site and knowledge base for a regional cloud provider." Large video placeholder.
3. "The Identity Kit — Website" — "Exclusive template, recognised with site-of-the-day and developer honours." Large video placeholder.
4. "Atelier × Vela — Templates" — "Collaboration with a partner design studio." Small image placeholder.
5. "Verdant Finance — Website" — "Renewable-energy finance platform." Small square image placeholder.
6. "Atelier Goods — Online Shop" — "Hosted storefront for a boutique fragrance and essentials label." Large video placeholder.
7. "Marta Keller — Website" — "Scroll-driven single page for a lawyer." Large video placeholder.
8. "Atelier Studio — Website" — "Studio portfolio, recognised with site-of-the-day and developer honours." Large video placeholder.

Each caption is a link to a `.example` destination. Hovering a caption link animates its underline background over 300ms and nudges/fades the external-arrow icon over 250ms. Video placeholders include a centred circular play/pause control: a translucent black disc near 3em diameter with slight backdrop blur, glyph centred, and a thin circular progress ring rotated so progress starts at top. The control fades and scales in on hover, focus, pause, or hint states, and fades out while playing and idle. Clicking toggles play and pause; glyphs cross-fade with a slight blur and scale. In the placeholder build, toggling may animate a progress ring and swap glyphs without real video. Autoplay, if any, must be muted, inline, and paused off-screen; a static labelled placeholder is equally acceptable.

Project tiles and captions reveal on scroll: rising slightly and fading in as they enter. Exact reveal duration and stagger were not recorded as discrete measured values in the rendered capture; script literals suggest short sub-second reveals, but treat timing as unrecorded and keep reveals under a second with a soft ease-out. Never leave tiles permanently hidden if scroll scripting fails.

## §5 Services — blue field, four translucent panels
The services section returns to the blue field, fills at least full viewport height, and centres a container. A large heading reads "Services" in the sans/serif pairing style, followed by a responsive grid of four panels. The grid auto-fits columns with a minimum near 420px where space allows, collapsing to a single column on narrow screens, with fluid gaps.

Each panel is a flex column with generous fluid padding, 3px radius, hairline translucent border, and a very slight backdrop blur over the blue field. Panel titles use gradient-clipped text: the foreground half and muted translucent half split across a 200%-wide gradient whose position is driven by scroll progress, so titles appear to fill with solid white as the visitor scrolls. Keep a solid-white fallback for browsers without background-clip text support. Below each title, a serif lead paragraph describes the service. At the panel foot, a wrapping row of outlined pill tags names deliverables; pills use small text, 1em radius, translucent border, and compact padding.

The four fictional services:
1. "Web Development" — "Tailor-made web solutions built on modern technology. Reliable engineering focused on performance, usability, and your business needs." Pills: Websites, Shops, Platforms.
2. "Visual Builder Development" — "Polished builder-based websites with flexible content management, refined motion, and custom integrations. Easy to manage, maintain, and evolve." Pills: Websites, Templates, Official Expert. The expert pill may carry a tiny glyph before its label.
3. "Product Partnership" — "Working alongside your team for dedicated sprints or a set period, applying senior-level expertise to complex challenges and raising product quality." Pills: Architecture, Automations, Code Reviews.
4. "Motion Design" — "Purposeful motion that makes your website feel responsive, brings interactions to life, and guides users toward meaningful actions." Pills: Interactions, Animations, Transitions.

Panels, lead paragraphs, and pill groups reveal on scroll in sequence. Exact stagger was not recorded; a short cascade is appropriate. Pills are mostly labels, not links, except where a pill clearly acts as a credential link; interactive pills need focus styles matching hover.

## §6 Marquee interlude — half-height statement
Between services and contact sits a half-viewport-height blue section. A marquee band repeats the wordmark pairing, "Vela Studio", with the second word in serif, travelling horizontally in a seamless loop. Below or within the same centred composition, a serif lead line reads: "Digital motion starts here. Let us talk about your next project." Keep the marquee type large but quieter than the hero, white on blue, with no badges, logos, or additional copy. Marquee speed and loop duration were not recorded; choose a slow, constant drift, pause it under reduced-motion preferences, and ensure duplicated marquee content is hidden from assistive technology.

## §7 Contact — full-height outro
The contact section fills at least full viewport height on the blue field, centred, with a visually hidden heading for assistive technology. The dominant element is a huge pill-shaped contact button labelled "Contact" at section-title scale. Its border layer sits behind the label: 2px translucent border, fully rounded, slight backdrop blur. On hover or keyboard focus the border brightens to solid foreground, fills with the faintest white wash, and scales to about 1.02; while pressed it compresses to about 0.97 with a faster transition. The button links to `mailto:hello@vela-studio.example`.

Beneath the button, a serif lead line reads "Available for freelance work." Then a line-grid of contact details separated by hairlines: a row pairing a small circular portrait placeholder labelled `[Portrait placeholder — Mara Voss]` with the name "Mara Voss", the wordmark in serif detail, and "Lakeside City" as the fictional location; further rows list "Email" linking to the `.example` address, "Social" linking to `https://social.example/vela-studio`, and "Partner of" naming fictional "Atelier Studio" with an external-arrow icon. External-arrow icons in these rows share the link hover behaviour: underline shift plus icon nudge. Keep rows left-aligned within a narrow centred column, small text, generous row padding, hairlines in translucent white.

There is no footer beyond this outro: no sitemap, legal links, copyright line, or back-to-top button. The rotated wordmark and scroll cue remain the persistent chrome until the end.

## §8A Motion Table
Measured values only. Durations are milliseconds; easings are given as cubic-bezier equivalents where measured.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load, before scroll | Top, left, right edge bars | Scale from collapsed to full along their axes | 1500ms | cubic-bezier(0.87, 0, 0.13, 1) |
| Section colour theme changes while scrolling | Main content wrapper | Background colour cross-fades between blue and black fields | 500ms | linear |
| Hover / focus on text link | Link underline layer | Background-size underline grows/shifts | 300ms | cubic-bezier(0.25, 1, 0.5, 1) |
| Hover / focus on text link | External-arrow icon | Opacity and transform nudge | 250ms | cubic-bezier(0.25, 1, 0.5, 1) |
| Hover / focus / pause / hint on video tile | Circular play-pause disc | Opacity in, scale from 0.9 to 1 | 300ms | cubic-bezier(0.25, 1, 0.5, 1) |
| Play/pause toggle | Play and pause glyphs | Cross-fade with blur and scale | 150ms | cubic-bezier(0.25, 1, 0.5, 1) |
| Hover / focus on pill contact button | Button border layer | Scale to 1.02, border brightens, faint fill | 300ms | cubic-bezier(0, 0.55, 0.45, 1) |
| Press on pill contact button | Button border layer | Scale compresses toward 0.97 | 150ms | cubic-bezier(0, 0.55, 0.45, 1) |
| Custom cursor activation | Cursor ring | Opacity in | 300ms | cubic-bezier(0.25, 1, 0.5, 1) |
| Hover over link/button, fine pointer | Cursor ring inner disc | Scale toward 1.3; pressed state toward 1.0, resting pressed toward 0.7 | 300ms transform, 200ms opacity | cubic-bezier(0.25, 1, 0.5, 1) |
| Background canvas state change | Fixed background canvas | Opacity shift | 150ms | ease-in-out |

Not recorded: hero title entrance timing, scroll-cue fade and rotation period, scroll-linked title separation, tile and panel reveal durations and staggers, marquee loop period, smooth-scroll physics, and service-title gradient fill rate. Implement each restrainedly, tie scroll effects to scroll progress where described, and do not claim invented timings as measured. Reduced-motion mode should remove marquee drift, parallax separation, custom cursor scaling, and large reveals while keeping colour-field changes instant or near-instant.

## Responsive
Desktop capture viewport was 1440×900; mobile capture viewport was 390×844, and both rendered the full page with genuine motion observed. Page height grows on mobile as grids stack. Breakpoints cluster near 40em for grid and caption changes and near 60em for wider arrangements; fluid type and spacing do most of the work between breakpoints.

On narrow screens: the hero title still spans most of the width across two lines; the statement column keeps side padding inside the edge border; the works grid becomes a single column with large tiles full width and small tiles at half width; captions stop extending beyond their media; services stack in a single column; the contact button scales down with fluid type and remains fully tappable; the rotated wordmark stays at the right edge without overlapping the hero title; the scroll cue stays centred and half-sunk. Media height caps near 420px on larger screens; on mobile, aspect ratio governs height so tiles never become slivers.

Pointer behaviour splits by capability: hover effects and the custom cursor apply only with hover-capable fine pointers; coarse pointers get tap targets, visible play controls on paused or hinted tiles, and no hover-dependent content. Test at 390×844 and 1440×900 at minimum, plus a short landscape viewport to confirm the intro statement and scroll cue do not collide.

## What does not exist
- No header navigation bar, menu overlay, or section link list beyond the rotated wordmark and scroll cue.
- No hero photograph, hero video, logo wall, statistics band, or call-to-action pair in the intro beyond the single "Discover Works" link.
- No project detail pages, case-study modals, filters, search, or pagination; eight tiles maximum.
- No pricing, packages, process timeline, testimonials, team grid, or FAQ.
- No contact form, calendar embed, map, or office address beyond a city name.
- No blog, newsletter, social feed, or footer sitemap.
- No cookie banner, consent dialog, popup, toast, or chat widget.
- No light mode toggle; colour fields change by section, not by user control.
- No extra hues, gradients beyond the service-title text fill and subtle background canvas, drop shadows, or heavy card elevation.

## Build
Build as a static single page with semantic landmarks: navigation landmark for the rotated wordmark, main wrapper carrying the animated background colour, five sections (intro, works, services, interlude, contact), figure and figcaption for project tiles, and lists for pills and contact rows. Use CSS custom properties for the seven palette values, fluid type and spacing scales, and the measured easing curves. Implement section colour theming by observing which themed section crosses the viewport centre and toggling the wrapper background, letting the 500ms linear transition smooth the change; also update edge-bar and chrome colour if foreground ever changes.

Smooth scrolling for anchor links should respect reduced-motion preferences. Scroll reveals can use an intersection observer adding a visible class; content must be visible by default if scripting is unavailable, so gate initial hidden states behind a script-added class. The background canvas, if built with canvas or WebGL, must pause when the tab is hidden, cap pixel ratio for performance, and degrade to a flat blue field on failure. Video placeholders should lazy-load, preload metadata only, and pause off-screen. Keep total page weight lean: the design achieves richness through type, colour, and motion rather than imagery.

Accessibility requirements: visible focus rings reusing the white palette with offset so they read on blue and black; aria labels on play/pause controls describing the project; decorative marquee duplicates and arrow icons hidden from assistive technology; sufficient contrast for small white text on blue and black; touch targets at least 44px for links, pills that act as links, and media controls; heading order with a single h1 in the intro and section headings thereafter.

## Verify
- Load at 1440×900: blue intro, huge two-line title, statement and link visible, rotated wordmark at right edge, circular scroll cue half-sunk at bottom centre, edge border complete on all sides after the 1500ms entrance.
- Scroll slowly: title lines separate, dark works field rises and the wrapper background cross-fades over about 500ms, eight project tiles reveal with captions and arrow icons, then blue returns for services.
- Hover a caption link: underline animates near 300ms and arrow nudges near 250ms. Hover a video tile: play disc fades/scales in near 300ms; toggle it and confirm glyph cross-fade near 150ms and progress ring behaviour.
- Check services: four translucent panels, gradient-filled titles responding to scroll, pill rows pinned to panel feet, single-column stacking on narrow widths.
- Pass the marquee interlude and reach contact: huge pill button scales on hover/focus near 300ms and compresses on press near 150ms, availability line, portrait placeholder row, email/social/partner rows with working `.example` links.
- Resize to 390×844: no horizontal scrolling, hero fits, grids stack, small tiles sit at half width, rotated wordmark and scroll cue remain clear of content, edge border respects safe areas.
- Keyboard-only pass: wordmark, scroll cue, discover link, captions, media controls, contact button, and contact rows are reachable in logical order with visible focus.
- Reduced-motion pass: marquee, parallax, custom cursor, and large reveals are stilled; content remains fully readable.
- Palette audit: search the build for hex values and confirm only the seven values in §1 appear. Copy audit: fictional names throughout, `.example` links only, labelled placeholders, and no banner or popup anywhere.
