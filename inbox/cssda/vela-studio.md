---
title: Pullarchive Studio — An Archive of the Quiet Pull Between Brands and People
sourceUrl: https://www.grava-design-studio.com/
siteType: Agency & Studio
author: agot
tags: design studio, archive index, intro film, editorial serif, scroll reveal
---

# Pullarchive Studio — An Archive of the Quiet Pull Between Brands and People

## Role

You are a senior front-end engineer and motion designer building a single-page studio site that behaves like a numbered research archive. You care about exact timing values, restrained grey palettes, oversized serif wordmarks, and the feeling that every section is a filed record rather than a marketing block. You build with semantic HTML, modern CSS custom properties, and a small amount of JavaScript for scroll reveals, a custom cursor follower, an intro film gate, and a character-grid curtain. You do not invent extra pages, shops, booking flows, or dashboards.

## Goal

Build one long homepage for Pullarchive Studio, a fictional independent design studio for brands, websites, and digital experiences. The page opens behind a full-screen intro state with a muted film placeholder, a temporary-access readout, and a skip control. After the intro, a fixed header carries the wordmark and three split-letter controls labelled Index, Contact, and EN. The body is organised as five numbered archive records: Work, Philosophy, Studio, Team, and Contact. Six selected projects sit inside the Work record as large editorial rows with placeholder media. A short philosophy statement, a studio method statement, four investigator-style team profiles, and a contact record close the page. The visual language is pale grey paper, near-black ink, hairline rules, small mono-flavoured labels, and very large serif display type.

## Rules

- Everything is fictional: the studio name, project names, people, places, numbers, and copy in this specification are invented and must be used as written or kept equally fictional. Do not substitute real brands, real client names, or real people.
- Media is never real photography or real film. Every image, film, portrait, and texture is a labelled placeholder box with its aspect ratio and a short description of what would sit there, drawn with flat grey tones and a centred caption.
- No currency symbols or currency codes anywhere. If a figure is needed, write the amount in words.
- No phone numbers anywhere. The only contact address is the fictional mailbox archive@pullarchive.example shown mid-sentence in the contact record, never as the final token of a sentence.
- Motion values are exact. Use the millisecond durations, delays, staggers, and easing curves in the motion table; do not round them into generic fades.
- Honesty caveat to preserve in your build notes: this specification was assembled from served HTML, CSS, and JavaScript plus a headless rendered-motion capture, with no live browser session. The intro state held scroll locked during capture, so states past the intro gate are specified from measured CSS and JavaScript literals rather than from a triggered live pass, and mobile behaviour is partly derived from media queries. Record that caveat in a comment at the top of the main stylesheet.
- Respect reduced motion everywhere: every reveal, curtain, cursor follower, and film gate must have the reduced-motion fallback named in the motion table.
- Keep the page usable with JavaScript disabled: all archive records, project rows, and contact text must be readable, and the intro gate must not trap content.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet custom properties and utility classes:

- Paper grey, the page background: #dedede.
- Pale panel grey, used for the lightest surfaces and the top of the hero gradient: #f4f4f4.
- Mid label grey, used for archive numbers, captions, and the character-curtain glyphs: #999999.
- Secondary text grey: #666666.
- Ink, the primary text and dark panel colour: #131313.
- Pure black, reserved for the deepest placeholder boxes: #000000.
- Pure white, used on dark panels and inside the hero gradient: #ffffff.
- Charcoal overlay tint at fourteen percent opacity over blur, from the base tone #2b2b2b: use rgba(43, 43, 43, 0.14) with a 14px backdrop blur for the intro veil layers.
- Hairline grey for rules and borders: #e0e0e0, with a slightly cooler variant #e0e2e6 for panel edges.
- Mobile browser chrome tints, if theme colours are declared: #f2f2f4 at the top and #e5e6e8 at the bottom.
- Character-curtain background: #eaeaec, with glyphs in #999999.

