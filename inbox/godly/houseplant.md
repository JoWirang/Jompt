---
title: Fern & Ritual — Ceramics, Furniture and Home Goods
sourceUrl: https://www.houseplant.com
siteType: E-commerce
author: tole
tags: e-commerce, home goods, ceramics, furniture, editorial
---

# Fern & Ritual — Ceramics, Furniture and Home Goods

## Role

You are a front-end builder recreating a single fictional e-commerce homepage. Build one self-contained page with semantic HTML, one embedded stylesheet, and a small amount of vanilla JavaScript for the hero slider, the collection rail, the collaboration slider, the press-quote switcher, the mega menu, the mobile drawer, and the search and cart overlays. Every name, person, product, place, price, rating, and sentence below is invented for this build. Use labelled placeholder boxes for all photography and video; do not hotlink, embed, or imitate any real photograph, logo, or artwork.

## Goal

Produce a warm, cream-and-dark-brown storefront homepage for a fictional home-goods label that sells sculptural ceramics, small furniture, scent objects, textiles, planters for a potted plant or two, and tableware. The page should feel like a design object in itself: oversized tight-tracked headlines, pill buttons with a small arrow, rounded image cards, star rows, colour swatches, and generous breathing room between sections. A visitor should be able to scan the hero, slide through collections, read a short manifesto, browse eight best-selling products, meet a scent range, see three collaborations, read press praise, and reach a newsletter footer without ever leaving the page.

## Rules

- Fictionalise everything: the brand is "Fern & Ritual", its founders are invented people, and every product, collaboration partner, publication, price, and review count is invented. Never use a real brand, person, or publication name.
- Refer to indoor greenery only with ordinary synonyms such as "indoor plant" or "potted plant"; do not coin a brand-like compound for it.
- Use only the measured colours listed in §1, at most seven distinct hex values in the whole build. Where a colour was not measured, describe it in words (for example "soft clay" or "pale sage") and approximate it from the palette rather than inventing a new hex.
- Describe type by character only: a clean grotesque sans for headings and body, a high-contrast serif italic for occasional editorial accents, and a wide extended sans for small campaign labels. Do not name proprietary typefaces.
- Motion must follow §8A exactly. Rows marked "not recorded" must be built without a guessed duration: either leave them static or use an instant state change, and say so in a code comment.
- All media are labelled placeholder boxes with a short caption inside, for example "[Placeholder: standing ceramic vessel beside a sofa]". No external images, no stock URLs, no data-URI photography.
- Every link and email address uses a `.example` domain, for example `https://fern-ritual.example/shop` and `hello@fern-ritual.example`. Never use a real domain.
- Do not build a cookie or consent banner, a newsletter popup, an age gate, or any modal that appears uninvited on load. The newsletter form lives only in the footer, where the visitor chooses to use it.
- Respect `prefers-reduced-motion`: disable the hero video placeholder fade, slider smooth scrolling, and hover cross-fades for visitors who ask for reduced motion.
- Keep the page honest about its limits: it is a homepage only. Cart, search, account, and checkout are visual overlays with invented contents, not working commerce.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, in order of prominence:

- Dark espresso brown `#321e1e` — primary ink, headings, button fills, footer ground, and the dominant text colour across the page.
- Warm cream `#f4f1e0` — page ground, card grounds, and light text on dark sections.
- Pure white `#ffffff` — image-card grounds, input fields, and small highlights.
- Near-black `#18181b` — secondary ink for prices, small labels, and icon strokes.
- Muted slate-violet `#676986` — quiet supporting text, meta labels, and inactive states.
- Pale mint `#bbe7db` — a soft accent wash behind badges and one collaboration card.
- Soft apricot `#ffa364` — a warm accent for a badge, a swatch, and small highlights.

Supporting tones that were not measured as hex are described in words only: clay, olive, amber, moss green, blush, wheat, and sky. Approximate them by tinting the measured palette; do not add new hex values.

Type character:

