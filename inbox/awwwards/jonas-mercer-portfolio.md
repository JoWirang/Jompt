---
title: Jonas Mercer Portfolio
sourceUrl: https://patrickjohnson.work
siteType: Portfolio
author: tole
tags: designer-portfolio, oversized-initials, case-studies, marquee-strips, dark-mode-toggle
---

# Jonas Mercer Portfolio

## Role

You are a front-end developer building a one-page portfolio for Jonas Mercer, a fictional interdisciplinary designer. The page is restrained and type-led: a brief black intro panel carrying his name, oversized initials as the main graphic element, a dark-mode toggle, Work and Info tabs, a three-column introduction, a current-engagements list with contact controls, three case-study rows each with a large title, role and client details, a short description and a horizontally drifting strip of media panels, an Info panel of capability, press, client, follow and previous-employer lists, and a minimal footer. Clicking a project row opens that case study as a full-screen overlay on the same page; there is no second page.

## Goal

One self-contained page that feels like a quiet studio index: white ground, black text, light grey hairlines, colour carried only by the project imagery inside the drifting strips. Motion is exact where measured: the black intro clears on load while divider lines grow and sections fade in, the three media strips drift sideways forever at a steady speed, a small tooltip pill follows the cursor over project rows, and case-study overlays slide up over a fading backdrop. Where a duration was not recorded, the element rests in its final readable state. Load nothing external and play no audio.

## Rules

- Use only the fictional name, project titles, client names, lists and copy written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills. Colour inside the media panels is described in words on the panel label and mixed from the measured colours at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element settled or change state plainly with no invented timing. In particular, never invent a timing for the inactive-tab hover emphasis.
- Respect reduced-motion preferences: when reduced motion is requested, skip the intro panel entirely, show every section settled, hold the media strips still, and open overlays instantly.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@jonas-mercer.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: glazed stoneware vessels on a pale studio backdrop".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #fff: the page ground and text on the black intro panel and overlay backdrop details.
- Black #000: primary text, the intro panel, and the dark-mode ground.
- Near-black #222: secondary headings and the dark-mode panel field.
- Dark grey #333: body copy at reduced emphasis and list text.
- Mid grey #ccc: inactive tab text, placeholder panel tones and quiet metadata.
- Pale grey #ddd: hairline dividers between rows and sections.
- Deep green #0F8E2E: a single small accent, used sparingly for a status dot beside the current-engagements list.

The colour inside each media panel — warm ceramic glazes, workshop steel and painted bodywork, printed posters and signage — is photographic and is described in words on the placeholder label; do not introduce further hex values to paint it. If a panel needs a tonal field behind its label, mix black, white and the greys at partial opacity so neighbouring panels read as distinct darknesses, and let the label carry the colour story.

Typography by character only, never by name. Everything is set in one restrained, neutral grotesque sans-serif with even stroke weight and tight, matter-of-fact spacing; there is no serif and no decorative display face. The initials are set enormous, filling much of the opening width, in the same plain sans at regular weight. Project titles are large but calm, biography and list text sit at a modest reading size, and labels such as the tab names and list headings are small and plainly tracked. Corners are mostly square; the cursor tooltip is a fully rounded pill, and media panels keep square edges.

## Intro panel

On load and reload, a full-screen black panel carrying the name "Jonas Mercer" in white covers the page, then clears upward to reveal the white page beneath, following the measured timing in the motion table. While it clears, the hairline divider lines grow across the layout from zero width and the page containers and project rows fade in with a slight stagger, so the page assembles itself as the black lifts. The intro plays once per load; it does not return during the visit except that following a same-page link raises the black panel again as a transition veil.

## Header, initials and tabs

Below the intro, the opening block holds the oversized initials "JM" as the dominant graphic element, with a small dark-mode toggle at the top right that switches the whole page between the white ground and a black ground with white text. Under the initials sit two tab controls, "Work" and "Info"; the active tab is full-strength black and the inactive tab is faded grey. Hovering the inactive tab blurs and fades it further; no measured duration exists for that emphasis, so it changes plainly with no invented timing. Switching tabs fades the outgoing panel and the incoming panel in; the Work panel is shown first.

## Introduction and contact

The Work panel opens with a three-column introduction: short paragraphs of biography in each column describing a designer who moves between brand identity, digital product and physical space, previously with two fictional studios and now independent. Beneath it, a "Currently" list names two fictional current engagements, marked with the small green status dot. Contact controls sit alongside: an "Email" control that copies hello@jonas-mercer.example and confirms the copy with a small rolling text change, and a "Schedule a call" link pointing to an .example address. A small call-to-action icon beside the contact block blinks gently and continuously at the measured timing in the motion table.

## Case-study rows

Three case-study rows follow, separated by hairline dividers. Each row holds a large project title, role and client details in small text, a short two-or-three-sentence description, a "Learn more" affordance, and a horizontally drifting strip of rectangular media panels that moves sideways on its own, looping seamlessly; the strip content is duplicated so the loop has no visible seam. The three fictional projects are: "Northfield Ceramics", an identity and e-commerce redesign for a fictional stoneware studio, its strip labelled with placeholder panels of glazed vessels, a kiln room and hands at a wheel; "Halcyon Autoworks", a brand and wayfinding programme for a fictional classic-car restoration workshop, its strip labelled with placeholder panels of polished bodywork, a workshop bay and enamel signage; and "Second Name Studio", a naming and editorial system for a fictional publishing imprint, its strip labelled with placeholder panels of book covers, poster walls and printed spines. A small dark tooltip pill follows the cursor while it moves over a project row, naming that project, growing as the row is entered and shrinking as it is left, at the measured timings in the motion table. Link blocks elsewhere on the page fade slightly on hover and their small superscript arrows shift and recolour, at the measured hover timings.

