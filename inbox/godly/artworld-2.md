---
title: Crimson Easel
sourceUrl: https://artworld.studio/
siteType: E-commerce
author: agot
tags: gallery, auction, serif, warm-paper, fade-up
---

# Crimson Easel — Replica Specification Prompt

## Role

You are a senior front-end developer building a faithful single-page website for a fictional online gallery and timed-auction house called Crimson Easel. Build one self-contained page (semantic HTML, one stylesheet, and a small vanilla JavaScript file or inline script) that recreates the layout character, palette, type scale, spacing rhythm, and motion described below. Every visible word on the page must come from this prompt; do not invent extra marketing claims, real artist names, real gallery names, or real place names. All imagery must be labelled placeholders: flat colour blocks or simple inline SVG shapes carrying a short caption such as "Placeholder: framed coastal painting, wide view". Never use photographs of people, never use a real logo, and never hot-link an external image. The fictional brand mark is a plain text wordmark, "Crimson Easel", set in the display serif with a small red square before it.

## Goal

Recreate a warm, paper-toned gallery homepage with a quiet editorial character: a slim top bar, a centred serif hero with a small uppercase eyebrow, a short supporting paragraph, two call-to-action buttons, a four-cell statistics strip, a grid of white artwork cards with thin borders, a live-bidding panel with a pulsing status dot, a three-step "how bidding works" row, a collections strip, one testimonial, a closing call to action, and a plain footer. The page should feel like a printed exhibition catalogue that happens to accept bids: generous white space, hairline rules, restrained red and gold accents, and gentle fade-and-rise entrances rather than showy effects. All copy, names, numbers, and prices are fictional and are supplied in section 2 below; reproduce them exactly.

## Rules

- Use only the fictional names, copy, and numbers given in this prompt. Do not add real brands, real people, real cities, or real institutions anywhere on the page.
- Write every price in words, for example "eight thousand credits", with no currency symbol and no currency code anywhere.
- The only email address allowed is hello@crimsoneasel.example and it must never end a sentence; always follow it with more words, as in the footer copy supplied below.
- Imagery is labelled placeholders only: coloured blocks or inline SVG with a visible caption. No photographs, no portraits, no real logos, no external image URLs.
- Do not add a cookie banner, a consent dialog, a newsletter pop-up, a chat widget, or a loading spinner, even as decoration.
- Every interactive element must be reachable and operable by keyboard, with a visible focus ring of at least 2px in the red accent colour offset by 2px from the element.
- Respect reduced-motion preferences: when the user prefers reduced motion, disable all entrance, pulse, and shimmer animation and show every element in its final state immediately.
- Use semantic landmarks: one header, one nav with an aria-label, one main, labelled sections with headings in a logical order, and one footer. The single h1 is the hero headline.
- Keep the page fully usable with JavaScript disabled: content must be visible by default and animation must only enhance, never gate, the reading experience.

# Replica Specification

## §1 Palette and type

Measured palette (from the captured stylesheet, most frequent first): accent red `#c23434`; muted grey `#9ca3af`; antique gold `#c4a44a`; hairline grey `#e5e7eb`; warm paper background `#faf8f5`; deeper paper panel `#f3efe8`; sand panel `#ebe5db`; near-black ink `#1a1a1a`; secondary ink `#4a4a4a`; tertiary ink `#8a8a8a`; card border `#e0dcd3`; stronger border `#d0ccc2`; deep red for hover and pressed states `#a02020`; bright red for live indicators `#e85050`; success green `#5a8a5a`; deep green `#4a7a4a`. Use `#faf8f5` as the page background, white cards on top of it, `#1a1a1a` for headings, `#4a4a4a` for body copy, `#8a8a8a` for captions and meta lines, `#c23434` for the primary button and live accents, and `#c4a44a` sparingly for rules, numerals, and small ornaments. Do not introduce any other hue; tints must be mixes of the colours above.

