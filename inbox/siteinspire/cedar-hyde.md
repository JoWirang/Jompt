---
title: Alder & Loom Mercantile
sourceUrl: https://cedarandhyde.com/
siteType: E-commerce
author: tole
tags: mercantile, womenswear, home-goods, editorial-commerce, product-rails
---

# Alder & Loom Mercantile — a modern-day mercantile for the body and the home

## Role

You are a front-end developer rebuilding, from this specification alone, the homepage of a small, curated mercantile that sells two things side by side: thoughtfully made women's clothing and one-of-a-kind objects for the home. The shop is fictional — "Alder & Loom Mercantile" — and every brand, maker, product, price and line of copy in this document is invented for the rebuild. Nothing here should be copied from, or point at, any real store. The page you produce is a single, self-contained homepage: an announcement bar, a quiet header with deep mega-menus, one full-bleed photographic hero, a sequence of tabbed product rails alternating with image-plus-products editorial blocks, a loyalty promo band, and a generous footer. It is a storefront, not a landing page for an app: the dominant unit is the product card, and the dominant gesture is browsing.

## Goal

Recreate the feeling of walking into a calm, well-edited general store rendered as a website. The palette is warm brown ink on a pale grey ground; the type pairs a bookish serif for headings with a plain, widely tracked sans for everything functional; corners are square everywhere; photography does the persuading while the interface stays almost invisible. A visitor should be able to (1) read the current seasonal message in the announcement bar, (2) open any of the four top-level departments and see a structured mega-menu of sub-categories and featured makers, (3) take in the hero's seasonal story and click through, (4) scroll through several product rails — jewellery, ceramics, clothing, candles, hats and gloves — each card showing a photograph, a name, a maker and a price, with a quick "Add to cart" affordance, (5) understand the loyalty programme from one promo band, and (6) reach company, help and social links in the footer. Motion is gentle and photographic: images settle from a slight zoom as they enter, hero text fades up, product photographs cross-fade on hover, and drawers (cart, search, mobile menu) slide rather than pop.

## Rules

- Fictionalise everything. The shop name, maker names, product names, prices and copy given below are the content to use; do not substitute real brands or real product photography. Every image is a labelled placeholder box (see §2) with a short caption describing what the photograph would show.
- One page only. Navigation links, product cards and footer links are present and hoverable, but they do not need to lead anywhere real; use fragment links (`#`) or `.example` addresses. Any email address shown must use a `.example` domain, e.g. `hello@alderandloom.example`.
- Square corners. The measured corner radius of the reference design is 0px for cards, buttons, inputs and selects; keep it that way. The only round things are small circular badges, swatches and icon buttons.
- No cookie or consent banner of any kind, ever. No pop-up newsletter modal on load. No chat widget.
- Colour discipline: use only the seven measured hex values in §1 for interface colour. Photographic placeholders may use soft neutral tints described in words, but interface chrome must not introduce new hues.
- Type discipline: describe fonts by character, not by proprietary name. Headings are a transitional book serif; body, navigation and buttons are a neutral grotesque sans. Do not load a novelty display face.
- Motion discipline: implement only the motion in the §8A table, at the durations and easings given. Anything marked "not recorded" must not be invented — leave it static or use the nearest listed transition.
- Accessibility: visible focus states, real `<button>` elements for menu/cart/search toggles, `aria-expanded` on anything that opens a panel, alt-text equivalents on placeholder boxes via `role="img"` and `aria-label`, and a "Skip to content" link as the first focusable element.
- The cart starts empty and stays a front-end fiction: adding an item may update the cart count and open the drawer with that item listed, but there is no checkout, no payment form and no account system behind the account icon.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven values maximum)

The interface is essentially monochrome warm brown on pale grey, with cream used for badges and quick-add surfaces:

- Page ground: `#f2f2f2` — a very pale neutral grey; the whole page sits on it, including product-card image wells.
- Ink / primary brown: `#52301c` — body text, headings, links, borders, primary button fill, header links. This single brown does almost all the work.
- Deep brown-black: `#1b0f07` — hover state for accent elements and the darkest text; use sparingly, e.g. primary button hover darkening toward it.
- White: `#ffffff` — text on brown buttons, badge grounds in some schemes, menu panel ground.
- Cream: `#ece4da` — "New" badge ground, quick-add button ground, preorder badge ground.
- Mid tan-brown: `#8c603a` — secondary button fill.
- Muted taupe: `#826a5c` — light/secondary text: maker names under product titles, submenu secondary labels, sold-out notes.

