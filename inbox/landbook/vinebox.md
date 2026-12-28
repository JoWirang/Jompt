---
title: Cellarpost — Monthly Tasting Vials by Post
sourceUrl: https://vinebox.com/
siteType: Food & Drink
author: agot
tags: wine tasting, subscription, ecommerce, holiday gift, serif
---

# Cellarpost — Monthly Tasting Vials by Post

## Role

You are a senior front-end engineer building a polished, conversion-focused
ecommerce homepage for a fictional monthly wine-tasting club. Work in plain
HTML, CSS and vanilla JavaScript unless the host project already has a
framework, in which case keep the same structure, class names and timings
inside that framework. Every photograph is a labelled placeholder box with
its intended subject written inside it; never hotlink a real image, never
invent a real person, and never reproduce a real brand, label, publication
logo or testimonial.

## Goal

Recreate a bright, editorial storefront whose whole argument is simple: six
small sealed glass vials of wine arrive by post each month, a guided tasting
video explains them, and the visitor should either buy the seasonal
twelve-night gift set or start the monthly box. The page must feel like a
calm printed wine catalogue that happens to have a working cart drawer,
search overlay, dropdown menu and product cards. Motion is restrained and
functional: short one-hundred to two-hundred millisecond interface
transitions, one slow press-logo ticker, and no scroll-jacking, parallax or
decorative entrance choreography.

## Rules

- Fictional content only: the brand is Cellarpost, all product names,
  prices, press names, people and places in this specification are invented
  and must stay invented in the build.
- Write every price in words, for example one hundred and eleven credits,
  never with a currency symbol or a currency code.
- Contact links use the reserved example domain and are never the final
  token of a sentence, so a trailing full stop can never be read as part of
  the address; write to hello at cellarpost dot example for help, in words,
  or link the words Email the cellar team instead.
- No telephone numbers anywhere.
- Placeholder media only: each image area is a flat box in a muted tone with
  a centred label naming the shot, for example Placeholder — twelve sealed
  vials fanned over deep red linen.
- Keep the header, announcement bar, hero, two rich-text bands, featured
  product row, featured product panel, subscription band, friends band,
  press ticker, newsletter band and footer in exactly that order.
- Respect prefers-reduced-motion in every animation described below.
- Do not add a cookie banner, a chat widget, a countdown timer, a pop-up
  discount wheel or an age gate; none of those belong to this design.
- Interactive states must work with keyboard alone: visible focus rings,
  Escape closes overlays, and aria-expanded tracks every disclosure.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference theme variables and converted to hex:

- Page background, near-white: #FCFCFC.
- Ink, near-black with a green cast: #000506.
- Dark band background: #0C0D0D.
- Cream accent for soft panels and badges: #EDECDD.
- Deep bottle-green outline and link colour: #052C46.
- Wine red, used sparingly for the seasonal campaign accents: #8A2136.
- Warm gradient stops seen in campaign artwork, for placeholder tints only:
  #CC7874, #CC8A79, #CC9A7D and #F9D0A3.
- Hairline borders: ink at ten percent opacity over #FCFCFC, roughly
  #E8E8E8; card shadow ink at ten percent with zero offset and zero blur,
  so cards read as flat sheets separated by hairlines, not floating panels.
- Sale badge: #0C0D0D background with #FCFCFC text; sold-out badge:
  #EDECDD background with #000506 text.

Typography:

- Headings: a high-contrast serif in the Playfair Display family, weight
  400, normal style, heading scale 1.0. Use Playfair Display from a public
  font service, falling back to Georgia, then serif.
- Body and interface: a humanist sans in the Nunito Sans family, weight 400
  with 700 for bold, body scale 1.05, falling back to Helvetica, Arial,
  sans-serif.
- Base body size 16px at scale 1.05, line-height 1.6 for paragraphs.
- Hero heading about 52px on desktop, 31.5px at a 390px viewport (the
  mobile size was measured rendered at exactly 31.5px), line-height 1.1,
  letter-spacing 0.
- Section headings 40px desktop, 28px mobile, centred in the rich-text
  bands.
- Eyebrow and announcement text 13px, letter-spacing 0.08em, uppercase for
  eyebrows such as A TRADITION WORTH TOASTING.
