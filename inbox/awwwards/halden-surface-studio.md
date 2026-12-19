---
title: Halden Surface Studio
sourceUrl: https://sc-aesthetic-labs.com/
siteType: Agency & Studio
author: tole
tags: design-studio, identity, dark-editorial, typography, branding
---

# Halden Surface Studio

## Role

You are a front-end developer building a one-page homepage, with one short note view presented below it, for Halden Surface Studio, a fictional design studio that shapes identities, websites, and digital experiences together with the imagery and language that carry them. The page is a single long, mostly one-wide-column scroll: a slim header, a full-bleed dark hero photograph panel carrying an enormous grey wordmark, an opening statement with four articles in a four-column row, a moving row of client names, four full-bleed dark photographic interludes overlaid with small monospaced labels, one huge judgement statement, four rows of grouped single words, a method section in four columns, a correspondence closing, and a footer with a four-column grid above a second giant wordmark. Small plus marks sit in the page corners. Below the footer, present the note view as a centred column with a huge headline and small monospaced labels. Add nothing beyond this specification: no portfolio grid, no pricing, no team biographies, no testimonial, no form, and no newsletter block.

## Goal

One self-contained page that feels quiet, severe, and expensive: near-black fields, off-white and mid-grey text, muted desaturated photography described through labelled placeholders, one orange-red accent reserved for the header wordmark, very large light-weight headings, and small typewriter-style monospaced capitals for every label. Motion is restrained and exact: text settles from blurred to sharp, image bands rise and clear, client names drift in one slow loop, and interlude labels decode letter by letter. Load nothing external, embed no real photography or video, and play no audio. Every photograph is a labelled placeholder box describing the intended image.

## Rules

- Use only the fictional studio name, client names, copy, and contact details written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Photographic tones beyond those colours are described in words and mixed from them.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the letter-decoding labels, the hero parallax, or any hover state.
- Respect reduced-motion preferences: when reduced motion is requested, show every section settled and sharp at once, stop the client-name loop, show interlude labels in final form immediately, and make the mobile menu open and close instantly.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@halden-surface.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: dark desaturated portrait, muted grey and beige".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Charcoal black #151616: the page ground, text panels, and footer field.
- Lifted charcoal #1d1f1f: secondary dark panels and the placeholder photographic ground.
- Mid grey #696967: quiet metadata, client names, corner plus marks, and dividing lines.
- Pale grey #9a9a98: the giant hero and footer wordmarks and secondary labels on dark fields.
- Signal orange-red #ff4d00: the header wordmark only; never a background field or button fill.
- Soft silver #c9c9c6: supporting text on dark fields.
- Warm off-white #f3f3f0: primary text, headings, and the outlined pill label.

Photographs lean dark and desaturated, in muted grey, beige, and deep blue-grey; describe that cast in words and mix it from lifted charcoal, mid grey, and pale grey rather than introducing new values. Dimming veils over imagery are charcoal black at partial opacity.

Typography by character only, never by name. Headings use a large, rounded geometric sans-serif at light weight, with the opening heading and the judgement statement set very large and tightly leaded. The hero and footer wordmarks are enormous, grey, and fill the width of their panels. Labels use a small typewriter-style monospaced face in capitals with wide tracking, for phrases such as the hero pairings and the numbered markers. Body copy is a small, calm, regular sans-serif with generous line height. Article and method headings are medium-sized geometric sans, their numbers small and quiet. The single call to action is a fully rounded pill with a thin off-white outline, transparent fill, and small capital text. Corners elsewhere stay square; hairline rules in mid grey divide columns and footer areas.

## Header and corner marks

A slim header sits at the top of the page. On the left, the wordmark "HALDEN SURFACE STUDIO" appears in the orange-red accent. Beside it, four navigation links in small capitals: "APPROACH", "PRACTICE", "NOTES", and "CONTACT", each an in-page anchor to its section. No hover change was recorded for these links, so none is built; they rest in off-white. On narrow screens the links collapse behind a toggle mark; activating it opens the link list with the measured mobile timings in the motion table, the toggle strokes shifting as it opens, and the list closes again from the same control, with focus returned to it. Small plus marks in mid grey sit statically in the page corners as quiet registration marks; they are decoration, carry no action, and are hidden from assistive technology.

