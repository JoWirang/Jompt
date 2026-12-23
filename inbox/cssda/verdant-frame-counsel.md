---
title: Verdant Frame Counsel — Understand. Orient. Act.
sourceUrl: https://harrilemke.de/
siteType: Portfolio
author: tole
tags: brand-strategy, portfolio, scroll-motion, dark, typography
---

# Verdant Frame Counsel — Understand. Orient. Act.

## Role

You are a senior front-end designer-developer building a single-page personal brand-consultancy portfolio. You care about oversized condensed typography, a strict two-colour system, scroll-driven motion that never blocks reading, and honest placeholder media instead of borrowed photography.

## Goal

Build one long, dark, editorial page for a fictional independent brand adviser, "Verdant Frame Counsel", whose promise is turning complexity into clarity. The page must feel like a printed poster that learned to move: a persistent pale-green frame around the viewport, near-black sections throughout, huge uppercase display lines, numbered full-screen menu, stacked project panels, a career timeline, a looping audience word column, and a calm contact ending. All copy below is fictional and must be used as written or closely paraphrased; do not invent client logos, testimonials, prices, or statistics.

## Rules

- One page, semantic landmarks: skip link, header, nav dialog, main with labelled sections, footer, and one project detail dialog.
- No cookie or consent banner of any kind. No analytics, no external fonts loaded from a CDN you cannot guarantee, no stock-photo URLs.
- Every photograph or video is a labelled placeholder box (see each section) with a fixed aspect ratio, a visible caption naming what belongs there, and alt text describing the intended image. Never hotlink real imagery.
- Contact links use a `.example` address only, for example `hello@verdant-frame.example`, and booking buttons link to `https://booking.verdant-frame.example/` .
- Motion must respect `prefers-reduced-motion: reduce`: disable scrubbed transforms, loops, and reveals, and show all content in its final state.
- Keyboard users must reach every menu link, project opener, timeline entry, and accordion summary, with a visible 3px focus outline offset from the element.
- Do not add sections that are not specified here: no pricing table, no testimonial carousel, no blog grid, no newsletter form, no chat widget.

# Replica Specification

## §1 Palette and type

Measured palette, five values only: canvas black `#000000`, pale signal green `#c9f7b2` (frame, display type, buttons, rules), soft off-white body text `#e9eee6`, near-black `#1a1a1a` for hairlines and shadow tones on any light surface, and pure white `#ffffff` reserved for placeholder labels and the outlined hero line's fallback. The whole page is a dark scheme; there is no light-mode toggle. Hairline rules use the pale green at roughly 30% opacity. The scrollbar track matches the frame colour and its thumb is black with a green border, square corners.

Type character: display headings use a condensed, heavy grotesque in uppercase with tight negative letter-spacing (about -0.025em to -0.04em) and line-height near 1.02–1.12. Body and UI text use a neutral neo-grotesque sans, regular and bold weights, 16–18px, line-height about 1.55. Eyebrows are small (11–17px), semi-bold, letter-spaced about 0.12–0.14em, often uppercase. Section headings scale fluidly, roughly clamp(45px, 7.3vw, 110px) for major statements and clamp(28px, 3vw, 44px) for smaller ones; leads sit near 19–25px. Corner radius is mostly 0 — panels, cards, and the frame are square — with small 6px radii on buttons and full 50% / pill radii only on circular controls and the menu indicator.

## §2 Persistent frame and header

A fixed 10px pale-green border frames the entire viewport at all times (6px on narrow screens), pointer-events none, sitting above content but below dialogs. Body padding matches the frame size so nothing hides beneath it. The header is about 82px tall, black, with inline padding near 3.5%: a wordmark placeholder on the left (labelled box, roughly 201×35, reading "VERDANT FRAME"), a menu toggle in the middle or right showing the current section label plus a burger icon, and a small pill-shaped "Book a call" button on the right. The header sticks to the top inside the frame and its text colour adapts for contrast as dark and green sections pass beneath it; keep this simple by keeping the header black with green text throughout. A skip link "Skip to content" appears on focus.

## §3 Full-screen numbered menu

