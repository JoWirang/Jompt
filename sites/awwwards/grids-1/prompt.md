# Grids — Course Sales Page by Fieldline Academy (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds sculptural, type-led course sales pages with asymmetric layouts, expandable tables and black pricing cards.

## Goal
Build a 1:1 replica of the "Grids" season page of Fieldline Academy, a fictional design-education series. A single light page with a split hero (3D concrete boulder on the left, black panel on the right), a trailer frame, About Season, an expandable 17-episode table, stats, a typographic marquee and image band, three black pricing cards, a 14-question FAQ and a giant-wordmark footer.

## Rules
- The page is a light course page with black hero and pricing panels, NOT a dark WebGL playground. No interactive grid canvas, no Gestalt test modules.
- Exactly one vivid yellow accent (the "Enroll now" underline, check icons, the "— new" label, the final gold "W", the "Bestseller" pill outline). Orange-red appears only in the hero artwork cables.
- Keep the FAQ typo "What a the requirement?" exactly.
- Only episode 01 has an expanded description; rows 02–17 expand to nothing invented (show title and duration only).
- The trailer cannot play: render the frame and controls with no video source (no `<video>`).
- All imagery is CSS / SVG (concrete boulder, cables, blocks, monolith); no external images.
- Respect `prefers-reduced-motion`; stack to one column under 900px.

---

# Replica Specification

## §1 Identity
- Brand: **Fieldline Academy®** (logo), season 03 "Grids". Footer credit "©Design Education Series® 2026", "Designed by Fieldline".

## §2 Site Map
Single page. Sticky nav: logo left; centre "● Practice ● Seasons ● About" ("Seasons" grey, opens a dropdown); right globe icon and black pill "Log In".
Seasons dropdown: "Typography Principles 2026 / 6+ / 01 Season / 03h 03m", "Colors Combinations 2026 / 6+ / 02 Season / 02h 47m", "Grids 2026 / 6+ / 03 Season / 04h 25m Bestseller", "Motion in Web Design 2026 / 6+ / 04 Season / 03h 35m Preorder New".

## §3 Colour Palette
Words with approximate values: white / off-white `#FAFAF8` body, black `#0B0B0B` panels, warm light-grey `#ECEAE6` stats panel, concrete grey `#9A9A96` artwork, vivid yellow `#F5D000` accent, orange-red `#E2552B` cables.

## §4 Typography
One neo-grotesque sans (stand-in "Inter Tight" / "Helvetica Neue"). Headlines very large, tight tracking, medium-to-bold ("Grids", "About Season", "Episodes (17)", "FAQ (14)", giant footer wordmark). Body small-to-medium regular. Parenthetical labels in small-caps-style small sans. Stats and prices large bold numerals. Nav and meta lines small with "/" separators.

## §5 Layout
Asymmetric: large empty left columns, right-aligned text columns. Sticky white nav; sections alternate white, light grey, black.