Type: a high-contrast display serif in the Playfair Display style (Georgia as the fallback serif) for the wordmark, the h1, section headings, and card titles; a neutral humanist sans in the Inter style (system-ui fallback) for body copy, buttons, and meta text; a monospace stack (ui-monospace, Menlo, Consolas) only for lot numbers, countdown figures, and bid amounts. The hero h1 is 48px on a 390px phone and rises to 72px at the small breakpoint and above, with line-height 1.05 and a bottom margin of 24px. The eyebrow above it is 12px, uppercase, letter-spacing widest (about 0.1em), in tertiary ink, with a 16px bottom margin. The hero paragraph is 16px on mobile and 18px above it, line-height relaxed (about 1.625), secondary ink, capped at a 576px measure and centred. Section headings are 32px serif; card titles are 20px serif; body copy is 16px with 1.6 line-height; meta lines are 12px to 14px.

Layout: content column capped at 1152px (the widest measured container step) with 24px side padding on mobile and 32px above it. The statistics strip is capped at about 896px, uses a 12px gap, sits 56px below the hero buttons on mobile and 80px below them on larger screens, and switches from two columns to four columns at the small breakpoint. Cards use 24px padding, a 1px border in `#e0dcd3`, and a small 3px corner radius; pills and status dots use a fully round 9999px radius; buttons use a 4px radius. Vertical section rhythm is 80px to 112px of padding, separated by 1px hairlines rather than shadows. Shadows, where used at all, are soft and warm-tinted, never grey-blue.

## §2 Sections

1. **Top bar.** A slim header on the paper background with a 1px bottom hairline. Left: the text wordmark "Crimson Easel" in 20px serif preceded by a 10px red square. Centre or right: nav links "Collection", "Live Rooms", "Artists", "Journal", "About" in 14px sans, secondary ink, turning ink-black on hover. Far right: a ghost button "Sign in" and a solid red button "Join a sale" with white text. On mobile the nav links collapse behind a single "Menu" button that toggles a simple stacked list; the toggle must expose aria-expanded and close on Escape.

2. **Hero.** Centred column, at least 96px of top padding. Eyebrow: "The spring sale is now open". H1, serif, exactly: "A quiet room for loud paintings". Paragraph, exactly: "Crimson Easel gathers small studios and patient collectors in one unhurried online room, where every lot is catalogued by hand and every bid is given time to breathe." Below it, a centred flex row with a 12px gap holding two buttons: solid red "Browse the collection" and outlined "How bidding works". Buttons are 48px tall with 24px horizontal padding and 15px semibold text.

3. **Statistics strip.** Four white cells with 1px borders and 24px padding, each holding a serif numeral in gold or ink and a 12px uppercase label beneath: "412" / "Lots catalogued"; "96" / "Studios represented"; "18" / "Sales each year"; "7 days" / "Average viewing window". Numerals are 30px serif; labels use tertiary ink with wide letter-spacing. This strip is the grid measured in the capture (two columns on mobile, four above, 12px gap).

4. **Featured lots.** Section heading "Featured lots" with a short line "Six works our cataloguers keep returning to." A grid of six white cards, one column on mobile, two at the small breakpoint, three on desktop, 24px gaps. Each card: a labelled placeholder block with a 4:3 aspect ratio in a sand or paper tone and a caption inside it, then a monospace lot line, a serif title, a fictional maker line, and a bid row. Use exactly these six lots: Lot 014, "Harbour Light, Second Study", by "Maren Hollow", current bid "eight thousand credits"; Lot 027, "Orchard Wall in Late Sun", by "Tomas Field", current bid "five thousand four hundred credits"; Lot 033, "Blue Chair, Empty Room", by "Ines Marlowe", current bid "eleven thousand credits"; Lot 041, "Winter Market Sketchbook", by "Jonas Beckett", current bid "two thousand nine hundred credits"; Lot 052, "Salt Flats at Dusk", by "Priya Anand", current bid "fourteen thousand credits"; Lot 068, "The Cartographer's Table", by "Ellis Rowan", current bid "six thousand seven hundred credits". Each card footer holds a small outlined button "View lot" and a muted line "Closes in two days". Placeholder captions must describe the imagined image in words, for example "Placeholder: oil painting of harbour light over still water".

