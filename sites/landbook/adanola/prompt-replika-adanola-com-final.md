# Halden Active — Activewear Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean activewear storefronts with bold sans navigation, tall elegant serif headings, mega-menus and product carousels.

## Goal
Build a 1:1 replica of the Halden Active home page (fictional, https://haldenactive.example) plus its About Us page as an in-page view. One `index.html`, English copy verbatim.

## Rules
- Copy text verbatim; text marked truncated stays short (no invented endings).
- Colours (visual estimates): white #FFFFFF page, black #000000 text, black announcement bar with white text.
- Type in words: bold small sans for logo and nav; large, tall, elegant serif headings in capitals. Generic font stacks only.
- All photos are labelled CSS placeholders. No `<video>`, no external resources.
- No cookie banner, loader or scroll reveals. Newsletter pop-up appears on first load only.

---

# Replica Specification

## §1 Identity
Halden Active, English, activewear e-commerce, prices in GBP.

## §2 Header
Announcement bar "FREE Standard Delivery on orders over £85". Nav: NEW, SHOP, ACTIVE, SWEATS, KNITS, GIFTING, SIGNATURE; centred wordmark; right icons heart, search, account, bag.
Hovering SHOP opens a full-width white mega-menu instantly with columns SHOP (New In, Bestsellers, Active, Sweats, Knits, Dresses, Tops, Skirts, Bottoms, Loungewear, Swimwear, Accessories, Gift Cards), SHOP BY COLLECTION (The Signature Collection, The Halden Active Club, NEW IN: Mini & Midi Skirts, NEW IN: Ribbed Active, NEW IN: Ultimate Leggings, NEW IN: Matching Sets, NEW IN: Fleece Lined, SHOP ALL NEW IN), SHOP THE LOOK, SHOP BY ACTIVITY (Yoga, Pilates, Running, Gym, Tennis, Hiking).

## §3 Hero slideshow
Dots "Go to slide 1", "Go to slide 2". Slide 1: "NEW IN" — "MINI & MIDI SKIRTS & SKORTS" — "SHOP NEW IN", plus "SHOP SWEATS", "SHOP DRESSES". Slide 2: banner "The Signature Collection" (model in a white top).

## §4 Home sections (in order)
1. "NEW & TRENDING" — "SHOP ALL"; products Ultimate Leggings £65, Ultimate Tank £35, Ultimate Oversized Crew Sweat £65, Ultimate Wide Leg Joggers £65 (cards with left/right arrows).
2. "SHOP THE LOOK".
3. "ULTIMATE LEGGINGS" — "SHOP ULTIMATE LEGGINGS"; "ULTIMATE ACTIVE" — "SHOP ULTIMATE ACTIVE".
4. "WINTER WARMERS" — "SHOP WINTER WARMERS".
5. "THE SIGNATURE COLLECTION" — "SHOP THE COLLECTION"; "ULTIMATE SWEATS" — "SHOP ULTIMATE SWEATS".
6. Category tiles ACTIVE / SWEATS / KNITS / SKIRTS each with "SHOP …".
7. "As seen in" press row: VERDANT, GLOSSWORTHY, ELAN, GRACIA, THE DAILY LEDGER, COSMIQ, THE WEEKEND LEDGER, WELL & FIT, MAISON CLAIRE, HOWDY!.
8. "MEET ACTIVE" / "MEET SWEATS" / "MEET KNITS" each with a shop link; "SHOP THE LOOK".
9. "FOLLOW US @haldenactive" — "FOLLOW US" — image strip.

## §5 Footer
COMPANY (About Us, Contact Us, Stockists, Careers); CUSTOMER CARE (Account, Help & FAQs, Shipping, Returns, Returns Policy, Size Guide, Gift Card, Accessibility); REWARDS & PAYMENTS (Rewards Club, Rewards Club T&Cs, Reward Club FAQs, Pay Later FAQs); LEGAL (Accessibility Statement, Cookie Policy, Privacy Policy, Terms and Conditions, Website Terms of Use, Legal Notice, Modern Slavery, Sitemap); SOCIAL (Instagram, TikTok, YouTube, Newsletter, Pinterest). "Rated Excellent. 4.4 out of 5 on ReviewHub". "Shipping to: United Kingdom (GBP £)".

## §6 About Us view
"MEET YOUR EVERYDAY UNIFORM", "Whether you're running, running errands, or just running late", mission paragraph ("Halden Active is designed to be as versatile as your lifestyle. …"), "• COMMUNITY", "• PRODUCT", "MEET ACTIVE", "MEET SWEATS", "Our Community Everybody's Everyday Uniform."

## §7 Pop-up
First load only: "JOIN THE CLUB", "Sign up for 10% off your first order", field "Email Address", button "JOIN THE CLUB", consent line, "No thanks", "Close dialog".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Hero slide 1 → 2 | Click dot | Banner switches | Not recorded (build: instant swap) | Verified |
| 2 | SHOP mega-menu | Hover | Appears instantly | — | Not observed as motion |
| 3 | Newsletter pop-up | First load | Appears | — | Not observed as motion |
| 4 | Product card hover | Hover | No clear change | — | Not observed |
| 5 | Scroll reveal | Scroll | None seen | — | Not observed |

## Responsive
Desktop observed only. Below 760px: nav wraps, products two per row, tiles stack.

## What Does Not Exist
No cookie banner, login gate, loader, marquee or counters.

## Build
Single self-contained `index.html`, inline CSS/JS, hash view `#/about`, pop-up dismissal remembered in sessionStorage, `prefers-reduced-motion` respected.

## Verify
Mega-menu opens on hover; dots switch slides; pop-up closes; About view renders; no external requests.
