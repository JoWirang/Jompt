# Kern & Measure Two — Creative Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds experimental, single-viewport studio sites: a pale grey canvas, four morphing pixel icons in the centre, and small floating cards in the corners.

## Goal
Build a 1:1 replica of Kern & Measure Two (fictional creative studio, kernmeasuretwo.example) as one `index.html`: a fixed, non-scrolling viewport with four pixel icons (WORK, STUDIO, APPROACH, CONTACT), a white card bottom-left with a morphing black blob, a grey notice card bottom-right, a WORK overlay of eight project cards, and a CONTACT overlay. English copy verbatim.

## Rules
- Copy text verbatim; write capitals literally (no `text-transform`).
- Very pale grey background, black text and icons, white cards, a grey notice card. Bold square pixel-style icons; small plain sans text; generic font stacks only.
- Verified motion: the four centre icons morph continuously (frame cycling) and the bottom-left blob morphs continuously. Durations were not recorded: use neutral stand-ins of 1000 ms per icon frame and 1400 ms per blob frame.
- Clicking WORK opens eight project cards clustered around the WORK icon with no animated entrance; clicking WORK again closes it. The "Rauk" card partly covers the STUDIO icon.
- CONTACT opens a neutral centred panel with the contact text. STUDIO and APPROACH are dead links. "Dismiss" hides the notice.
- No loader, no cookie banner, no images (blob and icons are drawn with CSS/SVG), no `<video>`.

---

# Replica Specification

## §1 Identity
"Kern & Measure Two - Make A Difference®". Creative agency, one homepage with overlays. English. The page H1 is visually hidden.

## §2 Centre icons
Four large pixel icons in one row with capital labels below: "WORK", "STUDIO", "APPROACH", "CONTACT". No header bar, no hero, no menu button.

## §3 Bottom-left card (acts as footer)
Black organic blob image, then "Kern & Measure Two - Make A Difference®", "A creative studio for strategic, human-centric interactions and experiences. We exercise radical, forward-thinking design solutions that marry systems-thinking with artistry.", links "Privacy", "Legal", "© 2018—2026".

## §4 Bottom-right notice
"Sometimes what we make outpaces the browsers that render it. Catch up on WebGPU in the latest browsers." Links "WebGPU", "What does it mean?"; button "Dismiss".

## §5 WORK overlay
Eight project cards: "Kernel Motion", "Oba", "Hollis", "Rauk", "Hika", "Dance", "Evrin", "Kraft Stoffel". Labels "WORK", "APPROACH", "CONTACT" stay visible; corner cards unchanged; morphing continues.

## §6 CONTACT overlay
"General Inquiries" hello@kernmeasuretwo.example; "New Business" hello@kernmeasuretwo.example; "Apply" hello@kernmeasuretwo.example; "Studio Address" "Lindenweg 8" "10000 Valmarin" "Northmere"; "Socials" "Snapgram" "Boardly" "Linkwork"; "Privacy" "Legal" "© 2018—2026".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration/Easing |
|---|---|---|---|---|
| 1 | Centre icons morph continuously | automatic | verified | not recorded (1000 ms/frame stand-in) |
| 2 | Bottom-left blob morphs continuously | automatic | verified | not recorded (1400 ms/frame stand-in) |
| 3 | WORK click shows eight project cards | click | no motion seen | not recorded |
| 4 | Hover on WORK / STUDIO / APPROACH | hover | no change seen | not recorded |
| 5 | Page load | load | no loader or fade | not recorded |
Source CSS transitions (150/250/300 ms, 1 s cursor blink) are not the morph durations.

## Responsive
Desktop only observed. Under 768px the icons shrink to a 2×2 grid and the corner cards stack at the bottom.

## What Does Not Exist
Scrolling, header bar, conventional footer, loader, cookie banner, prices, images.

## Build
One `index.html`, inline CSS/JS, SVG pixel icons swapped by a JS frame cycle, clip-path blob frames, overlays toggled by JS, `prefers-reduced-motion` stops the cycles.

## Verify
Viewport does not scroll; icons and blob change shape over time; WORK shows eight cards; Dismiss hides the notice; no external requests.
