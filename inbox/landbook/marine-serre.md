---
title: Vela Atelier — Regenerated Couture Storefront
sourceUrl: https://www.marineserre.com
siteType: E-commerce
author: tole
tags: fashion, e-commerce, editorial, couture, product-grid
---

# Vela Atelier — Regenerated Couture Storefront

## Role

You are a senior front-end engineer and visual designer building a single-page fashion e-commerce homepage for a fictional Parisian couture house called Vela Atelier. The house is known for regenerated fabrics, sculptural tailoring, a repeated crescent-arc motif printed on second-skin mesh, and collections presented like chapters of a story. Your job is to reproduce the layout, rhythm, density, typography, colour discipline, product merchandising and motion character of a high-fashion storefront homepage, using only invented brand names, invented product names, invented prices and invented copy. Every photograph, campaign image and product shot is a labelled placeholder box; never hotlink, embed or imitate a real photograph.

## Goal

Build one long, scrollable homepage that alternates between two modes: dense commerce (tight product carousels with sizes, prices and colour notes) and quiet editorial (large serif headlines, a short paragraph of collection storytelling, full-bleed campaign imagery). The visitor should be able to scan new arrivals for women and men, discover accessories and regenerated jewellery, read the season's collection narrative, browse outerwear, denim and patterned mesh staples, view a campaign chapter and a home-goods collaboration, and finish at a lookbook teaser, service promises, and a newsletter signup. The page must feel precise, monochrome and gallery-like, with almost no decoration beyond hairline rules, small uppercase labels and generous white space.

## Rules

- Fictionalise everything: the brand is Vela Atelier; all product names, collection names, people, places, prices and paragraphs are invented for this build. Do not use any real fashion house name, real collection title, or real product name anywhere in the interface.
- Use labelled placeholder boxes for all media. Each placeholder states what would be photographed there, for example "Placeholder: model in black mesh bodysuit against pale studio wall, portrait crop". Give placeholders a flat light-grey fill, a hairline border and small uppercase caption text centred inside.
- Prices are fictional and shown in euros with a thousands separator where needed, for example 640€ or 1.750€. Sizes that are sold out are shown in the size row with the word "(unavailable)" after the size, in muted grey.
- Contact details, if any, use .example addresses only, for example care@vela-atelier.example. Never link to a real domain.
- No cookie banner, consent dialog, geolocation prompt, newsletter pop-up or promotional overlay may be built. The only overlays are the navigation drawer, the search panel and the shopping bag drawer described below.
- Keep the interface almost entirely black, white and grey, with one pale lilac accent reserved for focus states and hover fills on primary buttons.
- All interface text is uppercase micro-typography except editorial paragraphs and the newsletter explanation, which are sentence case.
- Respect prefers-reduced-motion: disable the marquee, the header collapse transition and image fades when the visitor requests reduced motion.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as listed and nowhere supplemented by invented hex values:

- Page background and card surface: #FFFFFF
- Primary text and near-black ink: #0D0D0D
- Muted secondary text, unavailable sizes and captions: #767676
- Pale lilac accent for focus rings and primary-button hover: #BDB0D0
- Hairline borders and dividers: #F0F0F0
- Placeholder fill and light grey panels: #E8E8E8
- Dark grey for footer text blocks and hover states: #2B2B2B

Photography placeholders may use slightly varied neutral greys described in words (warm stone, cool ash, soft bone) so the grid does not look flat, but interface chrome stays within the seven values above. Error text, if a form needs it, is described as a deep signal red in words rather than given an extra hex value.

Typography uses three character classes, never named proprietary typefaces:

