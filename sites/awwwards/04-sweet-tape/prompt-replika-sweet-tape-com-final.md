# Clearway Lab — Playful Tape Brand Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds flat, high-contrast brand sites with letter-split display type, handwritten notes and tactile tape interactions.

## Goal
Build a 1:1 replica of Clearway Lab, a fictional adhesive-tape brand. One `index.html` with the home view and hash views for Products (and three child pages), News, About and Contact. English copy verbatim. It is a brand site, not a shop.

## Rules
- Copy text exactly, including "LAST-MINUTES FIXES" and "we built for everyday moment not industrial—just real life."
- Keep "Copyright © 2026. Clearway Adhesives Sdn Bhd".
- The footer nav order ("OUR FAMILY / ABOUT / NEWS / CONTACT") differs from the header order ("ABOUT / OUR FAMILY / NEWS / CONTACT").
- Only two brand colours; the product section floods orange or sky blue.
- No prices, cart, checkout, forms, popups, cookie banner or newsletter.
- Only the two recorded product descriptions; never invent the other four.
- The hero is still at rest; motion comes from scroll and clicks. Photos and 3D rolls are labelled image placeholders; generic fonts; no external requests.

---

# Replica Specification

## §1 Identity
Clearway Lab — https://clearwaylab.example. Site of the Day 17 Nov 2026, 7.36/10; Developer Award 7.48/10. By paperfox. "Reimagine an everyday tape essential as something more thoughtful, expressive, and full of heart."

## §2 Look
Acid lime #B6FE00 and dark green #0D470C, a thin dark-green strip on the right edge. Very heavy condensed uppercase display split letter by letter; marker script notes; small uppercase labels; pill buttons; no shadows.

## §3 Load
A solid lime screen, then the hero. No loader text.

## §4 Header and pull menu
A peeling "Clearway Lab" sticker logo, a "PULL ME" tab top-right, a "Sound: Off" toggle and a small "SOTD" badge. Clicking "PULL ME" peels a white tape panel down with "ABOUT", "OUR FAMILY", "NEWS", "CONTACT"; a second click closes it. Hovering a link shows a preview image and turns its green arrow from ↗ to →.

## §5 Hero
Eyebrow "STICK WITH YOU THROUGH THREE GENERATIONS", H1 "STICK BY YOU", line "WE'RE Clearway Lab HERE TO STICK BY YOU", handwritten "we built for everyday moment not industrial—just real life.", a tape roll at the bottom centre.

## §6 Story line
"DIY FAIL, MOVING DAY CHAOS, SCHOOL PROJECT EMERGENCY, LAST-MINUTES FIXES. WE ALWAYS STICK BY YOU." revealed letter by letter, with a translucent tape strip unrolling down the middle, a curved lime ribbon reading "LIFE GETS MESSY" with an "OPP TAPE" circle, and a lemon sheet sliding in from the left.

## §7 Product family
"THE CREATIVE / MEET THE ONE WHO STICKS". Pills: "Masking tape", "Double-sided tissue tape", "Stationery tape", "Cloth tape", "OPP tape", "OPP tape low noise". A vertical stack of rolls on the right does the same job. Link "EXPLORE".
- Default (orange): "LABELING / PAINT WORK / BUNDLING" — "Always ready for school projects, quick labels, and weekend crafts. Easygoing. Comes off clean. No drama."
- Double-sided tissue tape (sky blue): "THE TRUSTY" — "The kind of tape that commits. Strong hold on both sides, easy to use, hard to let go." — "INVISIBLE HOLDING / SMOOTH MOUNTING / QUICK PATCHING".
- Other rolls: marker "[Description not recorded]".

## §8 Why we exist
"WHY WE EXIST / WE'RE HERE FOR THE EVERYDAY MOMENTS." — "TO CREATE / TO FIX / TO PROTECT", with six rolls held along an arm.

## §9 CTA and footer
"LET'S MAKE IT STICK!" / "For everything that matters." Footer nav, giant "STICK BY YOU", "TikTok", "Facebook", "Instagram", copyright line.

## §10 Other views
Products lists the six names and links Cloth, Masking and OPP child views. News, About, Contact and child views show "[Content not recorded in observation]".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Letters rise into place | scroll | verified |
| 2 | Tape strip unrolls | scroll | verified |
| 3 | Curved ribbon and lemon sheet | scroll | verified |
| 4 | Lime screen then hero | load | verified |
| 5 | "PULL ME" peels the menu | click | verified |
| 6 | Menu link preview and arrow | hover | verified |
| 7 | Product section swaps instantly | click | verified |
| 8 | 3D roll motion, page transitions, footer reveal | — | unverified (not built) |

With `prefers-reduced-motion`: letters, strip and sheet start in their final state.

## Responsive
Not verified. Under 800px stack the product section and keep the giant wordmark inside the viewport.

## What Does Not Exist
Prices, cart, checkout, forms, hero CTA, popups, cookie banner, newsletter, login, video, map, language or theme toggle, pagination, back-to-top.

## Build
One `index.html`, inline CSS and JS, placeholder rolls, hash views. The sound toggle only changes its label; there is no audio.

## Verify
- Letter-split headings end as readable text; pills and roll stack stay in sync.
- No audio tags, no external requests.
