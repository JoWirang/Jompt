---
title: The Petite Arch Awards
sourceUrl: https://tinyawards.net/
siteType: Editorial
author: tole
tags: small-web, awards, arched-layout, editorial, handmade-sites
---

# The Petite Arch Awards

## Role

You are a front-end developer building a one-page site for The Petite Arch Awards, a fictional small annual celebration of personal, handmade websites, run by two invented organisers, Mara Venn and Tomas Illy, from the invented town of Bellwater. The page has a very particular architecture and you must keep it intact: a tall arched illustration panel fixed in the left half of the viewport, and a scrolling column of explanation in the right half. Inside that column, in order, sit an oval-outlined title, introductory paragraphs explaining why the awards exist and how nominations, judging and a public vote run each year, a heading over four tall arched doorway cards for past editions, a mailing-list heading with a short invitation line and a static signup panel, and a footer of wrapping links. The whole fixed arch is itself a link to a voting page, and the footer links onward to an index, a questions page, the voting page and the four edition years. Build the homepage only. The questions page is a linked destination whose structure is described for context; do not build it. Add nothing beyond this specification: no hero banner, no sponsors wall, no judges grid, no countdown, no social feed, and no shop.

## Goal

One self-contained page that feels like a printed notice pinned inside a small chapel of the web: a warm off-white paper ground with a fine grain, deep purple line work everywhere, an italic serif display face for headings, and plain sans-serif body text slightly above default size. The fixed arch on the left never moves while the right column scrolls past it, so the illustration watches over the whole reading experience like a stained-glass window that refuses to be scrolled away. Every illustration is a labelled placeholder panel describing the artwork in words — a pitcher inside nested arches, and one small scene inside each year doorway — because no real artwork is embedded. Motion is quiet and exact where it was measured: caption strips wash pale lavender on hover over a rendered 500 milliseconds, and the doorway cards are simply present at full opacity, because the fade declared for them in the stylesheet never actually runs. Nothing loops, nothing autoplays, nothing chases the pointer. Where a duration was not recorded, the element rests in its final readable state. Load nothing external and play no audio.

## Rules

- Use only the fictional awards name, organiser names, publication name, edition years, prize figure, places, and copy written in this prompt. No real brand, person, publication, or domain appears anywhere in the page.
- Keep the palette to the five measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, grain texture, and placeholder fills. Colour inside the placeholder illustrations is described in words only and mixed from the measured colours at partial opacity, or carried by the label text alone.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for a general scroll reveal of the introductory blocks, and never animate the fixed arch.
- Respect reduced-motion preferences: when reduced motion is requested, let caption strips change state instantly on hover and focus; everything else is already still.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@petite-arch-awards.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: line illustration of a pitcher inside nested arches".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind. The mailing-list panel specified below is a static outlined panel inside the page flow, not a popup, and it contains no working form.
- Links are set in uppercase. Headings are italic serif at normal weight; never bold the display face.

# Replica Specification

## §1 Palette and type

Measured colours, and only these five hex values:

- Deep purple #4d41a1: all text, every border, the oval title outline, the arch outlines, the doorway frames, the caption strip rules, and the line work described inside the placeholder illustrations. This single ink carries the whole page.
- White #ffffff: the page ground behind the paper grain, the inside of the fixed arch, the doorway card fields, and the mailing-list panel.
- Pale lavender #e9e9f2: the hover wash that fills a caption strip when its arch or doorway is hovered or focused, and nothing else at rest.
- Muted violet #a6a2ce: secondary details only — the inner arch outlines, quiet footer separators, the grain dots at low strength, and placeholder label text where it needs to sit back from the main ink.
- Near-white green-grey #f9fbfa: the faintest tonal step, used for the mailing-list panel field and for alternating quiet surfaces so panels read as paper laid on paper rather than as boxes.

The colour inside each illustration — purple line work on white, a wash of lavender sky, a violet flower — is described in words on the placeholder label; do not introduce further hues to paint it. If a placeholder needs a tonal field behind its label, mix the deep purple, the muted violet, and the pale lavender at partial opacity over white so the five panels read as five related drawings in one ink.