Activating the menu toggle opens a native dialog filling the viewport inside the frame, background pale green, text black, square corners. Top row repeats the wordmark and a "Close ×" control. Below, nine numbered links in large type, each prefixed by a two-digit index: 01 Start, 02 Brand counsel, 03 Projects, 04 About, 05 Way of working, 06 Who I work with, 07 AI and design, 08 Coaching and teaching, 09 Contact. A small pill indicator slides to the active section's row, and the header toggle label swaps to the current section name with a short vertical roll. The dialog bottom shows the `.example` email and a booking link. Menu links close the dialog and smooth-scroll to their section. Opening animates the panel in from slightly above with fading, staggered links; closing reverses faster (see §8A).

## §4 Hero — three-line poster with masked motion

The hero fills at least the viewport height minus the header, black background, padding roughly 56px top, 3.5% inline, 90px bottom. An uppercase eyebrow reads "Strategy. Communication. Design." Then the display title in three stacked uppercase lines at about 18.5vw, each line sized to fill the measure: line one "Understand." slightly enlarged (about 1.15em), line two "Orient." rendered as an outline only — transparent fill with a 1.5px pale-green text stroke (1px on mobile) — and line three "Act." largest at about 1.4em. A muted, looping, abstract green-wave video is masked to the glyph shapes of the title so motion plays inside the letterforms; in this build, replace the video with an animated placeholder: a labelled box behind the title is not acceptable — instead animate a subtle green gradient or drifting wave pattern clipped to the text via background-clip, and caption it in an aria-label as "Abstract green waves moving inside the headline". If clipping is unsupported, fall back to solid pale-green type with the outlined middle line. As the user scrolls away, the masked lines drift apart slightly and shrink a few percent, scrubbed to scroll position; under reduced motion they stay still. Below the title, a two-column row (gap about 8%): left, the adviser's fictional name and roles — "Maren Voss — Thinker. Catalyst. Maker." — plus a paragraph: "Companies, organisations and brands now move through permanent change. Design begins where people try to understand complexity." Right or beneath, two actions: a solid pale-green button "Book a free introductory call" and an underlined text link "Discover my work" pointing to the counsel section.

## §5 Statement

A full-width black section with generous vertical padding (about 95px top, 100px bottom). Eyebrow: "A question of attitude". A large statement heading: "Good design does not make things louder. It makes them clearer." followed by a lead paragraph: "I work where strategy, communication and design meet — where ideas take shape and complexity becomes clarity." The whole section scales from about 0.96 to 1.0, origin top-centre, scrubbed as it enters the viewport. No image here; type carries the section.

## §6 Brand counsel journey

Black section, padding about 140px vertical, overflow hidden, with a thin vertical "thread" line running down its length that draws or brightens with scroll progress. Intro eyebrow "Brand counsel", heading "Understanding brands.", and a lead: "The single element rarely explains itself. Only in the interplay of people, structures and conditions do patterns become visible and new perspectives possible." Then three stations, each pairing copy with a tall media placeholder (portrait-ish video box, labelled "Scroll-scrubbed abstract brand film, step one/two/three", with a poster frame drawn as layered green shapes). Station one, "Brand workshop": "Strong brands are not born from positioning on paper, but from shared understanding. Workshops create room for reflection and sharpen what a brand stands for — and what it does not." Station two, "Brand counsel": "Effective marketing begins long before individual measures. Analysing structures, processes and interfaces leads to clearer processes, better decisions, and communication with greater impact." Station three, "Strategy and design": "What attitude sits behind it? What story is told? What effect should it create? Design, for me, is not a result but a process of understanding." As each station crosses the viewport its media panel travels vertically, rotates from about -4 degrees to +4 degrees (alternating sign per station), and scales from 0.94 to 1.04, scrubbed with smoothing. A text link "Talk about your project" closes the section.

## §7 Projects — stacked panels and detail dialog

Heading block with eyebrow "Projects and perspectives", heading "Brands in motion.", and a text link "Talk about your project". Below, two full-width project panels stack: each panel is at least a viewport tall, sticks near the top as the next panel covers it, and carries a category eyebrow, a large title, a tagline, a short description, a wide image placeholder, and a circular "+" opener button at the right edge. Panel one (dark): category "Brand studio", title "North Pier Studio", tagline "Making brands visible.", description "Strategy, design and communication for a regional studio collective." Image placeholder labelled "Studio team at work, wide photograph". Panel two (light green surface, black text): category "Design and passion", title "Summit Pantry", tagline "For riders and food lovers.", description "Designs with an eye for detail and a taste for adventure." Image placeholder labelled "Poster design for an outdoor food label, square artwork". As a panel enters it fades from 0.35 opacity and rises 36px; as it is covered it tilts back slightly in 3D, scales down a touch, and dims, all scrubbed to scroll. The "+" button opens a modal dialog with the project title, a longer fictional description, the same placeholder artwork, and a button linking to `https://projects.verdant-frame.example/` ; the dialog enters rising 24px and scaling from 0.97, and leaves faster, sinking and shrinking (see §8A). Escape and a labelled close button dismiss it, returning focus to the opener.

