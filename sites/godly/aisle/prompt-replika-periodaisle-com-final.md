# Tidewater Goods One — Leakproof Period Underwear Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds warm, friendly e-commerce homepages: a sticky header, a dark promo bar, an editorial serif hero, category tiles, product carousels and trust sections.

## Goal
Build a 1:1 replica of the Tidewater Goods One homepage (fictional store for leakproof period underwear, bralettes and reusable pads, https://tidewatergoodsone.example) during its Black Friday sale. One `index.html`, English copy verbatim.

## Rules
- Copy verbatim, including prices with "$", capitals and the code "BIGFUN20". Do not complete truncated text.
- Colours in words: warm off-white/cream background, near-black text, dark plum-black sale bar, soft sky-blue hero, pale pink and pale lilac discount badges, black and white buttons, red sale text. Elegant display serif headings, clean sans body, small caps sans labels (generic stacks only).
- Photos and the two video tiles are labelled panels; no `<video>`, no external resources.
- No cookie banner, no marketing pop-up, no "UNLOCK AN EXTRA 20% OFF" teaser (they exist in the source but are not built).
- No measured animation was seen: carousels move only on Previous/Next clicks.

---

# Replica Specification

## §1 Identity
Tidewater Goods One, e-commerce for leakproof period underwear. English. Desktop observed.

## §2 Header (sticky) and sale bar
Logo left; menu "Shop All", "Leakproof", "Anti-Odor Undies" with "New", "Multi-Packs", "Bralettes", "Reusable Pads"; search, account and cart icons ("Cart", "TOTAL ITEMS IN CART: 0"). Dark bar: "BLACK FRIDAY", "Extra 20% off at checkout with code:", "BIGFUN20.", "FREE shipping on orders over $99", "Shop Door Crashers", "Shop Top Deals", "Shop Multi-Packs", "Shop All Sale".

## §3 Hero
Photo panel left (person in pale blue bralette and blue underwear), headline right: "Black Friday Sale", "UP TO", "70% OFF", "SITEWIDE", "Leakproof undies, bralettes & reusable pads. Extra 20% off at checkout with code BIGFUN20. No minimum purchase. Ends November 30." Buttons "SHOP LEAKPROOF UNDIES", "SHOP ALL SALE".

## §4 Homepage sections, in order
1. Repeating strip: "10,000+ 5-Star Reviews", "Pads", "Free US Shipping $99+", "60-Day Happiness Guarantee".
2. "New Arrivals" product carousel (Previous / Next).
3. "Shop by Category".
4. "Shop by Absorbency": "Light", "Moderate", "Heavy", "Adjustable".
5. "Shop by Flow": "Heavy Flow" FROM $15, "Medium Flow" FROM $25, "Light Flow" FROM $15, "Spotting" FROM $34, "Postpartum" FROM $38, sixth tile FROM $19.
6. "Best Sellers" carousel.
7. "You don't need to give anything up." — "From heavy flow to spotting, our award-winning undies have got you covered." Two video tiles, "Watch more", "Pause".
8. "Shop Black Friday Deals".
9. "The Tidewater Goods One Difference": "Leakproof, Guaranteed" — "The only FDA-registered leakproof undies in the US"; "Prebiotic Anti-Odor" — "The only anti-odor undies that use prebiotics to stop odor at the source"; third feature.
10. "Certified Safe & Sustainable" — "Our fabrics are certified free of harmful chemicals and dyes, so there are no PFAS, no silver, no zinc." Four certification badges, then press logos (neutral placeholders).
11. "What People Are Saying": "I love how they feel and how well they work. So easy to use and zero leakage." / "I absolutely love them! Tidewater Goods One briefs are the most comfortable underwear I've ever worn. No more pads!"
12. "The Tidewater Goods One Blog": "Tidewater Goods One Period 101: What's a period?", "Menopause and the Workplace: When Hormones Change, So Does Everything", "Tidewater Goods One 101: What's a heavy period?"
13. "The Tidewater Goods One Club".

## §5 Footer
"SIGN UP TO STAY IN THE KNOW", field "Email", button "Sign up". Columns "Shop", "Explore", "Support": Shop All, Leakproof Underwear, Anti-Odor Undies, Multi-Packs, Bralettes, Reusable Pads, The Tidewater Goods One Difference, Our Story, Blog, Period Calculator, FAQ, Contact, Privacy Policy, Terms of Service, Accessibility, Facebook, Instagram, Youtube, Tiktok. Bottom "© 2026 Tidewater Goods One".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | — | Reviews strip | Static between screenshots | Not observed | not recorded |
| 2 | Auto | Video carousel | Did not advance | Not observed | not recorded |
| 3 | Scroll | Marketing pop-up | Appears/closes instantly (not built) | Not observed | not recorded |
| 4 | Click | Product carousels | Previous/Next scroll | Control only | not recorded |
| 5 | Hover | "Shop All", hero button | No visible change | Not observed | not recorded |

## Responsive
Desktop observed; tiles and footer stack below 900px.

## What Does Not Exist
Cookie banner, login gate, measured animations (pop-up and teaser are not built).

## Build
One `index.html`, inline CSS and JS for carousel buttons only. `prefers-reduced-motion` turns off smooth scrolling.

## Verify
Copy and prices match; no `<video>`, no external requests.
