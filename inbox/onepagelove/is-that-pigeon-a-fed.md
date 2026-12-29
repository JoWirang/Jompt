---
title: Is That Sparrow on the Payroll? — Civic Birdwatch Bureau
sourceUrl: https://readymag.website/u2492934797/isthatpigeonafed
siteType: Landing Page
author: tole
tags: fictional-bureau, upload-inspection, classified-dossier, oversized-type, one-page
---

# Is That Sparrow on the Payroll? — Civic Birdwatch Bureau

## Role

You are a front-end developer building a single-page fictional public-notice site for the invented Civic Birdwatch Bureau, Urban Observation Desk. The joke is played completely straight: the bureau invites visitors to submit a photograph of a sparrow that behaves as if it holds a municipal job, and promises a solemn, over-formal investigation. Every name, label, and line of copy in this prompt is invented for the build and must be used exactly as written. No real agency, person, studio, or place is named anywhere; the only contact-style address permitted is on the reserved `.example` domain.

The page is one tall dossier in three bands. A black opening band carries a small bureau header, an enormous two-line question split across the width, a short invitation paragraph, an orange inspection note, and a thin-framed warning notice. A pale middle band holds the photograph submission and inspection panel. A black closing band delivers the verdict, a short release note, an orange final instruction inside a second thin frame, and a repeating credit strip along the very bottom edge. There is no navigation menu, no second page, no article list, no pricing, and no commerce.

Capture note, stated honestly: this specification was written from the raw homepage, its linked viewer stylesheet and script, and the page-content snippet the homepage references, and its motion timings were then measured in a rendered-browser capture at 1440×900 and 390×844. Only timings that capture actually recorded are given in §8A; anything it did not prove is marked "not recorded" or "not verified" below rather than invented. The submission panel's inner interface was not visually inspected, so it is still specified as a labelled placeholder panel with the controls described in §5 and nothing more.

## Goal

One self-contained page that reads like a classified file that escaped into a poster. The ground alternates black and pale stone-grey; the type is a single heavy grotesque voice used at wildly different sizes — 80px for the headline question, 26px for the closing verdict, and a whisper of 8–11px for file labels, notices, and credits. One signal orange is reserved for the two moments that address the visitor directly. Hairline rules and thin rectangular frames, never cards with shadows, organise the evidence. Motion is measured in §8A: a small ring marker drifts a few pixels on a slow alternate loop, the bottom credit strip travels sideways on a much slower alternate loop, and small sparrow-footprint marks land and fade where the pointer moves. Load nothing external, play no audio, and use labelled placeholders for every photograph and emblem.

## Rules

- Use only the fictional bureau, labels, and copy written in this prompt. Do not name or evoke any real agency, studio, platform, or person, and do not reproduce any real site's wording.
- Keep the palette to the six measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; opacity variants of a listed value are permitted where §1 notes them.
- Type is described by character only. Do not name or load any proprietary font; use a generic heavy grotesque stack for display and labels alike.
- Motion must follow §8A exactly. Every duration and easing there was measured in the rendered capture; do not invent further durations, easings, parallax, reveals, or hover effects.
- The photograph submission is a front-end placeholder only: selecting a file may show its name and a local preview, but nothing is uploaded, sent, or stored, and no verdict is computed.
- Do not build a cookie or consent banner of any kind.
- Any address shown must use the `.example` domain, for example `desk@civic-birdwatch.example`.

# Replica Specification

## §1 Palette and type

Measured colours, six in total, and no others:

- `#000000` — the opening and closing bands, pure black.
- `#d5d5d0` — the pale stone-grey of the middle band and of nearly all text on black; also used at reduced opacity (roughly one-third to one-half) for hairlines, the warning notice text, and frame strokes.
- `#ff5100` — signal orange, used only for the inspection note in the hero and the final instruction in the closing band.
- `#0080ff` — a flat blue measured in the page's link styling; keep it for the single inline link treatment if a link is shown, and nowhere else.
- `#222222` — near-black ink for text placed on the pale middle band.
- `#ffffff` — white, measured in small emblem artwork; reserve it for placeholder emblem details on black.

Type is one heavy grotesque family throughout, bold at every size, uppercase for labels and headlines, sentence case only for the two short paragraphs. Measured sizes on the 1024px-wide design canvas: headline 80px on an 82px line; closing verdict 26px; body paragraphs and notices 10px; credit strip 11px; bureau header labels 8px; the bureau monogram 17px. Letter-spacing is effectively zero; the density comes from size contrast, not tracking. Headline words are placed as separate blocks with wide gaps between them, so the question reads across the full width rather than as a wrapped paragraph.

