# Meridian Studio 71 — Furniture Brand Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds minimal Scandinavian-style furniture brand sites with exact fidelity, including their empty and broken states.

## Goal
Build a 1:1 replica of Meridian Studio 71 (meridianstudio71.example), a fictional furniture and homeware brand, as one `index.html`: the home page plus a shared 404 view for `/pricing`, `/about`, `/blog`, `/contact`, `/careers` (hash routes `#/pricing` etc.). Home tab title: "meridianstudio71.example – latest products, designer news and retailer info". Observed in a browser on 28 Nov 2026; CSS measured by terminal.

## Rules
- Use only observed text; add nothing. Short strings verbatim, long paragraphs summarised.
- No H1 anywhere on the site. The home page has no H2 either.
- Below the header the home page stays a blank white page: no image, heading or body copy became visible even after five scrolls and a reload. The six H3s and the footer exist only in the page listing (not visible): build them but keep them visually hidden (accessible only), with a short note.
- A pale blue strip bottom-right after reload shows only "Want to stay in the loop?" (truncated).
- 404 views: a centred cookie modal (no visible close) covers the middle of the page on /about, /blog, /contact, /careers; NOT on /pricing.
- No prices, testimonials, videos or iframes. Fonts: a grotesk sans for UI, a transitional serif for editorial; use generic stacks. Support `prefers-reduced-motion` (the source has none; add it as a safe default).

---

# Replica Specification

## §1 Identity
Fictional brand "Meridian Studio 71". White background, black text, small uppercase sans navigation, a large wordmark. Most common radius 50% (round icon buttons); most common font-size .75rem.

## §2 Header
Navigation "PRODUCTS", "NEWS", "INSPIRATION", "PROFESSIONALS", "FIND STORE", a search icon, and the large wordmark "Meridian Studio 71" — the only copy visible on the home page.

## §3 Home body (blank)
Blank white area under the header. Listed but invisible H3s (trailing " /" as listed): "GIFTS FROM Meridian Studio 71 /", "DRIFT SOFT LOW ARMREST WITH REMOVABLE COVER /", "CANDLES AND CANDLEHOLDERS /", "SLOW HOLIDAY MORNINGS /", "OLDMARK MANOR, LINDVIK (NORTHMERE) /", "PIVOT CHAIR BY ARI SOLBERG /". No prices.

## §4 Stay-in-the-loop strip
Pale blue strip bottom-right: "Want to stay in the loop?" (truncated).

## §5 Footer (listed, invisible on home)
"Harbour Row 3, 0000 Fernvik, Northmere", "+00 0000 0000", "Vat nr 00000000", "Part of the Halden Group collective"; links "ABOUT", "B2B", "CAREER", "CONTACT", "DESIGNERS", "CATALOGUES", "DIGITAL LIBRARY", "VIDEOS", "Meridian Studio 71 STORES", "Meridian Studio 71 OFFICES & SHOWROOMS", "PRESS", "SUSTAINABILITY", "SELECT COUNTRY", "PRIVACY NOTICE", "COOKIE NOTICE", "COOKIE SETTINGS"; "FOLLOW US": LinkedIn, facebook, instagram, Pinterest, Vimeo, Newsletter. No email in the footer. On /about, /blog, /contact, /careers the footer is visible (on /contact very faint behind the dialog).

## §6 404 view
Tab title "Page not found". H2 "WHOOPS WE MESSED UP!". Copy: "The page you were looking for could not be found...", "You can always use our Search Function to find our products.", "Please do not hesitate to get in touch if you need help: hello@meridianstudio71.example", "404". On /pricing: only the 404 text with white space below.

## §7 Cookie modal (404 pages except /pricing)
Centred modal, no visible close. H2 "At Meridian Studio 71, we respect your privacy"; body summarised (cookies for necessary functions, statistics and marketing; choose your settings). Buttons "Only Necessary Cookies", "Accept All Cookies", "Cookies Settings".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Page fade-in (pageFadein) | 2s (measured) | not recorded | Verified |
| 2 | Spinner (spinning) | 1.2s infinite (measured) | not recorded | Verified |
| 3 | Search animation (searching) | 4s infinite (measured) | ease | Verified |
| 4 | Most common transition (transform/opacity, delays 100/200/250ms) | 400ms (measured) | ease | Verified |
| 5 | Cookie modal on 404 | not recorded | not recorded | Verified (appears) |
| 6 | Motion on home | none observed | — | Verified |

## Responsive
Breakpoints in source: min-width 640px, 768px (most used), 1024px; max-width 768px. Collapse the nav into a menu label under 768px.

## What Does Not Exist
H1, visible home content, prices, testimonials, video, email in the footer, a cookie modal on home or /pricing.

## Build
One `index.html`, inline CSS/JS, hash routing, visually-hidden listing content, no external requests.

## Verify
- Home: header + wordmark only, blank white below, blue strip bottom-right.
- `#/about` shows the 404 plus the centred cookie modal; `#/pricing` shows the 404 without it.
- No `<h1>` in the document.
