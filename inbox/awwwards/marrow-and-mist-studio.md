---
title: Marrow and Mist — Architecture and Interior Studio
sourceUrl: https://telhaclarke.com.au/
siteType: Agency & Studio
author: tole
tags: architecture, interior design, portfolio, minimal, editorial
---

# Marrow and Mist — Architecture and Interior Studio

## Role

You are a front-end developer and interaction designer rebuilding a single-page studio homepage as a faithful, self-contained replica. Treat the page as an editorial object: oversized grotesque type, hairline rules, numbered chapters, restrained colour, and photography presented in large labelled placeholder frames. Every word, name, place, project, and number in this specification is fictional and must be used exactly as written here; do not substitute real-world brands, people, addresses, or project names.

## Goal

Build one long scrolling homepage for a fictional architecture and interior design studio called Marrow and Mist, based in the invented harbour city of Port Ellery. The page must move through a brief loading state, a fixed header with a full-screen menu, a typographic hero, a studio introduction chapter, a selected-works chapter with four projects, a vision chapter with three principles, a method chapter listing seven service stages, and a closing contact and footer block. The overall feeling is quiet, confident, and print-like: mostly white ground, black type, a pale grey-green mist tone for large quiet fields, and one deep brick-red accent used sparingly. Motion is smooth and unhurried, driven by scroll reveals, line-masked headline entrances, image scale settling, and underline sweeps on links. Nothing should bounce, spin decoratively, or call attention to itself.

## Rules

- One page only. Navigation items may point to in-page anchors or to placeholder destinations using the `.example` domain pattern, for example `https://marrowandmist.example/work`. Never use a real domain.
- The only email address allowed is `hello@marrowandmist.example`. The only telephone number allowed is the fictional `+00 1 5550 0142`.
- All imagery is represented by labelled placeholder boxes. Each placeholder states its subject in plain words, for example `[Placeholder image: brick courtyard house at dusk]`, and keeps the aspect ratio and cropping behaviour described for that slot. Do not hotlink photographs and do not invent image URLs.
- Use only the measured hex colours listed in §1. Every other colour must be described in words or derived as a transparent tint of those colours.
- Do not name or embed any proprietary typeface. Describe and implement the type character only: a neutral grotesque sans with tight leading for display lines and small uppercase labels with modest letter-spacing.
- Do not add a cookie banner, consent dialog, newsletter pop-up, chat widget, or marketing overlay of any kind. The newsletter field in the footer is a plain inline form only.
- Do not add sections, badges, testimonials, client logos, pricing, awards, statistics counters, or social proof that are not specified here.
- Motion timings must follow §8A exactly. Where §8A says "not recorded", use a restrained default in the same family (a soft ease-out fade or rise) and do not present an invented duration as measured fact in comments or copy.
- Respect `prefers-reduced-motion`: disable smooth scrolling, parallax, masked line reveals, and image scaling, and show all content in its final state immediately.
- Keep the page fully usable with keyboard alone: visible focus states, a logical tab order, the menu closable with Escape, and all links and buttons reachable without hover.

# Replica Specification

## §1 Palette and type

The palette is deliberately narrow. The page ground is white `#fff` and the primary ink is black `#000`. A pale grey-green mist `#cacfcb` fills large quiet fields, image placeholder grounds, and the menu backdrop tint. A deep brick red `#952c16` is the single accent, reserved for the chapter numerals' punctuation, the active menu marker, the small square bullet before section labels, and the hover state of the primary contact link. Hairline dividers are black at low opacity, described as a faint warm grey line; secondary text is black at roughly sixty percent opacity; text on the black footer field is white, with secondary footer text as white at reduced opacity. Selection colour is inverted: black ground, white text. No gradients are used anywhere except a soft dark scrim at the bottom of hero and project placeholder frames so that overlaid white captions stay legible; describe that scrim as black fading to transparent.

Type character: one grotesque sans family throughout, in regular and medium weights only. Display headlines are very large, tightly leaded at about 110 percent of font size, with slightly tightened letter-spacing and sentence-case wording broken across deliberate lines. Chapter titles pair a small two-digit numeral with a large word. Micro-labels (navigation, captions, project metadata, footer links) are small, uppercase, and letter-spaced, often wrapped in square brackets or preceded by a comma-separated list rhythm such as "Work, Process, Studio". Body copy is a comfortable reading size with 110–130 percent leading, set in narrow columns that never exceed roughly half the viewport width on desktop. Numerals in metadata are tabular so years and counts align. Italic is not used. Underline is reserved for the animated link treatment described in §8A, never as static decoration.