- Primary grotesque sans: a neutral, slightly condensed grotesque with tight letter-spacing (about -0.01em), used for navigation, product names, buttons and headings. Base size is 12px with 16px line-height on desktop and 14px on mobile, almost always uppercase. Display sizes step through roughly 25px, 40px, 56px and up to 96px for the largest campaign headlines, each with line-height nearly equal to the font size so headlines stack like posters.
- Editorial serif: an elegant, high-contrast old-style serif used only for collection storytelling headlines and pull-quotes, around 52px on desktop and 34px on mobile, sentence case or title case, never for commerce labels.
- Mono grotesque: a monospace-flavoured grotesque for prices, size rows, counters, tags such as "Web exclusive" and footer micro-labels, giving the commerce layer a technical, ticket-like feel.

Paragraph copy is 15px/18px on desktop and 16px/20px on mobile. The layout gutter is a tight 10px; sections are separated by hairlines rather than large empty bands, and the product grid uses four columns on desktop collapsing to two on mobile.

## Announcement bar and header

At the very top sits a thin announcement bar, one line high, containing a horizontally scrolling marquee of short service messages separated by generous spacing: "Free delivery above 320€ and free returns", "Extended returns until January 10th", repeated so the track can loop seamlessly. The marquee text is 12px uppercase mono. Hovering or focusing within the bar pauses the scroll. Beneath it, the header is a flex row, about 68px tall on desktop, aligned to the bottom edge, with 10px side padding and a hairline underneath. On the left, a compact menu button (three short horizontal strokes) beside the word "Menu". In the centre-left, primary navigation links in uppercase: Women, Men, Icons, Regenerated, Maison, Shows, About. On the right: Search, Log in, and Bag with a live item count such as "Bag 0". The brand wordmark sits prominently in the header area as large uppercase letters; when the page scrolls, the header collapses to about 46px, the wordmark clips down to its top portion, and secondary labels fade out, leaving a slim sticky bar. The collapse animates height over 200ms with the easing recorded in §8A.

Clicking Menu, or any primary category, opens a full-height navigation drawer from the left on a white ground. The drawer is a drill-down list: first level Women / Men / Icons / Regenerated / Maison / Shows / About / Search / Log in, each row with a right-pointing chevron. Choosing Women reveals a second level: Highlights, Clothing, Accessories and Footwear, plus two featured tiles labelled "The Evening Edit" and "Outerwear" as placeholder images with captions. A third level lists concrete categories with counts in mono type, for example "New In 412", "Second Skin 104", "Jackets and Coats 18", "Knitwear and Sweatshirts 27", "Tops and Shirts 118", "All-in-ones and Leggings 29", "Trousers and Jeans 26", "Dresses 54", "Skirts and Shorts 30", "Underwear and Tights 39", "Swimwear 03". A back row labelled with a left chevron and the parent name returns to the previous level. The Shows branch lists past collection titles with season codes in mono, for example "The Quiet Radiance SS27", "The Patience of Hours FW26", "Archive Couture FW26", "The Wellspring SS26", continuing down a long archive list. The About branch lists Values, Processes, Sustainability, Materials. A Close control sits at the top of the drawer. Search opens a panel with a single underlined input and a short list of suggested product names in uppercase. Bag opens a right-hand drawer stating "Your bag is currently empty" with a suggestions carousel beneath.

## Hero: evening wear and leather goods

The first content section pairs a large editorial tile with a product carousel. A wide placeholder image (model in evening tailoring, warm studio light) carries the stacked headline "THE EVENING EDIT" repeated twice in large grotesque type, a small line "For her", and a text link "Discover". Beside or below it, a second tile "LEATHER GOODS" with its own Discover link. To the right, a horizontally scrollable carousel of four product cards with previous/next arrow controls rendered as simple angle brackets. Each card contains: a portrait placeholder image, a small tag row where relevant, the product name in uppercase grotesque across two lines, a size row in mono (for example "XXS (unavailable) XS S M L XL XXL (unavailable)"), the price in mono, and a colour/fabric note in muted grey, for example "Dotted arc mesh, black". Invented examples: "Dotted Arc Mesh and Shiny Jersey Long-Sleeve Bodysuit Top, 640€"; "Smooth Leather Vela Kiss Pump, 820€, sizes 35 (unavailable) to 41"; "Arc Metallic Leather Eclipse Mini Bag, 580€, one size"; "Crocodile-Embossed Leather Aurora Mini, 810€, deep brown shearling". Cards have no shadow and no rounded corners beyond a 2–4px radius on images; separation comes from hairlines and the 10px gutter.

