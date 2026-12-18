# Specification — Velora One

Site: https://veloraone.example. Visual observation 29 Nov 2026; terminal inspection 29 Nov 2026 (blocked by a "Verifying your connection..." challenge page).

## §1 Summary
- The real Velora One store could not be observed: all six addresses served the hosting platform's "store unavailable" page (fictional platform "Cartwright Cloud"). Branding, navigation, products, prices, testimonials, contact details and blog or careers content are unverifiable.
- Tab title "Store unavailable". No redirects.
- No cookie banner, modal, pop-up, sign-in wall or bot check.
- Main view: dark green-black background, "← Cartwright Cloud" at the top centre, white H1 "This store is currently unavailable.", underlined link "Start a free trial", bordered box with H2 "Are you the store owner?" and two lines (use the forgot-your-store feature for login trouble; contact Cartwright Cloud support to reactivate).
- No footer, no contact details, 0 video, 0 iframe, 0 decoded images.
- /contact differs: light template, no H1, hanging sign "WE'LL BE Back SOON!", H3 "veloraone.example is currently unavailable.", tab title "Something went wrong.".

## §2 Pages
| Page | Content |
|---|---|
| / | Dark error page |
| /pricing, /about, /blog, /careers | Same dark error page |
| /contact | Light error template, no H1 |

## §3 Behaviour
The page fits one viewport; scrolling by about 0.7 screen changes nothing. Home and reload return the same page. Fully static.

## §4 Colour and Type
Visual estimates only: very dark green-black background, white text; light background on /contact. Fonts not measured.

## §5 Motion
| # | Element | Duration | Status |
|---|---|---|---|
| 1 | Static error page | none | Not verified by CSS |
| 2 | 0 video in listing | — | Verified |
| 3 | No motion observed | — | Verified |

## §6 Notes
- Terminal blocked: the download returned a 10,503-byte challenge page; no CSS values are known.
- Wholesale replacement: if the real store is ever observed, replace the entire build.
