---
title: Tomas Reyer — Field Notes in Print and Pixels
sourceUrl: https://kennybass.com/
siteType: Portfolio
author: agot
tags: portfolio, editorial, photography, identity-animation, accessibility
---

# Tomas Reyer — Field Notes in Print and Pixels

## Role

You are a front-end developer who builds quiet, editorial portfolio sites for a single practitioner: a paper-toned canvas, deep indigo ink, brass hairlines, a large serif name, numbered chapter rows, and one carefully choreographed line-drawing identity sequence in the hero. You care about measured motion values, visible focus states, reduced-motion fallbacks, and copy that reads like a printed exhibition catalogue rather than a marketing landing page.

## Goal

Build one self-contained `index.html` (inline CSS and JS, no build step, no external assets beyond system font fallbacks) that recreates the homepage of Tomas Reyer, a fictional creative strategist, builder, speaker, and former field photographer. The page presents, in order: a slim header with an explore index, an oversized name hero with an animated line-drawn identity trace, a numbered index of six chapters with an awards note, a current-practice section with three practice cards, a photography section built around fifteen frames from one disposable camera, a speaking section, a books section, a support section, a contact invitation, and a footer with a newsletter request form. Every name, title, organisation, and address in the build is fictional; contact links point to `hello@tomasreyer.example` written mid-sentence wherever an address must appear.

## Rules

- Fictionalise everything: the person, the photographic series, the books, the foundation, the awards body, and the operating company are invented. No real brand, person, place, or publication name may appear anywhere in the build.
- No photographs of people and no real photography at all. Every image area is a labelled placeholder panel (a flat indigo or paper field with a caption line and a small frame number), never a stock photo and never a generated portrait.
- Amounts, if any are needed, are written in words. No currency symbols and no currency codes anywhere.
- Motion values are exact: use the millisecond durations, delays, and easing curves in the motion table. Do not substitute generic values such as a round half second where a measured value is given.
- Every animation is gated behind a no-preference reduced-motion media query, and the reduced-motion block collapses durations and removes the identity trace entirely, leaving the finished name and motifs visible at rest.
- Hover motion only applies where a fine pointer and hover capability are both present; touch layouts get the resting state with no stuck transforms.
- The page must work with JavaScript disabled for reading: all copy, chapter rows, and footer links are present in the static markup, and the identity sequence degrades to the completed name.
- Keyboard order follows visual order; the skip link is the first focusable element; the explore index is a real disclosure with an expanded state, not a hover-only menu.
- Do not invent sections that are listed under "What does not exist". Restraint is part of the design.

# Replica Specification

## §1 Palette and type

Canvas and ink come from a small, fixed token set. Use these hex values exactly:

- Paper canvas: `#f4f0e8`; brighter sheet paper for raised panels: `#fffcf6`; ivory for text on indigo: `#e7e0d3`; light muted text on indigo: `#d3d7e0`.
- Deep indigo (primary ink and dark section ground): `#1d2849`; lit indigo for secondary ink and hover states: `#394a72`; ink blue-grey for body text on paper: `#273354`; neutral near-black for the darkest text: `#17191b`; muted grey for captions: `#565d68`.
- Brass metal for hairlines, numerals, and rules: `#b38b4b`, used at full strength for text accents and at roughly forty percent alpha (`#b38b4b66`) for borders; ochre for warm emphasis: `#85531d`; pale ochre for highlights on indigo: `#edc57f`; soft cream highlight: `#ffe1aa`.
- Hairline border on paper: `#c4b9a4`; pale divider: `#ddd7cb`; stone caption tone: `#b6ad9e`; warm sand panel tone: `#e7dcc6`.

