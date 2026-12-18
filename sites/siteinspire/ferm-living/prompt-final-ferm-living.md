# Vespera 730 — Danish Design Homeware Store (1:1 Replica Prompt)

## Role
Rebuild the Vespera 730 storefront (`https://vespera730.example`) as a faithful, self-contained replica of the Black Friday state observed on 28 Nov 2026. This is a reference reconstruction, not a redesign.

## Goal
One `index.html` with hash views: the homepage; one shared branded 404 for `#/pricing`, `#/about`, `#/blog` and `#/careers`; and a plain unbranded error page at `#/contact`. Tab title: `Vespera 730 | Danish design | Vespera 730`.

## Rules
- Use only this prompt and `spesifikasi-ferm-living.md`; do not browse or copy source assets.
- Use only observed copy. Short strings (headings, buttons, prices, names) are verbatim; long paragraphs are summarised. No testimonials.
- The homepage has no H1. Section titles are plain text/links, not headings. Never add an H1 to a view that had none.
- No `<video>`, `<audio>` or `<img>`; product and room imagery are CSS panels. Inline CSS and JS only, no network requests, generic serif/sans stacks.
- Currency selector text is written descriptively as `US dollar`; prices are in EUR exactly as listed.
- The cookie banner and the country-selector panel were observed and never dismissed; build both with working close buttons.
- Support keyboard use, narrow widths and `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Danish-design homeware. Warm off-white and cream surfaces, near-black ink, muted sand/grey product tiles, an elegant display serif for headlines with a clean sans for UI. Most common transition 0.3s cubic-bezier(.4,0,.2,1).

## §2 Announcement
`Due to busyness, you may expect longer delivery times` with counter `1/ 4` (rotation timing was not observed; keep the message static).

## §3 Hero
`Black Friday` / `Up to 40% Off*` / `Celebrate Black Friday with up to 40% off selected designs.` / button `Shop Black Friday`.

## §4 Section titles (plain text, not headings)
- `Black Friday - the classics` — `These are the pieces we reach for again and again.`
- `The Holiday Collection` — `Ornaments, candle holders, and everything for a home filled with wonder.`
- `Kitchen Essentials` — `Everyday essentials, made to be gathered around.`
- `Gift Guide` — `Gifts for hosts, homebodies and everyone in between.`
- `Rooms` — `Browse our world of rooms, from cosy nooks to sunlit kitchens.`

## §5 Black Friday products (sale / was / saving)
Vala Beanbag - Natural EUR 599 / EUR 749 / Save 20%; Ribbon Glass - Mist Green / Smoked Grey / Clear EUR 34.95 / EUR 49.95 / Save 30%; Bubbles Candle Holder - Amber EUR 27.96 / EUR 34.95 / Save 20%; Hanging Ornament - Small Ribbon - Brass / Small Star - Brass EUR 10.96 / EUR 13.95 / Save 21%; Bova Bowl - Ø15 - Off-White EUR 13.96 / EUR 17.95 / Save 22%; Bova Pitcher - Off-White EUR 30.36 / EUR 38.95 / Save 22%; Bova Plate - Ø24 - Off-White EUR 13.96 / EUR 17.95 / Save 22%; Bova Cup - Ø8.5 - Off-White EUR 11.16 / EUR 13.95 / Save 20%; Ribbed Glass Candle Holder - Large - Smoked Grey EUR 41.96 / EUR 52.95 / Save 21%; Desert Chair - Bouclé - Natural EUR 2,699 / EUR 3,395 / Save 20%; Owl Wall Hook - Natural EUR 43.96 / EUR 54.95 / Save 20%.

## §6 Social and offers
H2 `#livingwithvespera` — `Follow us and share your home with #livingwithvespera` (image strip). Also `Free EU delivery on orders over EUR 150`; newsletter `Sign up and take 10% off` / `10% off your first order`.

## §7 Cookie banner and country selector
- Cookie banner (bottom strip): H2 `This website uses cookies`; short consent body (summarise: cookies personalise content and ads, provide social features and analyse traffic, shared with partners); `Show details >`; `Consent manager by Example`; buttons `Allow all cookies`, `Customize >`, `Use necessary cookies only`, close `X`.
- Country panel (dims the page, appears on scroll below the Holiday Collection): H3 `Are you in the right place?`; `You are currently visiting vespera730.example`; `For delivery to United States, visit vespera730us.example`; buttons `Visit vespera730us.example`, `Stay on vespera730.example`.

## §8 Footer
`Free shipping on EU orders above €150*`; `Sign up and get 10% off of your first purchase`; `We would love to help you`; `Call us at +45 0000 0000`; `Vespera 730 ApS CVR No. 00000000`; payment/shipping marks Visa, Mastercard, MobilePay, PayPal, Klarna, GLS; language/currency `English / US dollar`. Footer link spelled `Career`. No email or postal address.

## §9 Subpage states
- Branded 404 (`#/pricing`, `#/about`, `#/blog`, `#/careers`): H1 `Life’s not perfect...` only; `We're sorry, this page no longer exits. Try using our search bar to find what you are looking for.` (keep the typo "exits"); room links: The Kids' Room, The Vespera 730 Room, The Kitchen, The Hallway, The Bedroom, The Office, The Dining Room, The Bathroom, The Green Space, Vespera 730 Classics, The Holiday Collection; large empty white area; no cookie banner on top.
- `#/contact`: plain unbranded error, no H1/H2: H3 `What happened?`, H3 `What can I do?`, `Something went wrong.`, `404 Not Found`, link `Return to the previous page.`

## §8A Motion Table
| No. | Element | Duration | Easing | Status |
| --- | --- | --- | --- | --- |
| 1 | Country panel appears, page dims | not recorded | not recorded | Observed |
| 2 | Images pending, then decoded | not recorded | not recorded | Observed |
| 3 | fadeIn | 0.1s / 0.3s (0.1s delay) | ease-in-out | Measured in CSS |
| 4 | slideIn | 0.5s (0.25s delay) | ease-in-out | Measured in CSS |
| 5 | Most common transition | 0.3s | cubic-bezier(.4,0,.2,1) | Measured in CSS |
| 6 | Homepage motion | none observed | — | Observed |

## Responsive
CSS breakpoints 600, 768, 992, 1024, 1440, 1920px; reduced-motion rules exist. Below 768px product grid goes to two columns, room links wrap, footer stacks.

## What Does Not Exist
No H1 on the homepage or `#/contact`, no testimonials, no video, no footer email or postal address, no styling-session value (truncated, not quoted).

## Build
Single file; hash router; product grid with CSS-shaped objects; bottom cookie strip; dimming country modal triggered once on scroll; branded 404 with room-link list.

## Verify
Heading counts per view as specified; every price exact; no network requests; panels dismissible by keyboard (Escape); layout holds at 360px.