Typography by character only, never by name. Headings and the oval title are set in an italic serif display face at normal weight, large and unhurried, with a generic serif fallback. The top heading sits at roughly double the body size; section headings step down from there but stay clearly display-sized. Body text is a plain, unadorned sans-serif at about one hundred and ten percent of the browser default, with generous line height, because the column is meant to be read like a letter. Links are uppercase sans-serif, letter-spaced slightly, in the deep purple ink, with no underline at rest. Caption strips under the arch and doorways carry short uppercase labels centred in the strip. Corners are almost entirely architectural rather than soft: the fixed arch rounds its top at a very large radius so the crown is a true half-round, doorway cards share that large top radius with only slightly rounded lower corners, the two inner arches inside the fixed panel use a smaller but still generous top radius, the title oval is fully rounded, and the mailing-list panel and other callout surfaces use a small five-pixel radius. Borders are three pixels of deep purple on the fixed arch and hairline-to-medium purple elsewhere; the page reads as drawn, not shadowed, so use no drop shadows at all.

## Header and oval title

The scrolling right column opens with a header row holding a single element: the awards name inside an oval outline. The oval is a fully rounded border of deep purple, wide enough to hold the title on one line with comfortable padding, sitting at the top of the column with generous space above and below it. Inside, the title "The Petite Arch Awards" is set in the italic serif display face at the largest size on the page, centred in the oval, normal weight, deep purple on white. The oval is not a button and carries no hover wash; it is a sign over a door. There is no navigation bar, no logo lockup beside it, no menu button, and no search field. On narrow screens the header margin shrinks but the oval remains, wrapping its title gracefully if the viewport forces it, never clipping the border.

## Introductory paragraphs

Below the oval, a short run of introductory paragraphs in the plain sans-serif explains the awards in a warm, plain-spoken register. Write them in this spirit, in your own sentences, keeping every name fictional:

The first paragraph says why the awards exist: that the web is full of small personal sites made by hand for the love of it — pages about gardens, grandmothers, bus routes, and one very specific frog — and that once a year these awards gather a handful of them together and applaud. The second paragraph explains how the year runs: anyone may nominate a site during the nomination window, a small panel of judges reads every eligible entry, a shortlist is published, and then the public votes for the winner. The third paragraph covers the prize and the funding: the winner receives a modest cash prize of seven hundred and fifty dollars and a small trophy, funded by The Handmade Gazette, a fictional small publication about personal publishing, and the organisers take no profit from the awards. A final short line points readers who want the fine print toward the questions page linked in the footer.

Keep the paragraphs in the right column at a comfortable reading measure, left-aligned, deep purple on the paper ground, with clear space between them. Inline links inside the paragraphs, if any, are uppercase and deep purple. Do not add pull quotes, stat blocks, drop caps, or a table of contents; the column is a letter, not a landing page. No reveal animation is specified for these blocks: they are simply present and readable from the moment the page loads.

## The fixed arch

The left half of the viewport belongs to one tall arched panel. On wide screens it is fixed in place, centred within the left half, standing at about ninety percent of the viewport height, with a fully rounded crown, straight sides, a three-pixel deep purple border, and a white field inside. Within it, two smaller inner arches are drawn one inside the other, their outlines in muted violet, following the same arched silhouette at a smaller scale, so the panel reads as a doorway seen through a doorway. Centred inside the innermost arch sits the main illustration placeholder: a labelled panel reading "Placeholder: line illustration of a pitcher with flowers, drawn in deep purple ink". The placeholder field is white or the faintest lavender mixed at low opacity, its label in muted violet, and it must never pretend to be the real artwork.

At the foot of the arch, separated from the illustration area by a horizontal purple rule, is a caption strip carrying the single uppercase label "Cast your vote". The entire arch — border, inner arches, illustration, and caption strip together — is one link to the voting destination, pointing to an in-page anchor or an .example address. When the arch is hovered or receives keyboard focus, the caption strip fills with the pale lavender wash over the measured hover duration; the rest of the arch does not move, scale, or change colour. A visible focus outline in deep purple must appear for keyboard users, drawn outside the arch border so it is never confused with the artwork. While the right column scrolls, the arch stays exactly where it is; that stillness is layout behaviour, not an animation, and it must not be given a duration, an easing, or a parallax drift of any kind.

## Past editions doorway cards

Below the introductory paragraphs, the right column carries a section heading in the italic serif display face: "Earlier years under the arch". Under it, four tall doorway cards sit in a wrapping row. Each card is an arched panel — the same large rounded crown as the fixed arch, slightly rounded lower corners, a deep purple border, a white field — at most half the column width, so the row wraps into two rows of two on a typical desktop column and stacks further as space tightens. Inside each card, a centred illustration placeholder occupies the upper area, and below it a caption strip, separated by a purple rule, carries the edition year as an uppercase centred label. The whole card is a link to that edition's page, pointing to an in-page anchor or an .example address.

The four editions, newest first, with their placeholder labels:

- 2024 — "Placeholder: line illustration of a lighthouse with a spiral stair, deep purple ink", caption "2024".
- 2023 — "Placeholder: line illustration of a teapot pouring into a garden, deep purple ink", caption "2023".
- 2022 — "Placeholder: line illustration of a cat asleep on a stack of letters, deep purple ink", caption "2022".
- 2021 — "Placeholder: line illustration of a rowboat under a crescent moon, deep purple ink", caption "2021".

The four doorway cards are present at full opacity from the moment the page loads. A fade is declared for them in the measured stylesheet, but it has no keyframe definition served with the homepage and no entrance event was recorded in rendered capture at either width, so build no entrance animation, no slide, no scale, and no stagger for them. On hover or keyboard focus, a card's caption strip fills with the pale lavender wash over the measured hover duration, exactly as the fixed arch's caption does; the illustration area and border stay unchanged. Do not add winner names, site titles, thumbnails of real sites, or "view winners" buttons inside the cards; the year and the drawing are the whole invitation.

## Mailing-list panel

Below the doorway cards, the column carries a second section heading in the italic serif display face: "Letters from the arch". Under it, one short invitation line in the sans-serif explains that a letter goes out a few times a year — when nominations open, when the shortlist is published, and when the winner is announced — and never more often than that. Below the line sits the signup panel: a static outlined panel with a small five-pixel corner radius, a deep purple border, and the near-white green-grey field, containing paraphrased invitation text and a clearly inert placeholder area labelled "Placeholder: mailing-list signup panel". There is no working form, no email input that submits anywhere, no iframe, and no external embed; if you draw the suggestion of an input and a button inside the placeholder, they must be disabled, labelled as a placeholder, and incapable of sending anything. The panel is part of the page flow in the right column, never a popup, a slide-in, or a sticky bar, and it appears once only.

## Footer

The right column ends with a footer: a wrapping row of uppercase links in the deep purple ink, separated by quiet muted-violet spacing, covering in order an index link labelled "Index", a questions link labelled "Questions", a voting link labelled "Vote", the four edition years "2024", "2023", "2022", and "2021", a site-credit link labelled "Site credit", and the contact address hello@petite-arch-awards.example as a mail link. Every destination is an in-page anchor or an .example address. The footer has no columns, no logo, no social icons, no copyright block beyond a single quiet line if you choose to include one, and no back-to-top button. It sits in the same right column as everything else, so on wide screens the fixed arch still stands beside it as the reader reaches the end.

## The questions page, as a linked destination

The questions page is not built, but its structure is recorded here so the footer link has a described destination and so nothing from it leaks onto the homepage. It opens with a decorative transept: a repeating cloud sky strip, a horizontal rule, a flower illustration panel, and a vote doorway, framed by fixed arch outlines at both edges over a background wall that lightens on hover. Below that, a centred narrow column holds a page heading and nine expandable question blocks covering who organises the awards, what the small handmade web means, which sites are eligible, which are not, the position on apps, the position on generative tools, the prize and trophy, whether anyone profits, and who built the site. A badge graphic and the same footer close that page. None of this — no transept, no expandable questions, no badge, no eligibility list — appears on the homepage. If a reader follows the questions link in this build, it leads to an in-page anchor or an .example address and nowhere real.

## §8A Motion Table

Rendered capture at 1440 by 900 and 390 by 844, with hover and scroll passes, recorded animation events on the narrow viewport only; the wide viewport recorded none. The table below trusts rendered timings first, then measured stylesheet values. Anything not observed is marked not recorded and must rest in its final readable state.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Caption hover wash | Hover or keyboard focus on the arch or a doorway card | Caption strip under the fixed arch and under each year doorway | 500 ms | 0 ms | ease | Rendered capture recorded a background-colour transition of 500 ms with ease easing on a caption strip on the narrow viewport, and the measured stylesheet declares the same 500 ms background-colour transition with a pale lavender hover fill. Build exactly this. |
| 2 | Doorway card entrance | Page load | Four year doorway cards | not recorded | not recorded | not recorded | The measured stylesheet declares a 1000 ms fade name on doorway cards, but no matching keyframe definition is served with the homepage, and rendered capture at both widths recorded no doorway fade event. Do not animate the cards in; they are present at full opacity from load. The declared 1000 ms value is recorded here as an unresolved stylesheet declaration, not as motion to build. |
| 3 | Mailing embed button wash | Hover inside the external signup embed | Subscribe button inside the embedded panel | 150 ms | 0 ms | ease | Rendered capture recorded a 150 ms background-colour transition on a button inside the external mailing embed on the narrow viewport. The embed is not replicated in this build, so this timing is recorded for honesty and built nowhere; the static placeholder panel has no hover motion. |
| 4 | General content reveal | Scroll into view | Introductory blocks and section content | not recorded | not recorded | not recorded | No reveal event for general content was recorded in rendered capture, and beyond the unresolved doorway declaration the measured styles declare no reveal mechanism. Blocks are simply present and readable. |
| 5 | Arched illustration stays in place | Scroll | Tall arched panel on the left | not recorded | not recorded | not recorded | Layout behaviour, not a timed animation: the arch is fixed in the left half on wide screens while the right column scrolls. Give it no duration, easing, or drift. |