## Accessories for him

The next band mirrors the hero for menswear: a tile reading "THE EVENING EDIT / For him" and a tile "ACCESSORIES / Discover / Unisex", followed by a carousel of tailored pieces: "Tailoring Double-Breasted Jacket, 1.850€, black tailoring, sizes XXS (unavailable) to XXL (unavailable)"; "Tailoring Tailored Trousers, 980€, sizes 44 (unavailable) to 56 (unavailable)"; "Vegetable Leather Arc Belt, 290€, black, sizes 85 (unavailable) to 105"; "Enamel Gold-Plated Button Signet Ring, 310€, sizes 48 to 58 (unavailable)". The same card anatomy, arrows and hairline rhythm apply, reinforcing that commerce sections are one reusable component with different content.

## Regenerated jewellery capsule

A holiday capsule section opens with the headline "REGENERATED JEWELLERY" shown twice, the line "Holiday Exclusive Capsule", a Discover link, and a short editorial paragraph in sentence case explaining that fragments of the past are given new life in the atelier, that each vintage piece is re-imagined by hand, and that every item is one of a kind. Product cards here carry two stacked tags, "Web exclusive" and "Unique", above the name. Invented examples: "Regenerated Rhinestone Silver-Plated Arc Braided Chain, 450€, gold"; "Blue Stone Octagon Arc Pendants, 395€, gold and blue"; "Regenerated Curb Chain Arc Necklace, 450€, shiny gold"; "Regenerated Blue Teardrop Arc Pendants, 365€, gold and blue". All are one size, shown as "OS" in the size row.

## Collection editorial: The Patience of Hours

A full-width editorial section announces the season. The headline "THE PATIENCE OF HOURS" appears twice in large grotesque, followed by "New Collection", and two links, "New in Women" and "New in Men". A paragraph of about ninety words, set in the editorial serif or in 15px paragraph type, describes the fictional collection: an architectural approach to the body, four elements (earth, air, water, fire), imagery across open fields, woodland and waterways, precise garments against organic textures, and flowing fabrics answering wind and movement. A wide placeholder campaign image spans the section, captioned as a model in a flowing gown standing in a field at dusk. This section has more breathing room than the commerce bands and no prices.

## Outerwear, denim and footwear

Commerce resumes with an "OUTERWEAR / Discover / Unisex / Regenerated" tile and a carousel of coats and jackets: "Regenerated Canvas Raw Denim Blouson, 1.540€, multicolour canvas"; "Faux Fur Zipped Blouson, 1.640€, beige fur"; "Bi-Fabrics Trench, 2.580€, black cotton"; "Arc Quilted Nylon Cropped Jacket, 1.540€". Each card keeps the size row with unavailable markers. Next, a "DENIM / Discover" tile and "FOOTWEAR / Discover" tile introduce a mixed carousel: "Arc Laser Sand-Wash Denim Barrel Jeans, 570€, dark beige denim, sizes 44 to 56 (unavailable)"; "Arc Laser Sand-Wash Denim Baggy Jeans, 710€"; "Mesh Flock Kitten-Heel Mules, 710€, black flock, sizes 35 to 41"; "Arc Laser Dark Blue Wash Ball Sneakers, 570€, blue denim".

## Patterned mesh staples

A section for the house motif: headline "PATTERNED MESH" twice, "Discover" link, then "ALL OVER ARC / DISCOVER" as a sub-band. Cards show second-skin staples: "Arc Mesh Flock Second Skin High-Neck Top, 305€, camel, sizes XS to XXL"; "Arc Mesh Flock Tights, 285€, camel"; "Arc Printed Jersey Catsuit, 495€, pink and black, sizes XXS (unavailable) to XXXL (unavailable)"; "Arc Printed Jersey Long-Sleeve Crewneck Top, 285€, pink and black". Placeholder captions describe the repeating crescent-arc print on sheer mesh so the motif is understood without copying any real artwork.