Derived tints (the reference uses alpha versions of the ink brown for hairlines, hover washes and overlays) should be produced by applying opacity to `#52301c` rather than by introducing new hex values: roughly 5% for faint washes, 35% for disabled text, 50–70% for link hover and secondary borders, and a 40% black underlay behind open drawers. Sale, sold-out and badge chips sit on a near-white warm ground described in words (a warm off-white, lighter than the cream) with ink-brown text — do not add an eighth hex for them; the cream `#ece4da` is an acceptable substitute. Error and success states, if you need them for form validation in the footer newsletter field, should be described and styled in words (a muted brick red; a muted leaf green) rather than measured values, because they never appear on the homepage at rest.

### Type

Two voices only:

- Headings: a transitional book serif — old-style proportions, bracketed serifs, moderate stroke contrast, the kind of face used for novel text — set at weight 400, never bold, with generous letter-spacing of about 0.1em. Heading sizes form a quiet scale: extra-large 32px desktop / 30px mobile (hero and section titles at their largest), large 26px, medium 24px desktop / 22px mobile, small 16px, extra-small 14px desktop / 12px mobile, and a "mini" 10px used for eyebrow labels. Headings are sentence case or title case, not uppercase.
- Body, navigation, buttons, subheadings: a neutral grotesque sans (humanist-neutral, Helvetica-like in character: closed apertures, even stroke, no personality) at weight 400, bold 700 only for emphasis. Base size 15px; navigation 15px with 0.1em letter-spacing; subheadings 15px desktop / 14px mobile, uppercase, 0.1em letter-spacing. Body letter-spacing is unusually open, about 0.075em — this airy tracking is a signature of the design and should be kept even though it slightly loosens paragraphs.
- Buttons: sans, 14px, uppercase, 0.075em letter-spacing, weight 400. Button padding steps: large 16px, medium 12px, small 7px (vertical rhythm values from the measured settings).
- Product titles: sans at body size, weight 400, ink brown, transitioning colour on hover. Maker names beneath them are smaller, muted taupe (`#826a5c`). Prices are plain sans, e.g. "$ 240.00" with a space after the currency sign — keep that spacing quirk.
- Eyebrow/tab labels ("New Arrivals", "Jewellery", "Clothing" above rails) use the uppercase subheading style. The two featured mega-menu panels use large uppercase serif-free headings ("ON THE BODY", "IN THE HOME") — treat these as subheadings scaled up, tracked wide.

### Layout constants

- Outer page padding: 32px desktop, 22px at medium widths, 16px small. Gutters match the outer padding at each step (32 / 22 / 16px).
- Content column max-width about 1100px for text blocks; product rails and the hero run wider, effectively full-bleed within the outer padding.
- Product grid columns: 4 on desktop, 3 then 2 as width narrows, 2 on small screens for rails that keep a grid; some editorial product blocks use 4 / 2 / 2. Cards never drop to a single column except in the mobile menu and footer stacking.
- Header height about 87px desktop, 74px medium, and taller (about 111px) on mobile where the logo and icons stack into two rows. Announcement bar minimum height 36px.
- Breakpoints (measured): 479px and below (small phones), 480px up, 749px and below (mobile layout), 750px up (tablet/desktop layout), 750–989px (medium), 990px up (full desktop), 1400px up (widescreen). Hover styles are gated behind a hover-capable pointer query; touch devices get the non-hover state.

## §2 Imagery and placeholder convention