- Headings and body share one clean grotesque sans with tight letter-spacing on large sizes. Hero headlines run very large (roughly 72px on desktop, 36–38px on mobile) with a 0.9 line-height and about -0.05em tracking, so lines stack like posters.
- Section headings sit around 32–56px, bold, tight. Eyebrows above them are small (12–14px), uppercase, letter-spaced, and quiet.
- Body copy is 16px with a 1.5 line-height; small labels and prices are 13–14px; captions drop to 12px.
- An editorial serif italic appears sparingly for a quoted line or a campaign word, giving a magazine contrast against the grotesque.
- A wide extended sans, uppercase and heavy, is reserved for tiny campaign labels and badge text.
- Buttons are pills, about 40px tall, with a label and a small arrow glyph, generous horizontal padding, and a 16px corner radius on cards, 8px on small controls, and full circles for dots, swatches, and icon discs.

Layout rhythm: a wide page gutter, sections separated by large vertical padding, image corners rounded at about 12–16px, and a recurring double-rule motif — two short horizontal bars stacked with a small gap — used as a divider above calls to action and as a standalone separator.

## Header and mega menu

A sticky header on the cream ground. Left: a wordmark reading "Fern & Ritual" in the grotesque, bold, tight-tracked. Centre-left on desktop: a short row of top-level links — Shop, Collections, Vessels, Scent, Furniture — each with a small caret where it opens a panel. Right: Log In, Search, and Cart text links with small icons, and a cart count pill.

Hovering or focusing "Shop" on desktop opens a full-width mega menu panel below the header: four link columns with small uppercase group titles (Shop: Shop All, New, Best Sellers, Ready to Ship, Gift Card, Collaborations; Collections: All Collections, The Gift Guide, Gift Sets, The Basement, By Mara, Wobble; Furniture: Tables, Rugs; Vessels & Tools: Standing Vessels, Rolling Trays & Papers, Lighters & Matches; Scent: Scent Burner, Wobble Candle, Reed Diffuser, Incense; Home: Planters & Vases, Tableware & Entertaining, Apparel & Accessories). The fifth column is a promo card: a placeholder image of a standing vessel in a living room, a star row, the heading "The Standing Vessel.", the line "Over 100 five-star reviews. Mostly about how good it looks.", the double-rule motif, and a pill button "See why". A soft scrim dims the page behind the panel.

On mobile the header collapses to a menu button, the wordmark, and search and cart icons. The menu button opens a full-height drawer with expandable rows (chevron rotates when a row is open), the same link tree, and Log In and Search rows with icons at the bottom. Search opens a full-width overlay with a large input ("Search our site"), a Clear action, a "Popular Searches" list (Standing Vessels, Wobble Rugs), and a "Pages" list (Contact, FAQs). Cart opens a right-hand drawer listing invented items, quantities, and a checkout button; it starts empty with a friendly line and a "Continue shopping" pill. None of these overlays opens on its own.

## Hero slider

A full-bleed rounded hero, one slide visible at a time, with horizontal scroll-snap between slides, circular arrow buttons at the vertical centre on desktop, and a row of short progress bars beneath. Each slide layers a placeholder media box, a dark gradient overlay that deepens toward the bottom, and centred content anchored to the bottom: a star row, a huge headline, a subheading, the double-rule motif, and a cream pill button with an arrow.

Slide one: placeholder "[Placeholder: sculptural standing vessel beside an armchair, warm window light]", headline "The Standing Vessel.", subheading "Over 100 five-star reviews for a reason.", button "See why". A small circular sound toggle sits at the top-left of the slide, indicating an optional video layer that fades in over the still when playing; in this build it toggles a labelled video placeholder and never autoplays with sound. Slide two is a campaign variant: extended-sans uppercase headline "Nice Things, Made Slowly", a smaller subheading, and a "Shop the gift guide" button. Slide three uses the serif-italic headline style: "Objects for the evening ritual", button "Explore scent". Keep exactly three slides so the progress bars read clearly. Arrows and progress bars move between slides; swiping and trackpad scrolling also work because the track is a real scroll container with snap.

## Collection scroller