## Campaign chapter and maison home goods

A campaign block is labelled in mono micro-type "FW26 Campaign — The Patience of Hours, Chapter 4: Fire", with a wide placeholder image and a paragraph about familiar gestures and surreal compositions reminiscent of old paintings, where reality meets a poetic sensibility. Then a "Vela MAISON" section: headline, "Discover now" link, and a paragraph describing a fictional collaboration with a heritage folding-chair maker founded in 1962, three exclusive editions in tan, inverse tan and denim, made entirely in one country. Cards: two "Vela x Atelier Chair, 470€, web exclusive, one size" entries, "Set of Two Large Regenerated Plates, 170€, web exclusive" and "Regenerated Mug, 85€, web exclusive".

## Lookbook teaser

Near the foot, a lookbook section for the next season: headline "The Quiet Radiance" in editorial serif, a "Discover the lookbook" link, and a paragraph describing light through water, an intimate expression of luxury, couture codes meeting ease of wear, and radiance revealed gradually like moonlight beneath a moving surface. A tall placeholder image accompanies the text. No products or prices appear here; it is a pure brand moment before the footer.

## Footer, services and newsletter

Above the footer proper, a row of four service promises in small uppercase type with short explanations: "Express shipping — free home delivery on orders over 320€ in 2–3 days"; "Free returns — free exchange and returns within 14 days; holiday gifting returns extended"; "Secure payments — cards and wallet payments accepted, instalments available"; "Customer care — advisors available Monday to Friday, 10am to 5pm". The footer itself is a multi-column link list on white with hairline separators: Customer care (FAQ, Boutiques, Where to find us, Return portal); About us (Values, New in Women, New in Men, Shows); Follow us (Instagram, Facebook, TikTok, YouTube as text links to .example addresses); Contact us (Contact form). A newsletter block headed "Newsletter" in serif invites the visitor to join the house universe and receive 10% off a first order, with a single e-mail input and a subscribe button; submitting shows a confirmation line in place, never a pop-up. Legal links (general sales conditions, privacy policy, cookie policy) sit in mono micro-type at the very bottom, alongside a country-and-currency selector rendered as a simple button labelled with a fictional default such as "France, €". That selector is decorative in this replica; do not build a geolocation dialog.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything not observed is written as "not recorded"; no duration below is invented.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Announcement marquee track, continuous | Translates from 0 to -33.3333% and loops; pauses on hover or focus-within | 17000ms, infinite | linear | Rendered capture (mobile) and measured stylesheet keyframes |
| Announcement message list, on message change | Vertical translate by one line height | 400ms | cubic-bezier(.22,1,.36,1) | Measured stylesheet |
| Header, on scroll past threshold | Height collapses from about 68px to about 46px; wordmark clips to its top portion; labels fade | 200ms | cubic-bezier(0.39,0.575,0.565,1) | Rendered capture (mobile) and measured stylesheet variables |
| Product card image, on load into view | Opacity fades from 0 to 1 | 300ms | ease | Rendered capture (desktop and mobile) |
| Campaign gallery image, on load | Opacity fades from 0 to 1 | 300ms | not recorded | Measured stylesheet |
| Materials thumbnail and panel image, on load | Opacity fades from 0 to 1 | 300ms | not recorded | Measured stylesheet |
| Materials grid, if script is slow | Becomes visible after a delay as a fallback | 0ms after 3000ms delay | not recorded | Measured stylesheet keyframes |
| Navigation drawer open/close | Slide or fade of the drill-down panel | not recorded | not recorded | Not observed in stylesheet |
| Search panel and bag drawer | Panel reveal | not recorded | not recorded | Not observed in stylesheet |
| Product carousel arrows | Horizontal scroll of the card row | not recorded | not recorded | Not observed in stylesheet |
| Card hover image swap | Second image or zoom on hover | not recorded | not recorded | Not observed in stylesheet |
| Primary button hover | Background shifts to the lilac accent family | not recorded | not recorded | Colour measured; timing not recorded |
| Page-load hero entrance | Any staggered reveal of headline or imagery | not recorded | not recorded | Not observed |