There is no video anywhere on the page. Photography is the entire visual argument: one large hero photograph, editorial photographs beside product groups, and a square-ish photograph on every product card (the reference homepage carries well over a hundred images). In the rebuild, every photograph becomes a labelled placeholder box: a flat, soft neutral ground (warm greys, pale clay, washed linen tones — described in words, not new interface hexes), a thin ink-brown hairline border at low opacity, and a centred caption in small uppercase sans, e.g. "PHOTO — model in undyed wool coat against a plaster wall, soft window light". Aspect ratios: hero roughly 16:7 on desktop (half-viewport height on mobile), product cards approximately 4:5 portrait, editorial side images 3:4 portrait, mega-menu featured panels 4:5. Placeholder captions must describe plausible, specific photographs (garment, material, light, setting) rather than saying "image here", because the captions carry the art direction. Product-card placeholders should be distinguishable at a glance: vary the described subject and the neutral tint per card so rails do not read as identical grey boxes.

## §3 Announcement bar

A slim bar above the header, minimum 36px tall, ink-brown ground with white text (or the inverse scheme — the reference rotates colour schemes per section; pick brown ground, white text for legibility and keep it consistent). One centred message at a time, small sans, e.g. "Last minute can still be thoughtful — gift cards, in store and online." The bar is built as a ticker/slider: if the message is wider than the viewport it scrolls horizontally in a seamless loop (see §8A); on wide screens it sits still and centred. Only one message is required; optionally rotate two messages with a cross-fade. The bar is not dismissible and contains no buttons. It sits above the sticky header and scrolls away (or stays — either is acceptable; the reference keeps the header sticky and lets the bar pass).

## §4 Header and mega-menus

The header is pale grey (`#f2f2f2`) or transparent over the hero, ink-brown text, and contains three zones: left, the wordmark "ALDER & LOOM" in tracked serif capitals with "MERCANTILE" as a smaller tracked sans beneath or beside it; centre (desktop), the four department links — Women, Home, Designers, New Arrivals; right, icon buttons for Search, Account and Cart, the cart showing a count badge starting at 0. On mobile the layout becomes: menu (hamburger) button and search on the left, wordmark centred, account and cart on the right, with the department links moving into the slide-in menu.

Each department link opens a full-width mega-menu panel on hover (desktop) or tap. Panels are white or pale grey, hairline top border, and structured in columns of link groups with small uppercase group headings:

- Women: groups "Featured" (New Arrivals, Cozy Classics, End of Season Sale), "Clothing" (Sweaters & Knits, Tops & Shirts, Jackets & Coats, Pants & Shorts, Denim, Dresses, Skirts, T-Shirts, Lounge, Sale), "Accessories" (Shoes, Bags, Hats & Gloves, Sunglasses, Scarves, Wallets, Belts, Socks, Fragrances, Keychains, Sale), "Jewellery" (Earrings, Necklaces, Rings, Bracelets). A featured photographic panel at one side headed "ON THE BODY" with a "SEE DESIGNERS >" link.
- Home: groups "Featured" (New & Back in Stock, Cozy at Home, Gift Card), "Living" (Art, Pillows, Throw Blankets, Candles, Planters, Rugs, Baskets, Mirrors & Stools, Lighting, Objects, Incense), "Kitchen" (Dinnerware, Serveware, Glassware, Table Linens, Coffee & Tea, Vases & Containers, Bar Accessories, Kitchen Textiles, Utensils), "Bed & Bath" (Bedding, Pillows, Bath Towels, Bath Accessories, Cleaning, Hand & Body, Skin Care, Hooks & Racks). Featured panel headed "IN THE HOME" with "SEE DESIGNERS >".
- Designers: two columns — "Clothing Designers" (Shop All, then invented maker names: Maren Ilves, Studio Brume, Halden & Fenn, Ottoline March, Petra Lindqvist, June Calloway, Aiko Tanabe, R. Castellane, Wren Atelier, Tomas Hale) and "Home Artists & Designers" (Shop All, then: Kiln & Co., Sora Ceramics, Bea Hartnell, Foxglove Studio, M. Okafor, Hartfield Linen, Maison Verre, Clayfield Pottery, Jonah Reyes, Fern & Fable).
- New Arrivals: a simpler panel or direct link to the first product rail; a short list (This Week, Jewellery, Clothing, For the Home) is sufficient.

Mega-menu behaviour: panels fade/slide in gently (opacity and visibility over about 300ms, see §8A), links shift to 70% ink on hover, and the panel closes when the pointer leaves both link and panel. Keyboard: department links are buttons or links with `aria-expanded`; Escape closes the panel and returns focus.

