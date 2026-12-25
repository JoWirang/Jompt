---
title: Pondhopper — Croak, Croak, Croak
sourceUrl: https://lilfrogeth.com/
siteType: Art, Culture & Media
author: agot
tags: meme art, scroll story, illustration, dark page, marquee
---

# Pondhopper — Croak, Croak, Croak

## Role

You are a senior front-end engineer and motion designer building a single-page, illustration-led scroll story for a fictional swamp character. You reproduce layout, rhythm, palette, type scale, and measured motion exactly as specified below, using labelled placeholder artwork boxes wherever the reference uses drawn imagery. You do not invent extra pages, commerce, accounts, or editorial sections.

## Goal

Build one very tall, black, image-first page for Pondhopper, a fictional toad-like character who lives beside a forgotten marsh. The page is a slow visual descent: a small fixed mark, oversized layered character artwork, hand and toadstool motifs, zig-zag dividers, a short per-letter story paragraph, one enormous condensed headline, and a compact credits ending. Copy is minimal by design; the artwork placeholders carry the page. A visitor should understand the character, feel the trippy marsh mood, and reach the credits without ever meeting a conventional marketing section, price, form, or navigation menu.

## Rules

- One page only. No routing, no shop, no token sale, no wallet connect, no newsletter form, no comments, and no search.
- Every drawn image becomes a labelled placeholder box with the exact aspect, position class, and label given in this specification. Never hotlink reference artwork and never draw a substitute character portrait with code shapes.
- All names, credits, handles, and links are fictional. Contact and social links point to example addresses such as hello@pondhopper.example and profiles under pondhopper.example, never to a real service.
- Motion values are measured, not decorative guesses. Keep every duration, delay, stagger, and easing in section 8A. Where a row is labelled CDP rendered, that rendered value wins over any declared value.
- Honesty caveat to preserve in implementation notes: this specification was assembled from fetched DOM, CSS, and JavaScript plus a headless rendered-motion capture, not from a live manual browser session. There is no video on the page. Mobile behaviour is partly derived from media queries and a 390 by 844px rendered check, so treat small-screen artwork crops as approximate while keeping the stated breakpoints exact.
- Reduced motion is mandatory: honour prefers-reduced-motion by removing marquee travel, entrance translation, and looping drift, while leaving all text and placeholder labels readable in place.
- Accessibility: the per-letter story paragraph must also exist as one normal sentence for assistive technology, placeholder boxes carry text labels, focus outlines stay visible on the few links, and colour contrast for the pale yellow text on black stays at the specified values.

# Replica Specification

## §1 Palette and type

Palette, measured from the served styles and rendered computed styles:

- Page ground: #000000. The body background renders as pure black and stays black for the full scroll height.
- Primary text and headline: #f3f597, a pale sulphur yellow. This is the dominant text colour and the colour of the giant condensed headline.
- Signal yellow accent: #f7f200, used sparingly in artwork-adjacent accents and small highlights.
- Burnt orange accent: #fe7d05, used for a small number of warm accents against the black.
- Deep ink panel: #1c1c1c, a near-black grey for subtle raised areas.
- Rare artwork accents only, never for interface chrome: #0099ff, #020b50, #f768cd, and #8b0246. Keep these inside placeholder label chips at most, so the interface itself remains black, sulphur, yellow, and orange.

Type:

- Display face: a heavy condensed sans in the spirit of a grotesque poster face, weight 900, uppercase or title case exactly as specified per element, tight leading near 0.92, slight negative letter spacing. A free alternative is a condensed heavy grotesque from a public font library; the fallback stack is the condensed face, then Arial Narrow, then sans-serif.
- Interface and body face: Inter, weights 400, 500, and 700, with Inter Placeholder and sans-serif fallbacks. Small labels render at 14px, micro labels at 12px, and the story paragraph at 16px on desktop before per-letter treatment.
- The giant headline renders at 474px on a 1920px wide viewport inside a 1600px wide block offset 160px from the left, weight 900, colour #f3f597. Scale it fluidly with viewport width so it never overflows: use a clamp with a 474px ceiling and allow it to wrap to three stacked lines.
- No serif anywhere. No italic display text. Letter spacing on small uppercase labels is 0.08em.

Layout constants:

