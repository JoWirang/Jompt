# Rivulet Ceramics North — Luxury Salon & "The One" Haircare Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet-luxury e-commerce and salon sites: cream and burgundy palettes, all-caps labels, slow reveals and a slide-in menu.

## Goal
Build a 1:1 replica of the homepage of Rivulet Ceramics North, a fictional luxury London hair salon brand with two salons and a signature product line called "The One". The homepage combines brand story, salon locations, a product carousel and a newsletter footer.

## Rules
- Homepage only, plus the slide-in menu. Linked inner pages are not part of this build (links can be `#`).
- No prices on the homepage or on listing cards (product cards show only the name and "SHOP NOW").
- Do not build the cookie banner, a loader, a marquee or a newsletter success message. No video.
- "BOOK NOW" points to an external booking portal (use `#`).
- No external images: the bottle, salon interiors and gift visuals are CSS placeholders.
- Respect `prefers-reduced-motion`: disable reveals and slide transitions.

---

# Replica Specification

## §1 Identity
- Brand: **Rivulet Ceramics North**, monogram logo "R".
- Product line: **The One** (written "TheOne" in the hero headline).
- Two salons: "Flagship Juniper Street, Westbourne" and "Harbour Hotel at Riverside".
- Positioning: uncompromising luxury haircare, sulphate-free and vegan products.

## §2 Site Map
Homepage `/`. Menu groups link to: The One SYSTEM, Tailor Your Ritual, salons, Prices & Services, vouchers, events, artists, loyalty, Our Ethos, Founders, Gallery, Contact, FAQs, Shipping and Returns (all `#` in this build).

## §3 Colour Palette
| Token | Value | Use |
|---|---|---|
| `--cream` | `#F2F0ED` | Page ground |
| `--blush` | `#EFE2DF` | Soft panels |
| `--rose` | `#E0C6C0` | Card grounds |
| `--dusty` | `#CCA19D` | Rules, secondary accents |
| `--mauve` | `#9E6F74` | Muted text on dark |
| `--wine` | `#7D3F45` | Hover states |
| `--burgundy` | `#5D0F17` | Salon band, menu panel, bottle |
| `--oxblood` | `#300000` | Deep shadows |
| `--ink` | `#1A1A1A` | Main text |

## §4 Typography
- Sans: a refined grotesque (stand-in "Inter" / "Helvetica Neue") at 400 / 500; mono labels (stand-in "IBM Plex Mono") for small caps UI; serif (stand-in "Cormorant Garamond") for "TheOne" and editorial lines.
- Section titles and buttons in uppercase with 0.08em tracking, 13–14px for UI.
- Hero headline ~clamp(48px, 7vw, 120px); the "TheOne" part in serif.
- No `<h1>`: the hero headline is a paragraph styled as display.

## §5 General Layout
- Announcement bar on top, then a three-zone header (left / centre logo / right).
- Contained sections (max-width 1000–1440px, 24–48px side padding) with generous cream gaps; one full-bleed burgundy band under the hero.
- Radius 5px on cards, 30px on pill buttons.
- Breakpoints 768 / 1024 / 1280px.

## §6 Section Order
1. Announcement bar 2. Header 3. Hero 4. Burgundy salon band 5. "WE ARE Rivulet Ceramics North" 6. Christmas gift section 7. "OUR SALONS" 8. "CURATED FOR YOU" carousel 9. "THE GIFT OF INDULGENCE" voucher card 10. Press / testimonial strip 11. Newsletter 12. Footer.