Type is a three-voice system. Display and editorial headlines use a transitional serif stack headed by "Source Serif 4 Display" and "Source Serif 4", falling back to Georgia and serif. Interface text, navigation, captions, and body copy use "Inter" with a system sans fallback stack. Numerals in chapter rows, frame counters, and index labels may use a monospace stack (ui-monospace, Menlo, Consolas) at small sizes with letter spacing. The hero name is set in the serif at `clamp(90px, 11vw, 180px)` on wide screens, tightening to `clamp(68px, 21.5vw, 118px)` at or below 680px; a rendered mobile check at a 390px viewport measured the name at about 80px with no horizontal overflow. Section headlines sit near `clamp(2.8rem, 15vw, 4.8rem)` on small screens and settle around 61px to 106px on desktop depending on chapter. Eyebrow labels are 12px uppercase with wide tracking; body copy is 16px to 18px with a line height near 1.6; captions are 13px to 14px in the muted grey. Page gutters are `clamp(24px, 4.2vw, 76px)`, collapsing to 18px on narrow screens. Corners are mostly square; the design reads as printed matter, so avoid pill shapes except on small tags.

## §2 Header and explore index

A skip link ("Skip to main content") precedes everything and becomes visible on focus. The header row carries the name in small serif capitals on the left with the strapline "Creative Strategist and Builder / Former field photographer" beside or beneath it, then a primary navigation of six text links: The Work, About, Speaking, Buy prints, Support, Contact. Links are plain text with a brass underline that draws in on hover; there is no filled button in the header. At the right end sits an "Explore" disclosure control. Opening it reveals a full-width index panel headed "Explore the site" with eight numbered rows, each row showing a two-digit numeral, a title, and a one-line description: 01 The Work — strategy, design and digital experiences; 02 Photography — camera and story, the disposable-camera series; 03 Speaking — keynotes, conversations and advisory; 04 Books — stories taking shape in print; 05 Companion Exhibit — more ways to experience the artwork; 06 Support — help bring the next chapter to life; 07 About — the person behind the work; 08 Contact — begin a conversation. Two smaller links, Media and Resources, sit under the rows, and a "Close index" control returns focus to the Explore button. Rows are separated by brass hairlines at forty percent alpha; hovering a row shifts its arrow and warms its label colour. On narrow screens the primary navigation collapses behind the same explore disclosure, and the index rows stack full width.

## §3 Hero identity sequence

The hero opens with a single sentence in large serif: "I turn lived experience into stories, learning and accessible digital experiences." Beneath it, a text link "Explore the work" with a rightward arrow. The dominant element is the name itself, set across two lines at the display size from §1, accompanied on the right by a motif cluster whose width is `clamp(200px, 28vw, 300px)`: three small line-drawn still-life motifs — a book, a camera, and a microphone — drawn as inline SVG strokes in brass and indigo. A caption under the hero image area reads like a catalogue entry: a frame title, a year, and "photograph by the artist", followed by the series title and a counter in the form "15 of 15". The image area itself is a labelled placeholder panel in deep indigo with a thin brass frame; no photograph is shown.

On load, under no-preference motion settings, the identity sequence plays once. Three still motifs assemble first: each fades and settles from a slight offset and rotation (opacity from 0, translate from a per-motif offset defaulting to 18px downward, rotate from minus 5 degrees) over 1200ms, staggered book at 0ms, camera at 120ms, microphone at 240ms. A brief flash layer pulses over the title row once the sequence completes: opacity 0 at the ends, full between ten and twenty-eight percent of a 650ms ease-out run. The longer trace sequence runs 4310ms in total: a camera outline draws itself with stroke-dashoffset over 575ms starting at 69ms; a bridge line to a book appears at 655ms and draws over 173ms; the book outline draws over 598ms from 828ms; a bridge to the microphone appears at 1438ms; the microphone draws over 598ms from 1610ms; a bridge to the name appears at 2220ms and draws over 196ms; the lettering of the first name draws over 1299ms from 2415ms with `cubic-bezier(.38,.05,.35,1)`; the surname lettering appears at 3232ms and draws over 541ms. Each drawn element then fades out in turn (300ms ease-in fades beginning at 2500ms, 2650ms, and 3050ms; the lettering fades over 448ms from 3784ms), while the two name words dip to twenty-five percent opacity mid-sequence and return to full by the end, so the finished name is what remains. On screens at or below 680px the first-name lettering uses a shorter 656ms draw and fades from 3105ms. The whole trace is decorative: it is hidden from assistive technology, the real name is plain text, and with reduced motion the trace never renders.

## §4 Chapter index and awards note

