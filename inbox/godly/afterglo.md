---
title: Veloura — A Tender Touch for Everyday Rituals
sourceUrl: https://www.myafterglo.com
siteType: Health & Wellness
author: tole
tags: wellness-boutique, ecommerce, product-carousel, editorial-serif, warm-minimal
---
# Veloura — A Tender Touch for Everyday Rituals

## Role
You are a senior front-end developer and interaction designer rebuilding a warm, editorial wellness-boutique homepage as a single self-contained page. Work only from this specification. Every brand name, product, person, price, and sentence below is invented for the rebuild; do not substitute real-world brands, real product names, or copied copy from anywhere else. All photography is represented by clearly labelled placeholder panels, never by external image URLs.

## Goal
Recreate the feeling of a calm, body-positive self-care shop: a cream canvas, near-black ink, a soft peach accent, large expressive serif headlines mixed with a clean humanist sans, an endlessly drifting image rail in the hero, split-line headline reveals, three horizontal product carousels, a standards manifesto, an editorial journal strip, a help block, a scrolling credits rail, a newsletter band, and a quiet footer. The page should feel sensual and unhurried rather than clinical, and commercial without ever looking like a generic marketplace grid. A visitor should understand within one screen that this is a curated boutique, see products within two screens, and be able to add an item to a cart drawer, open search, and browse category menus without leaving the page.

## Rules
- One page only. No routing, no checkout flow, no account pages; links that would leave the page point to placeholder destinations on the `.example` domain, for example `https://veloura.example/shop`.
- No cookie banner, no consent dialog, no age gate, no pop-up newsletter modal, and no exit-intent overlay anywhere in the build.
- No external fonts, images, scripts, or stylesheets. Use system font stacks that approximate the described type character, inline SVG icons, and labelled placeholder panels for all media.
- Use only the seven measured colours listed in §1. Do not introduce additional hex values; derive tints with opacity over those colours instead.
- Respect `prefers-reduced-motion`: pause the hero rail, the floating circles, the credits rail, and the micro-vibration effect, and show revealed text immediately.
- Keep every interactive control keyboard reachable with a visible focus ring, give carousels labelled previous/next buttons, and keep the cart drawer and search overlay escapable with the Escape key.
- Prices are invented and shown in a neutral invented currency format such as `$48`; never present them as real offers.
- The micro-vibration effect on product imagery must have a clearly labelled pause control in the header area, mirroring the observed stop-motion toggle, and must default to a very subtle amplitude.

# Replica Specification

## §1 Palette and type
Measured palette, seven values maximum, used exactly as written:
- Warm cream page background: `#f3f2ec` — the dominant canvas for hero, intro, carousels, journal, and footer.
- Soft near-black ink: `#131313` — headlines, body text, header, buttons, and the dark standards band.
- Pale stone line and fill: `#cbc9bd` — hairline rules, carousel track edges, tag chips, and quiet panel fills.
- Muted greige: `#cfcec9` — secondary panel fills, disabled states, and image placeholder mid-tones.
- Peach accent: `#f68e6d` — floating circles, hover states, badges, focus accents, and small graphic marks.
- Warm off-white: `#fafaf6` — card surfaces lifted slightly above the cream canvas and text on dark bands.
- Coral signal: `#fa5d42` — used sparingly for the free-shipping progress fill, sale or team-favourite markers, and the newsletter submit hover.
Type character, described without proprietary names: display headlines use an expressive, high-contrast serif with soft bracketed serifs and a slightly condensed, editorial feel, set tight with line-height near 0.95 and letter-spacing slightly negative at large sizes. Italic serif is used for parenthetical words inside headlines and for secondary navigation labels. Interface text, navigation, prices, and body copy use a clean humanist sans-serif in regular and medium weights, sentence case, with generous line-height around 1.5 for paragraphs. Eyebrow labels and the scrolling statement use the sans in uppercase with wide letter-spacing. Headline scale is fluid: the hero title reaches roughly 96–120px on wide desktop, section titles 56–72px, carousel titles 40–56px, card titles 16–18px, and body text 15–17px. Buttons are pill or softly rounded rectangles with 5px to fully rounded corners; cards and image panels use a 5px radius, with occasional 10px and 16px radii on larger panels. Circular elements — badges, floating circles, icon buttons, and the product-card corner disc — are fully round.