There is no accent colour. The entire identity is grey scale; saturation appears only inside placeholder media descriptions, never in interface chrome. The hero background is a linear gradient at 97 degrees from #ffffff at zero percent to #dedede at 102.81 percent.

Type system:

- Display serif: a high-contrast Didone-style serif, loaded as a variable font with a local serif fallback. Use it for the giant wordmark, archive headings, project titles, and the philosophy statement.
- Text serif: a second serif with broad language coverage for body copy and long project descriptions, weight 300 to 600.
- Sans fallback stack for interface labels: the system sans stack beginning with the platform default, then Segoe UI, Roboto, Helvetica Neue, Arial.
- Mono stack for archive codes and readouts: the system mono stack beginning ui-monospace, then SFMono-Regular, Menlo, Monaco, Consolas.
- A fluid unit drives most sizes: one unit equals the smaller of viewport width and 180 percent of viewport height, divided by 1440. A title unit equals the smaller of viewport width and 1920px, divided by 1440, plus a gentle extra term beyond 1920px. At a 1440px wide desktop, one unit is 1px.
- Type scale tokens in pixels: 10, 12, 14, 16, 18, 20, 24, 28, 32, 40, 44, 60, and 100. Body copy sits at 16px to 18px units; archive labels at 12px units; the hero wordmark line at 40 title-units; section display lines scale with the unit at 40, 48, and up to 100 for the largest statement.
- Weights: light 300, normal 400, medium 500, semibold 600. Letter spacing on split-letter controls is wide and even; archive codes are uppercase with tabular figures where available.
- Page margin token: clamp(20px, viewport width divided by 72, 40px). Content maximum width: 1360px. Corner radii tokens: 2px, 4px, 8px, 12px, 16px, 20px, 24px, 28px, and 32px; media placeholders use 12px to 20px, small chips use 4px to 8px.

## §2 Intro gate and access readout

The first paint is a locked intro state, one viewport tall, with scroll disabled until the gate resolves. Layers, back to front:

1. A full-bleed muted film placeholder box labelled as the intro film, object-cover, centred origin, with a skip control. The film is decorative and hidden from assistive technology.
2. Two fixed veil layers above the film: a charcoal tint layer at rgba(43, 43, 43, 0.14) with 14px backdrop blur, and a plain block layer. Both fade out together late in the sequence; see the motion table for the exact 720ms linear fade with a 1500ms delay that was rendered in capture.
3. A character-grid curtain: a canvas element, aria-hidden, painting a field of small glyphs in #999999 on #eaeaec. It sits idle until the gate transition, then sweeps away. Provide a static glyph-grid placeholder if canvas is unavailable.
4. The access readout, set in small mono type: a welcome line reading Welcome, Temporary Investigator; a status line reading Temporary investigator P_U0412; a line reading Requesting temporary access; a line reading Connecting archive; then Temporary application approved; and a percentage counter beginning at 0 percent. The counter and status lines cycle while the film plays. Keep the readout in one corner with generous leading so it reads like a terminal log, not a spinner. There is no spinner graphic anywhere.
5. A Scroll Down control and a Skip Video control, both plain text buttons in 12px-unit labels. Skip Video ends the gate immediately; Scroll Down is inert until the gate resolves, then scrolls to the Work record.

When the gate resolves, the veils fade, the curtain sweeps, scroll unlocks, and the fixed header fades in. If the visitor prefers reduced motion, skip the film and curtain entirely, show the readout already approved, and unlock scroll at once. If JavaScript is disabled, the gate markup is hidden and the page begins at the header.

## §3 Fixed header

The header is fixed to the top, inset by the safe-area top plus 12px on small screens and by the page-margin token from the medium breakpoint up. It uses mix-blend-difference from the medium breakpoint so it inverts over dark panels. Contents, left to right: the wordmark Pullarchive Studio as a button that returns to the top; then three split-letter controls labelled Index, Contact, and EN. Each split-letter control renders its label twice, letter by letter, stacked in an overflow-hidden mask so hover rolls the letters upward one at a time; the duplication is presentational and the accessible name is the plain word. Index opens an overlay list of the five archive records; Contact scrolls to the contact record; EN is a language toggle that visually switches state without changing copy in this build. Header text is ink on paper before blending. The header starts transparent and fades to full opacity over 500ms with the ease-out curve cubic-bezier(0, 0, 0.2, 1); under reduced motion it appears with no transition.