- Navigation links 15px; product card titles 18px serif; prices 16px sans;
  footer links 14px; legal small print 12px at seventy percent opacity.
- Corner radius is zero everywhere: buttons, cards, inputs and media are
  square-cornered. Media padding zero, media border width zero.

Layout constants: page width cap 120rem with zero page-width margin token;
content gutter 5rem on desktop, 1.5rem under 750px; section vertical
padding 36px top and bottom for rich-text bands, 0 for full-bleed banners;
product grid gap 8px horizontal and 24px vertical.

## §2 Announcement bar and header

A full-width announcement bar sits above the header on the dark #0C0D0D
background with #FCFCFC centred text at 13px, padding 10px vertical. Copy:
Twenty percent off everything, and a bonus gift card worth twenty-five
credits with every gift card of one hundred credits. The bar is static; it
does not rotate, marquee or dismiss.

The header is a three-zone row on #FCFCFC with a hairline bottom border:
left, the primary navigation; centre-left, the wordmark CELLARPOST in
letterspaced serif capitals at about 150px wide and 43px tall, rendered as
text rather than an image; right, search, account and cart icon buttons.
Navigation items, in order: Twelve Nights, Holiday Shop, Box of the Month,
Shop (with a dropdown), Corporate Gifting, Sale. The Shop dropdown lists
Tasting Boxes, Full-Size Bottle Shop, Corporate Gifting and Sale, one per
row, in a white panel with a hairline border and 20px padding. Icon buttons
are 44px square hit areas with 20px line icons and visually hidden labels
Search, Log in and Cart. On mobile the navigation collapses behind a
hamburger button at the far left, the wordmark centres, and only search and
cart icons remain visible; the account link hides below 750px.

## §3 Hero banner

A full-bleed image banner, minimum height 640px desktop and 520px mobile,
with a labelled placeholder photograph of a seasonal gift set: twelve
sealed vials in a deep red presentation case beside two poured glasses,
warm side light. A soft dark scrim at thirty percent sits over the lower
half so white text stays legible. Content is left-aligned inside the page
gutter, vertically centred: eyebrow TWELVE NIGHTS in 13px uppercase, then
the serif heading A tradition worth toasting at 52px, then one supporting
line, The tasting ritual of the season is back, and the cases are going
fast, then a solid button Shop the holiday collection in #0C0D0D with
#FCFCFC text, padding 14px by 32px, square corners. The whole banner is one
link target in spirit, but keep the button as the real focusable element.

## §4 Seasonal rich-text band

Centred rich text on #FCFCFC, max width 780px, padding 36px vertical.
Heading in serif 40px: The wine experience of the season is back, and they
are going fast. Paragraph: The original twelve-night tasting calendar, and
an annual sell-out, returns with this year Velvet Hour and Orchard Row
collections. These cases sell out every year for a reason. One outlined
button below: Buy Twelve Nights. Buttons in this design are never pill
shaped; the outline button has a 1px #052C46 border, transparent fill, and
fills dark on hover over 200ms ease-in-out.

## §5 How it works, three columns

Heading centred: Monthly Cellarpost tastings. Sub-line centred: Sip like a
sommelier with a monthly tasting experience. Here is how it works. Below, a
three-column row on desktop, stacked on mobile, each column centred with a
small square placeholder image 160px tall, an uppercase serif sub-heading
and two lines of body text:

- ONE CASE — Six sommelier-curated wines, delivered to your door in sealed
  one-hundred-millilitre glass vials.
- ONE MONTH ONLY — One collection launches on the first day of each month
  and is available for one month only. When they are gone, they are gone.
- THE EXPERIENCE — Every case includes six wines, sommelier-led virtual
  tasting videos, tasting notes and a pairing guide.

A centred solid button under the columns: Shop Box of the Month.

## §6 Holiday band and featured product row

A dark band on #0C0D0D with cream #EDECDD text: serif heading The holidays
are here and we have got the wine, one line The perfect gifts for everyone
on your wish list and your wine list, and an inverted button Shop Holiday.
Immediately below, on #FCFCFC, a featured collection row of four product
cards on desktop, two on tablet, one and a peek on mobile with horizontal
scroll snap. Each card: square placeholder image with aspect ratio 1 to 1,
a badge at bottom-left (Sale or Sold out), centred serif title, centred
price block with the regular price struck through when a sale price exists,
and no quick-add button. The four fictional products:

- Twelve or Twenty-Four Nights tasting case — sale price from one hundred
  and eleven credits, regular price one hundred and thirty-nine credits,
  badge Sale.
- Lantern Parade, nine-wine holiday tasting — seventy-nine credits,
  regular ninety-nine credits, badge Sold out.
- Cellarpost gift card — from twenty-five credits, no badge.
- Winter Reds, six-wine tasting — sixty-three credits, regular seventy-nine
  credits, badge Sold out.

Card images scale their inner placeholder label slightly on hover; see the
motion table for the exact transform timing. Titles and prices are centred;
card text alignment token is centre for product, collection and blog cards
alike.

## §7 Featured product panel

A two-column panel for the Winter Reds case: left, a large square
placeholder image with a small circular zoom icon at top-right that fades
in on hover; right, the serif title, price block (sixty-three credits,
regular seventy-nine credits, badges Sale and Sold out), a flat-ground
shipping note reading Flat five-credit ground shipping on every order, with
express options at checkout, a variant selector showing one option labelled
Default case and marked sold out, a quantity stepper with minus and plus
buttons and a numeric input, a disabled Sold out button at full column
width, a Share row that opens a small copy-link disclosure, and a View full
details link. The panel is a faithful static recreation; the stepper still
increments and decrements with a minimum of one, and the share disclosure
opens and closes, even though purchase is disabled.

## §8 Subscription and friends bands

Two stacked centred rich-text bands on #FCFCFC separated by hairlines.
First: heading Box of the Month; paragraph explaining that the subscription
brings a new curated tasting each month with a sommelier-led video and
pairing suggestions, giftable for three, six or twelve months; button Shop
Box of the Month. Second: heading Tasting with friends; paragraph inviting
the visitor to host a wine club and sip, savour and learn through the
virtual tasting videos, with fifteen percent off orders of five or more
monthly cases; button Shop this month case. Keep both bands narrow, 720px
max width, generous 48px vertical padding.

## §9 Press ticker, newsletter and footer

Press band: centred eyebrow — As featured in — then a single-row ticker of
eight fictional publication wordmarks rendered as styled text (The Morning
Cellar, The Barrel Weekly, The Slow Table, Harvest Journal, City Palate,
The Tasting Room, Orchard Review, Nightcap Magazine), duplicated once for a
seamless loop, moving left continuously. The ticker pauses on hover and
under reduced motion it becomes a static wrapped row.

Newsletter band on #EDECDD: heading Join our email list to be the first to
learn about monthly launches; an email input with a floating label and a
solid Subscribe button; on submit, validate the address shape in the
browser and swap the form for a thank-you line without reloading.

Footer on #0C0D0D with #FCFCFC text: a help block (Need a hand, then two
contact lines for general help and for sales enquiries, written so the
example-domain addresses are never sentence-final), a responsible-drinking
paragraph stating that all wines are under fifteen percent alcohol by volume,
available only where permitted by law, and that buyers must be of legal
drinking age, then a link row Terms and Conditions, Privacy Policy, Blog,
Press and Media, FAQ, a social icon row (four generic icons with hidden
labels), and a copyright line with the current year and the fictional brand.
No payment-brand logos and no platform credit line.

## §10 Overlays: cart drawer, search modal, menu drawer

Cart drawer: a right-side panel 400px wide, full height, white, sliding in
over a dimmed page. Empty state shows the heading Your cart is empty and a
Continue shopping button; a populated state lists line items with thumbnail
placeholder, title, quantity stepper and remove link, then a subtotal row,
a note that taxes are calculated at checkout, an Update button and a solid
Check out button. The drawer traps focus while open and closes on Escape or
on the dimmed backdrop.

Search modal: a full-width sheet dropping from the top of the viewport with
a large search input, floating label, submit and close buttons, and a
predictive results area that lists matching fictional product names as the
visitor types, filtered from a small in-page catalogue array.

Mobile menu drawer: a left-side panel listing the same navigation items,
with the Shop group expandable, plus Log in and the social icon row at the
foot.


## §8A Motion Table