## Promo bar and header
A slim promo bar sits above everything: centred uppercase sans text announcing free shipping over an invented threshold, for example “Free shipping on orders $140+”, with a small close button at the right edge. Below it, a sticky header on the cream canvas carries a wordmark at the left in the serif, a primary navigation in the centre, and utility actions at the right: search, account, language, currency, and a cart button with a count badge. Primary navigation items are New, Rituals, Body Care, In the Mood, Community, and About. Several items open full-width mega dropdowns on hover or focus: each dropdown lists grouped sub-links in two or three columns beside a tall placeholder image panel that cross-fades to a second placeholder on hover. Sub-link groups for the invented catalogue include Bath & Soak, Massage, Skin & Glow, Candles & Ambience, Books & Cards, and Gift Sets. A secondary italic serif link labelled “(Mood)” opens a small mood-picker modal with eight labelled placeholder tiles. The “Stop motion” pause toggle for the micro-vibration effect sits as a small pill button near the header utilities. On scroll the header compacts slightly and gains a hairline bottom rule in the stone colour; it never turns dark.

## Hero — drifting rail and split headline
The hero fills the first viewport on cream. Behind and around the headline, four horizontal image rails drift continuously sideways at a constant linear speed, each rail a row of tall portrait placeholder panels with soft masked edges, alternating direction by row is not required — all rows travel the same way, offset so panels never align into a grid. Panels are labelled placeholders such as “Placeholder — portrait ritual photograph” with a muted greige or peach-tinted fill. Centred over the rails, the headline is set in three split lines, each line masked and revealed upward on load: “The tender touch” in large serif, then “to your everyday” with “everyday” in italic serif, then “self-care” largest of all. Beneath it, a pill call-to-action button in near-black with cream text reads “Start exploring”, and a small circular scroll cue sits below. A short supporting line in sans may sit under the button. The hero composition must keep generous cream negative space at the edges so the rails feel like a slow river behind the type rather than a collage wall.

## Intro statement and floating circles
Directly under the hero, an uppercase sans statement runs across the width, letterspaced, reading in the invented voice: “Body-safe, thoughtfully made essentials curated for humans — just like you.” A small filled dot separates clauses. Below, a two-column intro block: on the left, a huge serif headline stacked in four lines — “Feel / Your / (Best) / Self” — with “(Best)” in italic and parentheses, exactly that playful typographic gesture. On the right, a paragraph explaining the invented mission in warm second person, followed by an underlined “About us” link with an arrow. Two large soft circles float slowly behind this block, one small peach disc and one larger stone disc, drifting on long ease-in-out loops in opposite phases. The section background remains cream; the circles are the only colour event.

## Featured carousel — New arrivals
A section header row pairs the word “Featured” in large serif with a “New” tag chip, and previous/next round arrow buttons at the right. Below, a horizontal carousel shows product cards, roughly four visible on desktop, each card containing: a portrait placeholder image panel with a small circular disc badge in one corner, a wishlist heart icon button, a tag chip such as “New” or “Team favourite”, the invented product name in sans medium, a one-line category descriptor, an invented price, and an action button that reads “Add to cart”, “View options”, or a muted “Out of stock” state. Invent ten invented products for this rail, for example: Lumen Bath Soak Trio, Drift Linen Throw, gentle wellness goods such as “Halo Stone Massage Set”, “Ember Cedar Candle”, “Petal Body Oil”, “Cloud Cotton Robe”, “Tide Mineral Soak”, “Velvet Hand Cream”, “Dawn Aromatherapy Mist”, “Nest Weighted Blanket”, “Glow Facial Roller”, and “Stillness Tea Blend”, each with a category line and price between $24 and $180. Cards sit on the off-white surface with a 5px radius; the image panel fills the card top. Hovering a card lifts the image slightly and reveals the add-to-cart action more prominently. Product imagery carries the very subtle micro-vibration idle effect unless paused.

## Category carousel — Bath and body
A second carousel repeats the same card anatomy under a serif category title such as “Bath & Body”, again with previous/next arrows and ten invented products: soaking salts, body oils, scrubs, candles, and robes with invented names, category lines, prices, and a mix of add-to-cart, view-options, out-of-stock, and team-favourite states. Keep the rhythm identical to the first carousel so the page reads as a consistent shop system; vary only the placeholder tint sequence and tag chips. A centred “All products” pill button follows the third carousel rather than this one, so this section ends cleanly at the carousel edge with a hairline rule.

## Category carousel — Rest and ritual
A third carousel under a serif title such as “Rest & Ritual” shows ten more invented goods — blankets, eye masks, journals, card decks, incense, and sleep mists — with the same card structure, states, and arrow controls. After this rail, a centred near-black pill button labelled “All products” links to the placeholder shop destination. The three carousels together must contain thirty cards; do not collapse them into a single grid, because the horizontal browsing rhythm is a defining behaviour of the page.

