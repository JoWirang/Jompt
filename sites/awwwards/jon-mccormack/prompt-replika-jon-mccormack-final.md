# Forma Studio One — Nature Pattern Photography Galleries (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds gallery-first photography sites: white, almost no text, large square images in one horizontal strip.

## Goal
Rebuild the portfolio of Forma Studio One, a fictional conservation photography studio (formastudioone.example), as one `index.html`: entry splash, horizontal gallery home ("Patterns - Forma Studio One"), `#/contact-forma` ("Contact - Forma Studio One") and a 404 for `#/pricing`, `#/about`, `#/blog`, `#/careers` ("Page not found - Forma Studio One").

## Rules
- Copy text verbatim, including the typo "The page your are looking for cannot be found."
- No headline, intro copy or call to action on the gallery page. Titles appear only on hover.
- Photographs are labelled placeholder boxes in the observed colours; do not draw them.
- The contact form is not submitted. No prices, video, carousel, marquee, popup or cookie banner.
- Use a clean sans for navigation and an italic serif for "Contact" and "404".

---

# Replica Specification

## §1 Colours
White, black #111111; photo accents grey-blue #7A8A99, pale ice #CFE4F2, teal #2E7D7B, violet/gold #8A6FB0 / #C9A227.

## §2 Splash
Full-screen nature photo, white serif capitals "WONDER IS THE BEGINNING OF CARE" and button "Enter site" (labelled "Enter"). The photo differs between visits: flamingos in shallow pink water, then grey-blue aerial river and sand patterns. First visit shows it; the next reload shows "LOADING" then the splash; later visits go straight to the gallery.

## §3 Header
"Forma Studio One" left; right "PATTERNS" (bold), "NEWS", "TALKS", "BOOK", "BIO".

## §4 Gallery "Pattern galleries"
One screen, horizontal scroll, about four large squares visible, six galleries repeating: "Aerial Patterns", "Tiny Patterns", "Polar Patterns", "Small Patterns", "Patterns in Plants", "Familiar Patterns". Images: aerial river delta (grey-blue), microscopic plant cells (teal), polar ice (pale blue-white), abstract close-up (violet and gold). Hover shows the title in white.

## §5 Footer
Thin black rule; "FS" logo left; "CONTACT", "INSTAGRAM", "SUBSTACK", "NEWSLETTER" right.

## §6 Contact
Italic "Contact"; "Name*" with "First" and "Last"; "Email*"; "Message*"; "CAPTCHA" box "I'm not a robot"; "Submit".

## §7 404
Italic "404", "The page your are looking for cannot be found.", "Return Home".

## §8A Motion Table
| # | Motion | Trigger | Values | Status |
|---|---|---|---|---|
| 1 | "LOADING" on first reload | load | not recorded | verified |
| 2 | Splash photo changes between loads | load | — | verified |
| 3 | Gallery moves horizontally | scroll | scroll-driven | verified |
| 4 | Title overlay and image zoom | hover | 300ms ease; 900ms cubic-bezier(.16,1,.3,1); shadow 700ms | measured |

## Responsive
Breakpoints 768–850px: squares become about 78% of the width and the nav wraps.

## What Does Not Exist
Prices, video, autoplay, carousel, marquee, popup, cookie banner.

## Build
One `index.html`, inline CSS/JS, hash views, labelled placeholders. Reduced motion: no zoom, no fade.

## Verify
- A wheel gesture moves the strip sideways.
- The 404 keeps the typo.