5. **Live room panel.** A full-width panel in `#f3efe8` with a 1px border. Left column: a status line with an 8px round dot in `#e85050` and the text "Live now: The Spring Room", a serif heading "Bidding, without the shouting", and a paragraph: "Rooms open for a full week. Place a bid, set a ceiling, and we will only ever raise you by the smallest step needed." Right column: a white inset card showing Lot 052 again with a monospace countdown reading "01:14:22 remaining", the current bid in words, and a solid red button "Place a bid". Pressing the button must not navigate; instead it swaps the button label to "Bid noted" and shows a small confirmation line "You are the highest bidder for now." in deep green. This state change must be announced politely to assistive technology.

6. **How bidding works.** Three columns, each with a gold serif numeral ("01", "02", "03"), a 18px semibold heading, and two sentences. Headings and copy: "Register once" — "One short form, no card held on file. We confirm your paddle number by email within a day."; "Bid at your pace" — "Every lot stays open for seven days. Ceiling bids rise gently, one small step at a time."; "Collect or ship" — "Winning lots are packed by the studio that made them and sent with tracking, or held for collection."

7. **Collections strip.** Heading "Browse by mood". Four wide placeholder tiles in a row (two by two on mobile), each a flat tone from the palette with a centred serif label: "Coastal light", "Quiet interiors", "Paper and ink", "Night pieces". Tiles are links with a visible focus ring and a subtle lift on hover as specified in section 3.

8. **Testimonial.** One centred quote in 24px serif italic: "It is the first auction room that feels like a library. I bid slowly, I read everything, and the painting that arrived was better than its photograph." Attribution in 14px sans: "— Ruth Ellery, collector since the first spring sale". No portrait image; a small gold rule above the quote is the only ornament.

9. **Closing call to action.** Centred heading "The next room opens on Monday" and one solid red button "Request a paddle". Beneath, a muted line: "Registration is free and takes about two minutes."

10. **Footer.** Four columns on desktop, stacked on mobile: wordmark plus the line "A fictional gallery for patient collectors."; link lists "Visit" (Collection, Live Rooms, Artists), "Learn" (How bidding works, Cataloguing notes, Shipping), and "Company" (About, Journal, Contact). Bottom row: "Write to hello@crimsoneasel.example for viewing appointments and press notes." followed by "Copyright Crimson Easel. All lots and names on this page are fictional." Keep the email mid-sentence exactly as written.

## §3 Motion

Evidence basis: the genuine CDP capture recorded 9 animation events, all on first load; the stylesheet dissection found 74 timed declarations. CDP-rendered values are listed first and win over stylesheet values; where the two disagree, the note says so. One JS motion literal was found (a 180ms duration) but its element was not identified, so it is not assigned to any component below. No reduced-motion block exists in the captured stylesheet, so the reduced-motion column is a requirement of this prompt, not a measured behaviour. Library: plain CSS keyframes and transitions are sufficient for everything here; no JavaScript animation library is needed, and the free alternative to any library is the same hand-written CSS. Scroll behaviour: entrances run once on load for above-the-fold elements; below-the-fold cards may use an IntersectionObserver to start the same keyframes when they first enter the viewport, and must never re-run on scroll back.