## §8 About and career timeline

About: two-column grid (roughly 1fr / 1.05fr, gap 8%), top hairline rule. Left, a portrait placeholder (labelled "Portrait of the adviser at work, 3:2 photograph") that slides in from the left with a slight -4 degree rotation settling to 0, its inner image scaling from 1.14 to 1.0 and then parallaxing a few percent vertically as the section passes. Right, eyebrow "About", heading "Maren Voss — Thinker. Catalyst. Maker.", and copy: "For over twenty years I have worked as a communication designer for mid-sized companies and start-ups, helping them sharpen their identity, question their perspective, and make the essential visible — not through ready-made models or short-lived trends, but through close listening, analytical thinking, and design that grows out of understanding." A text link "More about the studio" follows.

Timeline: grid with a narrow intro column (heading "Career", subheading "Stations of my work.") and a wider list column. Five entries, each a row with a date column (about 180px) and a role column, separated by hairlines, padding about 27px vertical: "2008 – today / Managing director, North Pier Studio — positioning brands, winning customers, staff and attention."; "2024 – 2025 / Lecturer, fictional university of applied sciences."; "2021 / Lecturer, fictional media university."; "2016 – 2017 / Lecturer, fictional media university."; "2013 – 2017 / Lecturer, fictional design faculty." A row of small date buttons above or beside the list jumps to and highlights the matching entry. Entries fade and rise 40px, scrubbed, as they enter. A wide image placeholder (labelled "Adviser sketching strategy on paper, wide photograph") and a short note close the section. A blinking typewriter-style caret may accent the timeline heading: opacity toggling at the midpoint of a 1000ms stepped loop.

## §9 Way of working — pinned fill heading

Eyebrow "Way of working". A three-line display heading — "Strong together. / Flexible together. / Scaling together." — whose lines fill with pale green from left to right, one line after another, while the heading is pinned during roughly 1.35 viewport heights of scroll (minimum about 700px of scroll travel), scrubbed with light smoothing. Unfilled text is a dim outline or low-opacity green so progress is legible; under reduced motion, or if scripting fails, all lines show fully filled. Below, a two-column text grid: "Not every challenge needs the same perspectives. That is why I work with my seasoned studio team and a network of experienced specialists across disciplines. Each project assembles the exact competences it needs — from strategy and brand development through copy, photography and moving image to digital applications. As creative sparring partner and central contact, I accompany the whole process and make sure everyone pulls toward the same goal." A text link "Talk about your project" follows.

## §10 Audience — looping word column

A black section, height clamped between 700px and about 90svh, two columns (narrow label column, wide content column, gap about 7%), overflow hidden, with a background layer whose tone shifts subtly as the section passes. Left column: eyebrow "Who I work with", heading "Different starting points. One clear brand core.", and copy: "Alone, in a team, or growing: I accompany people and companies in understanding their brand and shaping the next step clearly." Right column: a tall window through which a vertical column of large audience words scrolls upward in a seamless loop — "Mid-sized companies, Freelancers, Solo founders, Start-ups, Franchises, Scale-ups, Small businesses" — duplicated once so the loop is invisible, one full cycle taking 28000ms linear, pausing when the section is off-screen or the tab is hidden. Words are large display type, alternating solid and outlined treatments. Under reduced motion the column is static and fully readable.

## §11 AI and design

