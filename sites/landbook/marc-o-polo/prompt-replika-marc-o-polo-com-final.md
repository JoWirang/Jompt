# Bramble & Oak Digital — Fashion E-Commerce Home (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet Scandinavian fashion storefronts: black, white and muted grey-brown, an elegant serif wordmark and full-bleed split-image heroes.

## Goal
Build a 1:1 replica of the Bramble & Oak Digital home page, a fictional women's and men's fashion store. The homepage is short: top bar, header, a split hero that changes slide, and the footer. One self-contained `index.html`. English copy verbatim.

## Rules
- Copy verbatim, including odd wording such as "Repairments & Replacements". Do not complete truncated text.
- Write capitals literally; do not use CSS text-transform.
- The cookie modal seen on reload is NEVER built. No newsletter pop-up, no chat widget, no audio, no video playback.
- Photos are labelled CSS placeholders. Colours are described in words (black, white, muted grey-brown, a soft green on the second slide); generic font families only.
- Only the verified motion (hero slide change) animates. Its interval is an implementation placeholder; the token curve is cubic-bezier(.2,0,0,1) with durations .15s–.5s.

---

# Replica Specification

## §1 Identity
Wordmark "Bramble & Oak Digital" (elegant serif) with "EST. IN NORDHAVEN" beneath. No login gate, no age gate.

## §2 Top bar and header
- Top bar: "25% BLACK WEEK SPECIAL" with a chevron.
- Header: "WOMEN" / "MEN" left, wordmark centre, a "Search" pill and help, account, wishlist and cart icons right.

## §3 Hero (split, two slides)
- Slide 1: left, a woman in a cream fluffy jacket on a brown sofa; right, a group of seven men in muted coats on grey. Outline buttons "Women" / "Men".
- Slide 2: a grey panel with "B & O" and a sports-club crest, feet on a green carpet.
- The slide changes while scrolling / by rotation (trigger not established).

## §4 Footer
- "SUBSCRIBE TO THE NEWSLETTER AND STAY UP TO DATE" / "NEWSLETTER REGISTRATION".
- "CONTACT": "Phone" / "00800 0000 0000" / "Mo-Sa 8:00 to 20:00" / "Write to us" / "To the contact form" / "REGISTER RETURN" / "WITHDRAW ORDER".
- "CUSTOMER SERVICE": "FAQ", "Shipping information", "Sustainability Report", "Track parcel".
- "OUR SERVICES": "Gift voucher", "Newsletter", "Repairments & Replacements", "Storefinder".
- "MY ACCOUNT": "Profile & Preferences", "Profile", "Orders & Returns".
- "COMPANY": "Bramble & Oak Digital", "Career", "Sustainability", "Press".
- Impact-certified badge: "Part of a global movement working to benefit people and the planet."
- "© 2026 Bramble & Oak Digital All rights reserved" and "Change country/language".

## §5 Second page (Women, documented only)
Sub-nav "New in", "Clothing", "Shoes", "Bags", "Accessories", "Sustainability", "Black Week", "Christmas"; black hero with staggered white block lettering "25% BLACK WEEK SPECIAL" and "Shop now →"; "DISCOVER OUR GIFT HIGHLIGHTS FOR CHRISTMAS."; "OUR MOST POPULAR CATEGORIES" / "Discover popular seasonal pieces"; tiles "Bramble & Oak Digital | SOFTCELL™ Discover now", "NEW BODYWEAR Discover now".

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
|---|---|---|---|---|
| 1 | Hero slide change (fashion split to grey "B & O" panel) | scroll / rotation | verified | not recorded |
| 2 | WOMEN / MEN hover menus | hover | not observed (blocked by cookie overlay) | not recorded |
| 3 | Top-bar chevron promo | click | not observed | not recorded |
| 4 | Cookie modal fade and dim | reload | not observed; never built | not recorded |

## Responsive
Desktop checked only. Token breakpoints: ≤767px phone, 768–1023px tablet, ≥1024px desktop; stack the split hero and footer columns on phones.

## What Does Not Exist
Other homepage sections, product grid, marquee, counters, cookie banner in the build, prices on the homepage.

## Build
One `index.html`, inline CSS/JS, two-slide hero with a placeholder interval, reduced-motion support (no auto change).

## Verify
- Homepage = top bar, header, hero, footer only.
- No cookie modal, no `<video>`/`<audio>`, no external requests, no text-transform.