## §7 Per-Section Spec
### 7.1 Announcement bar
"COMPLIMENTARY UK DELIVERY ON ORDERS OVER £50".
### 7.2 Header
Left "MENU", "BOOK NOW"; centre monogram "R"; right "SIGN IN", "0 CART".
### 7.3 Hero
Headline "THIS IS TheOne"; link "DISCOVER The One SYSTEM"; button "SHOP NOW". Visual: a burgundy The One bottle on a cream / blush ground.
### 7.4 Salon band (burgundy, full bleed)
"Flagship Juniper Street, Westbourne" | "Harbour Hotel at Riverside".
### 7.5 WE ARE
Title "WE ARE Rivulet Ceramics North". Text: "With two salons in London and a signature product line developed from over 20 years of experience, we offer an uncompromising approach to luxury haircare—thoughtful, intentional and rooted in expertise."
### 7.6 Christmas gift
"GIVE THE GIFT OF LUXURIOUS HAIR PRODUCTS." + "SHOP NOW".
### 7.7 OUR SALONS
Two salon cards (Juniper Street, Harbour Hotel at Riverside), each with "DISCOVER" and "BOOK AN APPOINTMENT".
### 7.8 CURATED FOR YOU
Carousel with "PREV" / "NEXT", two cards visible, one-card step. Order: "The One SYSTEM — Full Bundle (15% off)", "The One SHAMPOO", "The One MASK", "The One CONDITIONER", "One for SCALPS", "One for STRENGTH", "One for SMOOTHNESS", "One for SHINE". Cards: product visual, name, "SHOP NOW".
### 7.9 THE GIFT OF INDULGENCE
Salon voucher card with that title and a "DISCOVER" link.
### 7.10 Press / testimonials
Four short quote cards signed "JILL ANDERS", "AISHA ALGANI", "OLGA IVANOV", "NINA FURLER" and a pink badge "Home & Beauty Institute — BELIEVE IN BEAUTY AWARDS 2026 WINNER".
### 7.11 Newsletter
"We believe in simplicity. One beautifully curated email each month—with product news, tips, and tailored recommendations. Nothing more. Just the good stuff." Fields "Firstname", "Lastname", "Your email address"; button "SIGN UP"; "By signing up you are agreeing to our Privacy Policy."
### 7.12 Menu panel
Burgundy panel sliding in from the left with "×". Groups: SHOP (The One SYSTEM, Tailor Your Ritual); SALONS (New | The One HEADSPA, Juniper Street, Westbourne, Harbour Hotel at Riverside, Prices & Services, Salon Vouchers, Bridal and Events, Meet our Artists, The One QUIZ · Find your artist); WE ARE ONE (Loyalty Program, Subscription Program, The One CIRCLE); ABOUT (Our Ethos, The Founders, The One GALLERY); CUSTOMER SUPPORT (Contact us, The One SYSTEM FAQ's, The Salons FAQ's, Shipping and Returns).
### 7.13 Footer
Columns "SHOP & CUSTOMERS" (The One SYSTEM, Tailor Your Ritual, Gift Card, Loyalty Program, Shipping and Returns, Terms and Conditions, Privacy Policy, Cookie Policy) and "INFO" (Our Ethos, Contact Us, The One SYSTEM FAQ's, The Salons FAQ's, Careers, The One CIRCLE). Salon blocks: "12 Juniper Street, Westbourne, London" — Mon–Wed / Fri–Sat "9am to 6pm", Thu "9am to 8pm", Sun "10am to 5pm"; "Harbour Hotel at Riverside, London" — Mon / Sun "Closed", other days as above. Closing: "© Rivulet Ceramics North 2026. All rights reserved." / "Website by Northlight Studio". Unlabelled social icons.

## §8 Components & Interactions
- Menu slides in from the left (`transform .5s cubic-bezier(.33,1,.68,1)`), closes with "×" or Esc.
- Carousel moves one card per click (`transform .5s cubic-bezier(.33,1,.68,1)`); no auto-advance.
- Sections reveal on scroll (opacity / translate .7s, delay up to .8s).
- Hover: `all .3s ease` colour / underline changes.

### §8A Interaction table
| ID | Element | Trigger | Effect | Timing |
|---|---|---|---|---|
| 1 | Carousel | NEXT / PREV | Slides one card | .5s ease-out-cubic |
| 2 | Menu | MENU / × | Panel slides from left | .5s |
| 3 | Sections | scroll | Reveal | .7s |
| 4 | Links / buttons | hover | Colour, underline | .3s |

## Responsive
At <768px the header collapses to MENU / logo / CART, sections stack, the carousel shows one card.

## What Does Not Exist
No prices on listings, no cookie banner, no loader, no video, no marquee, no popups besides the menu, no newsletter success state.

## Build
One self-contained `index.html`, inline CSS / JS, CSS-only visuals.

## Verify
- NEXT moves from Full Bundle / SHAMPOO to SHAMPOO / MASK.
- Menu opens from the left with all groups.
- Copy matches §7 exactly; no prices shown.
