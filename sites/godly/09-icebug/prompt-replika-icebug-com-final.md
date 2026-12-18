# Verdant Market Digital — Outdoor Footwear E-commerce Homepage (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer experienced with Scandinavian outdoor e-commerce. You rebuild faithfully; you never redesign.

## Goal
Rebuild the Verdant Market Digital webshop homepage (verdantmarketdigital.example) 1:1 as observed live in winter: one-row header with centred logo, full-bleed photo hero, product carousel with SEK prices, category tiles, promos, Shoe Finder, Our Promise, newsletter and footer.

## Rules
- Copy text verbatim, including uppercase section titles and SEK prices (snapshot 22 Nov 2026).
- Buttons are thin outlined rectangles with small or sharp corners, never filled pills.
- Muted grey-green / blue-grey photography, replaced by gradient stand-ins.
- Follow the live winter copy; the summer copy is only a gallery-preview note.
- Login, cart and checkout are outer shells only. Do not invent product names or prices beyond those listed.

---

# Replica Specification

## §1 Identity
Verdant Market Digital — footwear webshop. Language/currency EN/SEK. Footer theme toggle LIGHT / DARK / SYSTEM (SYSTEM selected).

## §2 Header
Left: "WOMEN" / "MEN" / "IMPACT" (dropdown) / "SHOE FINDER". Centre: logo "Verdant Market Digital". Right: "SEARCH" / "HELP" / "EN/SEK" / "LOGIN" (opens a dialog) / "CART 0".

## §3 Hero
Full-bleed photo. Small label bottom-left "NEW: MOLA", large bold white headline "Soft steps. Solid traction.", outlined buttons "READ MORE" / "SHOP NOW". (Gallery preview, summer: label "EVA RX9", headline "One Shoe for Every Summer Plan".)

## §4 READY FOR WINTER — product carousel
Cards with photo, name and SEK price. Recorded: "Sola Women's VGrip" — "1,799 SEK"; "Alda Women's VGrip" — "1,999 SEK". Homepage price range 1,599–2,599 SEK.

## §5 EXPLORE BY CATEGORY
Tiles: "Walking Shoes", "Winter Boots", "Winter Running Shoes", "Studded Winter Boots", "Sneakers", "Hiking Shoes", "Waterproof Shoes", "Trail Running Shoes", "New Arrivals", "Outlet".

## §6 Promos, Shoe Finder, Promise
- Three promo blocks: "ALDA VGRIP", "WINTER BOOTS", "MIRA VGRIP".
- SHOE FINDER: "FIND YOUR MATCH".
- OUR PROMISE: "Great shoes. Fair conditions. Radical transparency."
- "WE'RE IN IT FOR THE LONG RUN…"

## §7 Newsletter and Footer
- "JOIN OUR COMMUNITY" with button "SIGN UP NOW".
- INFO: FAQ, Shoe care, Privacy Policy, Shipping & Terms, Store Locator, Withdraw order, Create Return, Cookie Policy, Contact.
- SOCIAL MEDIA: Picturegram, Facespace, Linkline, Viewtube, Pinboardly.
- VERDANT MARKET DIGITAL: About, Explore, Impact, Traction Technology, Work at Verdant Market Digital, Speak up, Xperience, Stores, Press, Media.
- Theme toggle LIGHT / DARK / SYSTEM; "© Verdant Market Digital 2026" with marks "Planet Pledge", "FairMade", "Good Business Certified".

## §7B Colour and Type
Photo tones #6E7B78–#8A9794, loading grey #9AA0A0, hero text #FFFFFF, body ink #1F1F1F, page #FFFFFF / #F4F4F2, hairlines #DDDDDD. Grotesque sans (generic stack); uppercase section titles; bold large hero headline.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Product carousel | click / swipe | Arrows scroll the card row horizontally |
| 2 | Card hover | hover | Image swaps tone / zooms slightly |
| 3 | Login dialog | click | Opens a modal dialog, closes with ✕ or Escape |
| 4 | Theme toggle | click | LIGHT / DARK / SYSTEM switch the page palette |
| 5 | Section reveal | scroll | Fade-in on entering view |

## Responsive
Under 900px the header collapses to logo plus menu/cart, categories become a two-column grid, carousel stays swipeable.

## What Does Not Exist
No audio, map (only a Store Locator link), 3D, live chat, popups beyond the login dialog, or loader. No invented reviews.

## Build
One self-contained HTML file with inline CSS/JS, gradient photo stand-ins, generic fonts, no video, prefers-reduced-motion respected.

## Verify
Compare header items, hero copy, carousel products and prices, ten category tiles, promos, promise, newsletter and footer columns against this spec; report differences ordered by severity.
