# Civic Press North — Film Production Company Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds bold, typographic production-company sites exactly as observed, without redesigning or inventing copy.

## Goal
Build a 1:1 replica of Civic Press North (civicpressnorth.example), a fictional London production company: the home page plus sub-pages. /about is a live page; /pricing, /blog, /contact and /careers are one identical 404 page. English copy only, taken from the report; anything not recorded is shown as a note panel.

## Rules
- No `<h1>` on the home page or About; the 404 page has `<h1>Page not found</h1>`.
- "SEE SHOWREEL" is a button only; build no video (none was confirmed).
- Photos are labelled CSS panels, not images. Work thumbnails are solid blue (#2C54C7) panels, as observed.
- Colours: cream #FCF8C9, near-black #080808, blue #2C54C7. Fonts: a generic condensed bold display stack and a generic monospace stack.
- No cookie dialog and no loader (0 "cookie" in the raw HTML).

---

# Replica Specification

## §1 Identity
Name "Civic Press North"; meta description "WE ARE A COLLECTIVE OF FILM DIRECTORS, CINEMATOGRAPHERS, PRODUCERS & POST PRODUCTION PROFESSIONALS. BORN IN LONDON." Site type: film production company.

## §2 Header
Wordmark "Civic Press North" (display text, not an h1); nav "ABOUT", "WORK", "CONTACT", "IG", "VIDEO", "IN".

## §3 Hero
Dark, blurred film-like panel with the giant display text "Civic Press North", a "SEE SHOWREEL" button, and bottom-right intro "LONDON BASED PRODUCTION COMPANY WITH A TIGHT CORE AND TRUSTED NETWORK, OFFERING TAILORED END TO END SERVICES FOR ANY PROJECT SCALE." Tagline below: "WE ARE A COLLECTIVE OF FILM DIRECTORS, CINEMATOGRAPHERS, PRODUCERS & POST PRODUCTION PROFESSIONALS."

## §4 Featured work
`<h2>FEATURED WORK</h2>` and seven projects as h2s with categories: "NORTHPLAY X SING ALONG 2025" (01 Commercial), "BASEMENT SESSIONS X JUNO GREY" (02 Music), "HALCYON HOTELS X DUNE RETREAT" (03 Commercial), "DOORLY X EAST SIDE FOUR" (04 Commercial), "ZARA-LINE X OLD MEDINA" (05 Content), "BASEMENT SESSIONS X SHERA" (06 Music), "STRIDEWORKS X THE CHAMPION" (07 Content). Each card has a solid blue thumbnail panel. Link "VIEW ALL". Aspect-ratio strip along the bottom: "2.76:1", "2.39:1", "2:1", "1.66:1", "1.19:1", "1.33:1", "1:1". The strip is scroll-driven and horizontal: scrolling down moves projects sideways (including an orange/cloud image and "DOORLY X EAST SIDE FOUR").
Note panel: "On first load the homepage showed a solid blue viewport before the hero image appeared, and the work panels at the bottom of the featured-work section appeared as solid blue rectangles with no thumbnails visible, although thumbnails had been visible at earlier scroll positions. Reloading once kept the scroll position near the footer with the content unchanged."

## §5 Footer
`<h2>LET'S COLLABORATE</h2>`, "If you'd like to chat about making a film, give us a shout.", "hello@civicpressnorth.example", "Civic Press North Ltd.", "1 Example Street, First Floor, London, EX1 0AA", "made with love by" / "studiothree.example".

## §6 About
No h1. Hero photo panel ("Photograph of tattooed hands signing a doorbell") overlaid with "WE'RE A COLLECTIVE WITH DECADES IN THE GAME, BRINGING BIG-SCREEN CRAFT TO EVERY PROJECT, FROM CONCEPT TO FINAL CUT."; h2 "A STUDIO THAT PUTS CREATIVITY FIRST"; h2 "WHAT WE DO" with services "CONTENT PRODUCTION", "POST-PRODUCTION", "PHOTOGRAPHY", "ON-SET EDITING"; h2 "OUR PEOPLE": "Scott", "Joe", "Charlie", "Jessi", "Adam", "Sam", "Ellie", "Will", "Dan", "Dasha"; h2 "EVERY FRAME WITH CARE AND QUALITY OVER ALL."; same footer. Note: the intro paragraph was summarised, not quoted; on first load the top area was solid blue.

## §7 404 (pricing, blog, contact, careers)
Title "Not found"; `<h1>Page not found</h1>`; "Sorry 😔, we couldn't find what you were looking for."; link "Go home"; same footer; large solid blue areas above and below the footer. On careers, a note: 4 "Label icon" images were reported unavailable (170 × 61 px and 120 × 46 px, each listed twice).

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Staggered reveal | 0.4s, delay 0.5s + 0.05s per item | cubic-bezier(0.25,0.1,0.25,1) | verified |
| 2 | Secondary keyframe | 0.8s | cubic-bezier(0.25,0.1,0.25,1) | verified |
| 3 | Stepped loop | 8s infinite | steps(10) | verified |
| 4 | Featured work moves horizontally with scroll | scroll-linked | — | verified |
| 5 | Carousel preloader spin | 1s infinite | linear | verified |
| 6 | Solid blue viewport before hero appears | not recorded | — | verified |
| 7 | General transitions | all 0.5s; 0.2s ease-out; opacity .25s linear; transform 0.3s ease-in-out | cubic-bezier(0.25,0.1,0.25,1) | verified |

## Responsive
Breakpoints 768px and 922px. Display sizes 10rem, 16rem, 20rem, 24rem and 15vw for the giant wordmark. On mobile the work strip scrolls vertically.

## What Does Not Exist
A video player, cookie dialog, loader, prices, an h1 on home/About.

## Build
One `index.html`, inline CSS and JS, hash views for home, about and 404, scroll-linked horizontal work strip, respect `prefers-reduced-motion`.

## Verify
- Home: header, hero, tagline, featured work (7 blue cards), aspect strip, note, footer.
- 404 has exactly one h1 "Page not found".
- No external requests, no `<video>`/`<audio>`.
