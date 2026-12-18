# Signal Press Plus — Bespoke Whisky Pourer Product Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds cinematic, scroll-driven single-product sites with serif display type, bracketed labels and a gold scroll-progress bar.

## Goal
Build a 1:1 replica of the Signal Press Plus product site (signalpressplus.example): entry screen, long scroll homepage told in chapters, and a second Reserve view (`#/reserve`). One `index.html`.

## Rules
- Copy text verbatim, including the source typos ("behind of", "whiskey", "delilvered").
- No cookie banner, age gate or login. The entry screen is the only overlay. No audio is built (the silent path was observed).
- Colours: cream #f7f4ef, black #000, white #fff, gold accent #aa6419, progress track #41413e, maroon #6c1d24 / #4e1f27, grey #969696.
- Fonts: an elegant display serif for headings, a humanist sans for body (generic stacks). Section labels are small caps in square brackets.
- No video tags: chapter "video" frames are CSS gradient scenes that cross-fade on scroll.

---

# Replica Specification

## §1 Identity
Signal Press Plus — "The Signal Press Plus", a bespoke sterling-silver whisky pourer with a 24-carat gilded interior and barrel-aged oak bung, made in limited batches. Wordmark "Strell".

## §2 Entry screen
"Signal Press Plus. The Signal Press Plus." / "Let the music guide you as you explore our bespoke whisky pourer" / buttons "[ ENTER WITH MUSIC ]" and "[ EXPLORE SILENTLY ]". Hover turns a button gold. On entry a transition screen reads "Flow through Signal Press Plus / with a slow scroll".

## §3 Header
"PRODUCT", "Signal Press Plus SOCIETY", centred wordmark, "OUR STORY", "RESERVE", vertical-bar sound control; thin gold rule beneath. A gold progress bar sticks to the bottom of the viewport and grows with scroll.

## §4 Hero chapters
H1 "A Bespoke whisky pourer for / the Signal Press Plus". Four chapters with four thumbnails on the right edge (active one framed by white corner brackets):
- [CHAPTER 1] The Moment
- [CHAPTER 2] The Making — "Expertly hand crafted by skilled artisans."
- [CHAPTER 3] The Elements — "Made from sterling silver, / with 24-carat gilded / interior, and barrel-aged o…"
- [CHAPTER 4] The Ritual — "Elevating every Signal Press Plus to an / occasion"

## §5 [THE ORIGIN]
Lines slide horizontally and brighten grey→white: "Strell is evolved from Gaelic for 'stream' or 'flow'", "Pronounced 'sd-roo' with the sounds rolling together" + "PLAY" + waveform, "The name borrowed from Scottish Gaelic script", "It is the quiet ritual. It is the pause before the Signal Press Plus."

## §6 [A GUIDE TO YOUR POURER]
"Getting Acquainted", "Inside the oak presentation box", pill "Hover over a feature to explore", product photo with 4 hotspots. Cards: "Shaped to Signal Press Plus — The shape and funnel of the pourer achieves a perfect, controlled whisky Signal Press Plus." and "Protective Bung — The bung in the pourer protects the purity and aroma of the whisky. It is made from whisky barrel oak."

## §7 Society carousel
"For the considered Signal Press Plus"; centre card with maroon pill "READ BIO", "Pourer No. 06 / — ALDER VOSS"; grey side cards; arrows with a dashed line.

## §8 [OUR STORY]
Long text brightening on scroll, section flips black→cream: "Inspired by time spent on Isle Varra. The slow pace, the local craftsmanship and of course the Signal Press Plus of the whisky. A chef, a silversmith and a designer collaborating over many drams to turn a vision into reality. Craft becomes Art. Handmade and individually finessed by highly skilled artisans with a proud heritage in Dalemoor. These are heirloom pieces for generations."

## §9 Video section
"[OUR STORY]" / "From Concept to Craft to You" / "Discover the journey behind of our bespoke whiskey pourer" / "WATCH THE VIDEO" (static poster).

## §10 Join + footer
"Join the / next batch", "Each Strell pourer is handcrafted in limited batches. Reserve your / pourer, and follow its journey.", "RESERVE YOUR POURER". Footer: "THE TOP", "FAQS", "CONTACT US", "RESERVE YOUR POURER", "PICTUREGRAM"; wordmark "strell"; "© 2026 STRELL | KELLING MARROW LTD"; "BUILT BY NOD STUDIO".

## §11 Reserve view
H1 "Reserve Your Pourer", "[JOIN THE Strell SOCIETY]", "[ MADE TO ORDER]" "Reservation not off-the-shelf", five headings HANDMADE / ARTISAN CRAFT / EXCLUSIVE ORIGINALS / BESPOKE CRAFTSMANSHIP / PRIDE IN OUR PRODUCT, "[ NEXT ESTIMATED DISPATCH DATE]" "Easter 2027*", steps 01 "Pay the £50 deposit", 02 "Order confirmation", 03 "Settle the full balance", 04 "Pourer is delilvered", product "Strell whisky pourer" "£895* plus postage", MATERIALS "Sterling silver; 24-carat gold gilding; Barrel-aged oak; Soft leather", button "COMPLETE RESERVATION".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Entry reveal ([data-reveal], blur 2rem + scale 1.2 → sharp) | 1s; slider 2s delay 1s | cubic-bezier(1,.01,.43,.95); cubic-bezier(.4,-.01,0,.99) | verified |
| 2 | Hero chapters change on scroll | scroll-driven | none | verified |
| 3 | Origin lines slide + brighten | scroll-driven | none | verified |
| 4 | Our Story brighten + black→cream flip | scroll-driven | none | verified |
| 5 | Progress bar grows | all 1s | ease | verified |
| 6 | Guide hotspot card reveal | not recorded | not recorded | unverified |
| 7 | Entry button hover colour | not recorded | not recorded | unverified |

## Responsive
Only desktop was observed. On narrow screens chapters stack, thumbnails hide and the carousel shows one card.

## What Does Not Exist
Cookie banner, age gate, login, audio playback, real video playback, testimonials, newsletter form.

## Build
One `index.html`, inline CSS/JS, entry overlay, scroll-linked chapters, sticky progress bar, hash route `#/reserve`. Respect prefers-reduced-motion.

## Verify
- Entry screen with two bracketed buttons; four chapters with thumbnails; gold progress bar grows.
- Reserve view lists the four steps and "£895* plus postage".
- No external requests, no media tags.
