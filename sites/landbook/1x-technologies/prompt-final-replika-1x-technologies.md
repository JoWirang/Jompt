# Lumen Craft Nine — Home Robot Company Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds sparse, image-led hardware sites exactly as observed, without adding copy, stats or sections.

## Goal
Build a 1:1 replica of the Lumen Craft Nine homepage (lumencraftnine.example), a fictional company making ORA, a friendly humanoid home robot. One self-contained `index.html`, inline CSS and JS, no external assets, no `<video>` and no `<img>`.

## Rules
- The homepage is extremely text-light: no product description, spec list, feature list or price table. Do not add any.
- Copy verbatim: "ORA / Home Robot", "$200 Deposit", "Order", "Careers", "116 Open roles", "Experience / ORA", "Enter email", "Get notified", "Opt in to receive updates. Unsubscribe anytime."
- Colours: page #F7F7F7, text #413E3E, also #F8F8F8, #41403C, #DAD2CE; header text dark grey; footer white. Corners sharp (0 radius) on sections.
- Type: a regular-to-medium grotesque sans; H1 40px/44px mobile, 44px/44px desktop. Generic font stacks only.
- Every full-screen photo is a CSS/SVG panel: pale robots standing in a row, a robot dusting a wooden bookshelf, a blue-grey close-up of head and torso. Slow CSS zoom/pan replaces video.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Lumen Craft Nine (logo "LC9"), tab title "LC9 | Home Robots". English only. Company profile / landing page for the ORA home robot.

## §2 Header (fixed, transparent)
Left logo "LC9". Centre "ORA", "AI", "FACTORY", "STORIES", "CAREERS", "ABOUT". Right "ORDER". Height 52px mobile / 60px desktop, `transition: all 300ms`. Stays transparent with dark grey text over light and dark images; never gains a solid bar.

## §3 Hero
Full viewport: three pale ORA robots in a row on a pale background, the middle one tallest. H1 two lines "ORA" / "Home Robot". Right: "$200 Deposit" and a button "Order". No subheading.

## §4 Careers tile
Full-screen image of ORA dusting a wooden bookshelf at home. Text "Careers" and "116 Open roles" (the only statistic on the page).

## §5 Experience ORA
Close-up of ORA head and torso on a blue-grey background. Left "Experience" / "ORA". Right: email field placeholder "Enter email", button "Get notified", line "Opt in to receive updates. Unsubscribe anytime."

## §6 Footer (white)
Top left logo "LC9"; bottom left "LC9 © 2026". Columns: "ORA", "CAREERS", "AI", "FACTORY", "ABOUT", "STORIES", "ROBOT FLEET", "LOGS" | "LINKEDIN", "YOUTUBE", "INSTAGRAM", "TIKTOK", "X" | "TERMS OF USE", "PRIVACY & COOKIES", "PRESS", "SUPPORT" | "GET UPDATES", "INVESTOR RELATIONS". No email, phone or address.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration | Status |
|---|---|---|---|---|---|
| 1 | Transparent fixed header | scroll | Stays on top, no solid bar | 300ms | Verified |
| 2 | Hero framing shift | load / scroll | Slight pose/framing change; build as slow CSS zoom | not timed | Not verified |
| 3 | Experience close-up zoom/pan | scroll | Image scales and pans with scroll | opacity 0.25s | Not verified |
| 4 | Order button | click | Not clicked | — | Not verified |
| 5 | Email form | submit | Not submitted; show an inline note only | — | Not verified |
| 6 | Loader, cookie dialog, carousel, counters | — | None | — | Do not exist |

Measured CSS: accordion slide 0.5s cubic-bezier(.62,.05,.01,.99); common transitions 0.15s cubic-bezier(.4,0,.2,1); radii in use 12/24/40/48px for small controls.

## Responsive
Breakpoints 640 / 768 / 1024 / 1200px. Under 1024px the centre nav hides (logo and ORDER stay); the email form stacks under "Experience ORA".

## What Does Not Exist
No loader or splash, no cookie banner, no carousel, ticker or animated counters, no product specs, no full price (only the deposit), no testimonials, no contact details.

## Build
One `index.html`: fixed transparent header, three full-screen panels, white footer. JS only for scroll-linked zoom and the non-submitting form.

## Verify
- Only the listed copy appears; "116 Open roles" is the only number besides "$200 Deposit" and "© 2026".
- Header stays transparent while scrolling.
- No `<video>`, no `<img>`, no external requests.