## §4 Hero

Below the gate, the hero is a near-full-viewport panel on the 97-degree white-to-grey gradient. The giant wordmark Pullarchive Studio is set in the display serif at 40 title-units, split across lines with wide word spacing, and appears twice in the markup pattern: once as the visible heading and once as a masked duplicate used by the reveal, with the duplicate hidden from assistive technology. Under it, a two-line descriptor in 18px to 20px units: Independent design studio, then for brands, websites and digital experiences. A small line near the bottom edge reads Pullarchive, a studio for the quiet pull, set in 12px mono uppercase. The hero media is one wide placeholder box, sixteen by nine, labelled as a material plaque still life, placed low in the panel so the wordmark dominates. Lines of hero type reveal with the line-mask rise described in the motion table: each line starts translated down by its full height inside an overflow-hidden mask and settles over 1200ms with a 50ms stagger between lines.

## §5 Archive record one: Work

The Work record opens with a hairline rule, then a heading row: the code Archive PA_001 in mono 12px, the word Work in display serif at 40 units, and a right-aligned count of six projects. Six project rows follow. Each row is a link with a large placeholder media box, a project title in display serif at 28px to 32px units, and a paragraph of 16px body copy. Rows alternate media left and text right, then text left and media right, on desktop; on mobile they stack media above text. The six fictional projects:

1. The Orchard Moment: a practice programme about machine creativity. Copy explains an integrated programme on artificial intelligence and creativity, using the orchard as a symbol across classical art, pop culture, and the history of technology, retelling creation, cognition, seeing, and technical change, then extending into brand, posters, a website, a mobile microsite, and motion, turning a single event into a lasting brand experience. Placeholder: saturated orchard still life, four by three.
2. Future Creative 2030: a three-dimensional visual experiment centred on digital-native creative culture. Saturated colour, exaggerated characters, and textile textures portray young creators moving between phones, fashion, music, and everyday objects; character design, scene building, materials, lighting, and editorial layouts combine with motion clips into one continuous visual narrative. Placeholder: character lineup render, sixteen by ten.
3. Northbank Digital Visual Reframing: a finance website rebuilt around a complete digital brand refresh, redefining homepage, products, safety, and brand information. New three-dimensional assets, material language, colour, and staged composition give the brand a character distinct from traditional finance and turn the site from a functional information carrier into a recognisable digital brand interface. Placeholder: staged product render on pale grey, four by three.
4. Design Operations Field Notes: in the first half of the year the studio started an internal design-operations practice. The aim was direct: keep up with fast-changing machine capability, help people extend their work, and turn scattered personal experiments into a shared team ability. Placeholder: notebook and screen collage, three by two.
5. Northbank Ninth Anniversary Visual System: a visual design developed around a ninth-anniversary theme, Nine Years Moving Forward Together. Placeholder: anniversary key visual with numeral nine, sixteen by nine.
6. Cross-Market Rebuild: a shared website architecture for businesses across markets, covering page structure, visual design and interaction, design components, development modules, and the rules for delivering copy, with each market adapting brand, business, and local content on the common base. Placeholder: modular grid diagram, four by three.

Hovering a project row on a fine-pointer device shows a small floating preview chip that follows the cursor with the lag described in the motion table, and the row title colour transitions over 150ms. Media inside rows reveals with a 1200ms masked rise; bars and rules scale in over 1200ms.

## §6 Archive record two: Philosophy

