# Cedar & Linen Works — Premium Canned Spring Water, Scroll-Driven Company Profile (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds full-screen, scroll-driven brand experiences with large light headings, italic serif accents and a dark teal canvas.

## Goal
Build a 1:1 replica of the Cedar & Linen Works site: a single scroll-driven page of 7 chapters plus a contact view. Copy text verbatim. Do not change numbers or dates. Do not add sections, pages, text, buttons, forms, pop-ups, banners or decoration that the specification does not list.

## Rules
- Build only from the specification below. Copy text verbatim; keep every number exactly.
- Video, moving images, WebGL and 3D canvases become labelled panels with CSS animation. No `<video>` or `<audio>` tag.
- One self-contained `index.html`: inline CSS and JS only, no external files, fonts, images or requests. Generic font stacks only.
- Do not write three-letter currency codes. There are no prices anywhere on the site; do not invent any.
- Support `prefers-reduced-motion`.
- Hex values are visual estimates, not values read from a stylesheet. Font names are unknown.
- Desktop (1919x998) was the only observed viewport; mobile and tablet are unverified.

---

# Replica Specification

## §1 Identity
- Site name: Cedar & Linen Works. URL: cedarlinenworks.example.
- Type: company profile / premium canned mineral water shop. One full-screen scroll-driven page with 7 chapters plus a contact page.
- Observed 27 Nov 2026, desktop 1919x998.

## §2 Site map
One page plus contact. `/about` redirects to the homepage anchor `#flow-life` (chapter 02). `/pricing`, `/blog` and `/careers` are the same plain 404 ("This page could not be found."). `/contact` loads a form. No separate About page exists.
- Persistent header: wordmark "Cedar & Linen Works" top left; centre pill nav "Our Cedar & Linen Works", "Discover", "Community", "Contact" (the last three with a dropdown arrow); top right "EN / ES" (English selected) and a pale blue pill button "Shop Cedar & Linen Works".
- Vertical "Chapters" rail on the left: 01 "The beginning", 02 "The Cedar & Linen Works life", 03 "Location", 04 "The Nicoya way", 05 "Inside Cedar & Linen Works", 06 "Everyday freedom", 07 "Your Cedar & Linen Works".
- Bottom right at all times: "Play", "Sound Off" and a chat pill "Talk to Cedar & Linen Works". A small awards badge ("Honorable Mention") is partly visible at the right edge.
- The "Shop" link was not followed: do not invent shop prices. The Spanish version was not seen: the replica is English only.

## §3 Palette (visual estimates)
| Colour | Hex | Used for |
|---|---|---|
| Near-black teal | #0B1F22 | Home and contact background |
| White | #FFFFFF | Main text |
| Pale blue | #BFD9E8 | "Shop" button, "Send message", chat pill |
| Silver | #C9CDD2 | The can |
| Deep blue | #1B3A6B | Can swirl and leaf pattern |
| Turquoise | #2E9E9A | Ocean photo |
| Green | #3E7A3A | Banana-leaf / forest photo |

## §4 Typography
Large, light, wide sans-serif headings with an italic serif for the second line and accents ("Pure possibility.", "the feeling.", "flow."). Small, widely spaced uppercase eyebrow labels ("NATURAL COSTA RICAN SPRING Cedar & Linen Works", "01 / FEEL FREE"). The 404 view is plain white with small centred dark text.

## §5 Layout
Full-screen scroll-driven experience: one chapter per screen, large centred or left-aligned headline, small chapter rail at the left, centred pill header and a giant footer wordmark.

## §6 Section order
Loader "Preparing Cedar & Linen Works" -> header and rail -> Chapter 01 (hero plus 3 sub-slides) -> Chapter 02 (3 sub-slides) -> Chapter 03 Location (globe, "Our location.", 3 principles) -> Chapter 04 (3 sub-slides) -> Chapter 05 (mineral panel) -> Chapter 06 -> Chapter 07 -> Instagram "Follow the flow." -> footer. A dark privacy dialog "Your privacy. Your choice." sits bottom left on every page.

## §7 Sections

### Loader
First load only: "Preparing Cedar & Linen Works", "00%", an "Enter site" link and a progress bar. After a reload the hero appears directly.