## Standards manifesto band
A full-width band in near-black with off-white text interrupts the cream flow. A small uppercase eyebrow reads “Never worry about safety or quality”. The main statement is a large serif paragraph with parenthetical phrases set in italic peach, in the invented voice: “Our standards are uncompromising. Everything we stock is (body-safe), made of the (best quality materials), and (rigorously tested) by our community of devoted humans.” A cream pill button labelled “Learn more” sits beneath. The band has generous vertical padding, left-aligned text with a wide measure, and no imagery; typography alone carries it. The parenthetical italic gesture echoes the intro headline and must be preserved.

## Journal — community stories
Back on cream, a journal section opens with a serif statement: “Wellness through the gaze of experts and artists from our community.” An “Explore the journal” link sits at the right of the header row. Three article cards follow in a row: each has a landscape placeholder image panel, a “Read more” eyebrow link, an invented article title in serif, an invented author byline such as “by Mara Ellison”, and an invented date. Example invented titles: “A Room of One’s Own, Revisited”, “Letters to a Younger Self”, and “Learning to Love Slow Mornings”. Cards float very gently on a long loop at desktop widths, each offset in phase, and settle to stillness on mobile and under reduced motion. Hovering a card raises its image panel slightly and underlines the title.

## Help block and credits rail
A help block pairs a large serif question — “Need more help deciding?” — with a short paragraph promising a human reply and a near-black pill button labelled “Contact us”. Below it, a scrolling credits rail runs the width of the page: an uppercase sans line naming invented team members separated by filled dots, for example “Our fairy godmothers ● Ana ● Priya ● Louis ● June ● Theo ● Rosa ● Eli ● Noor”, drifting sideways on a long linear loop and pausing on hover. This rail is decorative text, marked aria-hidden with a visually hidden static equivalent for assistive technology.

## Newsletter band
A newsletter band on a stone-tinted panel invites visitors to “Get updates on the good stuff you probably want to know about, in your inbox.” An email input with an “Email address” label and a round submit button with an arrow icon sit inline; submitting shows an inline thank-you message without navigating. The input has a hairline border that thickens and darkens on focus over a short transition, and the submit arrow nudges sideways on hover. No modal, no discount pop-up, and no pre-checked boxes.

## Footer
The footer returns to cream with a hairline top rule. Columns list Menu links (Shop all, About us, Community, Mood), Support links (Shipping & returns, Help & FAQ, Terms, Privacy, Contact, Login), and a short brand paragraph. A bottom row carries an invented copyright line such as “© 2026 The Veloura Company”, a “Site by Studio Example” credit, and social icon buttons rendered as inline SVG. The footer is quiet and text-led; no giant wordmark, no dark background.

## Cart drawer and search overlay
The cart button opens a right-side drawer over a dimmed page: a “Your cart” title, a free-shipping progress bar in coral showing how far the invented subtotal is from the threshold, line items with placeholder thumbnails, quantity steppers, and remove buttons, a subtotal row, a note that taxes and shipping are calculated at checkout, and a checkout button pointing to a placeholder destination. An empty state reads “Your cart is currently empty.” with a recommended product card beneath. Adding a product from any carousel updates the count badge, opens or refreshes the drawer, and animates the new line in. The search button opens a full-width overlay under the header with a large serif input, suggested terms as chips, and a close button. Both overlays trap focus while open and close on Escape or backdrop click.

