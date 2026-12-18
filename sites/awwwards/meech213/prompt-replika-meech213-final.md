# Sable & Co Works — Photography and Film Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds image-led portfolio sites from observed facts only.

## Goal
Build a 1:1 replica of Sable & Co Works, the fictional photography and film portfolio of Calder Voss ("Sable & Co Works | Photography and Film by Calder Voss"). One `index.html` with hash-routed views: home, photo, video, about, book and a photo project page (`#/photo/vella`). English copy verbatim.

## Rules
- In the observation session the site's images did not render at all (0 decoded images), and every video reported "Unable to play media." So photos and frames are plain dark grey squares with the project name in italic serif in a corner; videos show the label "Unable to play media." No `<video>` tag, no external images.
- The home page that was actually visible is almost empty: light grey background, the italic serif line "IT'S SABLE'S TIME" at top left and a small dot with two thin hands bottom centre. Nothing else is visible there (no hero image, logo, nav, footer). The nav, "Menu" button, 42 project links and footer exist only in the page code; do not show them on home.
- Subpages share a chrome: logo "213 SABLE" top centre, "IT'S SABLE'S TIME" top left, social stack top right ("EMAIL", "TWITTER", "FACEBOOK", "INSTAGRAM"), and a clock-dial menu at the bottom ("HOME", "PHOTO", "VIDEO", "ABOUT", "BOOK"): active page dark, others pale grey; the two hands point at the active label.
- Colours (estimates): light grey `#E9E9E9` home, dark grey `#3A3A3A` cards, near-black `#111111` text, pale grey `#BFBFBF` inactive labels, white subpages. Display type is italic serif; nav, filters and labels are uppercase sans. Sizes and weights were not recorded; do not guess them.
- No loader, no cookie banner, no pop-up, no modal. No prices or amounts anywhere.
- Unverified: filter behaviour, Prev/Next behaviour, form submission, hover effects, scroll reveal, carousel, whether the hands show real time, mobile and tablet. Do not invent them (the form does nothing on submit).

---

# Replica Specification

## §1 Identity
Site "Sable & Co Works", portfolio of photography and film. Pages: home, photo, video, about, book, photo project.

## §2 Photo page
Filters "ALL", "BEAUTY", "BRANDS", "ARTISTE", "FASHION", "MAGAZINES" (98 project links in the source). Cards sit in slanted rows, names in italic at a corner: "Vella Q" (links to the project page), "Sophia S".

## §3 Video page
65 projects in the source; first "Dina Camber", also "Brenna Hale", "Luna", "ROWAN NUMBER". Each card shows "Unable to play media."

## §4 Photo project page
"VELLA Q", "Scroll to view", counter "Showing 01 of 20" (scrolling moves it up, to "07/20" in the observation), heading "Photographs in VELLA", 20 image squares, then "Prev" (Chi V) and "Next" (Sophia S).

## §5 About
"Calder Voss is the name, the Artist & CEO of Sable & Co Works. Owner of SableStudios. Based in Valmarin and relocating to Port Halden fall 2026." then a mission paragraph that begins "My mission is to be a vessel and create timeless art…" (only the start was recorded). A portrait did not render.

## §6 Book
Heading "BOOK". "Deposits are required to save and confirm the date of booking." "If cancelled, the deposit is NON-REFUNDABLE." "All deposits are taken from Payline, Cashbox, and Zipsend." "Zipsend - hello@sablecoworks.example" "Payline - hello@sablecoworks.example". "* Raw images are available for purchase." "*Rates may vary based on the specific needs of clients." Form: "FIRST NAME *", "LAST NAME *", "EMAIL ADDRESS *", "PHONE NUMBER", "MESSAGE *", button "SUBMIT". Rotating labels: "BEAUTY", "MAGAZINE", "CINEMATOGRAPHY", "ADVERTISING", "FASHION", "MATERNITY".

## §7 Footer (code only)
"© All rights reserved. 2026", "Site by Lumen Works".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Clock hands drift slightly | automatic | verified, duration unrecorded |
| 2 | Hands point at the active dial label | subpage navigation | verified |
| 3 | Photo project counter advances | scroll | verified |
| 4 | Rotating labels on Book | automatic | verified |
| 5 | Card hover, scroll reveal, carousel, Menu open, filters, Prev/Next, submit | various | unverified |

## Responsive
Not verified; stack the cards in two columns on narrow screens as a neutral fallback.

## What Does Not Exist
Loader, prices, playable video, visible photographs, cookie banner, pop-up, modal.

## Build
One `index.html`, inline CSS and JS, hash routing, no external resources, generic font stacks, `prefers-reduced-motion` stops the hands and labels.

## Verify
- Home shows only the italic line and the dot with two hands.
- Subpages show the shared chrome and the dial menu.
- All copy above is exact.