Layout character: a wide outer margin frames every chapter, hairlines separate chapters, and content aligns to a strict left edge with occasional right-aligned metadata columns. Corners are square or barely rounded (a few pixels at most) on buttons and fields; image frames are square-cornered. Shadows are essentially absent; depth comes from overlapping type over imagery and from the black footer field.

## §2 Loading state

On first load a plain white loading screen covers the viewport. In its lower-left corner a small uppercase label reads "Loading" beside a percentage counter that climbs from "0%" to "100%". In the opposite corner, three stacked micro-labels read "Design studio", "Architecture & interior", and "Port Ellery". There is no logo animation, no spinner graphic, and no progress bar beyond the counting numeral itself. When loading completes, the screen lifts away to reveal the hero already composed, with the headline lines rising into place as described in §8A. If assets are instant, the loading state may be skipped entirely rather than flashed. The loading state must never block content for more than a moment, must not trap keyboard focus, and must disappear completely for reduced-motion users.

## §3 Header and full-screen menu

A fixed header sits at the top of the viewport, transparent over the hero and gaining a white ground with a hairline bottom border once the visitor scrolls past the hero. On the left is the wordmark "Marrow and Mist" in medium-weight grotesque, followed by a small superscript-style "®" mark. In the centre-left, the primary navigation is a single comma-punctuated line: "Work, Process, Studio", each word a link with the animated underline treatment. On the right, a location label "Port Ellery, PE" sits beside a "Contact" link, and on narrow viewports a "Menu" button replaces the inline navigation.

Activating "Menu" opens a full-screen overlay on the mist field. The overlay lists five oversized links stacked vertically — "Home", "Work", "Studio", "Process", and "Contact" — each line rising in with a short stagger. A "Close" control sits at the top right. Along the overlay's bottom edge, small links read "Instagram," and "LinkedIn", pointing to `https://social.example/marrowandmist`. The overlay traps focus while open, closes on Escape, and returns focus to the Menu button. While the overlay is open the page behind it does not scroll.

## §4 Hero

The hero fills the first viewport. A full-bleed placeholder frame shows `[Placeholder image: low brick pavilion behind tall grasses, overcast light]`, cropped to cover, with the dark bottom scrim. Overlaid at the lower left, the headline is set in three deliberate lines of very large white grotesque type: "Shaped by Place," / "Held by Light," / "Built for People". Each line is masked and rises into view on load. Above the headline, a small uppercase eyebrow reads "Architecture & Interior Design — Port Ellery". At the lower right, a quiet scroll cue reads "[Scroll down]" in bracketed micro-type, and a thin vertical line beneath it suggests descent. The header sits above this composition. No buttons, badges, or calls to action appear in the hero; the headline and the image carry the whole first impression.

## §5 Chapter 01 — Studio introduction

The first chapter opens with a hairline, then a row pairing the numeral "01" with the label "Studio" in micro-type, the numeral punctuated by the brick-red accent. A short acknowledgement paragraph in small type sits in a narrow left column: "We work on the unceded lands of the Ellery River peoples. We acknowledge their elders past and present, and their continuing care for land, water, and sky." Beside it, a large statement in display type reads: "Marrow and Mist is a Port Ellery based architecture and interior design studio, shaping homes, workplaces, and public rooms across the region and further afield."

Below the statement, two columns follow. The left column carries the paired label "Architecture / & Interior Design" stacked as two lines. The right column carries a body paragraph: "Our experience spans single and multi-residential housing, seniors living, student accommodation, social housing, small hotels, hospitality, and workplace. Through every typology we hold one conviction: the human touch must drive the making." A wide placeholder frame beneath shows `[Placeholder image: studio table with material samples, drawings, and a clay model]`, spanning the full content width at a cinematic ratio, settling from a slight scale as it enters the viewport.

## §6 Chapter 02 — Selected Works

The second chapter is headed by the numeral "02", the large title "Selected Works", and a right-aligned year-range label "’17 – ’26" in micro-type. Four projects follow in an alternating editorial rhythm: large placeholder frames at varied widths, some offset to the right, each with a caption row beneath composed of a bracketed project name, a typology, and a status or year, set as three spaced micro-label columns. The four fictional projects are:

1. "[ Harbourline Office ]" — Commercial — 2026 — `[Placeholder image: brick office facade with deep-set windows]`.
2. "[ The Lantern ]" — Multi-residential — Under Construction — `[Placeholder image: stepped apartment building with planted terraces]`.
3. "[ North Quay Residences ]" — Multi-residential — Coming Soon — `[Placeholder image: pale stone residential tower above a harbour edge]`.
4. "[ Fern Hollow House ]" — Residential — 2025 — `[Placeholder image: dark timber house among fern gullies]`.

Hovering a project frame gently scales the placeholder ground and sweeps an underline beneath the bracketed name; the whole caption row is one link to `https://marrowandmist.example/work`. After the fourth project, a closing link row reads "All Work (41)" in large type with the count in parentheses, aligned left, with the animated underline. No filters, categories menu, or load-more control appear.

## §7 Chapter 03 — Vision

The third chapter opens with the numeral "03" and the title "Vision". Three principles are presented as three columns on desktop, each column headed by a principle name in medium display type — "Design integrity", "Innovation", and "Enhanced living" — followed by a short paragraph:

- Design integrity: "Our aesthetic is built through a consistent process and a detailed concept brief that weighs client needs, site context, and the people who will one day occupy the rooms. We test these elements against each other until a single, clear idea remains."
- Innovation: "We welcome new tools through research and technology, and we treat them as instruments rather than answers. Technology is integral to our work, but the human hand stays on the drawing."
- Enhanced living: "Well-being belongs at the front of the design process. We consider the effect of every decision on the end user, so that buildings encourage positive interaction and quiet delight."

A tall placeholder frame, `[Placeholder image: double-height reading room with a long shared table]`, sits beside or beneath the columns depending on width, keeping the chapter airy rather than dense. The three columns reveal in sequence as the chapter scrolls into view.

## §8 Chapter 04 — Method

The fourth chapter opens with the numeral "04" and the title "Method". An introductory statement in large type reads: "Our studio covers every stage of architecture and interior design, offering an end-to-end service from first concepts through to practical completion." Beneath it, the seven service stages are listed as full-width rows separated by hairlines. Each row pairs the stage name in large grotesque type on the left with a parenthesised two-digit index on the right:

1. Schematic Design — (01)
2. Development & Town Planning Applications — (02)
3. Design Development — (03)
4. Marketing — (04)
5. Interior Design — (05)
6. Construction Documentation — (06)
7. Contract Administration — (07)

Rows reveal one after another on scroll. Hovering a row shifts its name very slightly to the right and deepens the hairline; rows are not links and must not behave like an accordion. No descriptions, durations, or pricing accompany the stages.

## §9 Contact invitation and footer

The closing block begins on white with the micro-label "Discover" and a large invitation line, "Talk to us about your project", followed by a "Contact us" link with the animated underline pointing to `https://marrowandmist.example/contact`. The page then resolves into a black footer field. In the footer, a newsletter row reads "Subscribe to our newsletter" beside an email input and a submit control; on successful submission the row is replaced by the message "Thanks for joining!" without a page reload, and an invalid address shows a plain inline error in words.

Footer navigation repeats "Home", "Work", "Studio", "Process", "Contact" as a vertical list, with a "Back to top" control that smooth-scrolls to the hero. Contact details read: "12 Lantern Quay, Port Ellery", "hello@marrowandmist.example", and "+00 1 5550 0142". Social links read "Instagram," and "LinkedIn" and point to `https://social.example/marrowandmist`. The legal row reads "All rights reserved", "© Marrow and Mist 2026", "Privacy policy", and "Terms of service", the last two linking to `https://marrowandmist.example/privacy` and `https://marrowandmist.example/terms`. A final credit line reads "Website by" followed by two initials, "AR" and "JM", as plain text. The footer appears once; do not duplicate it.