## Case-study overlay

Clicking a project row opens that case study as a full-screen overlay: the backdrop fades in, the overlay content slides up to cover the viewport, and a "Close" control fades in at the corner, all at the measured timings in the motion table. Inside, the overlay holds a longer account of the project in a few paragraphs, "Role" and "Year" details, a list of fictional collaborators and photographers, and a gallery of placeholder media panels with small progress bullets beneath. Closing the overlay returns to the rows at the same scroll position. Build the overlay for all three projects with the same structure and fictional copy of similar length.

## Info panel

The Info panel holds five plain lists in columns, each under a small heading: "Capabilities" (brand identity, art direction, digital product, editorial design, environmental graphics), "Press" (four fictional publication names), "Select Clients" (six fictional client names), "Follow" (links to .example addresses for two fictional social profiles), and "Previously" (two fictional former employers with year ranges). List items fade to partial opacity on hover at the measured timing.

## Footer

A minimal footer closes the page: an "Updated" label with a month and year, and a one-line copyright notice for Jonas Mercer. Nothing else — no newsletter field, no social icon row, no back-to-top button.

## §8A Motion Table

| Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Black intro panel clears to reveal the white page | Page load and reload | Full-screen intro panel | 1000ms | 1500ms | power4.out | Script literal in the reference page; the panel height animates from full viewport height to zero |
| Divider lines grow across the layout | Page load, overlapping the intro clear | Six hairline dividers | 450ms | not recorded | power4.out | Script literal; zero width and opacity to full, 100ms stagger between lines |
| Containers and project rows fade in | Page load, overlapping the intro clear | Page containers and three project rows | 750ms | not recorded | power4.out | Script literal; zero to full opacity, 110ms stagger |
| Media strips drift horizontally | Automatic, continuous | Three project media strips | 43060ms, 43670ms and 34950ms per loop at desktop width; 31000ms, 31370ms and 25140ms at mobile width | 0ms | linear | Rendered capture at both widths, infinite iterations; each loop duration is computed from the strip's loop distance at a steady declared speed, so recompute it from content width on resize rather than hard-coding one number |
| Call-to-action icon blinks | Automatic, continuous | Small icon beside the contact block | 2000ms | 0ms | ease-in-out | Rendered capture at both widths, infinite iterations, opacity between full and zero |
| Cursor tooltip follows the pointer | Pointer movement over a project row | Tooltip pill | 80ms per axis | not recorded | power1.out | Script literal quick tweens; the pill grows over 200ms on row entry, shrinks over 180ms on leaving, and its opacity fades over 100ms ease in rendered capture |
| Inactive tab blurs and fades | Hover | Inactive Work or Info tab | not recorded | not recorded | not recorded | Observed emphasis with no measured transition; change state plainly |
| Tab panels crossfade | Clicking Work or Info | Tab panels | 400ms | not recorded | power1.out | Declared duration value in the reference page |
| Case-study overlay opens | Clicking a project row | Full-screen overlay | 700ms slide-up, 250ms backdrop fade, 200ms close-control fade | not recorded | power2.out slide, power1.out backdrop | Script literals in the reference page |
| Dark-mode toggle fades | Hover and overlay open/close | Toggle button | 200ms | 0ms | ease | Rendered capture at both widths, opacity transition |
| Link block hover | Hover | Engagement and list links | 300ms opacity; arrow colour and margin shift 200ms | 0ms | ease | Rendered capture at both widths |
| Copy-email text roll | Hover and click on the Email control | Rolling label inside the control | 450ms transform, 300ms wrap opacity | 0ms | cubic-bezier(0.65, 0, 0, 1) transform, ease opacity | Rendered capture at both widths |
| Same-page link veil | Clicking a same-page link | Black intro panel rising | 750ms | not recorded | power2.out | Script literal in the reference page |

## Responsive

Verified at two captured viewports only: a wide desktop size (1440×900), where the introduction runs in three columns, the initials span much of the width, and each case-study row pairs its text block with a full-width drifting strip; and a narrow mobile size (390×844), where the introduction and Info lists stack into a single column, the initials and project titles scale down with viewport width, the tab controls wrap onto their own line, and the strips keep drifting with shorter loop durations as recorded in the motion table. Between and beyond those two sizes, keep the same stacking behaviour and fluid type scaling; no other viewport was verified.

## What does not exist

No second page, no blog, no services grid, no team section, no testimonials, no pricing, no contact form, no newsletter signup, no search, no login, and no cookie or consent banner of any kind. The only interactive elements are the dark-mode toggle, the Work and Info tabs, the Email copy control, the Schedule a call link, the three project rows with their overlays, and the plain list links.

## Build

Build one self-contained page with the intro panel, header and initials, tabs, introduction and contact block, three case-study rows with drifting placeholder strips, three overlays, the Info panel and the footer, in that order. Use labelled placeholder panels for all photography and video; embed no real media and load nothing external. Implement the intro sequence, strip drift, tooltip, tab crossfade, overlay slide and hover fades at exactly the measured timings in the motion table, recomputing each strip's loop duration from its content width at the declared steady speed. Keep every other element settled, and honour reduced-motion preferences as described in the rules.

## Verify

Check that the black intro clears once on load while dividers grow and sections fade; that all three strips drift continuously and loop without a seam at both a wide and a narrow width; that the tooltip pill follows the cursor over project rows and names the right project; that Work and Info switch with a crossfade and the inactive tab rests faded; that each overlay slides up over a fading backdrop and closes back to the same scroll position; that the Email control copies the .example address with its rolling confirmation; that the dark-mode toggle inverts the page; and that no banner, form or external asset appears anywhere.