Directly under the hero, a horizontal rail of ten collection cards that scrolls sideways with a thin custom scrollbar thumb beneath. Each card is a rounded placeholder image with a label bar at its base: title on the left, a small circular arrow icon on the right. Invented collections in order: New Arrivals, Gift Sets, Scent, Furniture, Best Sellers, Wobble, Vessels, Smoke Accessories, By Mara, Home. Keep ten cards so the rail clearly overflows on desktop and scrolls on mobile. Cards lift their label opacity on hover; the scrollbar thumb thickens slightly while dragging or when focused.

## Manifesto split banner

A two-panel split: left panel on cream with an eyebrow "Welcome to Fern & Ritual", the huge heading "WE LIKE NICE THINGS", a paragraph in invented words — "We started Fern & Ritual because we love slow evenings and believe the objects we reach for should be just as thoughtful and beautiful as the indoor plant on the sill. We pour that love into everything we create, and we are proud to share it with all of you." — signed "— Mara, Jonah & Theo", the double-rule motif, and an outline pill button "How we got here". Right panel: a tall placeholder "[Placeholder: three founders on a sofa in a sunlit studio, ceramics on the coffee table]". On mobile the panels stack, copy first, image second.

## Best sellers showcase

Section header: eyebrow "Our most-loved", heading "Best sellers". Below, a grid of eight product cards (four across on desktop, two on tablet, one to two on mobile). Each card: a rounded placeholder image with a second placeholder that cross-fades in on hover or keyboard focus, an optional badge pill at the top-left ("New", "Best Seller", "Almost gone", "Back in stock") in a soft tint, the product title, an optional star row with a rating line such as "Rated 4.8 out of 5, 121 reviews", a price with a smaller superscript-style fraction, and colour swatch dots with a "3 colours available" note where relevant. Sold-out swatches are struck through and labelled.

Invented products, prices, and ratings: The Standing Orb Vessel, $210.00, New, swatches Orange / Brown / Olive; The Crochet Throw Blanket, $260.00, New; Side Table Vessel, $210.00, Best Seller, rated 4.7, 116 reviews, swatches Black / Blue; Standing Vessel, $310.00, Best Seller, rated 5.0, 113 reviews, swatches Amber / Brown; Incense Cones, from $32.50, Best Seller, rated 4.7, 70 reviews; Vessel by Mara, $64.00, Best Seller, rated 4.7, 136 reviews, swatch Moss; Glass Grinder, $102.00, Best Seller, rated 4.1, 173 reviews, swatches Black / Green (sold out) / Blue, "+1, 4 colours available"; Vessel Set by Mara, $104.00, Best Seller, rated 4.9, 204 reviews, swatches Floral / Green Marble (sold out) / Diner, "+2, 5 colours available". Under the grid, a centred outline pill button "View all best sellers".

## Scent overlay banner

A wide rounded banner with a full-bleed placeholder "[Placeholder: green, orange and pink incense cones in a divided box]" and a dark overlay panel with an inner border line. Content: a small badge pill "New", eyebrow "Transform your space", heading "Scents by Mara", body "From a fictional hill town of perfumers to your living room. Scents developed by Mara in the fragrance capital of an imagined coast.", the double-rule motif, and a cream pill button "Explore scent". Text is cream on the dark overlay; the badge uses the soft apricot accent.

## Collaborations feature cards

Header: eyebrow "Friends of the studio", heading "Collaborations". Three large editorial cards in a row on desktop, becoming a swipeable slider with progress bars on mobile. Each card: tall placeholder image, title, a short paragraph, and a "Shop collection" cue with a circular arrow icon. Invented collaborations: "Fern & Ritual + Nonna's Pantry" — "A collection of thoughtfully crafted, artisan-made items from an imagined ceramics town, paired with the best marinara sauce you have ever had."; "Fern & Ritual + Northwind Market" — "Our first in-person shopping experience, complete with a Wobble climbing wall, custom drinks, and a make-your-own pocket Wobble workshop."; "Fern & Ritual + Dewdrop Home" — "Scents developed in a fictional fragrance town, crafted with Dewdrop Home, and brought to you by Fern & Ritual." Under the cards, a centred outline pill "View all collaborations". A double-rule separator section follows, centred, with generous padding.

