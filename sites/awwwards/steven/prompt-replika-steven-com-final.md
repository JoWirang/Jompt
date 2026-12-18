# Northbound Two — Creator Economy Operating System (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds single-screen, cinematic hero sites with a preloader, a metallic ring that morphs into a labelled circle diagram on scroll, and a slide-in manifesto panel.

## Goal
Build a 1:1 replica of the Northbound Two site (fictional, https://northboundtwo.example): "The Operating System for the Creator Economy". One `index.html`: the home page is a single black hero section; a second view, the white "About Us" side panel, opens on the same page and closes back to the hero. English copy verbatim.

## Rules
- Copy text verbatim, including capitals and the truncated line "Our integrated ecosystem puts trusted individuals at the centre of the three" (do not complete it).
- Colours in words plus terminal tokens: white preloader with red and grey curved lines and a black dot, then a colourful radial blur; black hero with a silver metallic ring and diagonal bars and white text; white About panel with black text. Tokens: red #ff5541, yellow #E4BD10, blue #5595ff, green #51b75a.
- Type: large uppercase hero title (line height 1, letter spacing -.01em), small navigation text. Generic font stacks.
- The source shows a small cookie strip bottom right; it is NOT built.
- Portraits in the diagram are labelled CSS placeholders (woman, man, two women). No `<video>`, no WebGL, no external resources.

---

# Replica Specification

## §1 Identity
Northbound Two, operating system for the creator economy. English. Desktop observed; home hero plus the About panel.

## §2 Preloader
White screen, red and grey curved lines, a black dot, a counter running to "100" (observed "18"/"01" → "100"), then a colourful radial blur dissolving into the black hero (circle scales to 0 with 1rem blur, 1.5 s cubic-bezier(0.65,0,0.35,1)).

## §3 Header
Left "Northbound Two • COM". A rotating city clock: "( L.A ) 18:05" → "( NYC ) 02:05" → "( LDN ) 02:17" → "( NYC ) 21:08" (observed values shown as-is). Link "About Us". Right "MENU". Hover on "About Us" and "MENU": no visible change.

## §4 Hero
Black, full screen. Large silver ring with diagonal bars centre/right. Title bottom left: "THE OPERATING SYSTEM" / "FOR THE CREATOR" / "ECONOMY." revealed from partial ("THE OPERA" / "FOR THE CR") to full.

## §5 Scroll state: circle diagram
On scroll the same hero changes: the ring becomes a circle diagram labelled "CREATOR TECHNOLOGY", "CREATOR COMMUNITIES", "CREATOR PRODUCTS", centre "CREATOR MEDIA"; labels shift position and the centre portrait changes woman → man → two women. No other home sections exist.

## §6 Second view: About Us panel
White panel (45rem) fixed on the right, appearing instantly. "ABOUT US"; "northboundtwo.example: The Operating System for the Creator Economy"; "In an era of infinite content, connection is collapsing. People are starving for what can't be faked: authenticity, taste, and judgment."; "Trust has quietly migrated away from institutions and toward individuals. Toward people who are shaping culture, building enduring businesses, and turning audiences into real communities. Creators are rising to meet that moment, but the infrastructure around them hasn't kept up."; "northboundtwo.example is the unlock. We are the end-to-end Operating System designed to scale what is irreplaceable human, combining proprietary technology with obsessed teams to eliminate the guesswork and reinforce what's real."; "The Flywheel: Our Core Pillars"; "– Creator Media: Amplifying reach, influence, and trust"; "– Creator Community: Transforming audiences into connected tribes"; "– Creator Products: Providing creators with the infrastructure to build and back aligned products and ventures"; "Creators enter our ecosystem through any pillar; we help them scale across all."; "Our integrated ecosystem puts trusted individuals at the centre of the three". A close control returns to the hero.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Hero title | Reveal from partial to full | Verified | not recorded; stand-in 1.2 s |
| 2 | Time | City clock | Rotates between four city/time values | Verified | not recorded; stand-in 5 s per city |
| 3 | Scroll | Ring → circle diagram | Labels move, portrait changes | Verified | scroll-linked |
| 4 | Load | Preloader counter and circle | Count to 100, circle scales out with blur | Not verified | circle-end 1.5 s cubic-bezier(0.65,0,0.35,1) |
| 5 | Click "About Us" | About panel | Appears instantly | Not verified | none (display toggle) |

## Responsive
Only desktop observed. Under 767px the panel goes full width and the diagram shrinks.

## What Does Not Exist
No other home sections, no hover effects, no forms, no cookie strip in the build.

## Build
Single self-contained `index.html`, inline CSS/JS; scroll-driven diagram via a tall sticky stage; `prefers-reduced-motion` skips the preloader and reveal.

## Verify
Copy verbatim; no external requests; preloader ends; scroll morphs ring to diagram; About panel opens and closes.