## Hero

The hero is a full-bleed dark photographic panel, a labelled placeholder reading "Placeholder: woman wearing a virtual-reality headset, dark muted tones", filling the first viewport. Across it sits the giant grey wordmark "HALDEN™" at a size that spans the panel width. Beneath or over it, two small monospaced label pairings read "PUBLIC FACE / DIGITAL ORDER", then a lone "/", then "EARNED CONFIDENCE / SURFACE LOGIC". A transparent pill with a thin off-white outline reads "START A PROJECT" and anchors to the correspondence section; no hover change was recorded for it, so it rests unchanged under the pointer. As the visitor scrolls, the hero panel stays pinned at the top while the opening panel slides over it, the hero labels and wordmark fading and shifting under scroll control; this parallax is scroll-driven with no timed duration, so implement it as a pinned panel whose overlay opacity follows scroll position, and under reduced motion present the hero as a plain static panel. A freeze-frame layer of the hero image cross-fades at the measured 120 ms linear timing during that scroll sequence.

## Opening

On the charcoal ground, a very large light-weight heading reads "Opening". Beneath it, two sentences in off-white: "Halden Surface Studio designs identities, websites and digital experiences, alongside the images and language that bring them to life." and "Each project takes the shape the brand needs." A plain text link reading "Discuss a project →" anchors to the correspondence section. The heading and sentences settle from blurred to sharp on entering view at the measured reveal timing, staggered by the delays in the motion table.

## Four opening articles

Four articles stand in a four-column row, each with a heading, one sentence, and a small number. First, "Public Face" with "The first condition through which seriousness, quality and standing become readable." and "01". Second, "Digital Order" with "The pacing, order, proportion, density, movement and response of the encounter." and "02". Third, "Image System" with "A visual world chosen for relation, proportion and recognition rather than atmosphere alone." and "03". Fourth, "Staying Coherent" with "The care that keeps a public surface coherent after the first version is live." and "04". On desktop the four columns arrive in a left-to-right cascade at the measured 420 ms timing: headings delayed at 200 ms, 300 ms, 400 ms, and 500 ms; their small labels at 280 ms, 380 ms, 480 ms, and 580 ms; their numbers at 370 ms, 470 ms, 570 ms, and 670 ms; and a rule above each column drawing in at 620 ms with delays stepping from 190 ms. That cascade was not observed in the mobile capture, so on narrow screens the articles simply reveal with the standard 720 ms reveal.

## Client names

A single row of twelve fictional client names in mid grey moves in one slow, continuous loop across the page, duplicating the list so the loop is seamless: "Aurel Motors", "House of Linden", "Marlow Fashion Week", "NOVA Rooms", "Bergmann — project context", "Kessler Kitchens", "Montclair", "Solana Beach Club", "MINA", "Northlight Music", "Riva Luggage — project context", and "Casa Alba Ibiza". The names are plain text in varied weights and cases, suggesting logos without reproducing any real mark. The loop runs at the rendered 55000 ms linear timing, infinite, with no pause control recorded; under reduced motion the row stands still and every name remains readable. There are no links in the row.

## Interlude one

A full-bleed dark photographic panel, labelled "Placeholder: dark desaturated interior, shadow study", carries small overlaid monospaced labels in their final readable form: "EARNED CONFIDENCE / SHADOW STUDY", "MARKER 01", "EARNED CONFIDENCE", "FIRST READING", "BEFORE LANGUAGE", "QUIET SURFACE", "SERIOUS SIGNALS", "PUBLIC PROOF", and "LOW NOISE". As the panel enters view its labels decode from scrambled characters into these final words; the decoding duration was not recorded, so either present the final words immediately or decode them without claiming a measured timing, and never leave scrambled characters as page copy. The image band itself rises, fades, and clears from blur at the measured 900 ms timing with its stagger delay.

## Interlude two