## §8A Motion Table
Evidence order: rendered capture first, then stylesheet values, then script behaviour, then live observation. Durations below are measured; anything not observed is marked not recorded and must not be invented.
| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load, continuous | Four hero image rails | Constant sideways drift, infinite loop | 50000ms desktop, 30000ms mobile | linear | Rendered capture, both viewports |
| Page load, continuous | Small intro circle | Slow float drift, infinite | 14000ms | linear in capture, ease-in-out character in stylesheet | Rendered capture |
| Page load, continuous | Large intro circle | Slow float drift opposite phase, infinite | 10000ms | linear in capture, ease-in-out character in stylesheet | Rendered capture |
| Page load | Hero split headline lines | Masked lines rise and fade in, staggered | 900ms | cubic-bezier(0.38, 0.005, 0.215, 1) | Rendered capture |
| Scroll into view | Section headings and split lines | Rise with opacity fade | 600ms | cubic-bezier(0.38, 0.005, 0.215, 1) | Rendered capture |
| Scroll into view | Figure and article panels | Transform settle with fade | 900ms to 1500ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Rendered capture |
| Scroll into view | Product card images | Opacity fade as lazy media loads | 600ms | cubic-bezier(0.38, 0.005, 0.215, 1) | Rendered capture |
| Hover | Navigation links, buttons, icons | Colour and transform shift | 300ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Rendered capture |
| Hover | Mega dropdown image | Cross-fade to second placeholder | 600ms | cubic-bezier(0.38, 0.005, 0.215, 1) | Rendered capture |
| Hover or focus | Newsletter input border | Border colour and width change | 300ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Rendered capture |
| Idle, continuous | Product imagery micro-vibration | Tiny rapid jitter, pausable via stop-motion toggle | 50ms per cycle, infinite | linear | Stylesheet keyframes; toggle observed live |
| Continuous | Credits rail text | Sideways scroll, infinite | not recorded | linear | Stylesheet rail keyframes exist; exact credits duration not recorded |
| Click | Carousel previous/next | Track slides by one card group | not recorded | not recorded | Behaviour observed; timing not recorded |
| Click | Cart drawer open/close | Drawer slides from right with backdrop fade | not recorded | not recorded | Behaviour observed; timing not recorded |
| Click | Search overlay open/close | Overlay fades and settles under header | not recorded | not recorded | Behaviour observed; timing not recorded |
| Scroll | Header compaction | Header height and rule change | 300ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Rendered capture |
Excluded artifacts, do not build: lazy-load spinner animations on image placeholders, any consent or cookie interface motion, and checkout or wallet button animations. These were capture noise or third-party chrome, not page design.

## Responsive
Breakpoints measured in the stylesheet cluster at 500px, 700px, 1000px, and 1200px, with the dominant switches at 700px and 1000px. Above 1000px: full mega-dropdown navigation, four product cards visible per carousel, three journal cards in a row, and the two-column intro. Between 700px and 999px: navigation condenses, carousels show roughly two and a half cards, journal cards stack to two then one, and headline sizes step down. Below 700px: a hamburger menu replaces inline navigation, the hero headline stacks smaller with rails still drifting behind, carousels show one and a quarter cards with swipe scrolling, the intro headline and paragraph stack, the standards band text left-aligns full width, and the newsletter input and button stack. The hero rail loop shortens on mobile as recorded in the motion table. Page height is long on both viewports; do not compress sections to fit one screen. Touch targets stay at least 44px, and carousel arrows remain visible on mobile rather than hover-only. Exact intermediate card counts between breakpoints were not separately verified and should follow the fluid rules above.

## What does not exist
There is no pricing table, no testimonial carousel, no logo wall, no video hero, no countdown timer, no chat widget, no blog sidebar, no product quick-view modal, and no sticky add-to-cart bar on the homepage. There is no dark mode toggle. The mood modal, cart drawer, and search overlay are the only overlays. Do not add a cookie banner, an age-verification gate, a discount pop-up, or a back-to-top button. Do not add star ratings to product cards; the observed cards carry name, category, price, tag, and action only.

## Build
Build a single HTML file with embedded CSS and vanilla JavaScript. Structure the document in live order: promo bar, header with mega dropdowns, hero rails and split headline, intro statement and floating circles, three carousels, standards band, journal, help block, credits rail, newsletter, footer, then cart drawer, search overlay, and mood modal markup. Implement the hero rails and credits rail as duplicated-track CSS animations for a seamless loop. Use IntersectionObserver for scroll reveals with the recorded durations and easings. Implement carousels with scroll-snap plus arrow buttons that scroll by card width, updating disabled states at the ends. Implement the cart as in-memory state: add, remove, quantity steppers, subtotal, free-shipping progress, and badge count. The stop-motion toggle pauses all micro-vibration and rail motion and updates its label. All media panels are labelled placeholders with descriptive text and the measured tint fills; no external requests of any kind. Keep the code readable with section comments matching the headings above.

## Verify
Check the finished page against this list: hero rails drift continuously and pause under reduced motion; split headline lines reveal once on load; three carousels each contain ten cards with working arrows, swipe, and correct button states including out-of-stock; adding a product updates the badge and drawer subtotal and progress bar; mega dropdowns open on hover and keyboard focus and close on Escape; search overlay and mood modal open, trap focus, and close cleanly; the stop-motion toggle stills product imagery; newsletter submission shows an inline thank-you; layout holds at 1440px, 900px, and 390px widths with no horizontal page scroll; only the seven listed colours appear; no cookie banner or pop-up exists; and every link points to a `.example` placeholder destination.