- Desktop reference viewport 1920 by 1000px; rendered page height about 18791px. Mobile reference 390 by 844px; rendered page height about 15536px with no horizontal overflow.
- Breakpoints measured in the stylesheet: max-width 809px for the small layout, min-width 810px and max-width 1599px for the middle layout, and min-width 1600px for the wide layout. Keep those three bands.
- The page is a single centred column of full-bleed artwork bands. There is no max-width text column except the 1600px headline block and a narrow story paragraph.
- A 45 by 45px mark sits at the top, about 13px from the top edge on desktop and 18px on mobile. Three 96 by 96px credit avatars close the page, stacked with about 19px gaps.

## §2 Fixed mark and opening artwork band

The opening viewport is almost entirely artwork. A 45 by 45px square placeholder labelled "Pondhopper mark" sits near the top-left, above everything, and remains visually quiet: no pill background, no border, no wordmark beside it. Behind and below it, a very large background placeholder, wider than the viewport at desktop (about 3150 by 2074px in the reference render, bleeding off both sides and starting above the fold), establishes the marsh scene. A character placeholder about 674 by 888px stands in the first screen, with a wide foreground strip about 1920 by 257px crossing near 750px from the top and a small 39 by 39px badge near 688px.

There is no headline, subheading, call to action, or navigation in the first screen. The only text a visitor can read at the top belongs to the credits and story material far below. Reproduce that restraint exactly: the first screen is a poster, not a hero section with copy.

Entrance motion for this band is covered by rows 1 to 4 of the motion table: layered placeholders settle with long, soft easings while a slow marquee list travels underneath. Do not add a fade-in for the whole page; individual layers move, the black ground does not.

## §3 Layered character scenes and zig-zag dividers

Below the opening, the page continues as a sequence of full-bleed illustrated scenes separated by zig-zag divider strips. Measured divider and scene elements include full-width strips about 1920 by 102px, 1920 by 68px, and 1920 by 487px, plus character placeholders in the 655 to 1118px width range and 769 to 1194px height range, overlapping each other with negative offsets so hands, heads, and toadstools interlock between bands. A second oversized background placeholder about 2700 by 1757px sits behind the early scenes.

Build this as a stack of scene sections, each at least 900px tall on desktop, each containing two to four absolutely positioned placeholder boxes with the labels "character study", "left hand", "right hand", "toadstool cluster", "halo ring", "mouth open", "mouth closed", "frozen pose", and "trippy backdrop" reused as needed. Overlap is intentional: placeholders may cross section boundaries by up to 240px, and later scenes paint above earlier ones. Keep z-order explicit per scene so the layering reads as collage rather than error.

Six thin section spacers of about 186 to 190px height appear in the rendered structure near the top; reproduce them as quiet black breathing bands between the opening artwork and the first dense scene so the scroll rhythm starts slow, then thickens.

Scroll behaviour: scenes do not pin. Nothing is sticky except the small top mark treatment if you choose to keep it visible; the reference structure is one continuous scroll with entrance animations triggered as layers enter. Parallax, if used, must come only from the measured entrance translations in the motion table, not from a continuous scroll-linked drift, because no continuous scroll-linked transform was measured.

## §4 Essential links band

One compact band lists three short link groups, each word stacked on its own line in 14px Inter at weight 500, colour #f3f597 on black: "Essential" over "Links", "Read the" over "Field Notes", and "Explore" over "The Marsh", each linking to a same-page anchor or an example address such as notes@pondhopper.example for the notes link. The band repeats in the middle layout variant, so on tablet widths the same three groups may appear twice in the document order; on desktop and mobile show them once. Hover state: colour shifts from #f3f597 to #f7f200 with the 200ms tween in motion row 7, and the underline offset grows by 4px. No buttons, no pills, no icons beside the words.

## §5 Story paragraph, per letter

The only narrative copy is a short introduction headed "Pondhopper?" followed by one sentence: "Deep in a forgotten marsh, at the heart of a dark wood, lives Pondhopper, a toad-like wanderer with a one-item menu: glowing toadstools." In the reference, every letter of the sentence is its own inline element, which is how the entrance stagger is produced. Reproduce that: split the sentence into per-letter spans, keep spaces as normal spaces, set the paragraph at 16px Inter with 1.5 line height, colour #f3f597, in a narrow column no wider than 560px, and give the heading the same colour at 14px uppercase with 0.08em letter spacing.

The per-letter treatment is not a typing effect. Letters arrive together in a soft wave using the 800ms and 1000ms entrances in motion rows 3 and 4, then rest as plain text. Provide the unsplit sentence in an aria-label on the paragraph and mark the letter spans aria-hidden, so screen readers hear one sentence. Under reduced motion, show the sentence immediately with no wave.