## §2 Canvas and overall structure

Design on a 1024px-wide canvas, about 1533px tall in total, centred in the viewport with the band colours bleeding to the edges. Three stacked bands: black opening band roughly 592px tall; pale middle band roughly 548px tall holding the submission panel; black closing band roughly 575px tall ending in the credit strip. A 20px side margin governs the hairlines: a full-width hairline sits under the header and another closes the opening band, each inset 20px from both edges, stroked in pale grey at about one-third opacity. Content is absolutely placed on this canvas in the original; a faithful build may use normal flow as long as the measured positions and gaps below are preserved at desktop width.

## §3 Header row

At the top of the black band, a small bureau header. Far left, a labelled emblem placeholder about 20×20px, with a second small mark beneath it. Next to it the monogram "CBB" at 17px bold. Beside that, two stacked 8px uppercase lines: "CIVIC BIRDWATCH BUREAU" over "URBAN OBSERVATION DESK". At the right edge, a single 8px uppercase label, "CASE FILE: SEALED", right-aligned. A small wide emblem placeholder, roughly 64×23px, sits near the top right, left of the case label. The hairline rule runs beneath the whole row. No menu, no buttons, no search.

## §4 Hero question and notices

The headline question is set at 80px bold uppercase in pale grey, in four separate blocks across two lines with a deliberate central gap on each line: line one reads "IS THAT" on the left and "SPARROW" on the right; line two reads "ON THE" on the left and "PAYROLL?" on the right. The blocks start about 118px from the left edge and the right-hand blocks end near the right margin, so the question spans almost the full canvas with empty black between the halves. A small ring marker, about 34px across with a tiny arrow glyph inside, sits in the central gap below the headline; it is decorative.

Under the headline's left half, a 10px paragraph, about 193px wide: "Got a photo of a sparrow that looks suspiciously employed? Send it in and we will open a file." Under the right half, the orange inspection note at 10px uppercase, two lines: "MOVE CURSOR" over "TO INSPECT", with a small square emblem placeholder, about 80×80px, to its left. Below that, the warning notice: a thin rectangular frame roughly 236px wide, its horizontal strokes longer than its verticals so the corners overshoot slightly, containing 10px uppercase text in pale grey at reduced opacity: "PLEASE DO NOT FEED THE SPARROWS. THEY MAY ALREADY DRAW A CITY SALARY." A small bird-mark placeholder, about 29×28px, overlaps the frame's left side. The band ends with the second full-width hairline.

## §5 Submission and inspection panel

The pale stone-grey middle band is one full-width panel, about 548px tall, devoted to the photograph submission. Its inner interface was not observed in rendered form (see the capture note in Role), so build exactly this and no more: a centred, plainly labelled placeholder area reading "PHOTOGRAPH OF SUSPECT — PLACEHOLDER", a file-picker control labelled "SUBMIT EVIDENCE", and a short 10px note in near-black ink: "One photograph. Front profile preferred. Perches will be noted." Selecting a file shows the file name and, if it is an image, a local preview inside the placeholder area; nothing leaves the browser. Do not add progress bars, verdicts, scores, galleries, or form fields beyond the picker, because none were verified. Text on this band uses the near-black ink; the panel itself has no card, shadow, or rounded corners.

## §6 Closing verdict

The black closing band opens with the verdict at 26px bold uppercase, centred, two lines: "CASE CLOSED." then "KEEP AN EYE ON THE SKIES." Beneath it, a centred 10px paragraph about 343px wide: "Subjects are returned to the general population and are expected to resume ordinary sparrow activity at once." Below that, the second thin frame, same overshoot-corner construction as §4, centred and about 236px wide, holding the orange 10px uppercase instruction: "NO FURTHER ACTION REQUIRED. KEEP YOUR SANDWICH CLOSE." The bureau contact line, if shown, sits under the frame in 8px pale grey: "desk@civic-birdwatch.example".

## §7 Credit strip

Along the very bottom edge, a repeating credit line at 11px bold in pale grey: "Filed by the Civic Birdwatch Bureau" repeated at roughly 200px intervals so the strip overflows both edges of the canvas. In the measured page this strip travels sideways by about 603px along a straight horizontal path with linear timing over 30000ms, alternating direction and repeating indefinitely, and the hero ring marker drifts about 6px downward with an ease-in-out curve over 2000ms, likewise alternating and repeating indefinitely (see §8A). Do not substitute a guessed marquee timing for either loop.

