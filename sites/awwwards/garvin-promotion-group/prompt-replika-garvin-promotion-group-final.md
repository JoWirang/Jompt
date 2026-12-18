# FINAL PROMPT — REPLICA OF Kestrel Works Press

Rebuild the Kestrel Works Press website (https://kestrelworkspress.example) to match the original 1:1 — appearance, copy, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything. Build ONLY from this specification. Copy text verbatim. Do not change numbers/dates. Do not add sections, pages, text, buttons, forms, pop-ups, cookie banners, newsletters, or extra decorations not in the specification. Replace any video/WebGL/3D panels with labeled CSS panels and CSS animations rather than HTML `<video>` tags. Do not write three-letter currency codes in the build.

# REPLICA SPECIFICATION — Kestrel Works Press

- URL: https://kestrelworkspress.example
- Site type: Company profile / landing page — promotional fulfillment, rebate management, spiffs, and loyalty incentives agency
- Observation date: 27 Nov 2026 (00:17–00:26 +03); homepage opened, reloaded once, scrolled top to bottom section by section
- Note: hex values are visual estimates.

## §1. IDENTITY

- Site name: Kestrel Works Press
- URL: https://kestrelworkspress.example
- Site type: Company profile / landing page for promotional campaigns (rebate management, spiffs, loyalty incentives)
- Observation date: 27 Nov 2026 (00:17–00:26 +03), desktop viewport 1919×998
- Page titles: homepage title clean; five sub-paths return the custom dark blue 404 screen

## §2. SITE MAP

Long-scroll single-page homepage plus custom dark blue 404 error page for `/pricing`, `/about`, `/blog`, `/contact`, and `/careers` (no redirects).

| Page | URL | Observation Status |
|---|---|---|
| Homepage | / | Loaded |
| Pricing | /pricing | 404 ("404 Sorry :( Page not found") |
| About | /about | 404 (identical template) |
| Blog | /blog | 404 (identical template) |
| Contact | /contact | 404 (identical template) |
| Careers | /careers | 404 (identical template) |

- Header/footer navigation hints at Services, About us, Clients success, Contact us anchors/views.
- No cookie consent dialog appeared at any point.

## §3. COLOR PALETTE

Hex values are visual estimates complemented by measured stylesheet tokens below.

| Color | Estimated Hex | Used In |
|---|---|---|
| Deep royal blue | #0B2A8A | Hero background, Industries band, Testimonials, footer |
| Bright blue | #2E6BFF | Hero gradient, accent highlights |
| White | #FFFFFF | Section backgrounds, text over dark blue |
| Pale slate blue | #EAF0F8 | Light band background, sticky header after scroll |
| Neutral gray | #6B7280 | Body copy |
| Orange-red accent | #E8492F | Highlighted industry label, small dot accents |

## §4. TYPOGRAPHY

- Large, bold rounded grotesque sans-serif headlines (with key phrases highlighted in bright blue); clean regular sans-serif body text; underlined blue links in the footer.
- The `KWP` emblem features a dotted blue arc rising over the monogram letters `KWP`.

## §5. GENERAL LAYOUT

- Full-width sections with generous whitespace, left-aligned display headlines, circular cropped visual frames, horizontal arrow-controlled carousels, and a sticky header.
- Sticky header transitions cleanly: transparent with white ink and white `Let's Talk` pill over the hero → pale #EAF0F8 solid bar with dark blue ink and deep blue pill once scrolled.

## §6. SECTION ORDER PER PAGE

Homepage (top to bottom):
1. Header (sticky): left monogram `KWP` with dotted arc; nav links `Services` (with dropdown arrow), `About us`, `Clients success`; top-right pill button `Let's Talk`.
2. Hero: large blue/gray split headline `Welcome to Kestrel Works Press, a leading provider of rebate management, spiffs, and loyalty incentives` over radial/linear bright-to-deep royal blue backdrop, animated expanding ring/disc motifs, pill CTA `Discover our services`, and a labeled `Unable to play media` fallback motion box instead of an HTML video element.
3. Intro & Numbered Steps: `"At Kestrel Works Press, we specialize in designing and executing innovative promotional strategies that help businesses thrive in today's competitive market."`; `About Us` pill; three numbered circular-crop rows (`1. Custom rebate design`, `2. Cutting-edge technology`, `3. Heavy lifting`); full-bleed sand-sprout illustration banner with headline `Make your sales grow`.
4. Services Carousel (`01 /04`): horizontal carousel (`Item 1 of 4`, prev/next arrows, `See all cases` pill) featuring cards (`Strategy`, `Consumer`, `B2B`, plus an unverified placeholder slot 04 marked honestly).
5. Industries (dark royal blue #0B2A8A band): `Custom Kestrel Works Press for your industry` + repeating outlined industry list (`Automotive`, `Wine and Spirits`, `Sporting Goods`, `Consumer Products`, `Pharmaceutical`, `Consumer Electronics`, `Food & Beverage`) with orange-red `#E8492F` / `#f15928` active highlight.
6. Formula (`Step — 1`): `"Our formula for success is individualized for each client and customized to meet your specific business goals."`, `Step — 1: Strategic Planning & Needs Assessment`, carousel `Item 1 of 2` (step 2 marked unverified).
7. Clients Success Carousel (`01 /04`): `"No matter what industry you're in, when you work with KWP the result is always the same – success"`, three visible case cards tagged `Rebate fulfillment` & `Channel Incentives` (`Beverage Importer Runs Consumer Rebate with Charity Component`, `Large Tire Manufacturer Creates a Dealer Incentive Program`, `Consumer Products Brand Introduces New Product`, plus unverified slot 04).
8. Testimonials (dark blue band): `Let their opinion speak for us`, active spotlight quote from `Treadline Tire`, plus 8 circular partner badges (`Treadline Tire`, `AutoParts Direct`, `OpticCraft`, `Heritage Tire Co`, `Driveline North`, `Valley Vineyard`, `Dermalux Lab`, `Precision Sporting` — remaining quotes marked as partial excerpts per spec).
9. FAQ: `A few things you may want to ask us` — question 1 expanded by default (`Are rebate programs worth the effort versus extending a discount?`), questions 2 and 3 collapsed (`Should I go digital? Things to consider with digital rebates.` and `What type of reward options are best?`).
10. Closing & Partner Logo Strip: three circular panels alongside `"With years of experience and a proven track record, we have established ourselves as a trusted partner for companies looking to drive sales, engage customers, and build brand loyalty"` + client logo strip (`PoolCare Plus`, `Monogram O R`, `BioEsthetics`, `Sunbelt Athletics`, `Harvest Foods`).
11. Footer: giant white `Let's Talk` headline over blue disc artwork, `Let's Talk` pill, nav links (`Services`, `About us`, `Clients success`, `Contact us`), address (`100 Commerce Way, Suite 200`), phone (`+00 000 010 2208`), bottom `KWP` mark, `©2024 Kestrel Works Press LLC®`, and `Privacy Policy`.

Sub-paths 404 screen (`/pricing`, `/about`, `/blog`, `/contact`, `/careers`): solid dark blue page showing `404 Sorry :( Page not found` with bright blue `404` and buttons `Back to home` and `Discover our services`.

## §7. PER SECTION

- Numbered intro highlights custom rebate design, technology platform, and end-to-end fulfillment & compliance.
- Carousels preserve honest indicators (`Item 1 of 4`, `Item 1 of 2`) without fabricating unverified copy for unseen slides.
- No prices, fees, rates, or currency figures appear anywhere on the site (only phone number, suite address, and copyright year).

## §8. COMPONENTS & INTERACTIONS

- Preloader: initial dark royal blue overlay featuring the white `KWP` mark and animated 1s/1.8s dotted arc dots.
- Sticky header flips smoothly from transparent-over-hero to pale `#EAF0F8` bar on scroll, plus Services dropdown menu.
- Carousels use manual Previous/Next buttons without auto-advance.
- FAQ accordion toggles cleanly (`300ms ease-in-out`).

## §9. FLOWS

- Single-page smooth anchor navigation with 404 view toggle for testing `/pricing`, `/about`, `/blog`, `/contact`, `/careers`.

## §10. RESPONSIVE

- Desktop 1919×998 primary target with responsive stacking across `≤1900px`, `≤1366px`, `≤1280px`, `≤1024px`, `≤960px`, and `≤767px`.

## §11. WHAT DOES NOT EXIST

- Zero monetary figures, prices, or currencies anywhere.
- Zero numeric stat counters on homepage.
- Zero cookie dialogs.
- Zero HTML `<video>` autoplay elements.

## §12. NOT YET CERTAIN

- Unseen slide 4 in Services/Clients Success, Step 2 in Formula, full text of closed testimonials, and FAQ 2–3 answers remain unverified and marked cleanly as unverified.

### §8A. MOVEMENTS (ANIMATION) — PER-MOVEMENT TABLE

| # | Movement | Trigger | Behavior | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Preloader dark blue screen + white KWP dotted arc | Page load | Displays on initial view then fades cleanly | 1s / 1.8s ease infinite | V |
| 2 | Sticky header transitions transparent → pale solid bar | Scroll | Updates contrast cleanly after scrolling past hero | smooth state transition | V |
| 3 | Hero blue disc/ring motifs scale softly on scroll | Scroll | Parallax expansion inside hero composition | scroll-driven | V |
| 4 | Sand sprout panel scales toward full bleed | Scroll | Subtle frame scale entering viewport | scroll-driven | V |
| 5 | Industries outlined list highlights with orange-red accent | Scroll / Hover | Active industry lights up in #E8492F / #f15928 | smooth CSS transition | V |
| 6 | FAQ item 1 expanded by default | Load / Click | Accordion body height + opacity transition | 300ms ease-in-out + 200ms ease | V |
| 7 | Hero motion box labeled "Unable to play media" | Page load | CSS visual placeholder replacing video element | static fallback panel | V |
| 8 | Services carousel (`Item 1 of 4`) | Click | Manual Previous/Next controls | 350ms ease | B |
| 9 | Formula carousel (`Item 1 of 2`) | Click | Manual Previous/Next controls | 350ms ease | B |
| 10 | Clients Success carousel (`Item 1 of 4`) | Click | Manual Previous/Next controls | 350ms ease | B |
| 11 | Testimonial selector badges | Click | Highlights active client badge and updates quote | 1s ease-in | B |
| 12 | Header Services dropdown | Click | Opens dropdown panel | 200ms ease | B |
| 13 | Autoplay video | Page load | Not present | none | X |
| 14 | Carousel auto-advance | Page load | Manual arrows only | none | X |
| 15 | Cookie consent banner | Page load | Not present | none | X |

## TERMINAL INSPECTION — MEASURED CSS VALUES

- **Fonts:** Bold grotesque sans-serif ("PPMori Semi Bold", Helvetica, Arial, sans-serif). H1 scale: 82px (`>1900px`), 64px (`≤1900px`), 52px (`≤1024px`), 40px (`≤960px`).
- **Color tokens:** `#003c97` (deep blue 18×), `#1051b4`, `#fff`, `#f15928` (orange-red accent), `#d3d3d3`, `#686f7a`, alongside `#0B2A8A`, `#2E6BFF`, `#FFFFFF`, `#EAF0F8`, `#6B7280`, `#E8492F`.
- **Timings & radii:** Logo dots 1s/1.8s `ease infinite`; testimonial rings 1s `ease-in`; FAQ accordion 300ms `ease-in-out` + 200ms `ease`; transitions 200–650ms. Radii: 50% circles, 35px / 90px / 26px pills. Breakpoints `1900 / 1366 / 1280 / 1024 / 960 / 767px`.