Directly associated with this section is one attribution line in 14px: "Pondhopper is part of the Marshfolk collection by a fictional illustrator." Keep it as a single quiet line under the paragraph, colour #f3f597 at 80 percent opacity, with no link styling beyond a simple underline on hover.

## §6 Giant headline scene

The emotional centre of the page is the giant condensed headline "Thirty Centimetres of Magic Power", set at 474px, weight 900, colour #f3f597, inside the 1600px block offset 160px from the left on desktop, occupying roughly 2332px of height across its stacked lines starting near 10591px of scroll depth in the reference render. Flank it with two tall character placeholders labelled "headline figure left" and "headline figure right", plus a "halo ring" placeholder above the text and a "back shadow" placeholder behind it offset by 24px down and right in #1c1c1c.

The headline does not animate letter by letter. It enters as one block with the 1500ms soft entrance in motion row 2. On mobile the headline block becomes full width with 16px side padding and the type scales down fluidly; the reference mobile render keeps the same 474px declared size inside a scaled scene, but for this replica the readable result matters more: cap the mobile size so each word fits the 390px width without horizontal scrolling, roughly 92px at that width.

## §7 Credits ending

The page ends with a credits block headed "Credits" in 14px uppercase sulphur text, followed by three credit rows. Each row pairs a 96 by 96px square placeholder avatar with two lines of 14px text: a fictional name and a role. Use "Wren Holloway" with "Design, illustration and website", "Marshlight Studio" with "Community lead", and "Atelier Brume" with "Digital design office". Rows stack vertically with about 19px gaps, aligned left inside the same narrow column as the story paragraph, and each name links to an example profile such as wren@pondhopper.example for the first credit. There is no footer navigation, no copyright line, no social icon row, and no back-to-top control. The black ground simply continues for a final 120px after the last credit row and then the page ends.

## §8A Motion Table

Sources are labelled per row. CDP rendered means the value was observed in the headless rendered-motion capture at 1920 by 1000px with scroll steps and hover and click interaction. CSS measured means the value comes from stylesheet declarations. JS literal means the value comes from script constants. The stylesheet itself declares no transition or animation durations at all: a full dissection of the inline CSS found zero transition declarations, zero animation declarations, and zero keyframes, so every moving behaviour below is script-driven Web Animation or a JS literal. That absence is itself a specification point: do not add CSS keyframe animations to this page.

| Row | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Page load | Marquee list, transform translateX | 0px to -50 percent of list width, looping | 90686ms, delay 0ms, no stagger, infinite iterations | linear | Runs continuously regardless of scroll position | Motion-style WAAPI; free alternative is element.animate with the same timing | Stop travel, show the list static and fully readable | CDP rendered, 6 events |
| 2 | Scene enters viewport | Headline and scene blocks, transform translateY and opacity | translateY 48px and opacity 0 to translateY 0px and opacity 1 | 1500ms, delay 0ms, stagger 0ms between blocks | cubic-bezier(0.16, 1, 0.3, 1) | Fires once per block when it enters; does not reverse on scroll up | Motion-style WAAPI; free alternative is IntersectionObserver plus element.animate | Show blocks in place with no translation | CDP rendered, 3 events |
| 3 | Scene enters viewport | Character placeholders, transform and opacity | translateY 32px and opacity 0 to translateY 0px and opacity 1 | 800ms, delay 0ms | cubic-bezier(0.11, 0.82, 0.26, 0.95) | Once per placeholder on entry | Motion-style WAAPI; free alternative is IntersectionObserver plus element.animate | No movement, full opacity immediately | CDP rendered, 2 events |
| 4 | Story section enters | Per-letter spans, opacity and translateY | opacity 0 and translateY 12px to opacity 1 and translateY 0px | 1000ms, delay 0ms, stagger about 12ms per letter | linear | Once, when the paragraph enters | Motion-style WAAPI; free alternative is a staggered element.animate loop | Sentence visible immediately, no stagger | CDP rendered, 2 events |
| 5 | Opening scene load | Wide container layer, transform scale | scale 1.06 to scale 1 | 10000ms, delay 0ms, one iteration | linear | Starts on load, ignores scroll | Motion-style WAAPI; free alternative is element.animate | No scaling | CDP rendered, 1 event |
| 6 | Opening scene load | Wide container layer, opacity | opacity 0 to opacity 1 | 1000ms, delay 0ms | cubic-bezier(0.1, 0.89, 0.13, 1.02) | Starts on load | Motion-style WAAPI; free alternative is element.animate | Full opacity immediately | CDP rendered, 1 event |
| 7 | Hover on a text link | Link colour and underline offset | #f3f597 to #f7f200, underline offset 2px to 6px | 200ms, delay 0ms | cubic-bezier(0.27, 0, 0.51, 1) | Independent of scroll | JS literal tween with stiffness 400, damping 30, mass 1 declared beside it; free alternative is a CSS transition with the same duration and easing | Colour change only, no offset movement | JS literal |
| 8 | Any spring-driven layer | Transform springs | Rest to target with overshoot | Spring, no fixed duration; stiffness values 100, 400, 500, and 550 with damping 10, 25, 30, and 50 appear in the scripts | Spring physics, not a bezier | Triggered by entry and hover states | Motion springs; free alternative is a small spring integrator in requestAnimationFrame | Snap to target with no overshoot | JS literal |
| 9 | Declared but untriggered | General tween defaults | As authored per element | Durations 200ms, 300ms, 450ms, 800ms, and 1000ms with easings cubic-bezier(0.25, 0.1, 0.35, 1) and cubic-bezier(0.4, 0, 0.1, 1) appear as script literals | As listed | Entry triggered | Motion-style WAAPI; free alternative is element.animate | Instant state change | JS literal |

