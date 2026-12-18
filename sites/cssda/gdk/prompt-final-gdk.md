# Ridgeline North — Kebab Restaurant Chain Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds bold, dark fast-casual restaurant sites 1:1: a night-city hero with a giant letter, wide grotesque headings, an orange accent, a country-selector modal and an orange cookie banner.

## Goal
Rebuild Ridgeline North (https://ridgelinenorth.example), a fresh-to-order kebab chain, as one `index.html` for the US homepage (/us). Observation was blocked by the country modal, so the lower sections come from the page listing; rebuild them from the headings and summaries below without inventing extra copy.

## Rules
1. Copy every heading verbatim. There is no H1 anywhere; the section titles are H2s and each is built once (the source repeats them in hidden DOM copies).
2. Add nothing: no prices, no testimonials, no address, phone or email, no video.
3. The country modal "PLEASE SELECT YOUR COUNTRY" and the orange cookie banner exist on the source and are rebuilt. The source modal has no close control; in the build, picking a country closes it, and the cookie buttons dismiss the banner.
4. Colours (measured): page #0a0a0a, text #ffffff, orange #ff6b00 (ORDER NOW and accents), cookie banner orange #ff7a1a.
5. Fonts: generic stacks only — a wide heavy grotesque for headings, a standard grotesque for body.
6. Container max-width 1280px with 16px side padding.
7. Motion: transitions all .4s cubic-bezier(0.215,0.61,0.355,1); top .6s same curve; modal fade-in .2s ease-out; slide-in .85s cubic-bezier(0.16,1,0.3,1). Add `prefers-reduced-motion` handling (missing on the source).
8. Imagery: CSS gradients and inline SVG only.

---

# Replica Specification

## §1 Identity
Ridgeline North — page title "Ridgeline North Kebab | Enjoy the Taste of Ridgeline North". Fresh-to-order kebabs: premium lean meat, hand-made waffle bread, locally sourced vegetables and signature sauces. All routes redirect under "/us" (blog → /us/latest-news, contact → /us/contact-us).

## §2 Header
Pill button "ORDER NOW" (orange) on the left, centred logo "Ridgeline North", on the right "USA" with a location pin and a dropdown arrow, plus a hamburger icon.

## §3 Hero
Dark night-city skyline, a huge white letter "G" on the left, glowing orange and yellow shapes, the start of the next heading ("KEBA…") peeking in at the bottom right, and a vertical "SCROLL" label on the right edge.

## §4 KEBABS DONE RIGHT
H2 "KEBABS DONE RIGHT".

## §5 THE KEBAB OF THE FUTURE
H2 "THE KEBAB OF THE FUTURE". Summary copy: forget what you thought you knew about kebabs — fresh-to-order food with premium lean meat, hand-made waffle bread, locally sourced vegetables and signature sauces.

## §6 FUEL UP
H2 "FUEL UP". Summary copy: choosing is the hardest part — the O.G. kebab, boxes on the go and the different Doner 2.0 menu. Products: "O.G. Kebab", "Doner 2.0". Links: "OUR MENU", "OUR FOOD", "RESTAURANT LOCATOR", "OFFERS", "OUR APP", "LATEST NEWS", "JOIN US".

## §7 WHY HIDE IT?
H2 "WHY HIDE IT?". Summary copy: an open kitchen, meat carved fresh, vegetables prepared fresh, and signature sauces made in store every day.

## §8 NOTHING BEATS A DINE-IN DONER
H2 "NOTHING BEATS A DINE-IN DONER". Summary copy: grab a stool, a booth or a table as a place to rest and refuel.

## §9 Footer
H5 "Sign up to our newsletter" with "Email Address *" and "Submit". Links: "HALAL CERTIFICATE", "PRIVACY POLICY", "COOKIE POLICY", "CONTACT US", "ALLERGENS INFO", "FRANCHISE ENQUIRIES", "MEDIA ENQUIRIES", "MODERN SLAVERY STATEMENT". "© RIDGELINE NORTH 2026", "SITE CREDIT:", "THE MAKING ROOM". No address, phone or email.

## §10 Country modal
Centred over a dimmed page: logo "Ridgeline North", orange flaming globe graphic, H2 "PLEASE SELECT YOUR COUNTRY", links "UK", "IRELAND", "UAE", "SWEDEN", "CANADA", "USA", "SAUDI ARABIA".

## §11 Cookie banner
Full-width orange bar at the bottom. Text (summarised on the source): accepting enables essential site functions, personalised marketing and content, and traffic analysis; settings can be changed at any time. Buttons "Customize", "Deny All", "Accept All", "Close Consent Banner"; toggle "Do Not Sell or Share My Personal Information"; links "View Policy" and "Partner Privacy Policy".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Header position | not recorded | — | unverified (scroll locked) |
| 2 | Verification spinner | not recorded | — | unverified |
| 3 | Modal fade-in | .2s | ease-out | verified (CSS) |
| 4 | Slide-in | .85s | cubic-bezier(0.16,1,0.3,1) | verified (CSS) |
| 5 | Spinner rotate | 2s infinite | linear | verified (CSS) |
| 6 | General transition | .4s | cubic-bezier(0.215,0.61,0.355,1) | verified (CSS) |
| 7 | Top transition | .6s | cubic-bezier(0.215,0.61,0.355,1) | verified (CSS) |
| 8 | Video | — | — | none on the source |

## Responsive
Only desktop observed. Under 800px: headings scale with clamp(), the product pair stacks, the footer links become one column, the cookie buttons wrap.

## What Does Not Exist
H1, prices, testimonials, contact details, video, iframes. The hosting verification interstitial ("One moment, please...") is not part of the site and is not rebuilt.

## Build
One `index.html`, inline CSS and JS. Modal shown on load with page scroll locked; choosing a country unlocks scrolling. Cookie banner dismissable. Section reveal with IntersectionObserver and a 1.4s fallback.

## Verify
No H1; six H2s in order; modal with seven countries; orange cookie banner with four buttons; footer "© RIDGELINE NORTH 2026"; no external requests.
