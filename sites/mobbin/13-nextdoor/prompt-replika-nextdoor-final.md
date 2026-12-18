# PulsePlay Prime — Mobile neighbourhood feed home screen (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (visual hierarchy, design systems, accessibility). You rebuild one mobile app screen of PulsePlay Prime exactly 1:1: layout, copy, colours, components and behaviour, without adding, changing or "improving" anything.

## Goal
Rebuild the PulsePlay Prime home feed screen (captured in the ScreenVault gallery, observed 22 Nov 2026) as one self-contained portrait HTML page at phone width, without a phone frame. The feed is dynamic; replicate the snapshot of that date.

## Rules
- Copy text verbatim, including truncations: "w…", "Asto… / Redmark is / Now Op…".
- Do not change numbers or times: "17h", "150 people", like "2", comment "1".
- Add nothing: no extra posts, sections, popups, cookie banners or badges. Do not invent the unreadable headline of the sponsored card or the cut-off carousel card.
- Keep the interaction model: the first card row is a horizontal carousel; the tab bar is a floating white pill; "Post" is a separate green circle.
- Replicate the app capture, not the sign-up gate of the live site.
- Replace photos and brand marks with generated stand-ins of similar composition and colour.
- When unsure, pick the version closest to the capture and do not invent.

---
# Replica Specification

## §1 Identity
PulsePlay Prime — mobile home. Gallery description: "Home PulsePlay Prime displaying local news, sponsored content, and a bottom navigation bar." English only; no video, audio, maps or 3D.

## §2 Palette and Type
White #FFFFFF; pale blue-grey rounded cards #E9EEF3; ink navy #1A2332; secondary grey #6B7280; bright green #00B140 (logo, avatar ring, Post button); red #CC0000 (publisher "M" mark, bullseye mark, "LAYOFFS NOTICE" photo). Clean rounded sans-serif; bold large heading; smaller bold post headlines; small meta. Large radii; soft shadows on tab bar and cards.

## §3 Status Bar and Top Bar
"9:41". Green-ring avatar; "Lower Ashvale" + chevron; bell with small red dot; chat bubble icon; grey circle avatar "A".

## §4 Heading Row
"Today's local news" (bold, large) + white pill button "See more".

## §5 First Card — Horizontal Carousel (BayCourier)
Pale blue-grey rounded card. "BayCourier" + verified tick; "Local publisher · 17h"; bold headline "Biotech firm to lay off 150 people in Riverford, move manufacturing to Penmoor."; red/white "LAYOFFS NOTICE" paper photo with pill "baycourier.example"; sparkle icon + "How do you think the layoffs at Helixa will impact the job market here in Riverford?"; action pills: heart "2", comment "1", share arrow, three-dot menu. The second carousel card is cut off at the right edge, only its left edge and pill "w…" visible.

## §6 Second Card — Redmark (Sponsored)
Red bullseye mark, "Redmark", "Sponsored"; "Hey neighbor, we're just around the corner."; "Get what you need & score major deals with every trip to Redmark. Come on over, save big now!" — last line partly hidden by the tab bar.

## §7 Cut-off Red Image Card
Red image card, cut off: "Asto… / Redmark is / Now Op…". Full content unreadable.

## §8 Bottom Tab Bar and Post Button
Floating white pill: "Home" (house icon, active), "Search", "For Sale" (shopping bag), "Faves" (heart). Separate green round "Post" button with pencil-square icon on its right.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Carousel swipe | swipe | Horizontal row, second card peeking | Not verified |
| 2 | Like / comment counters | tap | Static "2" and "1" | Not observed |
| 3 | Tab switching | tap | "Home" active; navigation unverified | Not verified |
| 4 | Post button | tap | Behaviour unverified | Not verified |
| 5 | Notification dot pulse | load | Static red dot | Not observed |
| 6 | Hover | hover | Not applicable on touch | Not observed |
Source was a single static capture: build no animation from this table beyond a plain horizontal scroll on the carousel.

## Responsive
Observed only as one mobile portrait capture. Build phone width only.

## What Does Not Exist
No loader; no web header or footer; no extra posts beyond those listed; no comment threads; no forms, search results or checkout; no popups, modals or cookie banners; no video, audio, maps or 3D.

## Build
One self-contained HTML file (inline CSS and JS), portrait phone width, no phone frame. Photo and logo stand-ins as gradients and simple shapes. System fonts only, no external requests.

## Verify
Compare replica and capture side by side. Report: No. | Screen | Section | Original | Replica | Fix needed | Priority (Critical/High/Medium/Low). Order by damage: architecture, typography and interaction model; missing or invented elements; paraphrased text or changed numbers; small spacing and colour details.