## §8A Motion Table

Only measured motion is listed. Timings below come from the rendered-browser capture at 1440×900 (desktop) and 390×844 (phone); distances and directions for the ring marker and credit strip come from the page-content snippet's keyframes, which the capture's easing pattern matches. Platform viewer transitions in the linked stylesheet belong to the hosting chrome, not to this page's content, and are not specified here. No consent or popup control was clicked or hovered during the capture, and no gate or click target was recorded at either size.

| Element | Trigger | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Hero ring marker | on load, both sizes | drifts about 6px downward, alternating direction, repeating indefinitely | 2000ms | ease-in-out | rendered capture + snippet keyframes |
| Bottom credit strip | on load, desktop | travels sideways about 603px, alternating direction, repeating indefinitely | 30000ms | linear | rendered capture + snippet keyframes |
| Additional phone loops | on load, phone only | one further small alternate loop repeating indefinitely, plus three slow linear alternate loops (two repeating indefinitely, one single iteration); which exact elements these belong to was not recorded | 1000ms; 30000ms | ease-in-out; linear | rendered capture, phone |
| Sparrow-footprint marks | pointer movement, both sizes | a small footprint mark lands at the pointer position (244 starts recorded on desktop, 90 on phone) | 180ms | ease-out | rendered capture |
| Sparrow-footprint marks | after landing, both sizes | the mark fades out after a measured delay of about 2431–2532ms on desktop and about 2445–2940ms on phone | 1100ms | linear | rendered capture |
| Inspection sweep trail | pointer movement, desktop only | a short trail segment fades out (7 starts recorded; not recorded on phone) | 420ms | ease-out | rendered capture, desktop |
| Submission panel | pointer entering the panel, desktop | background colour and text colour transition together (not recorded on phone) | 160ms | ease | rendered capture, desktop |
| Inspection meter fill | on load, both sizes | a fill width transition was measured, but no meter is specified in §5, so do not add one | 220ms (a further 300ms width transition was also recorded on phone) | ease | rendered capture |
| Headline, notices, verdict | — | no entrance motion recorded | not recorded | — | rendered capture |
| Other hover states | — | none recorded beyond the footprint marks, sweep trail, and panel transition above | not recorded | — | rendered capture |
| Scroll behaviour | — | no scroll-triggered animation recorded | not recorded | — | rendered capture |

Everything not listed rests settled. Do not add fades, reveals, parallax, or hover lifts beyond the measured rows above.

## Responsive

A phone-portrait variant of the page exists with a taller canvas (about 1862px against the desktop 1533px); the phone capture measured its motion (§8A) but its layout arrangement was not visually verified. Build responsively on these terms and no stronger claim: below the 1024px canvas width, scale the canvas proportionally or stack the bands in the same order; keep the headline blocks paired left/right until they would collide, then stack the four blocks in reading order at a reduced size; keep the header labels, notices, frames, and credit strip legible and never let the orange notes overlap the paragraph. Mark any phone-specific arrangement as your own adaptation, not a measured replica.

## What does not exist

No navigation menu or second page. No real upload, account, login, or stored submission. No computed verdict, score, or result screen. No gallery of submitted photographs. No newsletter form, pricing, shop, or checkout. No cookie or consent banner. No social links, share buttons, comments, or footer link columns beyond the credit strip and the single `.example` contact line. No audio, video, or cursor replacement beyond the measured footprint marks and sweep trail in §8A.

## Build

Build one self-contained page with no external requests: inline styles and script only, generic grotesque font stack, the six hex values from §1 and no others, labelled placeholders for the emblems, bird mark, and photograph area. Implement the file picker as a local preview only. Keep the three bands, measured type sizes, headline block placement, hairlines, overshoot-corner frames, and credit strip as specified; render motion exactly as measured in §8A and nothing more. The page must work with scripting limited to the file preview, and must remain fully readable with scripting disabled.

## Verify

Check at 1440×900 and 390×844: the three bands stack black, pale, black with no gaps; the headline reads "IS THAT SPARROW / ON THE PAYROLL?" across the width at desktop size; orange appears only in the inspection note and the final instruction; the two frames show overshoot corners; the credit strip repeats past both edges and travels on its measured 30000ms alternate loop, the ring marker drifts on its 2000ms alternate loop, and footprint marks land and fade at the pointer per §8A; selecting an image file previews it locally and sends nothing; no consent banner appears; no colour outside the six measured hex values is used; and no real name, agency, studio, or non-`.example` address appears anywhere.