Reduced-motion visitors get none of the marquee, header or fade motion; content appears in its final state immediately.

## Responsive

One main breakpoint governs the layout: at or below 900px the page switches to its mobile form; above 900px it uses the desktop form. On mobile the base type grows slightly (14px), display headlines drop from 96px to about 40px and the serif headline from 52px to about 34px, the header is about 72px tall collapsing to about 54px, and the product grid becomes two columns with carousels showing roughly one and a half cards so the next card peeks in as a scroll hint. Navigation collapses to the menu button, search, log in and bag; the drill-down drawer becomes full-width. Editorial paragraphs remain full measure with 10px gutters. Hover-only behaviours are gated behind hover-capable, fine-pointer media queries, so touch devices never depend on hover. These responsive facts are taken from the measured stylesheet; intermediate tablet widths between 901px and large desktop were not separately verified, and exact behaviour of the drawer animation on small screens is not recorded.

## What does not exist

- No cookie or consent banner, no geolocation or country-selection dialog, no newsletter pop-up, no promotional overlay of any kind.
- No real brand name, real collection title, real product name, real photograph or real price; everything commercial is invented and every image is a labelled placeholder.
- No checkout, payment form, account creation or order tracking; the bag drawer only shows the empty state and suggestions.
- No product detail page, size-guide modal, quick-add sheet or wishlist; cards are display-only beyond the carousel arrows.
- No video autoplay, sound, parallax scrolling, scroll-jacking, pinned sequences or cursor effects; motion is limited to the marquee, header collapse and image fades in §8A.
- No dark mode, theme toggle, language switcher functionality or currency conversion; the country selector is a decorative button.
- No blog, journal, store locator map or appointment booking; footer links are inert text links to .example addresses.

## Build

Build a single static page with semantic landmarks: header, nav, main with one section per band above, and footer. Implement the announcement marquee as a duplicated track translating to -33.3333% over 17000ms linear infinite, pausing on hover and focus-within. Implement the header collapse with a scroll listener toggling a collapsed class; transition height over 200ms with cubic-bezier(0.39,0.575,0.565,1) and clip the wordmark. Build one reusable product-card component (placeholder image, optional tags, name, size row with unavailable markers, price, colour note) and one reusable carousel with angle-bracket arrow buttons that scroll the row by one card width. Build the navigation as a drill-down drawer with three levels and a back row; the search panel and bag drawer are simple togglable panels. Fade card and campaign images in over 300ms when they enter the viewport. Use CSS custom properties for the seven palette values, the three type classes, the 10px gutter and the type scale. Gate hover styles behind hover-capable media queries and honour prefers-reduced-motion throughout. All copy, names and prices come from this specification; all links point to .example addresses or in-page anchors.

## Verify

Check that the announcement marquee loops seamlessly and pauses on hover; that the header collapses smoothly on scroll and expands again at the top; that the menu drawer drills down three levels and back, with counts visible; that every carousel scrolls with its arrows and shows unavailable sizes in muted grey with the "(unavailable)" marker; that all prices are fictional and formatted with the euro sign; that no real brand, product or collection name appears anywhere; that every image is a labelled placeholder box; that the newsletter form confirms inline without a pop-up; that no consent banner or geolocation dialog exists; that at 390px wide the grid is two columns, headlines are about 40px and nothing overflows horizontally; that at 1440px wide the grid is four columns and the editorial sections breathe; and that with reduced motion enabled the marquee and fades are disabled while all content remains visible.
