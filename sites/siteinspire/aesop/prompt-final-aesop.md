# Kestrel Works 37 — Skin, Hair & Body Care E-commerce Homepage (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding the homepage of a botanical skin, hair and body care brand's US online store.

## Goal
Produce ONE self-contained `index.html` (inline CSS and JS, no external assets) reproducing the homepage below with verbatim copy and exact prices. Tab title: "Kestrel Works 37 USA | Formulations for Skin, Hair & Body".

## Rules
1. Copy text and prices verbatim ("$" only, never "USD"). Do not invent testimonials or quotes.
2. Generic font families only (a refined sans-serif for body, a serif for display).
3. Hero and feature videos become labelled CSS panels with drawn controls; no `<video>`, no `<img>`, no iframe (the live chat is a labelled panel).
4. No cookie banner (the source has none). The community overlay bottom left is part of the source; build it, closable.
5. Carousel timings were not recorded; replica values are labelled as such.

---

# Replica Specification

## §1 Identity
- Name: Kestrel Works 37 — https://kestrelworks37.example
- Type: premium skin, hair and body care e-commerce (US store).

## §2 Palette and Type
- Warm off-white and beige backgrounds, dark brown-black text, muted olive accents.
- Serif display headings, small clean sans body.

## §3 Top Banner (rotating)
- "Receive a complimentary Balm Tin Key with orders over $120 using code TINKEY at checkout."
- "Enjoy complimentary shipping with orders over $51."

## §4 Header and Hero
- Logo "Kestrel Works 37".
- H1 "Plant-based and laboratory-made ingredients" over a video carousel (labelled panel; first load showed "Unable to play media.").
- Controls: Pause video / Play video / Previous slide / Next slide.
- "This festive season" — H1 "Gifts for the gathering" — "Thoughtful gestures for those around the table—and those across the miles." — link "Explore gifts".

## §5 Festive Gift Kits
- Intro: "A trio of kits—one for the home, one for the traveller, one for the road—for every kind of gathering."
- The Kestrel Works 37 Valise — $600.00 — "For a generous and intrepid traveller" — "One size only"
- Scented Tales Anthology Volume I — $70.00 — "New addition" — "Fragrance in miniature" — "One size only"
- Faithful Companions — $105.00 — "A duet of daily skin care essentials" — "One size only"
- Each card: "Add to cart". Some cards briefly show "Loading..." instead of name and price while scrolling.

## §6 Discover by Category
- "Skin Care", "Hand & Body", "Fragrance", "Home", "Hair".

## §7 Consultation
- H2 "An end to aimless searching" — an invitation to answer a few questions to find a formulation.

## §8 Curated Sets
- Intro: "Complementary formulations, designed to work in concert—offering ease and efficacy in equal measure."
- Washroom Graces — $98.00 — "For hands and body" — "One size only"
- Unexpected Air & Rose Leaf — $281.00 — "A fragrant pairing for home and body"
- Rose Leaf Trio — $156.00 — "For hands and body"

## §9 Values, Store, Reading, Quote
- H2 "A time to embrace" — "Certified Benefit Company" — "Cruelty-free certified".
- H2 "A neighbourly presence" — video feature "Kestrel Works 37 Upper West Side" (labelled panel).
- H2 "Recommended reading" — "Introducing the scented tales", "The story of Rose Leaf Body Care", "Sensory Literature".
- Literary quote (not a testimonial): "‘Your best and wisest refuge from all troubles is in your science.’" — A. L. Everhart.

## §10 Footer
- "Orders and support": Contact us, FAQs, Shipping, Returns, Track your order. "About".
- "Sustainability": "All Kestrel Works 37 products are vegan, and we do not test our formulations or ingredients on animals. We are " + "Learn more".
- "Subscribe to Kestrel Works 37 communications": Email address, Phone number.
- Social: Photogram, LinkLine, Pinboard, Facenook.
- "© 2026 Kestrel Works 37 | This site is intended for US consumers. Cookies and related technology are used for advertising. To learn more or opt-out, visit Ad Preferences and our Privacy Policy" — Online Preferences, Privacy policy, Your Privacy Choices, Notice At Collection.
- No contact details in the footer.

## §11 Overlays
- Bottom left: "An invitation to the Kestrel Works 37 community" (rest not recorded).
- Bottom right: "Live chat" panel.

## §8A Motion Table
| No. | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero carousel auto-rotate | not recorded (replica 6 s) | not recorded | Verified |
| 2 | Top banner auto-rotate | not recorded (replica 4 s) | not recorded | Verified |
| 3 | Product carousels scroll | not recorded | not recorded | Verified |
| 4 | "Loading..." on carousel cards | — | — | Verified |
| 5 | Community overlay present | — | — | Verified |

## Responsive
Desktop observed. Cards scroll horizontally on narrow screens; footer columns stack.

## What Does Not Exist
- No cookie banner, no testimonials, no footer contact details.
- 404 sub-pages are out of scope for this build.

## Build
Single `index.html`; rotating banner and hero with pause/prev/next; horizontally scrolling product rows; closable overlay; prefers-reduced-motion stops auto-rotation.

## Verify
Prices exact; no "USD"; no `<video>`/`<img>`/iframe; no external URLs.