## §6 Section Order and Spec
1. **Preloader** — solid black for ~1.2s (stand-in) then content fades in.
2. **Nav** as above.
3. **Hero (split)** — LEFT: CSS concrete boulder hung by orange-red cables between concrete pillars on pale grey. RIGHT: black panel with outlined yellow "Bestseller" pill, giant "Grids", "$170 / Enroll now" (underlined in yellow), bottom meta row "6+ / 03 Season / 04h 25m" and "(01:59)" with a "Watch Trailer" control.
4. **Trailer frame** — wide dark frame with "(IF IT'S WORTH THAT)", small "GRIDS" and "Fieldline Agency — 2021"; text overflows the right edge; controls disabled.
5. **About Season** — "(About Season) Unlock the power of grids to build clear, dynamic, and well-structured layouts. Learn how great compositions work – and how to create your own with purpose and precision. Explore classic grid systems and fresh modern twists that make your designs stand out." "Included:" — "Level: from Beginner to Senior", "Lifetime access to this season", "Access to private community", "Certificate/Poster (PDF)". "Technical:" — "4 hours of videos", "17 episodes", "Audio: English", "CC: English, Ukrainian, Spanish (Auto)".
6. **Episodes (17)** — columns "Name:" / "Duration:", each row with "Read More" / "Read Less": 01 Introduction to Season 03:35 (expanded: "Welcome to Season 3 — all about grids and systems in design."), 02 Composition pt.1 09:50, 03 Composition pt.2 14:52, 04 Composition pt.3 13:01, 05 Gestalt Principles 12:17, 06 Leading (Power) Lines 22:46, 07 Visual Tension 08:12, 08 Grid 10:19, 09 Types of Grids 22:16, 10 Trends and Inspiration 05:49, 11 Books and Other Sources 04:48, 12 Grid Mistakes 05:11, 13 Secret Techniques 26:08, 14 Fieldline' Works Deconstruction 34:51, 15 Working on Project pt.1 31:02, 16 Working on Project pt.2 34:03, 17 Homework Assignment 02:08.
7. **Filmmakers / stats** (light grey) — "(Filmmakers)" "Fieldline is a design and development agency that embraces the power of color and type as a storytelling tool — mastering balance, rhythm, and contrasts to evoke emotion, guide attention, and shape unforgettable visual experiences." Stats 2×2: "(Awards in industry) 100+", "(All time students) 6,5k", "(Site of The Day) 30+", "(Average course rating) 4,8/5".
8. **Marquee + image band** — giant repeating "Fieldline®" in black on off-white; then a full-width band: grey concrete blocks carved "Fieldline" and a tall metallic monolith lettered "WWW" (last W gold) on black with vertical white grid lines.
9. **Pricing** (black, three dark cards) — heading "Grids", "Bestseller" pill, labels "— included in Base Plan", "— new". Base Plan "$170": "17 episodes", "3+ hours of videos", "Lifetime access to season", "Access to private community", "Certificate/Poster (PDF)", "Free course updates"; button "Enroll Now for $170". All Seasons Pass (TP+CC+GR) "$510" struck, "$340": "(S01) Typography Principles", "(S02) Colors Combinations", "(S03) Grids", "49 episodes", "10+ hours of videos", "Lifetime access to seasons", "Access to private community", "Certificate/Poster (PDF)", "Free courses updates"; "Enroll Now for $340". Mentor Plan "$750" struck, "$650": "1-hour mentorship call", "1 feedback session in Design", "17 episodes", "3+ hours of videos", "Lifetime access to season", "Access to private community", "Certificate/Poster (PDF)", "Free course updates"; "Enroll Now for $650".
10. **FAQ (14)** — three columns "№ / Question: / Answer:", all expanded (accordion rows allowed): 01 "What a the requirement?" — "You only need access to the software for the course. Your willpower is crucial…"; 02 "When will be the season available?" — "Grids season is fully available now!"; 03 "What is included in the Combo Plan (TP + CC)?" — Grids and Color Combinations, 32 episodes, 6+ hours; 04 "What is included in the Mentor Plan (Feedback)?" — all Base Plan features plus a 1-hour mentorship call; 05 "Can I upgrade my package after purchasing?" — "Yes! If you'd like to add a 1-hour mentorship call and 1 design feedback session for $600, simply email us…"; 06 "When does the season start and when does it finish?" — 100% online, your own pace; 07 "How quickly will I get access to the materials after purchase?" — instantly once payment is confirmed; 08 "How long will I have access to the course?" — indefinitely in your account; 09 "Can you provide information on the payment process for the course?" — "After clicking Enroll, you will be redirected to the checkout provider, all payments are protected by this service. You can pay by card or online wallet."; 10 "Is a Fieldline course useful for a graphic designer?" — rules apply to web and graphic design; 11 "Will there be any feedback from the Fieldline team?" — "No. But you will get an invitation to the private community."; 12–14: short plausible refund / language / certificate answers marked as filler in a code comment.
11. **Footer** (white) — giant black "Fieldline®". "Menu:" Home, Practice, "Seasons (04)" with Typography Principles, Colors Combinations, "Grids (Bestseller)", "Motion in Web Design (Preorder, New)", About. "Social Media:" "Instagram ↗", "Youtube ↗", "Х (Twitter) ↗", "TikTok ↗". Bottom bar "©Design Education Series® 2026", "Privacy Policy & Legal Terms", "Designed by Fieldline". Floating pill "Watch" bottom right.

## §8 Interactions
Preloader → fade-in reveal on scroll; marquee scrolls; episode rows expand; FAQ rows expand; Seasons dropdown; Watch pill and trailer control (inert). All eased (~.6s).

## What Does Not Exist
No working video, no interactive grid canvas, no Gestalt modules, no cart, no search.

## Build
One self-contained `index.html`, inline CSS / JS, CSS artwork.

## Verify
- "What a the requirement?" is uncorrected; episodes 02–17 have no invented descriptions.
- Prices and plan contents exact; yellow is the only accent.
