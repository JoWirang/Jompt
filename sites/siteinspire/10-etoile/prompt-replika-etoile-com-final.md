# Hearth & Mill House — Beauty Accessories Store (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds image-led luxury storefronts exactly as observed.

## Goal
Build a 1:1 replica of the Hearth & Mill House homepage during its Black Friday sale, a fictional store for vanity cases, makeup storage, bags and mirrors. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`: the two editorial videos become CSS panels).

## Rules
- Copy text verbatim, including prices, struck-through old prices and the truncated lines.
- Light, image-led: white ~#FFFFFF, black text ~#1A1A1A, white type over imagery, warm greys ~#8A8378, stone ~#E8E4DE, black leather ~#111111, tan cardboard ~#C9A876.
- High-contrast Didone-style serif for the wordmark "HEARTH & MILL" and headings; small plain sans for nav, prices and body. Generic font stacks only.
- Add nothing. The countdown ticks. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Hearth & Mill House", wordmark "HEARTH & MILL" (hearthmillhouse.example). Type: e-commerce. Pages: Shop /collections/all, Pro MUA, Our World, Black Friday.

## §2 Announcement bar (three segments)
"Our only sale of the year: 30% off sitewide. Shop now" · "Black Friday ends in: 8d 03h 58m 26s" (live countdown) · "Coming soon: a new limited edition every day, 27–30 Nov."

## §3 Header
Left: "HEARTH & MILL". Centre: "Shop" / "Pro MUA" / "Our World" / "Black Friday". Right: region "Aus & Other Regions" (options New Zealand, United States & Canada, United Kingdom), "Search", "Cart". Shop mega-menu: "Vanity Cases", "Brushes", "Hearth & Mill House PRO", "Capsule Case" with colour swatches.

## §4 Hero
Full-bleed Black Friday image: a model in black leather beside taped cardboard boxes. Headline "Black Friday: 30% off sitewide." Button "Shop The Sale". Two floating cards bottom right: "30% OFF EVERYTHING" — "Duo Vanity Case" — "$120 $84" ($120 struck) — "Shop All"; "COMING SOON" — "Drop 01" — "Live Fri 27 Nov" — "Get on the list".

## §5 THE SIGNATURES
Four products, each flagged "Black Friday 30% OFF": "Duo Vanity Case" $84 (was $120), Black, "+13 Colours"; "Vanity Case" $70 (was $100), Black, "+12 Colours"; "Mini Vanity Case" $63 (was $90), Black, "Pre-Order", "+12 Colours"; "Oval Toiletry Case" $84 (was $120), Black, "+11 Colours". Controls "Previous" / "Next".

## §6 Editorial
"A case for beauty." / "Accessories for your beauty routine." — "Made for the ritual of getting ready. Cases, kits, and accessories for your routine, your kit, your…" — "Learn More". Side by side: "For the in-between things" — "Shop Capsule Case"; "The Brushes Collection" — "Shop Now".

## §7 Sale banner and kits
"Our only sale of the year. 30% off sitewide, until 30 Nov." "Signature Artist Kit" $129.50 (was $185), Noir, "+4 Colours"; "Everyday Artist Kit" $140 (was $200), Black, "Pre-Order", "+1 Colour"; "For the Makeup Artist" — "Shop Hearth & Mill House PRO".

## §8 Footer
Accordion "Company" (About Us, Account, Contact, E-Gift Card, Reviews), "Help" (Shipping & Returns, Make A Return, Terms & Conditions, Privacy Policy, EU Right of Withdrawal, Shop Hearth & Mill House US), "Community" (Instagram, Facebook, TikTok, Pinterest, Youtube). "Keep In Touch" — "Sign up to the HEARTH & MILL newsletter…". Currency "$ AUD", Language "English". "© 2026, Hearth & Mill House. All Rights Reserved" — "Privacy Policy", "Terms & Conditions".

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Countdown | auto | Ticks down every second |
| 2 | Announcement | auto | Segments rotate |
| 3 | Product carousel | click | Previous / Next slide the grid |
| 4 | Mega-menu | hover/click | Shop opens the mega-menu |
| 5 | Footer accordion | click | Groups expand and collapse |
Durations were not measured.

## Responsive
Desktop observed. Under 800px the grid shows two products, the floating cards stack under the hero.

## What Does Not Exist
No cookie banner, popup, preloader, dark mode, map or 3D.

## Build
Single `index.html`, inline CSS/JS; product cases drawn with CSS; editorial "videos" as animated gradient panels.

## Verify
- Prices and struck prices verbatim; countdown ticks; accordion and carousel work. No external requests; reduced motion respected.
