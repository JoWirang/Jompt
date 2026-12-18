# Harbor Craft 999 — Home Textiles E-commerce Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds quiet Scandinavian home-textile shops exactly as observed, without adding prices, quotes or copy.

## Goal
Build a 1:1 replica of Harbor Craft 999 (harborcraft999.example), a fictional Copenhagen maker of bedding, bath and home textiles. One `index.html` with hash views: home (`#/`), `#/pricing` and `#/blog` (the same "not available" page), `#/about`, `#/contact`, `#/careers`. Home tab title: "Welcome to Harbor Craft 999's Official Website | Harbor Craft 999".

## Rules
- Use only recorded text. Short strings (headings, buttons, names) are verbatim; long paragraphs recorded only as summaries are rendered as short neutral summaries.
- The home page main content has NO H1/H2/H3; the only H1 on home is inside the subscribe dialog. Do not add H1s to views that had none (contact, not-available pages).
- No prices anywhere; products are names only. No testimonials. No cookie banner.
- The subscribe dialog (not a cookie banner) appears on its own after scrolling down the home page and at the top of the not-available and careers views; it dims the page. It has an "X" close.
- Currency is written descriptively: "Country & Currency: US / US dollar".
- No `<video>`, `<img>` or `<iframe>`; images are gradient panels in soft textile tones.
- Colours: white/off-white page, near-black text, soft greys, dusk blue, stone and sand textile tones. Font: one neutral grotesk sans; generic stacks only.

---

# Replica Specification

## §1 Identity
Name "Harbor Craft 999"; site type: bedding and home textiles e-commerce; based in Copenhagen.

## §2 Announcement bar (all views)
"Enjoy complimentary shipping on all orders until midnight on 30 November".

## §3 Header
Logo "Harbor Craft 999" centred with category links (Bed, Bath, Clothing, Home) and utility icons (search, account, bag) as simple glyphs.

## §4 Home — hero panels
Two side-by-side hero panels; on first load the left panel stays white/empty (image pending) and the right shows pillows and bedding. Labels: "The holiday collection" — "Shop the collection".

## §5 Home — labelled image sections
"Harbor Craft 999 / Fieldnote", "Inspiring bedding combinations", "Inspiration for the home", "Clothing inspiration", "A guide to down – learn more"; link "Shop all".

## §6 Home — featured products (names only)
"Percale Duvet Cover in Dusk Blue", "Sateen Duvet Cover in Dusk Blue", "Terry Bathrobe in Beige", "Terry Bath Mat in Stone", "Terry Bath Mat in White", "Organic Cotton Sheet in Dusk Blue", "Terry Bath Mat in Charcoal", "Percale Fitted Sheet in Dusk Blue", "Terry Bath Mat in Sandstone", "Terry Bathrobe in Stone".

## §7 Home — category tiles
Bed, Fitted Sheet, Duvet cover, Pillowcase, Kids' bedding, Towels, Bathrobes, Bath mats, Sleepwear, Tops, Knitwear, Footwear, Swim, Blankets, Cushions, Candles.

## §8 Home — guides
"A Guide to Percale", "A Guide to Sateen", "A Guide to Flannel".

## §9 Subscribe dialog
H1 "Subscribe for 10% off your next order", field "Email", button "Subscribe", close "X"; a short consent line (summarised).

## §10 Footer
- "Keep in touch — Sign up to our newsletter and receive a 10% discount on your next order."; field "Enter your email".
- "Online support": Live chat (LIVE NOW), Contact, Trade enquiries, Return and exchange portal, Shipping and returns, Holiday services, Size guide, Care guide, Help center.
- "About us": About Harbor Craft 999, Stores, Careers, Stories, Stockists, ESG.
- "Connect with Harbor Craft 999": Instagram, Pinterest, Facebook, LinkedIn, Spotify.
- "Legal terms": Accessibility, Privacy policy, Cookies, Terms and conditions.
- "Country & Currency: US / US dollar"; "©2026 Harbor Craft 999. All rights reserved."

## §11 Not-available view (`#/pricing`, `#/blog`)
No heading. "We apologise. This page is not available.", "Explore all products", "Explore: Bed / Bath / Clothing", "Need help? Contact us".

## §12 About view
H1 "About Harbor Craft 999"; short copy "Harbor Craft 999 makes bedding and home textiles of the highest quality for a discerning customer." H2 "Our story" (summary: founded in Copenhagen in 2017 by Clara Holm, inspired by traditional craftsmanship; first products were bed linen and towels); H2 "Our purpose" (summary: high-quality natural materials, durable products, traceable supply chain); H2 "Our products" (summary: percale, sateen, broderie anglaise and organic cotton flannel, terry towels, home textiles and clothing in organic cotton, wool and linen). Category links: Bed, Bath, Clothing, Home.

## §13 Contact view
No heading; plain text: "Customer care is available:"; "Mon to Fri, 8am - 5pm, Sat 10am - 2pm (CET), Sun closed"; hello@harborcraft999.example (listed four times); "DK + 45 0000 0000"; "USA +1 (555) 010-2811"; "Alternatively, you can use our live chat below (when available)."

## §14 Careers view
H1 "Come work with us"; summarised intro (durable home products, Copenhagen head office with colleagues worldwide, a grounded and open workplace, a holistic approach to work and wellbeing, an inclusive workplace); "Here are a few current opportunities to join us:"; H2 "Head of Retail" — "Copenhagen, Denmark"; H2 "Unsolicited Applications" — "Copenhagen, Denmark".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Subscribe dialog appears, page dims | scroll / view load | verified | not recorded |
| 2 | Hero image pending, then decoded after scroll | load | verified | not recorded |
| 3 | Fade-in | dialog | measured in CSS | 0.2 s ease-out |
| 4 | Most common transition | hover | measured in CSS | 0.15 s cubic-bezier(.4,0,.2,1) |
| 5 | Skeleton shimmer | loading | measured in CSS | 2 s linear infinite |

No other motion was observed on the home page.

## Responsive
Measured breakpoints: 640 / 768 / 1024 / 1280 / 1536 px; the site supports reduced motion. Grids drop from 4–5 columns to 2 on small screens.

## What Does Not Exist
Prices, testimonials, cookie banner, videos, headings in the home main content, a contact-page heading.

## Build
One `index.html`, inline CSS and JS, hash routing with per-view titles, subscribe dialog with fade-in and "X" close, gradient textile panels, generic sans stack.

## Verify
- Announcement bar on every view; home has no main H1/H2/H3; ten product names, sixteen category tiles, three guides.
- Dialog appears after scrolling home and on entering the not-available and careers views.
- Contact view has no heading; About has H1 + three H2s; Careers has H1 + two H2s.
- No external requests, no `<video>`, no prices, no "USD" text.
