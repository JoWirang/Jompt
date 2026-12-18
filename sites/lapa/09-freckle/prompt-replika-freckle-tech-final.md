# Traceline Studio — Kids' phone launch site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. Rebuild the Traceline Studio home page (tracelinestudio.example) so it matches the source 1:1 in layout, copy, colour and motion, without adding or "improving" anything.

## Goal
One long landing page for a kids' phone, borderline e-commerce (purchase happens on an external store). Categories: Hardware, Software, Lifestyle. Colours: white/green/orange. Hex values are visual estimates.

## Rules
- Copy text verbatim; the wordmark is all lowercase.
- Do not invent the bodies of points 02–05, carousel slide contents, review text or the answer to "Is Traceline Studio a phone or a toy?".
- No header menu: only a "Pre-Order" button.
- Intro max ~2 s in the replica and skippable; reduced motion shows the filled wordmark immediately and all sections statically.
- Provide a "Skip to the device" link.
- Add nothing: no separate pricing page (price lives in the FAQ and next to Pre-Order), no newsletter, no cookie banner.

---

# Replica Specification

## §1 Identity
Traceline Studio — tracelinestudio.example. Single page plus /privacy. "Pre-Order" goes to an external store (not built). English only, light playful design, no dark mode. Type: a chunky rounded sans (generic stack); large radii; claymation 3D characters.

## §2 Palette
White #FFFFFF; bright green wordmark #00E05A; orange clay #FF7A1F; cream eyes #FFF3D6; blue backpack straps #2B6CB0; text #1A1A1A.

## §3 Intro
Giant lowercase rounded "traceline studio" wordmark drawn as a thin green outline with a green dot, then filled as solid green clay. The orange clay character (big cream eyes, small smile, blue backpack straps) slowly rises from the bottom. Scrolling advances the intro: the green phone moves into view and the character passes through it.

## §4 Hero
"A kids phone built for real-world adventure". CTAs "Pre-Order" ("$199 + $25/mo" beside it) and "Learn More". 7-slide carousel 01–07 with labelled prev/next arrows. Feature pills, e.g. "Collect artifacts": clicking it swaps the phone screen to a guitar-pick artifact ("indie show / river hall • sep 24, 2025") and the caption to "Kids save the things they capture & discover…".

## §5 Statements
"Designed for kids, not for feeds". "Traceline Studio is a phone that offers kids more tools to explore the world, free from feeds designed to pull them in." "Made for real kids." Full-width video band with a "Mute video" button (use a still). "For kids who love to touch grass."

## §6 The Case for a Kids Phone
01 "Real-World Safety" — "If your kid's at the park, they're at the park"; 02 "No Doomscrolling"; 03 "Built for Play"; 04 "Freedom from Distraction"; 05 "You Set the Rules".

## §7 Device, OS, Wireless, Box
"Meet the Device": full-color screen, 4.1-inch, ages 7+, "Tougher Than Your Kid's Shoes", colours Green, Blue, Orange, matte texture, replaceable battery; colour tabs Blue, Lilac, Lime, Pink and colour dots that recolour the device. "The Traceline Studio OS": calling, messaging, camera, maps, calendar — "No Open App Store, No Browser". "Traceline Studio Wireless": 2GB of data, Parent Dashboard, Traceline Studio Store. "What's in the Box": Traceline Studio phone, Traceline Studio Case, 4 Traceline Studio Dots. "Get yours", "Specs", "Reviews" headings.

## §8 FAQ and footer
1 "How much does Traceline Studio cost?" — "The Traceline Studio device is $199, and Traceline Studio Wireless is $25/month, including 2GB of data, with 1 month free". 2 "When will my Traceline Studio ship?" — "December 2026". 3 "Is there an open app store or browser?" — "No". 4 "Who can my kid contact?" — "Parent-approved contacts only". 5 "Is Traceline Studio right for my kid's age?" — "7+". 6 "Is Traceline Studio a phone or a toy?". Footer: "Traceline Studio Technologies, Inc. © 2026" with Posts / Photos / Clips / Videos / Privacy separated by dashes.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Wordmark intro | load | outline → solid clay | Verified |
| 2 | Character rise | load/continuous | slow upward drift | Verified |
| 3 | Pinned intro | scroll | scroll advances phone + character into the hero | Verified |
| 4 | Statement reveal | scroll | big green statements, no parallax | Verified |
| 5 | Collect artifacts | click | phone screen swaps instantly | Verified |
| 6 | Colour dot | click | device recolours, dot gets a ring | Verified |
| 7 | Hero carousel | click | 01–07 via prev/next | Verified |
| 8 | Colour tabs | click | Blue / Lilac / Lime / Pink | Verified |
| 9 | FAQ | click | open/close | Verified |
| 10 | Pre-Order hover | hover | no clear change | Verified |

## Responsive
On mobile the wordmark scales to the viewport width, the carousel swipes, sections stack in one column.

## What Does Not Exist
No navigation menu, no separate pricing page, no audio, maps or social embeds, no dark mode.

## Build
One HTML file, inline CSS/JS; clay character, phone and wordmark in inline SVG/CSS.

## Verify
- All verbatim strings and FAQ answers appear; intro is skippable and ≤ 2 s; reduced motion shows everything statically.