The Philosophy record, code Archive PA_002, is a dark panel in ink #131313 with paper text. The statement is set in display serif at up to 60 units, line by line: We keep seeing the same thing. Some brands stick. Some products get chosen. And some experiences earn trust. That quiet pull is what we call — Attraction. The final word is the largest on the page, up to 100 units. Each line reveals with the 1200ms masked line rise and 50ms stagger. No media in this record; the type is the image. Keep generous vertical padding, at least 18 percent of viewport height top and bottom on desktop.

## §7 Archive record three: Studio

The Studio record, code Archive PA_003, returns to paper. Three statement blocks, each with a small mono label and a display-serif line at 32px to 44px units. First: Understand what creates connection, Create a pull people can feel. Second: We want to turn this invisible connection into design people can truly feel. Third, under the label How we work: From finding direction and building systems to shaping visuals and experiences, we help brands turn unclear ideas into a design system that lasts. Words in these lines reveal individually: each word starts at seventy-five percent vertical offset and zero opacity, settling over 800ms with a 50ms stagger per word. A wide placeholder box labelled studio table with printed proofs, twenty-one by nine, sits between the second and third blocks.

## §8 Archive record four: Team

The Team record, code Archive PA_004, lists four people as investigator files. Each file is a column with a portrait placeholder box, three by four, labelled with the role; a mono line Investigator _01_ and the role; then Name and Focus lines in 14px to 16px text. The fictional team: Investigator _01_, Navigator, name Mara Venn, focus spots the real problem and sets direction. Investigator _02_, Builder, name Tomas Rey, focus turns ideas into clear, scalable systems. Investigator _03_, Explorer, name June Park, focus keeps testing new visual and creative moves. Investigator _04_, Connector, name Alba Moreau, focus brings people, products, and experiences together. Columns are separated by hairlines; on mobile they become a two-by-two grid, then a single column under 480px. Portraits are grey placeholder boxes with initials, never photographs of people.

## §9 Archive record five: Contact

The Contact record, code Archive PA_005, closes the page on paper with a large display-serif invitation: Every project begins with a survey of attraction. Three qualifier lines follow in 20px to 24px units: If you are building a new brand. Advancing a brand upgrade. Reshaping products and digital experience. Then a Get in touch with us control, large, underlined with a hairline that thickens on hover. A sentence beneath carries the mailbox: Write to archive@pullarchive.example with a short note about the project and the team replies within two working days. The footer line repeats the wordmark and descriptor: Pullarchive Studio, independent design studio for brands, websites and digital experiences, set small in mono uppercase, with a back-to-top control. There is no form, no map, and no social row in this record.

## §8A Motion Table