## Press quotes

A press band: a row of seven invented publication wordmarks as text logos (The Morning Ledger, Kiln & Co. Review, Velvet Hour, Ad Journal, Uptown Weekly, The Gentleman's Post, Interior Quarterly — all invented, set in varied type styles, muted until selected), flanked by small previous/next arrows. Below, one large serif-italic quote at a time with a big quotation mark, cross-fading when a logo is chosen or the arrows are used. Invented quotes, one per logo: "Mara's passion for pottery runs deep; her label sells a vessel based on one she made herself on the wheel." / "A homewares label with a cult following and a patented vessel set." / "Stylish accessories, curated scents and home goods. Clean, colourful and design-forward." / "An easy five-star pick from our critics." / "Mid-century-style ritual gear, made beautiful." / "More than a decor company — a small revolution in evening objects." / "Designed to evoke nostalgia while sliding seamlessly into a modern lifestyle." The active logo is fully opaque; others sit at reduced opacity and brighten on hover.

## Footer and newsletter

A dark espresso footer. Top area: four link columns with small uppercase titles — Shop (Shop All, New, Vessels, Scents, Furniture), Company (Our Story, Collaborations, Drink Fern & Ritual), Support (Contact, FAQ, Promo Terms), Social (Instagram, TikTok) — each link pointing to a `.example` address. Beside them, a newsletter block: a small logomark, the heading "Sign up for the newsletter", an email input with placeholder "Enter email here" and an arrow submit button, and the line "By signing up you are agreeing with our Privacy Policy." Submitting shows an inline invented thank-you message; it never opens a popup. Bottom row: Accessibility, Privacy Policy, and Terms of Service links, then a giant wordmark "Fern & Ritual" spanning the full width in cream, cropped slightly by the bottom edge for a poster effect. On mobile the columns become expandable rows with carets.

## §8A Motion Table

Evidence: rendered CDP capture at 1440×900 (desktop) and 390×844 (mobile). Desktop recorded 20 raw animation events and mobile 172 raw events (152 started, 20 canceled). Excluding the loader animation, genuine started events were 19 on desktop and 151 on mobile; on desktop all 19 were image fade-ins, and 42 of the mobile events were image fade-ins. Only durations and easings actually observed in that capture appear as numbers below; anything not observed is "not recorded" and must not be given an invented duration. Capture limitations, stated honestly: the desktop pass timed out waiting for full page load and reported a page height of one viewport, and neither pass recorded any gate, click, or hover target, so hover, menu-open, slider, and overlay motion was not rendered-verified in this pass. Loader, spinner, consent, popup, and third-party social-feed embed artefacts are excluded from this table and must not be rebuilt.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Image load | Collection, product, editorial, and banner images | Opacity fades in as the image becomes ready | 280ms | cubic-bezier(0.33, 1, 0.68, 1) |
| Video ready / playing | Hero video placeholder layer | Opacity fades in over the still | 280ms | cubic-bezier(0.33, 1, 0.68, 1) |
| Automatic advance | Press quote | Quote cross-fades; outgoing quote visibility switches after a 280ms delay | 280ms | cubic-bezier(0.33, 1, 0.68, 1) |
| Automatic advance | Press logo buttons | Opacity and transform shift as the active logo changes | 280ms | cubic-bezier(0.33, 1, 0.68, 1) |
| Panel state change observed in capture | Mobile menu drawer panel | Transform and visibility transition | 500ms | ease |
| Page transition observed in capture | Transition cover | Opacity and visibility transition | 250ms | ease |
| Hover / focus | Hero arrow buttons | Opacity change | not recorded | not recorded |
| Hover / focus | Product card second image | Cross-fade to the hover image | not recorded | not recorded |
| Hover | Pill buttons | Background and label colour swap | not recorded | not recorded |
| Hover | Text links and menu links | Colour / opacity shift | not recorded | not recorded |
| Open / close | Mega menu, search overlay, and cart drawer | Panel and scrim transitions | not recorded | not recorded |
| Expand / collapse | Drawer and footer accordion chevrons | Chevron rotation | not recorded | not recorded |
| Hover / drag / focus | Collection rail scrollbar thumb | Thumb thickening | not recorded | not recorded |
| Slide change | Hero and collaboration progress bars | Active bar change | not recorded | not recorded |
| Scroll | Hero slider track | Smooth scroll with snap | not recorded | not recorded |
| Autoplay advance | Hero slider | Automatic slide timing | not recorded | not recorded |
| Scroll into view | Section reveal animations | Reveal on scroll | not recorded | not recorded |
| Hover | Collection card image | Image scale | not recorded | not recorded |

## Responsive

Desktop at 1440×900: sticky header with inline links and mega menu, hero headline near 72px, four-across product grid, three-across collaboration cards, ten-card collection rail overflowing sideways, press logos in one row, four-column footer with the giant wordmark. Mobile at 390×844: header collapses to menu button, wordmark, search and cart icons; hero headline near 36–38px with a taller portrait slide (about 440px), arrows hidden in favour of swipe and progress bars; collection rail still scrolls sideways; manifesto stacks; product grid drops to one or two columns; collaboration cards become a swipe slider with progress bars; press logos scroll or wrap with arrows retained; footer columns become accordion rows and the wordmark scales to the viewport width. Breakpoints around 990px (header and grid) and 750px (hero and stacking) match the measured stylesheet behaviour. Capture note: §8A rests on a rendered CDP capture at both viewports (see its limitations); layout details beyond that capture are based on homepage markup and its own linked stylesheets. States that only appear after account sign-in, checkout, or a completed purchase were not observed and are invented visual overlays here. Exact pixel positions of photography cannot be verified from placeholder boxes, so spacing is specified as rhythm rather than coordinates.

## What does not exist

- No cookie or consent banner, no newsletter popup, no age gate, and no uninvited modal of any kind.
- No real brand, founder, publication, collaboration partner, product photograph, logo artwork, or review.
- No working cart, checkout, payment, account, search index, or inventory; overlays are visual only.
- No product detail pages, collection pages, blog, or any second page; this is a homepage only.
- No autoplay sound, no embedded third-party video, and no social feed embed.
- No hex colours beyond the seven measured values in §1, and no proprietary typeface names.
- No link or email outside a `.example` domain.

## Build

Build a single HTML file with embedded CSS and vanilla JavaScript. Structure it in the order above: header with mega menu and drawer, search and cart overlays, hero slider, collection scroller, manifesto split, best sellers, scent overlay banner, collaborations, separator, press quotes, footer. Use CSS custom properties for the seven measured colours and for the CDP-measured durations and easing curves in §8A only; rows marked "not recorded" get no invented timing. Implement sliders as scroll-snap containers with buttons and progress bars updating an active index; implement the press switcher by toggling hidden quotes; implement menus and overlays with buttons, `aria-expanded`, Escape to close, and focus return. Placeholder media are divs with a dashed inner border, a centred caption, and the section's aspect ratio. Keep all invented copy exactly as specified, keep prices and ratings as written, and keep every link on a `.example` domain such as `https://fern-ritual.example/collections/best-sellers` and `hello@fern-ritual.example` for contact.

## Verify

Check before finishing: the file contains at most seven distinct hex values and they match §1; no real brand, person, or publication name appears anywhere; indoor greenery is only ever called an indoor plant or potted plant; every link and email uses `.example`; there is no consent banner, popup, or age gate; all media are labelled placeholders; hero, collection rail, collaboration slider, and press switcher work by mouse, touch, and keyboard; motion durations match §8A and "not recorded" rows have no invented timing; reduced-motion preferences disable fades and smooth scrolling; the layout holds at 1440×900 and 390×844 without horizontal page scroll (rails scroll internally only); and headings descend in order with one `h1`.