Below the hero, a section headed "An index of the work" lists six chapter rows in a ruled table: 01 Websites and digital work; 02 Photography, with the series title as a subtitle; 03 Speaking; 04 Books; 05 Companion Exhibit; 06 Support. Each row is a full-width link with the numeral in brass monospace, the title in serif, and an arrow at the right edge. A hairline above each row is drawn by a pseudo-element that scales from 0 to full width on hover over 240ms, and a soft background wash fades in over 180ms while the arrow translates. Under the index sits a restrained awards note in small text: a fictional design awards body, a year, a "special kudos" line, and three category mentions (best interface design, best user experience, best innovation), ending with a "View awards" text link. Keep the note typographic; no trophy icons, no logos, no badge images.

## §5 Current practice

The first numbered chapter is labelled "01 / Current practice" with the eyebrow "Strategy / Story / Access" and the headline "Experience becomes something useful." A short paragraph explains that real needs shape stories, learning experiences, and digital tools. Three practice cards follow in a row on desktop, stacking on mobile. Card one: "Creative strategy and building" — a website built around real needs, link text "See the decisions". Card two: "Speaking and education" — a programme about your work, your tools, and your artificial intelligence, link text "Explore the program". Card three: "Access and interpretation" — photographs explored through description, context, and memory, link text "Try the companion". Cards are paper panels with a brass top rule, serif card titles, muted body text, and an arrow link whose arrow translates 180ms on hover. Primary filled links elsewhere on the page (indigo ground, ivory text) transition box-shadow and filter over 180ms on hover.

## §6 Photography chapter

The second chapter is labelled "02 / Photography" with the series title as its eyebrow and the line "One disposable camera / a distant posting, two decades ago" as a sub-eyebrow. The headline reads "The record that remained." Body copy states that fifteen photographs survive from one camera, featuring one award-winning frame. Two links follow: "Explore the camera and story" and "View all fifteen photographs". The visual is a large framed placeholder panel with a catalogue caption beneath it giving the series title in capitals, a frame title, a year, and the photographer credit. When the panel enters the viewport, an aperture reveal plays once: a circular mask scales from 1 to 8 over 2800ms with `cubic-bezier(.4,0,.18,1)`, holding at scale 1 for the first fifteen percent, while an overlay layer holds full opacity to sixty-five percent and settles to transparent by the end of the same 2800ms. The reveal is triggered by intersection, runs once, and under reduced motion the panel is simply present. A book-cover style thumbnail elsewhere in this chapter lifts with a 220ms translate on hover where a fine pointer exists.

## §7 Speaking, books, support, contact, and footer

The speaking chapter is labelled "03 / Speaking and Advisory" with the eyebrow "Ideas brought into the room" and the headline "From Barriers to Bridges." Copy describes talks and workshops on rebuilding, reducing barriers, and turning lived experience into practical next steps, with a link "Explore speaking and workshops" and a caption line naming a fictional foundation and a remembrance-day event. The books chapter is labelled "04 / Books" with the eyebrow "Image becomes object", a photobook title line, and the status line "On the way to print". Its headline is "Stories taking shape." and its copy describes three forthcoming volumes — a short memoir, a photographic record, and a children's story about working dogs — noting plainly that all three await publication and no dates have been announced. Links: "Explore the photobook" and "All books". The support chapter carries the eyebrow "Independent work / Shared possibility", the headline "Help the work reach further.", one sentence of copy, and two links: "Support the work" and "Discuss corporate underwriting". The contact block is headed "Begin a conversation" with the name and role line repeated, and the address written mid-sentence as `hello@tomasreyer.example` so the sentence reads naturally around it.

The footer has three link columns headed Site, Policies, and Follow. Site lists The Work, About, Speaking, Events, Photograph gallery, Books, Support, Contact, Media, Resources, and Companion Exhibit. Policies lists Accessibility, Privacy, Terms, and Third-Party Notices. Follow lists two fictional social pages, one for the artist and a service dog, one for the dog's story. A newsletter block headed "Request occasional updates" contains a short explanation, an email field labelled as required, a consent checkbox sentence that mentions unsubscribing by writing to the same fictional address mid-sentence, a privacy-notice link, and a "Request updates" submit button. A honeypot field labelled "Leave this field empty" is present but visually hidden. Disclosure-style details elements used anywhere on the page animate their content block size over 200ms with `cubic-bezier(.22,.7,.3,1)` where the browser supports keyword size interpolation, and their summary marker transitions colour over 180ms. The closing line states the site is operated by a fictional limited company, separately from a fictional foundation, with a copyright year.

