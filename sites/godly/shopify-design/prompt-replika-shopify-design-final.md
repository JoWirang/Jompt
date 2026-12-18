# Tidewater Goods Lab Design — Design Team Showcase Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold, editorial showcase pages for in-house design teams: giant black sans headlines, a rounded masonry card grid and a scroll-bound orange graphic.

## Goal
Build a 1:1 replica of the Tidewater Goods Lab Design site (https://tidewatergoodslab.example), the showcase of a fictional commerce company's design team. One `index.html` with the homepage and the "Our design philosophy" full-screen dialog (the URL does not change). English copy verbatim.

## Rules
- Copy text verbatim, including capitals as written (do not use CSS text-transform), curly apostrophes ("what’s", "Fall ’26") and the joined word "TIDEWATERDESIGN". Do not complete clipped text.
- Colours are described in words; use generic font stacks only (the measured font names and hex tokens below are reference data, not for the build).
- Only motions marked Verified in §8A move; everything else is static.
- No cookie banner (none was observed). No audio. Card videos become static labelled placeholders.
- Imagery is CSS/SVG placeholders only.

---

# Replica Specification

## §1 Identity
- Name: Tidewater Goods Lab Design. URL: https://tidewatergoodslab.example. Type: design-team portfolio/showcase, homepage plus a dialog second view. Language: English. No login, age gate or cookie banner.
- Colour: white / very light grey background; black text and black cards with bright accents on cards (green, violet/sky blue, orange, pink, yellow); a single orange-red line graphic. Type: heavy black sans for the hero, plain sans for body and card labels, a mono for small labels.
- Measured reference (not for the build): display face "DisplayFaceA", mono "MonoFaceB"; tokens black #000, body #1A1A1A, orange-red #FE432A, grey #666, white #fff, shadow #e6e6e6; text scale 160 / 96 / 56 / 40 / 20 / 18 / 16 / 14 px; card radius 16px.

## §2 Header
- Top left: logo link "Tidewater Goods Lab Design".
- Top right: pill link "Open Studio NYC — Dec 2" whose text scrolls as a marquee.
- No other navigation and no separate footer.

## §3 Hero
- Giant bold black heading "Make the new normal".
- Small subheading "How we work is changing shape. So is what’s possible."
- Labels "LIVE" (with a dot) and "FROM ARTIFACT".

## §4 Work grid
Three-column masonry of rounded cards (images and short loop videos), each card a button with a label, in this order: "Tidewater Goods Lab Supply", "Tidewater Goods Lab Mobile", "Basket", "Onboarding Graphic", "Renaissance", "Tidewater Goods Lab Racing", "Artifact Identity", "Visual Search", "Tidewater Goods Lab Editions Fall ’26", "Tidewater Goods Lab Admin", "Markets Graph", "Shop Week", "Immersive Search", "Send Money", "Text Strings", "Duo Studio", "Canvas", "Everywhere", "Start Page Hero", "Tinker", "Sidekick", "Shop App Card Stacks", "Card Sorting". Clicking a card navigates nowhere.

## §5 Statement (grey background)
"Make commerce better for everyone." — "Every 26 seconds, a merchant makes their first sale on Tidewater Goods Lab. That kind of scale changes the job and how we approach design." — link "Our design philosophy" (opens §9).

## §6 Design in public
Heading "Design in public", line "Ideas and conversations shaping how we design at Tidewater Goods Lab." Entries:
- "Open Deep End Club", "Play", "DORIAN BLAKE"
- "Open Why small details are worth it, even when you can't prove it", "GRACE NOTES", "OCT 2026"
- "Open Seedline Accelerator", "MARLON SCHWARTZ"
- "Open Against Nostalgia", "ELIN GOODWIN"
- "Open Fingerprints are the work", "MAGDA FROST"
- "Open Maker Fund", "CASE STUDY"
- "Open Codeshelf", "Technical Walkthrough of Spring 2026 Editions", "ANDERS THELL", "JUN 2026"
- "Open Assemble Warm Up", "Open NYC Housewarming + Demo Night", "Open Design Apprentice Program", "DAP", "LEARN MORE", "KATRIN BATES"
- "Open We won a Wavey!", "2026"
- "Open DESIGN.MD REEL", "APR 2026"
- "Open Demo Night", "Open design.md"
- "Open Product Design Studio", "Building Artifact", "APRIL 2026"
- "Open Sneak Peek", "KAYDEN CATTON", "NOV 2025"

## §7 Locations
"Remote by design." — "Together in" — "Toronto, Ontario, Canada", "Ottawa, Ontario, Canada", "New York, New York, USA", link "View the studio", "Montreal, Quebec, Canada", "Seattle, Washington, USA" — "TIDEWATERDESIGN" "2026".

## §8 Closing
"Help shape what comes next" — link "Join Tidewater Goods Lab Open Roles". This closes the page (no separate footer).

## §9 "Our design philosophy" dialog
Full-screen black dialog over the page, same URL, with a close button; Escape closes it. Text: "Design is how it works." then "Our goals", "Hire the best people", "Build an environment where the best people can do their best work", "Define the interaction patterns of AI in commerce", "That's it." Opens and closes instantly (no verified motion).

## §8A Motion Table
| # | Motion | Trigger / place | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Orange diagonal line / arc changes position and angle with scroll (large arc near the end, steep diagonal across the statement section) | Scroll, whole page | Verified | not recorded (scroll-bound) |
| 2 | Top-right pill text marquee | Automatic, pill | Verified | 48s linear infinite |
| 3 | Hero and cards appear on load | Load | Not observed | not recorded |
| 4 | Work card hover | Hover | Not observed | not recorded |

## Responsive
Only desktop was checked. In the build, drop the masonry to two columns under 1024px and one column under 640px; the hero scales with the viewport.

## What Does Not Exist
Cookie banner, pop-ups, login, forms, footer, navigation menu, card detail pages, video playback, load animations, hover effects.

## Build
One self-contained `index.html`, inline CSS and JS, generic font stacks, CSS/SVG placeholder imagery, a scroll-driven orange SVG line, a CSS marquee on the pill, an accessible dialog (focus the close button, Escape closes). Honour `prefers-reduced-motion` by stopping the marquee and freezing the line.

## Verify
- Hero reads "Make the new normal"; 23 work cards in the listed order.
- "Our design philosophy" opens the black dialog; Escape and the close button dismiss it.
- The pill marquee runs at 48s per loop; the orange line moves only with scroll.
- No external requests, no video or audio elements.