### Chapter 01 — The beginning (hero)
- Eyebrow "NATURAL COSTA RICAN SPRING Cedar & Linen Works"; H1 "A world within."; sub-copy "Natural spring Cedar & Linen Works from Costa Rica. Still and sparkling. In aluminum cans."; right-hand italic "Pure possibility." with "FROM COSTA RICA. / INTO YOUR ELEMENT." and "01 / THE CAN".
- Centre: a large silver can with a deep-blue swirl and leaf pattern; label "NATURAL COSTA RICAN SPRING Cedar & Linen Works / 12 FL OZ (352 ML)". Link "Skip the introduction". Interactive region labelled "Open a world of nature — interactive can opening".
- Known discrepancy, copied as is: the can label says "12 FL OZ (352 ML)", elsewhere the page says "12 oz / 355 mL".
- Sub-slides: "A small click. A world opens." ("01 — The can", "A can that opens a world.", "Every opening. A new beginning."); "Let the outside in." ("02 — The first sip", "Still Cedar & Linen Works. First light.", "Fresh. Cool. Clean.", "Open the can"); "Back to what matters." ("03 — Nature, unfiltered.", "Clear air. Pure Cedar & Linen Works. Time that belongs to you.", link "EXPLORE Cedar & Linen Works LIFE") over a full-bleed waterfall/forest photo (a labelled panel in the replica).

### Chapter 02 — The Cedar & Linen Works life
- "Follow the feeling." ("01 / FEEL FREE", "Salt on your skin. Nothing on your mind.", "COSTA RICA / PACIFIC COAST") over an aerial photo of turquoise waves.
- "Made to move you." ("02 / IN MOTION", "Ride the wave of the day.", "NICOYA / PACIFIC COAST") over a surfer photo.
- "More life. Less hurry." ("03 / THE NICOYA WAY", "Live slower. Feel more.", "PURA VIDA / NICOYA PENINSULA"); the companion photo was not clearly seen.

### Chapter 03 — Location
- "One world. A different rhythm." ("FIVE PLACES. A DIFFERENT RHYTHM.", "Places studied for the longevity of their people. Our journey leads to Nicoya, Costa Rica.") with a stylised rotating globe and the list "Okinawa Japan", "Sardinia Italy", "Ikaria Greece", "Loma Linda California USA", "Nicoya Costa Rica".
- Active slide headlines seen: "Okinawa, Japan" 01/05, "Sardinia, Italy" 02/05, "Ikaria, Greece" 03/05, "Nicoya, Costa Rica" 05/05. Slide 04/05 (Loma Linda) was not seen as an active headline; it appears only in the list and as a globe marker.
- Then "Our location." ("NICOYA. OUR INSPIRATION.", "Cedar & Linen Works COSTA RICA / Nicoya Peninsula") and three principles: "01 Move naturally", "02 Stay connected", "03 Live with purpose".

### Chapter 04 — The Nicoya way
- "Where lives grow longer." ("01 / LIFE IN NICOYA"; body copy about a small peninsula and long life is partly hidden by the privacy dialog).
- "A different rhythm of life." ("02 / AN EVERYDAY WAY OF LIFE", "Walking. Growing food. Sharing a meal. In Nicoya, natural movement, traditional foods and close family ties are part of everyday life…") over a lush banana-leaf photo.
- "More years. More life." ("03 / A SENSE OF PURPOSE", "A 'plan de vida': a reason to greet each day…") over a coastal photo with palms and wooded hills.

### Chapter 05 — Inside Cedar & Linen Works
"Naturally balanced. In every sip." ("05 / Cedar & Linen Works, IN ITS ELEMENT", "Cedar & Linen Works STILL · 12 oz / 355 mL", "FROM NATURE. INTO YOUR GLASS.", "Spring Cedar & Linen Works from Costa Rica. Naturally occurring minerals, from the source into your glass.") over water being poured into a glass. Mineral panel: "Calcium 92.8 mg — Structure. Movement. Supports bones…", "Magnesium 5.28 mg — Muscles. Nerves.", "Potassium 5 mg — Balance, within.", "Silica 18 mg — The signature of the source." Footnote: "Natural composition per 355 mL can. Roles describe each mineral's general function…". These are mineral amounts, not prices.

### Chapter 06 — Everyday freedom
"Your own kind of freedom." ("06 / TAKE IT WITH YOU", "A little of Nicoya. Wherever life takes you.", link "Find your Cedar & Linen Works", partly hidden by the privacy dialog) over a photo of a woman drinking from a can beside the Pacific.

### Chapter 07 — Your Cedar & Linen Works
"A whole world. / Inside this can." with a big silver can centre-right, "Cedar & Linen Works STILL · 12 oz / 355 mL", "Cedar & Linen Works SPARKLING · 12 oz / 355 mL", "Taste a world in every sip."

### Instagram — "Follow the flow."
"THE Cedar & Linen Works LIFE, ON INSTAGRAM", "@Cedar & Linen Works / A little everyday inspiration", "01 — 05", "Little moments. A world of Cedar & Linen Works." Five posts: "A little everyday freedom" — Sep 30 — Reel; "Drink with purpose" — Sep 28 — Photo; "A world within reach" — Sep 27 — Reel (can on a dark background, "cedarlinenworks.example / NOW OPEN"); "Good things, on ice" — Sep 23 — Gallery; "Purity in motion" — Aug 26 — Photo. "Previous posts" / "Next posts" controls are present but non-functional (listed as disabled); do not claim autoplay.