| # | Trigger | Element / property | From → To | Duration | Delay / stagger | Easing | Source |
|---|---------|--------------------|-----------|----------|-----------------|--------|--------|
| 1 | Page load | Hero eyebrow, opacity | 0 → 1 | 400ms | 0ms | linear as rendered; stylesheet declares ease-out | CDP-rendered |
| 2 | Page load | Hero h1, opacity + translateY | 0 and 16px → 1 and 0px | 500ms | 0ms | linear as rendered; stylesheet declares ease-out | CDP-rendered |
| 3 | Page load | Hero paragraph, opacity + translateY | 0 and 16px → 1 and 0px | 500ms | 100ms | linear as rendered | CDP-rendered |
| 4 | Page load | Hero button row, opacity + translateY | 0 and 16px → 1 and 0px | 500ms | 200ms | linear as rendered | CDP-rendered |
| 5 | Page load | Statistics strip, opacity + translateY | 0 and 16px → 1 and 0px | 500ms | 300ms | linear as rendered | CDP-rendered |
| 6 | Page load / first view | White cards, opacity + translateY | 0 and 16px → 1 and 0px | 500ms | 0ms, 80ms, 160ms, 240ms across the first four cards; continue the same 80ms step | linear as rendered | CDP-rendered |
| 7 | Component mount | Panel entering from above, opacity + translateY | 0 and -16px → 1 and 0px (fadeInDown keyframes; exact offset not in evidence, 16px mirrors fadeInUp) | 500ms | 0ms | ease-out | CSS-measured |
| 8 | Component mount | Drawer or toast from the right, opacity + translateX | 0 and 24px → 1 and 0px | 400ms | 0ms | ease-out | CSS-measured |
| 9 | Component mount | Drawer or toast from the left, opacity + translateX | 0 and -24px → 1 and 0px (mirrored; left keyframes exist in evidence) | 400ms | 0ms | ease-out | CSS-measured |
| 10 | Dialog open | Dialog panel, opacity + scale | 0 and 0.96 → 1 and 1 | 300ms | 0ms | ease-out | CSS-measured |
| 11 | Bid placed | Bid button / bid figure, scale | 1 → 1.05 at 30 percent → 1 | 400ms | 0ms | ease-out | CSS-measured |
| 12 | Value change | Bid numeral emphasis (numberCount keyframes; internal steps not in evidence) | not observed in detail | 300ms | 0ms | ease-out | CSS-measured |
| 13 | Continuous | Live status dot, opacity | 1 → 0.3 at 50 percent → 1, infinite | 2000ms per cycle | 0ms | ease-in-out | CSS-measured |
| 14 | Loading placeholder | Shimmer sweep, background-position | -1000px 0 → 1000px 0, infinite | 2000ms per cycle | 0ms | linear | CSS-measured |
| 15 | Hover / focus | Links, buttons, tiles: colour, background, border, translateY lift of 2px on tiles | state A → state B | 150ms to 300ms (300ms is the most common measured duration, 18 of 74 declarations; 150ms and 200ms each appear 10 times; 100ms appears 4 times) | 0ms | ease-out (18 of 22 named easings) | CSS-measured |
| 16 | Press | Primary button background to deep red `#a02020` | `#c23434` → `#a02020` | 150ms | 0ms | ease-out | CSS-measured durations; colour pairing from palette |

Reduced-motion fallback for every row: no transform, no pulse, no shimmer; opacity changes become instant; the live dot stays at full opacity; hover colour changes may remain because they are not movement, but must also become instant. The countdown text still updates once per second, as text only.

## §4 Mobile

At a 390px viewport the captured page reports scrollWidth 390 (no horizontal overflow) and a body height of 2925px, with the h1 at 48px. Reproduce that behaviour: single-column stacking, 24px side padding, statistics in two columns, lot cards in one column, collections in two columns, footer stacked, and the nav behind a Menu toggle. Buttons in the hero row may wrap to two lines but must keep the 12px gap and a minimum 44px touch height. Placeholder blocks keep their 4:3 ratio at every width. Nothing may overflow horizontally; long lot titles wrap rather than truncate. The live-room panel stacks with the inset bid card below the text.

## §5 Verification notes

Honest limits of the evidence: the served HTML was an 801-byte application shell with no headings and no visible text beyond the page title, so section order below the hero, all body copy, and the exact card contents were not observed; the sections above are a faithful-character reconstruction from the captured class names (centred hero, eyebrow, serif headline, button row, statistics grid, white bordered cards), the measured palette and type, and the keyframe names, which indicate bidding, live dots, and shimmer placeholders. The 9 genuine CDP events were all load-time entrances; hover, dialog, drawer, and bid states were not triggered during capture, so rows 7 to 16 rest on stylesheet measurement, not rendered observation. The rendered easing was reported as linear while the stylesheet declares ease-out; both are recorded in the table and either is acceptable, with ease-out preferred for the rebuild. The single 180ms JS duration literal could not be tied to an element and is unused. No video, canvas, or WebGL was present. Prices, names, statistics, and the testimonial are invented for this fictional brand and must not be mistaken for measured content.
