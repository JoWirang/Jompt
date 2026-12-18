# BeaconStack Collective — Sidewalk delivery-robot company site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. Rebuild the BeaconStack Collective home page (beaconstackcollective.example) so it matches the source 1:1 in layout, copy, colour and motion, without adding or "improving" anything.

## Goal
Company profile / landing page for a B2B sidewalk delivery-robot company. Categories: Software, AI, Hardware, Lifestyle. Colours: green/white. Hex values are visual estimates.

## Rules
- Copy text verbatim, including "( BeaconStack Collective )" with spaces inside the brackets.
- Do not invent counter labels, page contents or social links that were not recorded.
- Splash is short (max ~1.5 s in the replica) and skippable.
- The hero video does not autoplay; it waits at 0:00 until "Play video" is pressed. Use a still poster.
- Add nothing: no pricing, no forms, no cookie banner, no dark-mode toggle.

---

# Replica Specification

## §1 Identity
BeaconStack Collective — beaconstackcollective.example. Pages: Home, The Robot (/robot), Safety (/safety), Company (/company), Contact (/contact). Fleet snapshot: 2,000 robots by end of 2025; 100,000+ deliveries; 9M+ minutes driven. English only. Type: one geometric grotesk sans (generic stack). Large radii (pills, rings).

## §2 Palette
Splash dark teal-green #0E2E2B; white sections #FFFFFF; dark teal text #0E2E2B; mint accent #7ED3B2–#9BE3C8; blurred mint rings #8FD8B8; white hero text; white nav pills.

## §3 Splash
Full-screen dark teal with the two-ring logo mark (reads as robot "eyes"). No text or percentage.

## §4 Floating pill nav
Three separate white pills over the hero: logo pill (two-ring mark); links pill "Robot", "Delivery", "Company", "News", "Careers", "BeaconStack Collective"; CTA pill "Let's talk". Hovering a link highlights it in pale green. On mobile the links pill collapses into a menu button; logo and "Let's talk" stay.

## §5 Hero
Full-bleed still of a white/teal robot on a sidewalk, de-blurring from very blurred to sharp after the splash. Mint eyebrow "( BeaconStack Collective )". Huge white headline bottom-left "The future is here" over a scrim. "Play video" / "Pause video" toggle.

## §6 Eyes sequence and intro
White section pinned for about three screens: two giant mint rings grow and blur while "Meet the cutest low-emissions delivery robot known to humans" fades in over them. Copy also: "Delivery robots are coming". Partners (wordmarks): QuickEats, Burger Shack, Corner Mart 24, ChipForge, Axle Parts, RoverLab, Wabi Lane. Stats: "~0 G/KM CO₂", "~13 GAL cargo", "~11 MPH". Fleet counters: 2,000 robots, 100,000+ deliveries, 9M+ minutes.

## §7 Photo grid
Label "Photos", handle "@beaconstackcollective". Image tiles (one titled "Serving people in the real world"). Not an embed.

## §8 Footer
Address: Harbor City, CA. Email hello@beaconstackcollective.example. "©2026 BeaconStack Collective, Inc.". Link groups: Solutions → Safety, Delivery, Advertising, Data, Software; About → Company, Robot, Careers, News; Our Brands → BeaconStack Collective, Veloway.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Splash | load | dark teal screen with ring mark, then clears | Verified |
| 2 | Hero de-blur | load | blurred → sharp after splash | Verified |
| 3 | Idle hero | none | still frame, no autoplay | Verified |
| 4 | Eyes sequence | scroll | pinned ~3 screens, rings grow + blur, headline fades in | Verified |
| 5 | Pill hover | hover | pale green highlight | Verified |
| 6 | Play video | click | label toggles Play/Pause | Verified |
| 7 | Counter count-up | scroll | not recorded — keep static | Not observed |

## Responsive
On mobile collapse the links pill into a menu button; headline scales down; stats stack.

## What Does Not Exist
No pricing (B2B, "Let's talk" CTA), no forms, no audio, no maps, no 3D, no third-party embeds, no dark-mode toggle.

## Build
One HTML file, inline CSS/JS; robot poster drawn with CSS gradients and inline SVG; rings as blurred CSS circles; skip button on the splash.

## Verify
- All verbatim strings present; splash ≤ 1.5 s and skippable; reduced motion removes the blur/zoom sequence and the splash.
