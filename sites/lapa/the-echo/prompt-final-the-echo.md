# Alder Systems 38 — Branding Book Launch Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds warm, minimal book-launch sites with an off-white page, near-black type, a single orange-red accent and a giant footer wordmark.

## Goal
Build a 1:1 replica of the Alder Systems 38 home page (aldersystems38.example), a fictional site for the branding book "Alder Systems 38 — How to Design Brands That Move Culture", as one self-contained `index.html` with nine sections. English copy verbatim. Sub-pages (/pricing, /about, /blog, /contact, /careers) are identical black 404 pages, described for reference.

## Rules
- Copy text verbatim; never invent praise quotes. Only the attributions are built, each with the note "quote text not verified".
- The hero has no H1: the big word "Alder Systems 38" is logo/image text, not a heading.
- Do not build the "Get the Book" block or any price (seen only before a reload, absent from the raw HTML).
- Colours: page #f8f8f8, text #121212, black #090909, accent #f9652f, darker accents #e14e1a / #c63e10, greys #2a2a2a, #767676, #ababab, #e5e5e5, #ededed. Fonts: bold and medium grotesk for display, neutral UI sans for text (generic stacks).
- Sizes: H1 55px, H2 40px, H3 26px; common radius 10px. Breakpoints 1600 / 1400 / 1200 / 1024 / 810.
- No video, no loader, no transitions or keyframes on the source. The cookie dialog is shown and closes with either button.

---

# Replica Specification

## §1 Identity
Tab title "Alder Systems 38 | How to Design Brands That Move Culture". Meta description: "A branding and professional development book for designers, creatives and marketers. Alder Systems 38 reveals a proven framework to create culturally relevant brands in music, tech and entertainment."

## §2 Header (fixed, transparent)
Logo "Alder Systems 38" at left; centre "How to Design Brands That Move Culture"; right "The Book", "The Author", button "Order Now".

## §3 Hero
Giant non-heading word "Alder Systems 38". Badge bottom-left "Lantern Books' Best Seller". Photo panel: red-brown earth with the book cover (cover text begins "HOW TO DESIGN BRANDS THAT …"). H2 "A book for those ready to stop shouting and start resonating." Intro "Elias Varne's first book, Alder Systems 38, shows how brands move beyond noise …" and "A brand is not a logo. It's a signal sent into the world — and what returns shapes its meaning."

## §4 As seen on
"AS SEEN ON": Mark Review, Swift Ventures, Maker Quarterly, Lorgnette, The Mark Journal, Rather Lovely, Formzine, Ink Monthly.

## §5 Culture
H2 "Culture rewards meaning, not noise." Summary copy: the brands we remember are not the loudest but the ones that listen most, becoming part of culture through a consistent, meaningful presence; that is what Alder Systems 38 is about.

## §6 Contributors
H2 "Contributors": Mattis Lindqvar, Lina Sörberg, Johan Nyfors, Jonas Alvström, Maria Bergvik, Sofia Nyhage.

## §7 Who should read this
H2 "Who Should Read This?" — "For founders, brand leaders, designers and strategists — anyone building a brand meant to be felt, not just seen."

## §8 Why this book matters
H2 "Why This Book Matters" — "In a world of noise, brands that listen — and respond with meaning — are the ones that last." Points: "01 Signal"; "02 Resonance" ("A brand's power grows when people use it to say something about themselves."); "03 Alder Systems 38" ("What returns is never the same as what was sent.").

## §9 More praise
H2 "More Praise", five attributions as H1: "— Sofia Nyhage, Quietbee"; "— Dalen Creatives" (twice); "— Pavan Mehrotra, Form Weekly"; "— Mattis Lindqvar". Each with a note panel "quote text not verified".

## §10 About the author
H1 "About the Author". Summary bio: Elias Varne is a brand strategist, creative director and founder of Studio Varne; 20 years helping brands find their voice and place in culture; Alder Systems 38 is his first book, distilling two decades of practice into one essential guide. Links "Read his full bio", "Read More".

## §11 Stockists
H1 "Stockists", 11 rows each with "Visit": Wordhouse Books — Stockholm / London; Bookroom Online — London / Global; Lesestube Nord — Munich / Germany; Libreria Lucerna — Milan / Italy; Pagina Prima — Madrid / Spain; Paperleaf — Stockholm / Sweden; Paper Lynx — Toronto / Canada; Margins — Melbourne / Australia; Quill and Company — Paris / France; Shoreline Book Store — New York / USA; Riverstones — London / UK.

## §12 Cookie dialog (bottom right)
"Cookie Settings" / "We use cookies to enhance your experience, analyze site traffic and deliver personalized content. Read our Cookie Policy." Buttons [Reject] [Accept].

## §13 Footer
Giant "Alder Systems 38"; "© STUDIO VARNE 2026"; "Media Kit", "Contact", "Imprint & Data Privacy", "STUDIO VARNE", "Newsletter", "Photos", "Network".

## §14 Reference: 404 pages
Black page, H1 "404" and "Page Not Found", "The page you're looking for doesn't exist.", link "Back Home". No header, footer or cookie dialog.

## §8A Motion Table
| No | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero, logo and book images pending then decoding | not recorded | not recorded | verified |
| 2 | Fixed transparent header | not recorded | not recorded | verified |
| 3 | Cookie dialog visible while scrolling | not recorded | not recorded | verified |
| 4 | Section reveal | not recorded (no keyframes in CSS) | not recorded | not verified |
| 5 | Loader | none | — | none exists |
| 6 | Button hover | no transition rules | — | none exists |

## Responsive
Below 810px: single column, header centre text hidden, stockists rows wrap, giant wordmark scales with viewport width.

## What Does Not Exist
No hero H1, no praise quote text, no prices or "Get the Book" block, no video, no loader, no hover transitions, no prefers-reduced-motion rules on the source.

## Build
One `index.html`, inline CSS/JS, generic fonts, gradient imagery for the hero photo and book cover, links "#". Cookie buttons hide the dialog. Honour prefers-reduced-motion.

## Verify
No `<h1>` in the hero; eight "As seen on" names; six contributors; five praise attributions with notes; eleven stockist rows; footer copyright exact; no external resources.
