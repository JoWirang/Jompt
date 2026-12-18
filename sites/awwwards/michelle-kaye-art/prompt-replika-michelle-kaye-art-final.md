# Aurelia Lab Studio — Artist Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet, single-column artist portfolio sites in the style of a hosted site builder.

## Goal
Build a 1:1 replica of Aurelia Lab Studio, the fictional fine-art portfolio of a multi-disciplinary artist (logo "MK" in a peach circle). One `index.html` with hash routes: home (one long page), `#/about`, `#/contact`, and any other path (`#/pricing`, `#/blog`, `#/careers`) showing "We couldn't find the page you were looking for." English copy verbatim.

## Rules
- Colours (visual estimates): pale peach `#FADAC8` intro background, white header and footer, near-black `#222222` sans text, pink `#E87A90` and dark blue `#1E2A4A` in the hero photograph. Plain sans-serif, exact weights unverified.
- All photographs (hero IMG_1085.jpeg, three artworks, contact photo IMG_1069.jpeg, eight Snapgram tiles) are CSS gradient panels with a caption. The video is a static dark player panel labelled "Catch - Painting Desmond" with a "Show player controls" button; it never plays. No `<video>`, `<iframe>` or external image.
- No headline text over the hero. No prices anywhere; the contact page only offers "a quote" for custom work. Sizes in captions ("2inx2in") are sizes, not prices.
- No loader, spinner, carousel, timed animation, autoplay, marquee, pop-up or cookie banner. The only transition is a 150 ms ease-out colour change on links.
- Unverified: all nav targets other than About, Contact and Home, form submission, shop pages, mobile layout.
- Desktop only observed.

---

# Replica Specification

## §1 Header (white)
Left navigation "ABOUT THE ARTIST", "WORKS", "ART FOR PURCHASE", "APPAREL AND ACCESSORIES", "CONTACT"; centre text "Aurelia Lab Studio Art" with the peach "MK" logo; right "HOME".

## §2 Hero
Full-width photo panel of the artist in a white shirt beside an easel or frame on a pink and dark-blue background.

## §3 Intro (peach)
Heading "Aurelia Lab Studio". Short bio, paraphrased from the source: born and raised in Valmarin, Northmere, making art since childhood, working in many mediums. Three artwork photos side by side. A second short paragraph: a multi-disciplinary artist whose passion has always been art.

## §4 Quote
Heading "Art integrates itself into every aspect of my life." and "— Aurelia Lab Studio".

## §5 Video
Static player panel "Catch - Painting Desmond", button "Show player controls".

## §6 Social row
Round icons for email, Facepage and Snapgram with "hello@aurelialabstudio.example", "Facepage", "Aurelia Lab Studio".

## §7 Snapgram grid
Eight images. Captions recorded for four: "Building Bridges . .", "WE MATTER #together #quiet", "Poppyfields on a 2inx2in canvas", "Closed on Sunday.. still working on commissions at the moment, but I never shared my musician portrait". The other four captions were not recorded.

## §8 Footer
"Powered by Sitebuilder".

## §9 About page
Tab title "About — MK", heading "Aurelia Lab Studio", the same short Valmarin bio.

## §10 Contact page
Tab title "Contact — MK", heading "Contact", photo of a hand holding a brush over pink paper, text inviting enquiries for custom work with size, medium and subject for a quote. "Email" "hello@aurelialabstudio.example", "Facepage" "Aurelia Lab Studio", "Snapgram" "@Aurelia Lab Studio". Form: "First Name (required)", "Last Name (required)", "Email Address (required)", "Subject (required)", "Message (required)", button "SUBMIT" (does nothing).

## §11 Not found
"We couldn't find the page you were looking for."

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Link colour change | hover | 150 ms ease-out, unverified in use |
| 2 | Video playback | load | does not play |
| 3 | Nav targets, social links, form, shop pages | click | unobserved |
| 4 | Loader, carousel, autoplay, marquee, pop-up | n/a | do not exist |

## Responsive
Not verified; stack to one column under 800 px.

## What Does Not Exist
Prices, pricing / blog / careers pages (all not found), loader, carousel, autoplay, marquee, pop-up, cookie banner.

## Build
One `index.html`, inline CSS and JS, hash routing, no external resources, generic font stacks.

## Verify
- Hero has no overlaid text; intro is peach; the Snapgram grid has eight tiles.
- `#/blog` shows the not-found message.
