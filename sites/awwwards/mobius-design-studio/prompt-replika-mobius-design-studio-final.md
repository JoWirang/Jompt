# Commonplace — Design Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds oversized-type, white and black studio sites with a kinetic hero, a live clock and a stacked one-column rhythm.

## Goal
Build a 1:1 replica of Commonplace (logo "MöCommonplace®"), a fictional design studio. One `index.html`: a single long home page, plus the site's own 404 page shown for every other path (`#/pricing`, `#/about`, `#/blog`, `#/contact`, `#/careers`). The real navigation is WORK / STUDIO / FEED / CONTACT (never opened). English copy verbatim.

## Rules
- Colours (visual estimates): white background, black `#111111` display type, grey `#777777` secondary text, pale silk pink `#F3D9D7` full-width photo, taupe `#C9B8A3` portraits, and a pale blue to lavender to pink gradient `#C7D6F2` / `#D9C7F2` / `#F2C7D6` on the 404 numerals. Very large black sans headings stacked in one column; generic font stacks.
- All photographs (silk, founders, studio notes, the huge "25" filled with a photo, partner logos) are CSS gradient panels. The twelve partner logos have no readable names (their alt text was just the studio name), so show them as unlabelled panels. No `<video>` tag (the source had one muted looping reel in its markup that was never visible), no loader, no pop-up, no typing effect, no cookie banner.
- Not recorded, so not invented: the description and deliverables of each service, the client quote text, the full FAQ answers, the work gallery (none on the home page).
- Pricing: "Yearly –20%" is active by default, so the big prices are the discounted yearly ones and the monthly prices are struck through. The toggle was never clicked.
- Hover transitions 200 ms cubic-bezier(.44,0,.56,1). Hero word transform 600 ms cubic-bezier(.4,1,.4,1). Honour `prefers-reduced-motion`.
- Desktop only observed.

---

# Replica Specification

## §1 Header and clock
"MöCommonplace®" at left; navigation "WORK", "STUDIO", "FEED", "CONTACT". A fixed live clock "VALMARIN, NO" at bottom right (it advanced from 06:07 PM to 06:14 PM during the visit).

## §2 Hero
"MöCommonplace®" and "© 2018-26"; a large kinetic statement whose words start scattered and settle (paraphrased: the studio brings ideas and design together, turning imagination into clarity and connection into beauty). Words were still moving after five seconds on one reload.

## §3 Intro
"Ideas in Motion." (a small collaborative team working with intention). A repeating marquee "MöCommonplace®".

## §4 Our Services
Four stacked rows "A /" Brand Strategy, "B /" Website & Platform Design, "C /" Visual Direction, "D /" Brand Positioning, and a button "Get Started".

## §5 Silk photo
Full-width pale pink silk photograph.

## §6 In Numbers
"MöCommonplace®" / "In Numbers": "25 International Awards", "42 Clients Worldwide", "83 Completed Projects" (digits 0–9 roll on scroll), with buttons "Let's work together", "Our Awards", "Our Clients", "Our Work".

## §7 Our Awards (two-column list)
"Crimson Dot" "x3"; "Continental Design Awards" "x1"; "ADX Europe" "x2"; "E&AD" "x3"; "Harbor TDC" "x1"; "Pinnacle" "Site of the Day" "x2"; "Pinnacle" "Honorable Mention" "x3"; "FAVA" "Site of the Day" "x1".

## §8 Our Founders
"Joris Lenart" and "Tomas Kessel", two founder photos, button "Meet the Team".

## §9 Our Partners, parallax
Twelve unlabelled logo panels; a big parallax photo and a giant "25" filled with a photo.

## §10 The Process
Numbered "01" to "12" in four named phases: "Discovery", "Strategy", "Design & Build", "Launch & Beyond".

## §11 Client reflections
Carousel counter "/ 1", quote by "Clara Jorin", "Vexa Studio", buttons "Previous slide" and "Next slide". Auto-advance unverified.

## §12 Pricing
Toggle "Monthly" / "Yearly –20%" and "Let's Talk". "Foundation Package" "STARTING FROM" "$5,200" "/month" (struck "$6,500"); "Studio Package" "STARTING FROM" "$6,400" "/month" (struck "$8,000"); "Signature Package" "STARTING FROM" "$11,200" "/month" (struck "$14,000").

## §13 Studio Notes
"The Logic of Emotion" "April 26, 2026"; "Precision Over Perfection" "March 29, 2026"; "Read All".

## §14 Team call
"Do you feel ready to become part of our growing team?" with "Join Us".

## §15 Let's Talk!
A sentence-style contact form: "Your Name *", "Company Name", "Message *", a budget dropdown ("$5,000 - $10,000", "$10,000 - $20,000", "$20,000 +"), a timeframe dropdown, "Email *", button "Get in Touch" (does nothing).

## §16 Questions, answered.
Four closed questions: "How do you start a new project?", "Can you help with strategy, not just design?", "How long does a typical project take?", "What if I don't know exactly what I need?", with "About us" and "Ask a question".

## §17 Footer
Giant "MöCommonplace®", "© 2018-26", newsletter with "Email", "SOCIAL" ("Linkedup", "Y (Chirp)", "Snapgram"), "LEGAL" ("Privacy Policy", "Terms of Service", "404"), "LAYOUT TEMPLATE HANDCRAFTED BY MARTA VELLEN", "© 2026 MÖCommonplace. ALL RIGHTS RESERVED.", and navigation "WORK", "STUDIO", "FEED", "CONTACT".

## §18 404 page
Huge gradient "404", "This page doesn't exist, but the rest of the site does.", button "Go back home", normal header and footer.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Hero words scatter then settle | load | verified, 600 ms cubic-bezier(.4,1,.4,1) |
| 2 | Marquee "MöCommonplace®" | load | verified |
| 3 | Digits 0–9 roll in the numbers section | scroll | verified |
| 4 | Parallax on the big photos and the "25" | scroll | verified |
| 5 | Testimonial carousel previous / next | click | verified, auto-advance unverified |
| 6 | 404 gradient numerals shift or fade | load | verified |
| 7 | Live clock | load | verified |
| 8 | Pricing toggle, FAQ, forms | click | unobserved |
| 9 | Loader, video, pop-up, typing effect | n/a | do not exist |

## Responsive
Not verified; stack to one column under 900 px.

## What Does Not Exist
Loader, autoplaying video, pop-up, typing effect, cookie banner, a work gallery on the home page, any other real page.

## Build
One `index.html`, inline CSS and JS, hash routing for the 404, no external resources, generic font stacks.

## Verify
- The pricing section shows the yearly prices with the monthly ones struck through.
- Any unknown hash shows the 404 with its gradient numerals.
- The clock reads "VALMARIN, NO".