Two-column grid (1fr / 1fr, gap about 64px vertical, 8% horizontal). Left, a sticky intro: eyebrow "AI and design", heading "New tools. Own attitude.", copy: "AI opens new room for ideas, images and design. The decisive question remains: what fits the brand — and what moves it forward? I treat AI as a tool in the creative process: to think ideas further, change perspective, and explore visual directions. Selection, judgement and design decisions still need a clear eye for identity, context and quality." A text link "Talk about AI and design" follows. Right, a stacked panel of four principle cards that cover the intro as they arrive and turn pale green (black text) when they reach the upper third of the viewport: "Expand ideas. Ask questions differently, open new paths, and develop fresh possibilities from first approaches."; "Explore directions. Try out and compare visual worlds and variants, then develop them deliberately."; "Design consciously. Question and sharpen results, with a signature of one's own and respect for the brand."; "Share knowledge. Open perspectives." Card surfaces are square-cornered with hairline borders.

## §12 Coaching and teaching accordion

Eyebrow "Coaching and teaching", heading "Sharing knowledge. Opening perspectives.", lead: "Coaching and teaching have been a central part of my work for over a decade, helping students connect strategic thinking, design competence and entrepreneurial action." Below, three accordion items built on native disclosure elements, the first open by default: "Talks and keynotes — on franchise marketing, start-up branding, brand development, and design as a strategic instrument."; "Impulses and sparring — external catalyst for marketing teams and leadership, focused on clear attitude, sound strategy and consistent implementation."; "Training and workshops — connecting strategic thinking, design competence and entrepreneurial action, working on processes and brand systems together." Opening an item animates its height over 620ms and fades/slides its text in over 520ms; closing runs 460ms and 320ms respectively, all with the same strong ease-out curve (see §8A). Only one item needs to be open at a time is not required; allow independent toggling. Summary rows show a plus/minus indicator and remain fully keyboard operable.

## §13 Contact and footer

Contact section on black, eyebrow "The next step", heading "Asking the right questions.", copy: "Every successful brand begins with the right questions. In a first conversation we clarify your goals, your challenges, and the right frame for working together." A solid pale-green button "Book a free introductory call" links to the `.example` booking address, and beside it "Or write directly:" with the `.example` email as a mailto link. As the coaching, contact and footer zones pass, their background tone transitions reversibly over 850ms ease-in-out — implement as a gentle shift between black and a very dark green tint, never flashing. Footer: hairline top rule, padding about 55px vertical and 6.5% inline, the triad "Strategy. Communication. Design." in display type, a wordmark placeholder, "© 2026 Verdant Frame Counsel", links "Imprint" and "Privacy" pointing to `.example` pages, and a "Back to top" link. A page-transition overlay exists for internal navigation: two black panels with a circular cutout motif and the wordmark sweep to cover the screen over 500ms before navigating, and reveal on arrival over 500ms after a 150ms delay; on a single-page build, apply it only to the imprint/privacy links or omit the sweep while keeping anchor scrolling instant and reliable.

## §8A Motion Table

Durations below reconcile rendered observation first, then measured stylesheet values, then script literals. Anything not observed is marked not recorded; do not invent timings.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Scroll (scrubbed) | Hero masked title lines | Drift apart, shrink about 2–4% | scroll-linked, not recorded as ms | linear scrub |
| Scroll (scrubbed) | Statement section | Scale 0.96 → 1.0, origin top-centre | scroll-linked | linear scrub |
| Scroll (scrubbed, smoothed) | Brand station media | Travel, rotate -4° → +4°, scale 0.94 → 1.04 | scroll-linked | linear scrub |
| Scroll (scrubbed) | Project panel entering | Opacity 0.35 → 1, rise 36px | scroll-linked | linear scrub |
| Scroll (scrubbed) | Project panel being covered | Tilt back, scale down, dim | scroll-linked | linear scrub |
| Scroll (scrubbed) | About portrait | Slide/rotate in, inner scale 1.14 → 1.0, parallax ±3% | scroll-linked | ease-in-out for entry, linear parallax |
| Scroll (scrubbed) | Timeline entries | Rise 40px, opacity 0.35 → 1 | scroll-linked | linear scrub |
| Scroll (pinned, scrubbed) | Way-of-working heading lines | Green fill sweeps line by line | about 1.35 viewport heights of scroll | linear scrub, light smoothing |
| Scroll into view, once | Section headings | Characters fade in, rise 0.3em, staggered | 550ms per character, 320ms total stagger spread | strong ease-out |
| Loop while visible | Audience word column | Seamless vertical loop of duplicated list | 28000ms per cycle | linear |
| Loop | Timeline caret accent | Opacity blink, stepped at midpoint | 1000ms | steps(1) |
| Click menu toggle | Menu dialog | Fade/slide from -24px; links rise 18px staggered 25ms apart | 350ms panel, 300ms links | strong ease-out |
| Click menu close | Menu dialog | Fade, rise -20px | 200ms | ease-in |
| Scroll position change | Header section label | Vertical roll swap | 300ms | default ease |
| Scroll position change | Menu indicator pill | Slides to active row | 300ms | strong ease-out |
| Click project "+" | Project dialog | Rise 24px, scale 0.97 → 1, fade in | 420ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Click project close | Project dialog | Sink 16px, scale to 0.98, fade out | 180ms | ease-in |
| Toggle accordion open | Accordion panel / text | Height expand; text fade-rise 24px | 620ms / 520ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Toggle accordion close | Accordion panel / text | Height collapse; text fade-sink | 460ms / 320ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Hover / focus | Buttons | Lift and shadow shift | 200ms | default ease |
| Hover / focus | Text links and nav items | Colour and background shift | 150–300ms | ease-out |
| Scroll between zones | Coaching/contact/footer background | Reversible tone shift | 850ms | ease-in-out |
| Internal link click | Page-transition panels | Cover sweep, then reveal on arrival after 150ms delay | 500ms each way | ease-in-out |
| Hover | Project card surface / opener | Transform and shadow response | 300–450ms | cubic-bezier(0.22, 1, 0.36, 1) |
| — | Cursor follower, magnetic buttons, preloader percentage | not recorded — do not add | not recorded | not recorded |