## §8A Motion Table

| Trigger | Element / property | From → to | Duration / delay | Easing | Source |
|---|---|---|---|---|---|
| Page load | Still motif book, opacity and transform | opacity 0, offset 18px, rotate −5deg → opacity 1, no transform | 1200ms, delay 0ms | cubic-bezier(.2,.7,.25,1) in CSS; rendered event reported linear | CDP rendered + CSS measured |
| Page load | Still motif camera, opacity and transform | same settle | 1200ms, delay 120ms | cubic-bezier(.2,.7,.25,1) in CSS | CDP rendered + CSS measured |
| Page load | Still motif microphone, opacity and transform | same settle | 1200ms, delay 240ms | cubic-bezier(.2,.7,.25,1) in CSS | CDP rendered + CSS measured |
| Identity sequence completes | Flash layer over title row, opacity | 0 → 1 between 10% and 28% → 0 | 650ms, delay 0ms | ease-out | CDP rendered + CSS measured |
| Page load | Identity trace shell, opacity | 1 held to 87% → 0 | 4310ms, delay 0ms | linear | CDP rendered + CSS measured |
| Page load | Camera outline, stroke-dashoffset | full offset → 0 | 575ms, delay 69ms | ease-out | CDP rendered + CSS measured |
| Page load | Bridge line to book, visibility then stroke | hidden → visible; offset → 0 | 1ms show and 173ms draw, delay 655ms | linear | CDP rendered + CSS measured |
| Page load | Book outline, stroke-dashoffset | full offset → 0 | 598ms, delay 828ms | ease-out | CDP rendered + CSS measured |
| Page load | Bridge line to microphone | hidden → visible; offset → 0 | 1ms show and 173ms draw, delay 1438ms | linear | CDP rendered + CSS measured |
| Page load | Microphone outline, stroke-dashoffset | full offset → 0 | 598ms, delay 1610ms | ease-out | CDP rendered + CSS measured |
| Page load | Bridge line to name | hidden → visible; offset → 0 | 1ms show and 196ms draw, delay 2220ms | linear | CDP rendered + CSS measured |
| Page load | First-name lettering, stroke-dashoffset | full offset → 0 | 1299ms, delay 2415ms | cubic-bezier(.38,.05,.35,1) | CDP rendered + CSS measured |
| Page load | Surname lettering, stroke-dashoffset | full offset → 0 | 541ms, delay 3232ms | ease-out | CDP rendered + CSS measured |
| Page load | Trace elements fade out, opacity | 1 → 0 | 300ms each, delays 2500ms, 2650ms, 3050ms; lettering 448ms from 3784ms | ease-in | CDP rendered + CSS measured |
| Page load | Name words, opacity | 1 → 0.25 mid-sequence → 1 | 4310ms, delay 0ms | linear | CDP rendered + CSS measured |
| Page load, width at most 680px | First-name lettering draw and fade | offset → 0, then opacity → 0 | 656ms draw from 2415ms; 448ms fade from 3105ms | ease-out, then ease-in | CSS measured |
| Scroll into view | Photography aperture mask, transform scale | scale 1 held to 15% → scale 8 | 2800ms, delay 0ms | cubic-bezier(.4,0,.18,1) | CDP rendered + CSS measured |
| Scroll into view | Photography aperture overlay, opacity | 1 held to 65% → 0 | 2800ms, delay 0ms | linear | CDP rendered + CSS measured |
| Hover, fine pointer | Chapter row top rule, transform scaleX | 0 → 1 | 240ms | cubic-bezier(.22,.7,.3,1) | CSS measured |
| Hover, fine pointer | Chapter row wash and arrow | opacity 0 → 1; arrow translate | 180ms wash, 220ms arrow | cubic-bezier(.22,.7,.3,1) | CSS measured |
| Hover | Entry and index arrows, transform | rest → shifted right | 180ms | cubic-bezier(.22,.7,.3,1) | CSS measured |
| Hover | Primary filled link, box-shadow and filter | rest → lifted shadow, brightened | 180ms | default ease (not stated in the declaration) | CSS measured |
| Hover, fine pointer | Book cover thumbnail, translate | rest → lifted | 220ms | default ease (not stated in the declaration) | CSS measured |
| Hover, fine pointer | Video play disc, scale and background colour | rest → scaled, warmed | 180ms | default ease (not stated in the declaration) | CSS measured |
| Toggle | Details content, block size | collapsed → expanded | 200ms | cubic-bezier(.22,.7,.3,1) | CSS measured |
| Toggle | Details summary marker, colour | muted → brass | 180ms | default ease (not stated in the declaration) | CSS measured |
| Hover | Chapter card top rule, transform | rest → extended | 260ms | cubic-bezier(.22,.7,.3,1) | CDP rendered + CSS measured |