Capture disclosure: the reference page was measured with rendered animation
capture in a real browser engine plus stylesheet dissection. The standard
load event never settled because of third-party trackers, so the successful
capture used the domcontentloaded trigger with image, media, font and
tracker requests blocked and scripted hover and click interaction; all
genuine events below come from that variant. Twenty-one raw events were
recorded; two checkout skeleton shimmers, one loading spinner pair and one
wallet-button fade are platform artefacts and are excluded, leaving sixteen
genuine interface events. Sources are labelled per row: CDP rendered means
the timing was observed running in the browser, CSS measured means the
value was read from the stylesheet, JS literal means a value found in
script. Trust order: CDP rendered first, then CSS measured, then JS
literal. Where rendered and declared easing differ, both are recorded.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---------|----------------------|---------|--------------------------|--------|------------------|------------------------------|----------------|--------|
| 1 | Hover or focus the Shop nav item | Dropdown panel, opacity and transform translateY | opacity 0 to 1, translateY minus 1.5rem to 0 | 200ms, delay 0, no stagger | rendered linear; declared ease via the default duration token of 200ms | none, fixed header | plain CSS keyframes; free alternative is the same keyframes, no library needed | panel appears instantly, no translate | CDP rendered, 1 event |
| 2 | Click search icon | Search modal sheet, opacity and transform translateY | opacity 0 to 1, translateY minus 1.5rem to 0 | 200ms, delay 0 | rendered linear; declared ease | page scroll locks while open | plain CSS keyframes; alternative none needed | instant appearance | CDP rendered, 1 event |
| 3 | Open cart | Cart drawer inner panel, transform translateX | translateX 100 percent to 0 | 200ms, delay 0 | ease | backdrop dims page, scroll locks | CSS transition; alternative Web Animations API | drawer appears without sliding | CDP rendered, 1 event |
| 4 | Page load, press band in view | Press ticker track, transform translateX | 0 to minus 50 percent of duplicated track, looping | 50000ms per loop, delay 0, infinite | linear | runs regardless of scroll; pause on hover | CSS keyframes; alternative requestAnimationFrame marquee | static wrapped row, no movement | CDP rendered, 1 event |
| 5 | Focus or fill a field | Floating field label, top and font-size | top 1.5rem to 0.5rem, font-size 16px to 12px | 100ms, delay 0 | ease | none | CSS transition; alternative none | label jumps to final position | CDP rendered, 4 events across two fields |
| 6 | Focus search input | Search input, box-shadow | no shadow to inset 0 0 0 2px ink | 100ms, delay 0 | ease | none | CSS transition | shadow appears instantly | CDP rendered, 2 events |
| 7 | Hover a product card media | Zoom icon on featured media, opacity | 0 to 1 | 100ms, delay 0 | ease | none | CSS transition | icon always visible at 1 | CDP rendered, 1 event |
| 8 | Hover any solid button | Button background-color | #0C0D0D to a 200ms ease-in-out darkening toward #052C46 | 200ms, delay 0 | ease-in-out | none | CSS transition | instant colour swap | CDP rendered on the payment button, 1 event; CSS measured for theme buttons |
| 9 | Hover nav link | Link underline, text-decoration-thickness | 1px to 2px | 100ms, delay 0 (short duration token) | ease | none | CSS transition | instant | CSS measured, 4 declarations |
| 10 | Hover card | Card wrapper, box-shadow | flat to ink at 10 percent, offset 0, blur 0 to a hairline ring | 100ms, delay 0 | ease | none | CSS transition | instant | CSS measured, 8 declarations |
| 11 | Hover card image | Card media inner, transform scale | scale 1 to 1.03 | 500ms, delay 0 (long duration token) | ease | none | CSS transition | no scale | CSS measured, 2 declarations |
| 12 | Disclosure opens in footer or share row | Panel content, opacity and transform | opacity 0 to 1, translateY 8px to 0 | 200ms, delay 0 (default token) | ease | none | CSS transition | instant | CSS measured |
| 13 | Quantity stepper or variant change | Price and totals region, opacity | 0.4 to 1 | 400ms, delay 0 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | none | CSS transition | instant | CSS measured, 1 declaration |
| 14 | Slideshow or slider arrow, if a slider is added to the featured row on narrow screens | Track transform | one slide width per step | 150ms, delay 0 | ease-out for transform; ease for opacity crossfade at 150ms | horizontal only, scroll snap does the work | native scroll snap; free alternative Swiper, but native is preferred | instant jump between slides | CSS measured, 2 declarations |
| 15 | Any element with the motion-reduce utility under a reduced-motion preference | All transitions and animations | final state only | 0ms | none | none | media query | this row is the fallback itself | CSS measured, 4 reduced-motion blocks |