No looping animation, autoplay, or scroll-driven motion was recorded at either captured width.

## Responsive

Two widths were rendered and measured: 1440 by 900, where the page stands about 2471 pixels tall with the arch fixed in the left half and the content column scrolling in the right half, and 390 by 844, where the page stands about 3594 pixels tall with the arch stacked as a full-width block above the content and the doorway cards still sitting two across in their wrapping row. The measured styles declare a max-width breakpoint at 800 pixels: below it the arch stops being fixed and stacks above the content, the header margin shrinks, and horizontal rows stack. A further 700-pixel step exists only on the unbuilt questions page and does not apply here. Widths between and beyond the two captured sizes were not rendered, so exact intermediate behaviour is not verified; choose conservative breakpoints at the measured 800-pixel step that preserve the hierarchy — arch first, then oval title, introduction, doorways, mailing panel, footer — keep every link reachable by keyboard, never rely on hover alone to reveal the caption wash, and never let the oval title or a doorway card clip its border or push the page sideways.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere. The mailing-list panel is static, in-flow, and inert.
- No real artwork, photography, video, audio, logos, or external media; labelled placeholder panels and text only.
- No navigation bar, menu button, search field, hero banner, countdown, sponsors wall, judges grid, social feed, or shop.
- No working form, email input that submits, iframe, or external embed of any kind.
- No winner names, real site titles, or thumbnails inside the doorway cards; year and placeholder drawing only.
- No transept, expandable questions, eligibility list, or badge graphic on the homepage; those belong to the unbuilt questions page.
- No looping animation, autoplay, parallax, pointer-chasing, or scroll-jacking. The fixed arch does not drift.
- No drop shadows, gradients in unmeasured hues, or bold display type.
- No invented timing for a general scroll reveal, for the arch's stillness, or for any element marked not recorded in the motion table.

## Build

One self-contained page with semantic landmarks: a header holding the oval title, a main region split between the fixed arch link and the scrolling right column, sections for the introduction, the past-editions doorways, and the mailing-list panel, and a footer with the wrapping link row. Custom properties for the five measured colours, opacity and background-colour for all motion, and the measured durations from the motion table applied exactly. The doorway cards rest at full opacity with no entrance animation; caption strips wash pale lavender on hover and focus over 500 milliseconds. The fixed arch is a single link with a visible keyboard focus outline, and every doorway card is likewise one link with the same treatment. Every placeholder panel carries a text alternative naming the artwork it stands in for. The page remains fully readable with scripting disabled, because the arch, the introduction, the doorway cards, the mailing panel, and the footer are all present in their final state in the markup, and the caption wash is an enhancement layered on top rather than a gate. The paper grain is drawn from the measured colours at low opacity — a fine dotted texture — and never from an external image.

## Verify

Check the finished page against this prompt: a tall arched panel fixed in the left half of the viewport at about ninety percent of viewport height with a three-pixel deep purple border, two muted-violet inner arches, a pitcher placeholder, and a "Cast your vote" caption strip, the whole arch acting as one link and staying still while the right column scrolls; an oval-outlined italic serif title at the top of the right column; introductory paragraphs covering why the awards exist, how nominations, judging and the public vote run, and the fictional prize and funding; a past-editions heading over four arched doorway cards for 2024, 2023, 2022, and 2021, each with its labelled placeholder and year caption, present at full opacity on load with no entrance animation; caption strips washing pale lavender on hover and focus over 500 milliseconds with ease easing; a mailing-list heading, invitation line, and static inert signup panel with no working form or iframe; a footer wrapping row of uppercase links ending in the .example contact address; only the five measured hex values anywhere, with illustration colour carried by words on the placeholder labels; no real brand, person, publication, or domain, and no addresses other than .example; no consent or cookie banner, popup, or chat widget; and reduced-motion mode showing everything settled with instant caption changes.