A second full-bleed dark panel, labelled "Placeholder: dark desaturated facade in flat light", carries the labels "EARNED CONFIDENCE / READING CONDITIONS", "MARKER 02", "EARNED CONFIDENCE", "READING CONDITIONS", "BEFORE INQUIRY", "QUALITY APPEARS", "WITHOUT FORCE", "SYSTEM HOLDS", and "PUBLIC LEVEL". The same decoding behaviour and the same 900 ms image-band reveal apply, with the next stagger delay in sequence.

## Interlude three

A third full-bleed dark panel, labelled "Placeholder: dark desaturated surface detail, stone and glass", carries the labels "PUBLIC FACE / SURFACE LOGIC", "VISIBLE", "DIGITAL", "DISCIPLINE", "INDEX", "(SURFACE LOGIC)", and the sentence "THE PUBLIC SURFACE IS NEVER NEUTRAL." Decoding and the 900 ms band reveal apply as before. This panel carries no numbered marker.

## Interlude four

A fourth full-bleed dark panel, labelled "Placeholder: dark desaturated archive shelves, low light", carries the labels "CONTINUITY / VISUAL MEMORY", "MARKER 05", "VISUAL MEMORY", "AFTER LAUNCH", "DETAILS DRIFT", "STANDARDS FALL", "CARE OVER TIME", and "SURFACE HOLDS". The markers jump from 02 to 05; no 03 or 04 marker exists, and none is built. Decoding and the 900 ms band reveal apply, with the last stagger delay in sequence.

## Judgement statement

On the charcoal ground, a huge heading reads "JUDGEMENT FORMS BEFORE THE FIRST CALL." Beneath it, one sentence: "They read proportion, order, confidence, tone and restraint long before they read the full argument." Heading and sentence settle from blurred to sharp at the measured reveal timing. Nothing else stands in this section: no button, no image, no supporting list.

## Grouped words

Four rows of grouped single words follow, set large in the geometric sans, in this order. First row: "QUALITY", "DECISION", "SIGNALS", "STANDARD". Second row: "SURFACE", "SYSTEM", "RECOGNITION", "QUESTION". Third row: "RESTRAINT", "SYSTEMS", "SURFACE", "QUIET", "CONTINUITY", "VISIBLE STRUCTURE". Fourth row: "FOR WHOM", "CONDITION", "DISCRETION", "PROOF". The exact original layout of these groups was not pinned down beyond the groupings, so present them as four ruled rows in the recorded order, each row revealing at the standard 720 ms timing. The words are statements, not links or filters.

## Method

A heading reads "METHOD", with the sentence "Before form is made, the standard has to be understood." Beneath it, four columns stand in a row headed "Observe", "Frame", "Compose", and "Tend". An active-number indicator beside the columns cross-fades at the measured 360 ms ease timing as the visitor scrolls through the method, and each column heading shifts into place at the measured 900 ms timing. Column underlines draw in at the measured 640 ms timing. No body copy beyond the headings was recorded for the four columns, so none is invented; the headings, numbers, and rules are the whole content.

## Correspondence

A large light-weight heading reads "Correspondence". Two sentences follow: "A public image should not explain its seriousness. It should make seriousness visible." and "Enquiries are read personally. If the fit is right, the reply is direct." There is no form in this section; the route onward is the contact address in the footer. Heading and sentences reveal at the standard 720 ms timing.

## Footer

The footer opens with the small monospaced label "MARKER" and the line "DIGITAL ORDER FOR EARNED CONFIDENCE." Beneath it, a four-column grid divided by hairlines. First column, headed "SITE": APPROACH, PRACTICE, NOTES, CONTACT, as in-page anchors. Second, headed "READING": EARNED CONFIDENCE, SURFACE OF REPUTATION, DIGITAL RESTRAINT, CONTINUITY, anchoring to the note view below. Third, headed "CONTACT": "NEW BUSINESS" and the address hello@halden-surface.example as an ordinary link. Fourth, headed "LEGAL": IMPRINT and PRIVACY, as plain anchors. Footer columns reveal in the standard stagger. The lowest footer area carries the line "COPYRIGHT HALDEN SURFACE STUDIO 2026" and closes with the giant grey wordmark "HALDEN™" spanning the width. No award badge, social row, or secondary navigation appears.

## Note view