## Responsive

Breakpoints measured in the stylesheet cluster at 700px (primary mobile switch, many rules), 900px, 1000px, 1200px, and 1600px, with small adjustments at 380px, 480px, 550px, and 767px. At or below 700px: frame shrinks to 6px, header padding widens proportionally, hero title stays about 18vw with a 1px outline stroke, hero bottom stacks to one column with 28px gaps, and the hero lead is about 18px. Multi-column grids (about, timeline, audience, AI) collapse to a single column; the audience section keeps its looping column but shorter; project panels remain full-width stacked with 6.5% inline padding. The brand-journey station rotation/scrub is a wide-screen treatment (above 700px); on mobile, media panels simply stack above their copy without rotation. Touch targets for menu links, accordion summaries, and the circular project opener stay at least 44px. Honest limits: exact intermediate layouts between 701px and 1200px, landscape-phone behaviour, and very wide screens above 1600px were only partially verified from stylesheet rules, not from rendered observation at every width — keep those ranges fluid with the same grids rather than inventing new compositions. Minimum supported width is 320px with no horizontal scrolling.

## What does not exist

No cookie or consent banner. No pricing, packages, or rate card. No testimonials, client logo wall, awards list, or statistics counters. No blog, news, or article grid. No newsletter signup, contact form fields, or chat widget. No light-mode toggle. No search. No social-media icon row beyond plain text links if you add them in the footer. No real photography, real client names, or real contact details — placeholders and `.example` addresses only.

## Build

Build as a single static page (semantic HTML, one stylesheet, small vanilla script) or an equivalent component framework output. Use CSS custom properties for the five palette values, frame size, and section spacing. Implement scroll effects with an intersection/scroll-progress approach or a scroll-animation library; pinning is needed only for the way-of-working heading, and stacking project panels can use sticky positioning. The hero masked type can use background-clip:text with an animated gradient plus a text-stroke outline line. Dialogs should use the native dialog element for the menu and project detail so Escape, focus trapping, and backdrop behaviour come for free. Accordion uses native disclosure elements enhanced with height animation. The audience loop duplicates its list in markup with the copy aria-hidden. All placeholder media are figure elements with aspect-ratio, a hatched or layered-shape background in the palette, and a visible figcaption. Keep total scripting defensive: if any enhancement fails, content remains visible and readable in final state.

## Verify

Check at 1440×900 and 390×844: frame visible on all four sides at every scroll position; hero three lines fill the width with the middle line outlined; menu opens, lists nine numbered items, and closes with focus returned; both project panels stack and the dialog opens/closes; accordion animates without jump; audience column loops seamlessly and pauses off-screen; pinned heading fills line by line and releases; contact button and email use `.example` addresses; no horizontal scrollbar at 320px; reduced-motion emulation shows a still, fully readable page; keyboard-only traversal reaches every control with visible focus; and a text search of the built page finds no real brand names, no real email addresses, and no external image URLs.
