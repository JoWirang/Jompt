# Haven Supply Two — Crafted Furniture E-commerce (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds calm, photo-led furniture store homepages exactly as observed, with generous white space and thin serif headings.

## Goal
Build a 1:1 replica of the Haven Supply Two homepage, a fictional New Zealand furniture maker whose pieces are designed and crafted locally to order. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`). Show no prices anywhere and do not write three-letter currency codes.

## Rules
- Colours (visual estimates): white `#FFFFFF`, cream/off-white `#F5F1E8`, warm grey `#8A8378`, wood browns, dark red-brown `#7A2E1F` for the active "01 LIVING ROOM" item, pale grey-blue newsletter pop-up.
- Type: thin serif for the wordmark and headings ("Objects of craft, made to be lived with."); small uppercase sans for nav and labels ("SHOP", "BROWSE BY SPACE"). Generic font stacks only.
- Replace photos with soft gradient panels describing each scene.
- A newsletter pop-up (bottom right) appears while scrolling, and a round chat launcher with a red "1" badge and a greeting bubble sits bottom right. No cookie banner, no loader, no carousel, no video.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
"Haven Supply Two", havensupplytwo.example. NZ designed and crafted furniture. Long scrolling homepage.

## §2 Announcement Bar & Header
Thin white bar: "Visit our Greystone showroom" with × (does not return on scroll-up). Header transparent over the hero: thin serif wordmark left, centred nav "SHOP / MATERIALS / ABOUT / JOURNAL / RESOURCES / SHOWROOM / CONTACT", account, search and bag icons right. Hides on scroll down; reappears on scroll up with a solid cream background and dark text.

## §3 Hero
Full-bleed bright living room (cream L-shaped modular sofa, black floor lamp with a cream cone shade, sheer white curtains, stone coffee table with orange tulips, books, tan throw). Large wordmark centre-left over the image; near the bottom centre in serif: "Objects of craft, made to be lived with." No other headline or button.

## §4 Intro
White. Left: "A new season at our Greystone showroom, shaped by texture, layering and pieces that gather character as they witness life." Link "Explore our collection". "BROWSE BY SPACE": "01 LIVING ROOM" (active, red-brown), "02 DINING ROOM", "03 BEDROOM" (grey). Right: tall image of beige sofa fabric with a metal vase of white flowers.

## §5 Our Approach
Four numbered items in a row with "1 / 4" counters: "01 SPIRIT ETCHED IN PLACE" (design guided by coastlines, gardens and the character of place), "02 WARMTH INTO EVERY SPACE" ("Each Haven Supply Two piece carries a quiet warmth that transforms the spaces we move through every day."), "03 BUILT TO AGE WITH GRACE" (handmade locally with lasting materials and time-honoured techniques), "04 DESIGN YOU FEEL, SERVICE YOU TRUST" (care and clarity from first consultation to delivery). Links "Read more" (1–3), "Visit our showroom" (4). Four images below: the active one in full colour (rocky coastline at golden sunset), the others desaturated (workshop, two bar stools, living room).

## §6 Ebb Bar Stool
Large image left (three stools: tan leather, dark leather with dark timber, light grey fabric with pale timber). Caption with "Info": "Ebb Bar Stools, available in 650 & 750SH". Text "Ebb pairs strong, simple forms with refined details. The single rear leg and T-shaped backrest give a distinctive silhouette that holds its own in a room. Available with or without a timber back and in two heights". Link "Explore further".

## §7 Featured — Oliver Modular Sofa
"FEATURED". "Oliver is a modular sofa defined by its softened, continuous form and grounded presence. Sweeping arms create a sense of visual lightness, while generous cushioning invites relaxed, sink-in comfort." "Designed in collaboration with Kirsten Bayliss." Link "Browse Collection". Large cream sofa close-up right. Three studio-shot presets: "OLIVER SOFA - PRESET A" (U shape), "OLIVER SOFA - PRESET B" (L with chaise), "OLIVER SOFA - PRESET C" (smaller L). Full-width workshop photo below.

## §8 Visit Us
"Visit our showroom to share the Haven Supply Two experience with us." Card "HARBOURSIDE SHOWROOM" (dark timber shelving with ceramics in sunlight). A second card is partly visible at the right edge; its text was not readable — leave it unlabeled.

## §9 Footer
White, four columns only: INFORMATION (Ex Display, Lead Times, Delivery, Warranty, Care & Maintenance, Terms & Conditions, Privacy Policy, Terms of Trade); SUPPORT (Design Resources, Contact Us, Showroom, Trade Accounts, FAQs); INSPIRATION (Journal, Photogram, Facespace); "SIGN UP TO OUR NEWSLETTER" with "Enter Name", "Enter Email Address", "Subscribe". Bottom: "© 2026, Haven Supply Two. All right reserved." + "Privacy Policy" / "Terms & Conditions" / "Site by Studio Example".

## §10 Overlays
Newsletter pop-up: "Sign up to our newsletter", "Be one of the first to hear about our latest news, collections and product arrivals.", fields "Name", "Email", "Subscribe", ×. Chat launcher with badge "1" and bubble "Hi, we’re online to assist you. Let us know if you have any questions." — "Bree • Just now".

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Header hide/show, transparent → cream | scroll | not timed | Verified |
| 2 | Approach image active in colour, others desaturated | load | not timed | Verified |
| 3 | Newsletter pop-up appears | scroll | not timed | Verified |
| 4 | Approach state change on click | click | — | Not verified (simple swap) |
| 5 | Loader, carousel, video, cookie dialog | — | — | Do not exist |

## Responsive
Desktop 1919×998 observed. Stack two-column blocks and the four approach items under 900px.

## What Does Not Exist
No prices, no street address, phone or email on the homepage, no cookie banner, no loader, no carousel or video.

## Build
Single `index.html` in the order above. Forms are front-end only. Links to "#".

## Verify
Compare section by section; list differences as No. | Section | Source | Replica | Fix | Priority.