Below the footer, the note view presents as a centred column on the charcoal ground. Small monospaced labels read "NOTE 01 / 04" and "BACK TO NOTES" as an anchor returning to the footer reading column. A huge headline reads "EARNED CONFIDENCE", followed by the sentence "Earned confidence is where quality becomes readable." and the monospaced line "PUBLIC FACE, DIGITAL ORDER AND THE FIRST SIGNALS OF CREDIBILITY." Two further sentences stand as the note's argument: "Trust is read before it is explained." and "Earned confidence is a condition before it is a claim." Two headings follow, "WHAT THE NOTE COVERS" and "HOW TO READ IT", with no body copy beneath either, because none was recorded and none is invented. The view closes with "NEXT NOTE 02 / 04 — SURFACE OF REPUTATION" and a "CONTINUE TO THE NEXT NOTE" anchor that returns to the top of the note view. Note cards, where the reading column presents them, fade and shift at the measured stylesheet timing in the motion table; that timing comes from stylesheet measurement, not from a rendered capture of this view.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. Delays are part of the effect where listed. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it. The desktop rendered capture at 1440 by 900 recorded 484 started animations and the mobile capture at 390 by 844 recorded 466, and together they confirm the reveal stagger delays, the opening-article cascade, the image-band delays, the slower client-name loop, and the mobile menu sequence that stylesheet inspection alone had left unverified. The letter-decoding labels produced no timed animation events, so their duration remains not recorded.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Scroll | Headings, paragraphs, labels, footer columns | Opacity, transform, and filter settle from blurred to sharp, delays staggered at 0 ms, 80 ms, 160 ms, and 240 ms | 720 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Opening article headings, desktop | Fade and shift, delays 200 ms, 300 ms, 400 ms, 500 ms across the row | 420 ms each | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Opening article labels, desktop | Fade and shift, delays 280 ms, 380 ms, 480 ms, 580 ms | 420 ms each | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Opening article numbers, desktop | Fade and shift, delays 370 ms, 470 ms, 570 ms, 670 ms | 420 ms each | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Opening article top rules, desktop | Rule draws in, delays stepping from 190 ms in 100 ms steps | 620 ms each | cubic-bezier(0.16, 1, 0.3, 1) |
| Auto | Client-name track | Twelve names drift in one seamless infinite loop | 55000 ms loop | linear |
| Scroll | Interlude image bands | Opacity, transform, and filter rise and clear, delays 100 ms, 260 ms, 420 ms, 580 ms across the four panels | 900 ms each | cubic-bezier(0.19, 1, 0.22, 1) |
| Scroll | Interlude labels | Letters decode from scrambled characters to the final readable label | not recorded | not recorded |
| Scroll | Hero panel | Panel stays pinned while the opening panel slides over it; labels and wordmark follow scroll position | not recorded | not recorded |
| Scroll | Hero freeze-frame layer | Image layer cross-fades during the pinned hero sequence | 120 ms | linear |
| Scroll | Hero overlay veil | Veil opacity follows the pinned hero sequence; stylesheet value, not separately rendered | 80 ms | linear |
| Scroll | Method column underlines | Underline transform draws in | 640 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Method column headings | Heading span shifts into place | 900 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Method active number | Number cross-fades as the active column changes; interrupted fades reverse early | 360 ms | ease |
| Click | Mobile navigation list | List opens by height, shift, and padding, with opacity faster | 260 ms, opacity 180 ms | ease |
| Click | Mobile toggle mark | Toggle strokes shift and shadow changes | 220 ms, shadow 180 ms | ease |
| Scroll | Note cards | Card fades and shifts; stylesheet value, note view not rendered in capture | 1080 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Note card image | Image shifts slowly while its filter clears faster; stylesheet values | 1300 ms transform, 650 ms filter | cubic-bezier(0.16, 1, 0.3, 1), ease |
| State change | Poster mark | Opacity and transform shift; stylesheet value, not observed rendered | 260 ms | ease |
| Hover | Pill button and navigation links | No hover change recorded across the hover pass; keep the resting appearance | not recorded | not recorded |

## Responsive