Capture honesty for this table: rendered events were captured headlessly at 1920 by 1000 with the Animation domain. The standard load variant timed out; a domcontentloaded variant with a twelve-second wait recorded zero events because the intro gate held scroll locked at one viewport height; an interact variant that attempted the skip control and wheel-scrolled recorded two genuine events; a long-wait variant with film media blocked recorded ten genuine events. No consent, loader-spinner, skeleton, shimmer, or autofill artefacts were present to exclude; the access readout is part of the design, not an artefact. Rows are labelled CDP-rendered, CSS-measured, or JS-literal. Where rendered easing differs from the declared utility, both are recorded.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Intro gate resolving | Two fixed veil layers, opacity | 1 to 0 | 720ms, delay 1500ms, no stagger, eight rendered instances across both layers | linear, rendered exactly as declared | Scroll locked until fades complete | CSS transition; free alternative is a plain CSS transition with no library | Veils removed instantly, no fade | CDP-rendered |
| 2 | Gate resolved | Fixed header, opacity | 0 to 1 | 500ms, delay 0ms | cubic-bezier(0, 0, 0.2, 1), the ease-out token, rendered as declared | Fixed, mix-blend-difference from medium breakpoint | CSS transition; free alternative is CSS only | Transition none, header simply present | CDP-rendered |
| 3 | Hover or focus on a header or row control | Control text colour | Paper-side grey to ink #131313 | 150ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1), the default transition timing, rendered as declared | None | CSS transition-colors; free alternative is CSS only | Colour change still applies, duration kept at 150ms or removed | CDP-rendered |
| 4 | Section entering viewport | Masked text lines, transform and opacity | Translated down one full line height, opacity 0, to settled, opacity 1 | 1200ms, stagger 50ms per line | power2 in-out family from the tween defaults | IntersectionObserver root margin 0px 0px 80px 0px, threshold 0, once | GSAP with ScrollTrigger; free alternative is IntersectionObserver plus CSS transitions | Lines shown settled with no transform | JS-literal |
| 5 | Studio statement entering | Individual words, transform and opacity | Vertical offset seventy-five percent, opacity 0, scale 1, to offset 0, opacity 1 | 800ms, stagger 50ms per word | power2 out family | Same observer pattern, once | GSAP; free alternative is CSS animation with per-word delay custom properties | Words shown settled | JS-literal |
| 6 | Record heading entering | Hairline bar, scale X | 0 to 1, origin left | 1200ms, delay 0ms | power2 in-out family | Observer triggered, once | GSAP; free alternative is a CSS keyframe on an in-view class | Bar shown at full width | JS-literal |
| 7 | Project row entering | Media inner wrapper, transform and opacity | Masked rise to settled | 1200ms, delay 0ms | power2 in-out family | Observer triggered; deferred media variant waits for load, snapshot variant sets instantly | GSAP; free alternative is IntersectionObserver plus CSS | Media shown settled | JS-literal |
| 8 | Pointer moving over project index | Floating preview chip, x and y | Follows pointer with 12px offset on both axes | 180ms catch-up per axis | power2.out | Pointer only, fine-pointer devices | GSAP quickTo; free alternative is requestAnimationFrame lerp | Chip disabled, rows remain plain links | JS-literal |
| 9 | Pointer entering or leaving a row | Preview chip visibility, autoAlpha | 0 to 1 and back | 200ms | default tween ease | None | GSAP; free alternative is CSS opacity transition | Chip disabled | JS-literal |
| 10 | Index overlay opening | Overlay panel opacity and inner transform | Opacity 0 to 1 while inner settles from offset | Opacity 600ms, transform 700ms, simultaneous | Opacity linear, transform expo.out | Overlay locks body scroll while open | GSAP timeline; free alternative is CSS transitions on an open class | Panel appears instantly | JS-literal |
| 11 | Page scroll after gate | Smooth scrolling of the whole page | Native wheel input eased into continuous scroll | Continuous, lerp-based | Exponential smoothing | Lenis-style smoothing; anchor jumps for Index and Contact | Lenis; free alternative is native scrolling with scroll-behavior smooth | Native scrolling only | JS-literal |
| 12 | Hover on split-letter control | Stacked duplicate letters, transform | Each letter rolls up one line height in sequence | 300ms per letter, stagger 30ms | cubic-bezier(0.23, 1, 0.32, 1) | None | CSS transitions with per-letter delay; free alternative is CSS only | Letters swap instantly or stay still | CSS-measured |
| 13 | Any utility transition not otherwise listed | Colour, background, border, opacity, transform | State A to state B | 150ms default, 200ms, 300ms, and 500ms variants measured in the stylesheet | cubic-bezier(0.4, 0, 0.2, 1) default; ease-out token cubic-bezier(0, 0, 0.2, 1) for the 500ms variant | None | Tailwind-style utilities; free alternative is hand-written CSS | Durations collapse to 1ms under the reduced-motion media block | CSS-measured |
| 14 | Intro film playing | Film placeholder, transform | Slow scale from 1 to 1.04 across the gate duration | Gate-length, linear | linear | Scroll locked | Native video element in the original pattern; here a labelled placeholder with CSS transform | No film, gate skipped | CSS-measured |

Additional measured facts: the stylesheet declares no keyframe animations at all; all continuous motion is JavaScript tweening or CSS transitions. Reduced-motion blocks appear three times in the stylesheet, including a 1ms transition-duration collapse and transition-none utilities on the header. A no-preference block carries the normal-play transitions and must not be stripped. The rendered header fade used the ease-out token exactly as declared, and the veil fades rendered linear with the full 1500ms delay, matching their inline transition declarations; no rendered-versus-declared easing differences were observed in the ten genuine events.