Rendered versus declared: the rendered easings in rows 2, 3, and 6 are softer and longer than the generic JS literal defaults in row 9, so the rendered values govern. Total genuine rendered events observed: 15, all Web Animations, with no consent, loader, spinner, player, skeleton, or challenge artefacts among them. The marquee row accounts for 6 of the 15 events because the list repeats; treat it as one behaviour.

## Responsive

- Wide band, min-width 1600px: full collage as specified, headline block 1600px wide offset 160px, background placeholders bleed beyond both edges.
- Middle band, 810px to 1599px: scenes keep their overlaps but placeholder widths scale to at most 72 percent of viewport width; the essential links band may repeat; headline type scales fluidly below the 474px ceiling.
- Small band, max-width 809px: single column, page height near 15536px at 390px wide, mark 45 by 45px at 18px from the top, credit avatars stay 96 by 96px, story column full width with 20px side padding, headline capped near 92px at 390px width, background placeholder about 1620 by 1750px bleeding off the left, foreground strip full width about 131px tall. No horizontal scrolling at any width; overflow-x hidden on the body is acceptable and matches the rendered result where scroll width equalled the 390px viewport.
- Touch: links keep at least 44px tall tap areas even though the text is 14px, achieved with padding rather than larger type.

## What does not exist

No navigation bar, no menu button, no hero headline or call to action, no pricing, no token or contract address, no wallet or account flow, no form of any kind, no video, no audio, no canvas or WebGL scene, no carousel, no accordion, no modal, no cookie banner in the replica, no footer sitemap, no social icon row, and no CSS keyframe animation. If a component is not named in this specification, do not build it.

## Build

Build a single static page with semantic landmarks: one header element wrapping the whole scroll story is acceptable given the reference structure, but prefer a main element with labelled sections for the opening band, scenes, links band, story, headline, and credits. Use plain CSS custom properties for the palette, fluid type with clamp for the headline, and absolutely positioned placeholder boxes inside relatively positioned scene sections. Drive all motion with the Web Animations API: an IntersectionObserver adds entries once, then element.animate runs rows 2 to 4; the marquee in row 1 is a duplicated list animated with a linear infinite WAAPI loop; the opening scale and fade in rows 5 and 6 start on load. A motion library is optional; the free alternative for every row is WAAPI plus IntersectionObserver, which is sufficient and preferred for fidelity. Keep the per-letter split in script so the HTML sentence stays readable without JavaScript, and split only when motion is allowed.

## Verify

- Page height is roughly 18791px at 1920 by 1000px and roughly 15536px at 390 by 844px, with no horizontal overflow at either size.
- First screen shows only the 45 by 45px mark and artwork placeholders: no headline, no button, no nav.
- Headline renders in #f3f597 at up to 474px, weight 900, inside the 1600px block on desktop.
- Marquee travels linearly over about 90686ms and loops; scene blocks enter over 1500ms with cubic-bezier(0.16, 1, 0.3, 1); character placeholders enter over 800ms with cubic-bezier(0.11, 0.82, 0.26, 0.95); story letters arrive over 1000ms linear with about 12ms stagger.
- Stylesheet contains no keyframe animations; all motion is WAAPI or the single hover transition.
- With prefers-reduced-motion enabled, nothing travels, scales, or staggers, and all copy is visible immediately.
- Credits show three fictional rows with 96 by 96px avatars and example links only, and the page ends in plain black with no footer furniture.