## §8A Motion Table

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Lazy-loaded image entering viewport (both viewports) | Opacity fades from 0 to 1 | 700 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, desktop and mobile |
| Sticky header theme change on scroll (both viewports) | Text colour transitions between light and dark states | 450 ms | cubic-bezier(0.23, 1, 0.32, 1) | Rendered capture, desktop and mobile |
| Semicolon detail in the wordmark area (desktop) | Opacity blink, looping | 1000 ms, infinite, step at 50% | steps(1, start) | Rendered capture, desktop |
| Navigation and footer link underline, hover | Underline scales in from the left; counter-sweep on exit carries a 150 ms delay | 700 ms | cubic-bezier(0.23, 1, 0.32, 1) | Measured stylesheet |
| Link and label colour / opacity hover states | Colour and opacity cross-fade | 500 ms | cubic-bezier(0.23, 1, 0.32, 1) | Measured stylesheet |
| General interface transitions (fast / normal / smooth scale) | Transform, colour, and opacity changes | 350 ms / 450 ms / 700 ms | cubic-bezier(0.23, 1, 0.32, 1), with a softer cubic-bezier(0.25, 0.46, 0.45, 0.9) variant for large movements | Measured stylesheet tokens |
| Headline line reveals, chapter reveals, menu line stagger, project image settling | Masked rise, fade-and-rise, short stagger between lines (script literals cluster at 50–100 ms), slight image overscale settling; script duration literals cluster around 1200 ms with a strong ease-out character | not recorded per element | not recorded per element | Script literals only; the page scrolls inside an inner container, so scroll-triggered reveals below the first viewport were not rendered in capture and their exact per-element timings are not recorded |
| Loading counter and loader exit | Percentage count, then loader lifts away | not recorded | not recorded | Loader present in markup; exit timing not rendered in capture |
| Smooth scrolling | Inertial glide on the inner scroll container | not recorded | not recorded | Script presence only |


General motion character: smooth scrolling with a gentle inertial glide; reveals are fades combined with short upward rises; headline lines are masked and translate upward into place; image frames settle from a slight overscale; link underlines sweep in from the left with a delayed counter-sweep on exit. Easing throughout is a soft, long ease-out. Nothing loops except, at most, a subtle blinking caret-style detail in the loading counter, which may be omitted.

## Responsive

Evidence was gathered at a desktop viewport of 1440×900 and a mobile viewport of 390×844; intermediate widths were not directly observed, so the rules below interpolate conservatively between those two states. On desktop, chapters use the wide outer margin, two- and three-column arrangements, alternating project widths, and the inline comma-punctuated navigation. On mobile, the header collapses to wordmark plus "Menu" button, the hero headline scales down while keeping its three deliberate lines, every multi-column arrangement stacks into a single column in reading order, project frames become full-width with caption columns wrapping beneath the bracketed name, the vision principles stack vertically, method rows keep name left and index right at reduced size, and the footer lists stack with generous tap targets. Type never falls below a legible micro-label size, hairlines and chapter numerals persist at both sizes, and horizontal scrolling must never occur. Hover-only effects (image scale, underline sweep, method-row shift) are enhancements only; every destination and all content remain reachable by touch and keyboard.

## What does not exist

There is no cookie or consent banner, no pop-up of any kind, no chat widget, no search field, no filter or sort control on the works chapter, no testimonial, no client-logo strip, no awards list, no pricing, no statistics counter, no team directory, no blog or news section, no video player, no map embed, no carousel or slider, and no dark-mode toggle. The method rows do not expand. The newsletter is the only form on the page. If a component is not described in this specification, it does not exist on the page.

## Build

Build a single self-contained page with semantic landmarks: header, main with one section per chapter, and footer. Use CSS custom properties for the four measured colours, the duration scale, and the easing curves named in §8A. Implement smooth scrolling and scroll-triggered reveals with an intersection-observer approach or a small animation library; either is acceptable provided the timings and easing character match §8A and reduced-motion users receive the final state immediately. Headline line masks use overflow-hidden line wrappers. Placeholder frames are elements with the mist ground, a centred caption label stating the subject, the specified aspect ratio, and the dark bottom scrim where captions overlay. The menu overlay, loading state, and newsletter confirmation are the only stateful behaviours. Keep the document valid, keep focus visible, label the email input, and give the Menu and Close controls explicit accessible names.

## Verify

Check the finished page against this specification in order: loading state appears briefly and clears; header is transparent over the hero and solid after scrolling; the menu opens, traps focus, closes on Escape, and returns focus; the hero headline shows its three lines over the placeholder frame with the "[Scroll down]" cue; chapters 01 to 04 appear in order with correct numerals, titles, and fictional copy; the four projects show bracketed names, typologies, and statuses exactly as specified; the seven method rows show parenthesised indices (01) to (07); the contact invitation, newsletter confirmation message, footer details, and legal row match §9; only the four measured hex colours appear in the stylesheet; no real brand, person, place, or domain appears anywhere; every link uses the `.example` pattern and the only email is `hello@marrowandmist.example`; motion matches §8A and stops under reduced-motion; and the layout holds at 1440×900 and 390×844 with no horizontal scrolling.