## Responsive

Breakpoints measured in the stylesheet: 40rem, 48rem, 64rem, 80rem, and 96rem min-width steps, a max-width 767px block, a combined max-width 767px and min-height 860px block that repositions gate controls, and hover-capable fine-pointer rules from 768px. Mobile capture at 390 by 844 showed no horizontal overflow and a 28px heading size in the gated state, with body height locked to one viewport. Behaviour by range:

- Under 768px: page margin clamps to 20px; the fluid unit switches to viewport width divided by 390 for the viscose scale and a cover unit of the larger of width over 390 and height over 844 for gate geometry; project rows stack media above text; team files form two columns then one; split-letter controls shrink to 12px labels and the language toggle may drop to a second row; the cursor preview chip is disabled; hero wordmark wraps to three lines.
- 768px to 1279px: header uses the page-margin inset and blend difference; project rows alternate; team files sit four across with tighter gutters; philosophy statement caps at 44 units.
- 1280px and up: content caps at 1360px centred; the title unit gains its gentle beyond-1920px term so the wordmark keeps growing slowly on very wide screens without exploding; philosophy final word reaches 100 units.
- Touch devices: hover rolls and preview chips never trigger; tap targets are at least 44px tall; the skip control is reachable without scrolling.

## What does not exist

No shop, cart, checkout, pricing table, or currency figure. No booking calendar, form fields beyond the single mailbox sentence, newsletter signup, search box, filter bar, or pagination. No blog index, case-study detail pages, or client logo wall. No social icons row, map embed, chat widget, cookie banner, or consent dialog. No dark-mode toggle; the dark philosophy panel is a section, not a theme. No spinner, skeleton screen, or shimmer loading state; the access readout is the only waiting language. No photographs of people and no real film footage; every visual is a labelled placeholder.

## Build

Build as a single static page: one HTML file, one stylesheet with the custom properties from section one, and one script. Structure the body as gate, header, main with hero plus five archive records, and footer line inside the contact record. Implement reveals with an IntersectionObserver that adds an in-view class, driving CSS transitions at the table values; if you use an animation library, GSAP plus ScrollTrigger is the measured stack, with Lenis for smooth scroll, and the free alternatives in the table are acceptable substitutes. The character curtain is a canvas that draws a grid of glyphs from a small character set in #999999 on #eaeaec and sweeps columns away when the gate resolves; keep it aria-hidden and pause it when off-screen. Split-letter controls are generated by script from their labels so the accessible name stays clean. The intro gate must resolve on skip click, on film end, after a maximum of twelve seconds, or immediately under reduced motion, and must never trap keyboard focus. Placeholder media boxes carry role img with an aria-label describing the intended visual. Keep total JavaScript small and dependency-light; no framework is required.

## Verify

Check the following before calling the build done. Header fade measures 500ms with cubic-bezier(0, 0, 0.2, 1). Veil layers fade over 720ms linear after a 1500ms delay. Control colour transitions measure 150ms. Line reveals run 1200ms with 50ms stagger; word reveals 800ms with 50ms stagger; bars and media 1200ms. The preview chip lags the pointer by a 180ms catch-up and fades in 200ms. The index overlay pairs 600ms linear opacity with a 700ms expo-out transform. Palette values match section one exactly, including #dedede paper, #131313 ink, and the 97-degree hero gradient. At 390 by 844 there is no horizontal overflow, the gate fits one viewport, and tap targets are at least 44px. With reduced motion emulated, the gate is skipped, reveals are settled, and no transition exceeds 1ms except deliberate colour changes. With JavaScript disabled, all five records and six projects are readable and no gate blocks the page. Search the built files for currency symbols, phone-number patterns, and any real brand or person names; there must be none. Confirm the mailbox appears once, mid-sentence, and that every media element is a labelled placeholder.