The layout was rendered and measured at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, and both captures completed, the page standing roughly 15597 px tall on desktop and 17530 px tall on mobile. The mobile capture confirms the collapsed navigation behind its toggle, with the measured open sequence, the same 720 ms reveal system at small widths, the same 900 ms image bands, and the client-name loop running at the same 55000 ms. The opening-article 420 ms cascade fired on desktop only and was not observed on mobile, so small screens use the standard reveal there. Exact breakpoint widths, the precise stacking order of the four-column rows, and the grouped-word row wrapping were not recorded and must not be claimed as verified. Make conservative choices that preserve the hierarchy: wordmark and toggle on the first line without overlap, the giant wordmarks scaling to the viewport width without horizontal scrolling, opening articles and method columns stacked in one column, grouped words wrapping within their rows, interlude labels kept inside their panels, and footer columns wrapping into two or one. Keep the pill and menu links comfortably tappable at 390 px wide, and keep every label legible without relying on hover.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholders and text labels only.
- No markers 03 or 04; the sequence runs 01, 02, then 05, and the third interlude carries no marker.
- No scrambled characters left as page copy; interlude labels always settle into their final readable words.
- No hover effect on the pill button or navigation links beyond the resting appearance.
- No portfolio grid, case-study pages, pricing, team biographies, testimonials, or contact form.
- No body copy beneath the two note headings, and no further note pages beyond the single note view.
- No social row in the footer, and no contact route beyond the .example address.
- No additional sections, client names, or figures beyond the fictional set above.

## Build

One self-contained page with semantic landmarks: a header, a main region holding the hero, opening, articles, client row, interludes, judgement statement, grouped words, method, and correspondence in the order specified, the footer, and the note view as its own section. Custom properties for the seven measured colours, fluid clamp sizing for the giant wordmarks and light-weight headings, and transform, opacity, and filter for all animation. The pinned hero uses sticky positioning with scroll-linked overlay opacity; with scripting disabled or reduced motion requested, the hero is a static panel and every section is present and settled. Scroll reveals use an intersection observer that adds a settled class once, honouring the measured durations, easings, and stagger delays. The client-name loop duplicates its list for a seamless wrap and pauses under reduced motion. The mobile menu traps focus while open, closes on Escape and on its toggle, and returns focus to the toggle. Every placeholder carries a text alternative, every control is keyboard reachable with a visible focus outline, and the page remains fully readable with images absent because placeholders are labelled panels rather than image elements.

## Verify

Check the finished page against this prompt: header with orange-red wordmark and four capital navigation links, plus static corner plus marks; full-bleed dark hero placeholder with giant grey "HALDEN™", the two monospaced label pairings separated by a lone slash, and the outlined "START A PROJECT" pill with no hover change; hero pinned under scroll with a 120 ms freeze-frame cross-fade and no invented parallax timing; "Opening" heading with its two sentences and discussion link; four opening articles cascading on desktop at 420 ms with heading delays 200 ms to 500 ms, label delays 280 ms to 580 ms, number delays 370 ms to 670 ms, and 620 ms top rules; twelve fictional client names looping at 55000 ms linear; four interludes in order with markers 01, 02, none, and 05, labels decoding to final readable words with no claimed duration, and image bands revealing at 900 ms with delays 100 ms, 260 ms, 420 ms, and 580 ms; judgement statement with its single supporting sentence; four grouped-word rows in the recorded order; method columns Observe, Frame, Compose, and Tend with 640 ms underlines, 900 ms heading shifts, and a 360 ms active-number cross-fade; correspondence heading with its two sentences and no form; footer label, line, four-column grid, copyright line, and giant closing wordmark; note view with huge headline, two argument sentences, two bare headings, and next-note line; standard reveals settling from blur at 720 ms with delays staggered at 0 ms, 80 ms, 160 ms, and 240 ms; mobile menu opening at 260 ms with 180 ms opacity and 220 ms toggle strokes; only the seven measured hex values anywhere; no external media, no real brand or client names, no addresses other than .example; reduced-motion mode showing everything settled with no loop, decoding, or stagger; and a conservative 390 px layout with no horizontal scrolling and no claim of verified breakpoint fidelity.