Reduced-motion behaviour, measured separately: under a reduce preference the global transition and animation durations collapse to a hundredth of a millisecond, view-transition animations are removed, the editorial links, navigation indicator, and portrait reveal lose their transitions, and the identity trace and aperture reveal do not play. Forced-colours mode receives the same treatment as reduced motion for the trace and hint elements. No JavaScript-side duration, easing, or stagger literals were found in the served chunks; the choreography is CSS-driven, with intersection observation used only as a trigger. No video element and no video file reference exists in the served homepage markup, so no moving-image hero is built.

## Responsive

Breakpoints measured in the stylesheet cluster at 350px, 480px, 600px, 640px, 680px, 760px, 899px, 960px, and the rem-based tiers at 40rem, 48rem, and 64rem, with a dedicated band between 681px and 960px. At or below 680px the hero name uses the smaller clamp from §1, the title row becomes a two-column grid of name plus a motif column of `clamp(80px, 24vw, 145px)` with a 10px gap, the first-name lettering draw shortens as noted in the motion table, and gutters fall to 18px. Practice cards stack in one column, chapter rows keep numeral, title, and arrow on one line with the description wrapping beneath, and the footer columns stack in reading order with the newsletter block last. A rendered check at 390px by 844px measured no horizontal overflow (scroll width equal to viewport width) and a page height near six thousand seven hundred pixels. Hover-only washes and lifts are disabled on coarse pointers; the explore index remains fully operable by touch and keyboard at every width. Print styles exist in the source and should be honoured at a basic level: paper background, ink text, no trace, no index panel.

## What does not exist

There is no video hero, no autoplaying media, and no embedded player on the homepage. There is no carousel, no testimonial slider, no logo wall, no pricing table, no shop grid on this page (print buying is a navigation destination only), no modal dialog, no cookie banner in the served markup, no dark-mode toggle, no search field, and no comment or social feed embed. There are no photographs of the artist or of any person; the portrait and frame areas are framed placeholder panels with catalogue captions. Do not add a hero background image, a gradient mesh, floating badges, or statistics counters — the page's authority comes from typography, numbering, and the single identity sequence.

## Build

Produce a single `index.html` with semantic landmarks (header, nav, main, section, footer), inline SVG for the three motifs and the trace paths, and a small script that only toggles the explore disclosure, adds the reveal class when the photography panel intersects, and marks the identity sequence complete so the flash layer can run. Use CSS custom properties for the §1 tokens, gate every animation behind the no-preference media query, and write the reduced-motion and forced-colours blocks explicitly. A free alternative to any animation library is plain CSS keyframes plus IntersectionObserver, which is all this design needs; do not pull in a framework. Keep the trace paths simple geometric outlines (book rectangle with spine line, camera body with lens circle, microphone capsule with stand) so the stroke-draw effect reads at small sizes.

## Verify

Check that the name is readable with JavaScript disabled and with reduced motion emulated; that the trace plays once and leaves the finished name at full opacity; that motif stagger delays read 0ms, 120ms, and 240ms; that the aperture reveal runs once at 2800ms and never replays on scroll back; that chapter-row rules draw at 240ms and arrows shift at 180ms; that the explore index opens, closes, and returns focus correctly by keyboard; that at 390px wide there is no horizontal scrolling and the name measures near 80px; that every colour on the page matches a §1 hex value; and that no real name, organisation, address, currency symbol, or person photograph appears anywhere in the file.