Notes for the builder: the three duration tokens are short 100ms, default
200ms and long 500ms; nearly every interface transition on the page uses
one of those three values with the ease keyword, so define them as CSS
custom properties and reuse them rather than inventing new timings. No
scroll-triggered reveal animations were observed: sections are simply
present as the visitor scrolls, and adding fade-up reveals would be a
departure from the reference. Script-side, an intersection observer exists
for lazy media and predictive search debouncing uses small timer values of
75ms, 100ms and 500ms (JS literal), but no script-driven easing curves,
springs or staggers were found; do not add a motion library for this page.

## Responsive

- At 990px and below the header navigation compresses, the three how-it-works
  columns keep three across until 750px, then stack with 32px gaps.
- At 750px and below: hamburger menu appears, account link hides, hero
  heading drops to 31.5px (measured rendered at 390 by 844), hero minimum
  height 520px, product row becomes a horizontal scroll-snap strip showing
  one full card and a peek of the next, featured product panel stacks with
  media first, footer columns stack, cart drawer takes the full width up to
  400px.
- At 390 by 844 the measured page height was about 7377px with no
  horizontal overflow; the build should land in the same neighbourhood with
  placeholder media at the specified aspect ratios, and must never scroll
  sideways.
- Touch targets stay at least 44px; the quantity stepper buttons are 44px
  squares even though their glyphs are small.
- The press ticker keeps its 50000ms loop at every width; only the number of
  visible wordmarks changes.

## What does not exist

- No cookie consent banner, no age-verification gate, no chat bubble, no
  discount pop-up, no countdown, no sticky add-to-cart bar.
- No video hero and no autoplaying media anywhere on the homepage; the
  tasting videos are mentioned in copy only.
- No customer reviews, star ratings, testimonial carousel or press quotes;
  the press band is wordmarks only.
- No blog cards, recipe section, estate story section or founder portrait
  on the homepage, even though the footer links to a blog.
- No currency switcher, language switcher or country selector in the header.
- No scroll-triggered reveal, parallax, cursor follower or page-transition
  effect; motion is limited to the table above.
- No real photography, real labels, real publication logos or real people;
  every visual is a labelled placeholder.

## Build

Build one self-contained page: semantic header, main and footer landmarks;
sections in the order specified; CSS custom properties for the palette and
the three duration tokens; vanilla JavaScript for the dropdown, search
modal with predictive filtering over an in-page array of the fictional
catalogue, cart drawer with add, remove and quantity logic kept in memory,
mobile menu drawer, share disclosure, quantity stepper and newsletter
validation. All overlays share one pattern: aria-expanded on the trigger,
Escape to close, focus moved into the panel on open and returned on close,
backdrop click to close, body scroll locked while any overlay is open. The
ticker duplicates its wordmark list exactly once and translates the track
by minus fifty percent over 50000ms linear infinite. Placeholder boxes carry
role img and an aria-label matching their visible label so assistive tech
announces the intended shot.

## Verify

- Header order, section order and footer order match the specification.
- Palette hex values and both font families are present; corner radius is
  zero on buttons, cards, inputs and media.
- Dropdown and search sheet animate opacity and translateY over 200ms;
  cart drawer slides over 200ms ease; floating labels move over 100ms ease;
  ticker loops in 50000ms linear and pauses on hover.
- Prices appear only in words; no currency symbol or code anywhere; no
  telephone number; contact addresses never end a sentence.
- At 390 by 844 there is no horizontal overflow, the hero heading is about
  31.5px, and the product row scrolls sideways with snap.
- With prefers-reduced-motion emulated, the ticker is static, overlays
  appear instantly and no element translates or scales.
- Keyboard only: every overlay opens, traps focus, closes on Escape and
  returns focus to its trigger; focus rings are visible throughout.
- Every image area is a labelled placeholder; no external image, logo or
  font file beyond the two named font families is requested.