Search opens a popdown panel under the header with a large input ("Search"), a Clear action, and a "Popular searches" list of three invented terms (e.g. "hand-knit cardigan", "beeswax taper candle", "stoneware ramen bowl"). Submitting does nothing beyond closing or showing a polite "Search is decorative in this rebuild" note — do not build a results page.

The cart icon opens a right-hand drawer (see §7). The account icon is decorative.

## §5 Hero

One full-bleed photographic hero, no carousel controls, no autoplay rotation. Placeholder caption: "PHOTO — still life of folded undyed knitwear, a stoneware vase and dried grasses on a worn oak table, late-afternoon light from the left". The image well is about half the viewport tall on mobile and a wide cinematic crop on desktop; the photograph inside parallaxes very slightly against scroll (a slow drift, speed factor −2 in the reference's parallax library terms — implement as a gentle translate of the inner image, a few percent of its height over the hero's scroll range; exact pixel travel is not recorded). Content is anchored bottom-left (a centred variant is also present in the reference's settings; bottom-left is the one to build): an eyebrow or small serif line "Modern Artifacts", a serif headline "The Annual Gift Guide Is Here" at the extra-large heading size, and a single square-cornered button "Shop Now" — ink-brown fill, white uppercase text, or white fill with ink text if the placeholder is dark; choose for contrast and state the choice in a comment. Hero text and button fade up on load (opacity from near-zero and a 15px rise, 1000ms, fill both; staggered with delays of 0 / 150 / 300 / 450ms by order). The hero image itself settles from a 1.06 scale with a slow ease (opacity 650ms, transform 2000ms, both cubic-bezier(0.215, 0.61, 0.355, 1)) if the fade-in-zoom treatment is used — this is measured in the stylesheet; apply it to the placeholder's inner layer. No headline animation beyond the fade-up; no text splitting, no marquee in the hero.

## §6 Product rails and editorial product blocks

The body of the page is a repeating rhythm of two section types, alternating down the page. Build at least the five rails/blocks below, in this order, so the page has the reference's length and cadence.

### §6.1 Tabbed collection rail (type A)

Header row: left, a small uppercase eyebrow ("New Arrivals") above or beside a serif section title naming the category ("Jewellery"); right, tab labels if the rail has multiple collections (the reference rails are tabbed collections — switching tabs swaps the product set with a fade). Below, a horizontal rail or grid of product cards: 4 visible on desktop, scrolling/swiping horizontally or wrapping to a grid; on mobile, 2 columns or a swipeable rail with the next card peeking. Prev/next arrow buttons (small, square or circular outline) at the rail ends on desktop.

Product card anatomy, top to bottom: image well (4:5 placeholder, pale grey ground) with an optional "New" chip (cream `#ece4da` ground, ink text, 10px uppercase) at top-left; on hover (hover-capable devices only) a second photograph cross-fades in over the first (opacity 300ms ease) and a quick-add bar slides/fades up at the bottom of the image well — cream ground, ink uppercase text "Add to cart"; below the image, product title (sans, ink), maker name (smaller, taupe `#826a5c`), price ("$ 240.00"). Card text is left-aligned. The whole card is a link; the quick-add is a separate button that must not trigger navigation. Clicking quick-add increments the cart count and may open the cart drawer.

Rail 1 — New Arrivals / Jewellery (12 cards, maker "Faye Ando" for all, invented): Petite Cassi Stud Earrings $580.00; Nokka Ear Cuff $580.00; Moni Ring $815.00; Small Sinetti Ring $180.00; Large Sinetti Ring $240.00; Savi Ring $585.00; Taita Ear Cuff $205.00; Small Lukko Hoops $235.00; Small Nuppi Hoops $275.00; Medium Taita Hoops $455.00; Folio II Earrings $665.00; Jomma Cuff $800.00. Placeholder captions: each a close studio shot of the named piece on undyed linen.

### §6.2 Image-plus-products editorial block (type B)

A two-part block: one large editorial photograph (3:4 placeholder) occupying roughly a third to a half of the width, with a small caption or maker name beneath it, and a 2×2 (desktop) grid of product cards beside it. The block header repeats the eyebrow + serif title pattern ("New Arrivals" / maker or category name). On mobile the photograph stacks above the cards, cards in 2 columns.

Block 1 — Ceramics: editorial photo "PHOTO — potter's hands trimming a stoneware bowl on the wheel, clay-dusted apron". Cards (maker "Kata Lindholm"): Tall Ramen Bowl in Taupe $80.00; Fruit Colander in Taupe $108.00; plus two invented companions in the same voice: Low Serving Platter in Oat $96.00; Faceted Tea Cup in Ash $54.00.

Rail 2 — New Arrivals / Clothing (12 cards, "New" chip on each): Icing Jacket — Henrik Voss $740.00; Care Plissé Dress — Henrik Voss $596.00; Carry a Plissé Top — Henrik Voss $314.00; Treatment Blouse — Henrik Voss $350.00; Repair Shirt — Henrik Voss $347.00; Fluid Corset Top — Henrik Voss $532.00; The Essential Shirt in Farrah Indigo — June Calloway $495.00; The Baggy Jean in Farrah Indigo — June Calloway $495.00; The Cargo Draped Trouser in Duffel — June Calloway $595.00; The Backwards Shirt in Navy Prep Stripe — June Calloway $495.00; Closed-Back Top in Hurricane — Maren Studio $198.00; Sharp Skirt in Hurricane — Maren Studio $310.00. Placeholder captions: garment on a model against a plaster wall, or flat-lay on linen — vary them.

Block 2 — Candles: editorial photo "PHOTO — hand-dipped taper candles hanging in rows to cool, workshop window behind". Cards (maker "Hollowbrook Home"): Spiral Tapers $26.00; Everyday Taper Candles $18.00; plus Beeswax Pillar, Small $34.00; Juniperwood Votive $22.00.

Rail 3 — New Arrivals / Hats & Gloves (12 cards): Fingerless Mittens — Alder Hat Co. $150.00; Bell Hat in Charcoal Brown — Alder Hat Co. $158.00; Pleats Knit Cap — Alder Hat Co. $173.00; Knit Cap — Alder Hat Co. $198.00; Rib Hat in Marine — Woolhide Studio $115.00; Rabbit-Lined Gloves in London Tan — Atelier Fabron $375.00; Rabbit-Lined Gloves in Vino — Atelier Fabron $375.00; Cashmere-Lined Gloves in Sea Pink — Atelier Fabron $325.00; Cashmere-Lined Gloves in Vino — Atelier Fabron $325.00; Fine Knit Plain Hat in Cosmos — Gordie Knitwear $175.00; Fine Knit Plain Hat in Charcoal — Gordie Knitwear $175.00; Fine Knit Stripe Hat in Lugano — Gordie Knitwear $190.00.

Card entrance: as each rail scrolls into view, card images settle from scale(1.05) and near-zero opacity to rest over 800ms with cubic-bezier(0.25, 0.46, 0.45, 0.94), staggered by column with delays of 0 / 100 / 200 / 300ms. Section titles fade in over 1000ms. These are scroll-triggered once, not repeated on scroll-up.

## §7 Loyalty band, cart drawer, mobile menu

### Loyalty promo band

A full-width band, cream or pale-grey ground, centred text: eyebrow/serif heading "LOYALTY REWARDS" (uppercase, tracked), one sentence — "Earn points for every purchase and receive store credit, plus extra VIP perks." — and an underlined text link "LEARN MORE" with the animated underline described in §8A. Generous vertical padding (about 64–96px). No image, no form.

### Cart drawer

Right-hand slide-in drawer, white ground, about 400px wide on desktop, full-width on small phones, over a 40% black underlay. Header: "Cart" with count, close button. Empty state: "Your Cart is Empty" centred, with a short line inviting browsing. When items have been quick-added, list them (thumbnail placeholder, title, maker, price, quantity stepper, remove). Below the list, the reference shows, in order: a loyalty line ("Earn Points for Every Purchase! Join Loyalty Rewards"), a gift option ("Is this a gift? Leave a note about your order — Add gift wrap ($5.00)", checkbox), order notes toggle, a shipping-protection toggle ("Add Shipping Protection — Protect Your Package"), subtotal row, a full-width ink-brown "Check Out" button, and the microcopy "Shipping, taxes, and discount codes are calculated at checkout". Reproduce this stack as front-end fiction: toggles may toggle, checkout does nothing (or shows a polite note). Drawer items fade/slide in staggered when the drawer opens (drawer-items fade, see §8A).

### Mobile menu

Left-hand slide-in panel, pale grey/white, listing Women, Home, Designers, New Arrivals as expandable accordions ("Show menu" / "Exit menu" affordances in the reference; use chevrons with aria labels), each expanding to the same groups as the desktop mega-menus, plus Account, Search, and social links (Instagram, Facebook, Pinterest, YouTube as text links) at the foot. Accordion expansion animates max-height/visibility over about 300ms.

## §8 Footer

Footer on the page ground or a slightly deeper scheme, top hairline border. Structure: a brand block — serif heading "A Modern Day Mercantile" and the paragraph "A modern-day mercantile that specialises in the art of fine living. From thoughtfully made women's apparel to one-of-a-kind home decor, we curate timeless pieces that bring beauty, craftsmanship and character into every corner of your life." — followed by social text links (Instagram, Facebook, Pinterest, YouTube). Then link columns: "Company" (Visit Us, About Us, Journal), "Help" (Customer Service, Loyalty Rewards, Returns Policy, Shipping, Gift Cards, Terms & Conditions, Your Privacy Choices). A newsletter block may be included (email input + square button, `.example` placeholder text) with a 440px max width. Footer links use the animated underline (width 0 → 100%, 300ms, cubic-bezier(0.39, 0.575, 0.565, 1)) and colour transition 250ms. On mobile, columns stack and may become accordions. Bottom row: copyright line with the fictional shop name and year, payment-method text labels (no real logos), and "Previous / Next / Close" are not footer content — ignore any such artefacts. No "powered by" platform credit.

## §8A Motion Table

Trust order used to build this table: rendered capture first, then measured stylesheet values, then script literals. Durations are milliseconds. "Not recorded" means the behaviour exists (or may exist) but no trustworthy timing was measured — do not invent one.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Hero title, subtitle, button | Fade up: opacity 0.001→1, translateY(15px)→0, fill both, delays 0/150/300/450 by order | 1000 | linear (effect level; keyframe shape carries the feel) | rendered capture + measured CSS |
| Page load | Hero image (fade-in-zoom treatment) | Opacity 0→1; scale 1.06→1 | 650 / 2000 | cubic-bezier(0.215, 0.61, 0.355, 1) | measured CSS |
| Scroll | Hero image | Parallax drift against scroll, speed factor −2 | continuous | linear (scroll-linked) | script literal |
| Scroll into view | Product card images | Opacity 0.001→1, scale(1.05)→1, stagger delays 0/100/200/300 by column | 800 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | rendered capture |
| Scroll into view | Section titles / promo text | Opacity 0.001→1 | 1000 | ease | measured CSS |
| Always (if overflowing) | Announcement ticker text | Seamless horizontal loop, translateX(-100%) cycle, pauses on hover; on a 390px-wide viewport the measured cycle was 9230ms | computed from text width (speed factor 1.63, 100px spacing unit) | linear | rendered capture + script literal |
| Hover | Product card second image | Cross-fade over first image | 300 | ease | measured CSS |
| Hover | Product card background layer | Opacity fade | 250 | ease-in-out | measured CSS |
| Hover | Quick-add bar | Opacity/visibility reveal | 250 | ease-in-out | measured CSS |
| Hover | Product title | Colour shift | 300 | ease (default) | measured CSS |
| Hover | Text links (underline) | Background-position slide of two-tone underline | 300 | cubic-bezier(0.39, 0.575, 0.565, 1) | measured CSS |
| Hover | Footer quick links | Underline width 0→100% | 300 | cubic-bezier(0.39, 0.575, 0.565, 1) | measured CSS |
| Hover | Footer links | Colour/background shift | 250 | ease | measured CSS |
| Hover | Nav / header links | Colour to 70% ink | 300 | ease | measured CSS |
| Hover | Buttons | Background-position / colour shift | 300 | cubic-bezier(0.39, 0.575, 0.565, 1) / ease | measured CSS |
| Click | Cart drawer open/close | Slide in from right with fade | 300–500 | ease | measured CSS keyframes |
| Click | Mobile menu open/close | Slide in from left | 300–500 | ease | measured CSS keyframes |
| Click | Search popdown | Opacity/visibility fade | 300 | ease | measured CSS |
| Click | Mega-menu panel | Opacity/visibility fade | 300 | ease | measured CSS |
| Click | Accordion (mobile menu, footer) | Max-height + visibility | 300 | ease | measured CSS |
| Open | Cart drawer items | Staggered fade/slide-in | 500 | ease | measured CSS keyframes |
| Click | Quick-add confirmation / dialog | Translate-up fade | 500 | ease | measured CSS keyframes |
| Tab switch | Rail product set | Cross-fade of card sets | not recorded | not recorded | — |
| Rail arrows | Product rail scroll | Smooth scroll of rail | 800 (script scroll duration literal) | not recorded | script literal |
| Load | Lazy images | Fade in on load (opacity) | 500 | ease-in | rendered capture |
| Scroll | Back-to-top button | Fades/slides in once past the first screenful | 200 | ease-in-out | rendered capture |

General transition vocabulary of the stylesheet, for anything not itemised: colour 300ms ease; transform 400ms cubic-bezier(0.4, 0, 0.22, 1); opacity 500ms ease; opacity 333ms cubic-bezier(0.4, 0, 0.22, 1); transform 500ms cubic-bezier(0.33, 0, 0, 1); small UI fades 200ms ease-in-out; underline/background-position 300ms cubic-bezier(0.39, 0.575, 0.565, 1); link colour 250ms cubic-bezier(0.215, 0.61, 0.355, 1). Keyframe shapes: fadeIn/fadeOut (opacity), fadeInUp (15px rise + fade, 300ms ease-in when used for small elements), heroFadeIn/heroFadeOut (15px rise/fall + fade), slideInRight/slideOutRight and slideInLeft/slideOutLeft (drawer slides with visibility toggling), ticker-ltr/ticker-rtl (translateX loop), image-fade-in/out (opacity, 300ms ease), translateUp/translateDown (dialog, 500ms ease). A subtle pulse (opacity to 0.5 at 25%, scale to 1.65 fading out) exists for attention dots; use only if a cart-count pulse is wanted, duration not recorded for that use. Loading spinners, if any, are indeterminate bars (2100ms, cubic-bezier(0.65, 0.815, 0.735, 0.395)) — avoid needing one.

## Responsive

- ≥990px: full desktop. Four-column product grids, mega-menus on hover, header in one row (wordmark left, departments centre, icons right), editorial blocks side-by-side, footer columns in a row, outer padding 32px.
- 750–989px: medium. Product grids drop to 3 then 2 columns depending on section, outer padding 22px, header height about 74px, footer blocks wrap two per row, mega-menus still available but narrower; editorial image and cards may stay side-by-side at reduced widths.
- ≤749px: mobile layout. Header stacks (about 111px tall): hamburger + search left, wordmark centre, account + cart right; department links move into the left slide-in menu with accordions. Hero image well about half the viewport height, content bottom-left, headline at 30px. Product rails become 2-column grids or swipeable rails with a peeking next card; quick-add is always visible or appears on tap (no hover). Editorial blocks stack photo above cards. Loyalty band text centres with narrower padding. Footer columns stack, optionally as accordions; newsletter field full width. Outer padding 16px.
- ≤479px: small phones. Announcement text likely overflows and therefore tickers; product cards remain 2-up but tighter (16px gutters), prices and maker names may wrap to two lines; cart drawer full-width.
- Hover-gated styles must be wrapped so touch devices never get stuck hover states; the second product image and quick-add reveal are hover-only enhancements, never the sole way to reach "Add to cart" on touch (show a persistent small add button on touch).
- Type scale shifts are small and specific: extra-large heading 32→30px, medium 24→22px, extra-small 14→12px, subheading 15→14px between desktop and mobile; body stays 15px.

## What does not exist

- No cookie/consent banner, no privacy pop-up, no age gate, no entry splash.
- No newsletter modal on load, no exit-intent pop-up, no chat widget, no loyalty points widget floating over the page.
- No video, no autoplay carousel in the hero, no rotating hero slides, no marquee anywhere except the announcement ticker when it overflows.
- No prices with strikethrough/sale treatment on the homepage rails as specified (sale exists in navigation only), no star ratings, no review counts, no "only X left" urgency copy.
- No product filtering, sorting or faceted search on the homepage; no wishlist hearts on cards.
- No real checkout, payment fields, account login form, or order tracking; search has no results page.
- No dark mode, no theme toggle, no language/currency selector in the header as specified.
- No blog/journal cards on the homepage (the Journal is a footer link only), no Instagram feed grid, no map or store-hours block on the homepage.
- No rounded cards, pill buttons or drop-shadow-heavy elevation; separation is by hairlines, whitespace and ground shifts only.

## Build

Build a single static page (semantic HTML, one stylesheet, a small script) with no framework requirement. Structure: skip link; announcement bar; header with nav, mega-menu panels, search popdown; mobile menu drawer; cart drawer with underlay; main containing hero, rail 1 (jewellery), editorial block 1 (ceramics), rail 2 (clothing), editorial block 2 (candles), rail 3 (hats & gloves), loyalty band; footer. Define the seven palette values and the type scale as CSS custom properties and reference them everywhere; set the global radius token to 0. Implement scroll-triggered entrances with an IntersectionObserver adding a class once per element (image settle 800ms cubic-bezier(0.25, 0.46, 0.45, 0.94) with column stagger; titles fade 1000ms), hero fade-up on load with order stagger, parallax as a scroll-linked transform on the hero image inner layer (requestAnimationFrame, translate a few percent, respect `prefers-reduced-motion` by disabling parallax, ticker and entrances), ticker by cloning the announcement text until it overflows and animating translateX linearly with duration derived from width (speed factor 1.63 per 100px unit), pausing on hover. Mega-menus: open on hover intent and on focus/click, close on leave/Escape, `aria-expanded` maintained. Drawers: slide with transform + visibility, trap focus loosely, close on underlay click and Escape, lock body scroll while open. Quick-add: increment count, add/merge the item in the drawer list, optionally open the drawer; keep all state in memory. Placeholder boxes: a reusable component with aspect-ratio, neutral ground, hairline border, centred uppercase caption, `role="img"` and an `aria-label` matching the caption. Every link that would leave the page uses `#` or a `.example` address. No external fonts by proprietary name — use system serif/sans stacks chosen by character (a book-serif stack for headings, a neutral grotesque stack for body) or a freely licensed equivalent described the same way.

## Verify

- Palette audit: search the stylesheet — interface colours are only the seven hex values in §1 (plus alpha derivatives of the ink brown and black/white). No eighth interface hue.
- Type audit: headings serif 400 with ~0.1em tracking at the listed sizes; body/nav/buttons sans, buttons uppercase 14px; prices render as "$ 240.00" with the space.
- Geometry: radius 0 on cards/buttons/inputs; outer padding 32/22/16px at the three width steps; product grids 4 → 3/2 → 2 columns; header heights near 87/74/111px; announcement bar at least 36px.
- Content: announcement message present; four departments with the specified mega-menu groups; hero headline, subline and single button; five product sections in order with the specified invented products, makers and prices; "New" chips on the clothing rail; loyalty band copy; footer brand paragraph, Company and Help columns, social text links.
- Motion spot-checks with a stopwatch/DevTools: hero text fade-up ≈1000ms with 15px rise; card images settle ≈800ms from scale(1.05) with 0/100/200/300ms column stagger; hover cross-fade ≈300ms; underline slide ≈300ms; drawers slide ≈300–500ms; ticker loops linearly and pauses on hover; nothing animates that is marked "not recorded" beyond a plain fade.
- Responsive checks at 1440×900, 834×1112 (medium) and 390×844 (mobile): no horizontal scroll, mobile menu and cart drawer fully usable, quick-add reachable without hover on touch, hero text legible over its placeholder.
- Accessibility: keyboard-only pass (skip link, menus, drawers, quick-add), visible focus, `aria-expanded` states correct, placeholder boxes announced with their captions, reduced-motion setting stills parallax/ticker/entrances.
- Absence checks: no consent banner, no modal on load, no chat widget, no video, no real brand names, no non-`.example` email or external link, no platform credit in the footer.