### Footer
Giant faint watermark "Cedar & Linen Works", "NICOYA, COSTA RICA", "Back to the beginning", "Purity In Motion." ("Cedar & Linen Works perfectly balanced by nature, sourced from Nicoya, Costa Rica."), "Shop Cedar & Linen Works", help links "Share Your Flow", "Wall of Love", "Contact", "Press", "Sponsorships", "FAQ", "The Foundation", "Sparkling waiting list". Newsletter "Cedar & Linen Works JOURNAL — Stay in the flow." ("News from Cedar & Linen Works, straight to your inbox.", email field "you@example.com", "Subscribe", "By subscribing, you agree to receive emails from Cedar & Linen Works. Unsubscribe at any time."). Social links Instagram, TikTok, Facebook. Legal: "Privacy Policy", "Terms of Service", "Legal notice & contact", "Cookie settings", "Website by Studio Tern", "©2026 Cedar & Linen Works Inc."

### Privacy dialog (every page)
Dark dialog "Your privacy. Your choice." with "Essential only" and "Accept", bottom left; the buttons do nothing.

### Contact
Title "Contact Cedar & Linen Works | We're here to help". Dark page: "GET IN TOUCH", H1 "A conversation. A world of possibilities.", "Questions about our Cedar & Linen Works, an order or wholesale? The Cedar & Linen Works team is here to help.", "We're on the other side." ("Our team aims to reply within two business days. For a product inquiry, include your order number and the batch information printed on the base of your can."), link "Find answers in our FAQ". Form (never submitted): "How can we help?" dropdown ("General inquiry", "Order or product support"), "First name", "Last name", "Email", "Phone (optional)", "Your message", "Cedar & Linen Works will use the contact information you provide to respond to your inquiry.", pale blue button "Send message". No email address or phone number is shown. Below: the same Instagram section and footer.

### 404 (x3)
Plain white: "404" and "This page could not be found." (the second line rendered with overlapping letters in the capture; do not copy that as a feature). No header or nav.

## §8 Components and interaction
Loader with percentage and "Enter site"; scroll-driven chapter transitions; a can that grows and turns with scroll; a globe that turns past the five places; photos that fade in once scrolling settles; an Instagram strip with non-functional controls; "Play" and "Sound Off" controls (sound off by default) with no real media. Hover effects were not tested.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Loader | Page load | "Preparing Cedar & Linen Works", percentage, "Enter site", progress bar, then the hero | release 0.3s ease after 4s; bar 0.25s ease | Verified |
| 2 | Chapter fade/slide in | Scroll | Chapters fade and slide in | 0.8s both; hero-in 1.1s cubic-bezier(.2,.8,.2,1) | Verified |
| 3 | Can grows and turns | Scroll | Can scales and rotates with scroll | not recorded | Verified |
| 4 | Globe turns past the five places | Scroll | Globe rotates as you scroll on | not recorded | Verified |
| 5 | Photos fade in | Scroll | Full-bleed photos fade in after scroll settles | 0.8s both; opacity 1s ease | Verified |
| 6 | Instagram carousel | Click / auto | "01 — 05" with Previous/Next listed as disabled | cards arrive 0.65s both | Unverified |
| 7 | Autoplay video | Load | None seen; replica has no video | n/a | Does not exist |
| 8 | Hover effects | Hover | Not tested | 180-250ms (generic) | Unverified |
Other measured loops: molecule-breathe 8s ease-in-out alternate; deep-tide 28s/32s; water-light 24s; bird-crossing 35s linear; water-carry 3s linear; nicoya-light 2.4s.

## Responsive
Desktop only was observed. Headline size clamps 56-106px on desktop and 42-52px on mobile, with the main breakpoint at 700px; stack to one column below it.

## What Does Not Exist
Prices, currency symbols or monetary amounts; a separate About page; an email address or phone number on the contact page; any visibly playing autoplay video; a cart or checkout.

## Build
One `index.html`, inline CSS and JS, no external resources. Chapters as full-screen blocks with scroll-based reveal, CSS-drawn can and globe, labelled photo panels, a non-functional carousel and privacy dialog, and a contact view reached by hash route.

## Verify
- The can label reads "12 FL OZ (352 ML)" while chapters 05 and 07 read "12 oz / 355 mL".
- Mineral values read 92.8 mg, 5.28 mg, 5 mg and 18 mg; no price appears anywhere.
- The five Instagram dates read Sep 30, Sep 28, Sep 27, Sep 23, Aug 26.
- Reduced motion shows everything static.
