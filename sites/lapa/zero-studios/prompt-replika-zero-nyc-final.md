# Atelier Nord Craft — Integrated Creative Agency Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds bold agency portfolios: black pages, white condensed grotesque capitals, saturated full-bleed product photography and a giant cropped wordmark.

## Goal
Build a 1:1 replica of Atelier Nord Craft (https://ateliernordcraft.example), an integrated creative agency. One `index.html` with the homepage and the Fizzly work page (`#/work/fizzly`), opened by clicking the Fizzly card.

## Rules
- Copy text verbatim; uppercase stays uppercase in the HTML. Text cut off at the screenshot edge stays cut off.
- Add nothing: no cookie banner (the footer only has a "COOKIE SETTINGS" button and "PRIVACY POLICY" link), no hover zoom, no marquee beyond the observed one.
- Keep the oddities: the giant wordmark is cropped at the bottom of the viewport; a full empty black viewport sits between Connect and the FAQ; service item 04's number was not captured; the first FAQ questions were not captured.
- Verified motion: the hero sizzle reel (23.018 s loop) and the Fizzly card video (12.000 s loop). Build them as looping CSS animations of the same length (no `<video>`). Everything else stays in its settled state.
- Photography becomes CSS-drawn packaging mock-ups; the 3 images that failed to decode in the job-listings viewport are labelled placeholders.
- Respect `prefers-reduced-motion` (stop both loops).

---

# Replica Specification

## §1 Identity
- Atelier Nord Craft — integrated creative agency. Observed on desktop only.
- Palette: black background, white type, dark "CONTACT" pill, saturated product colours (lime green, teal, orange, black packaging).
- Type: very large bold tightly set condensed grotesque capitals; small capital captions; mono for labels. Transitions 0.15–0.5s; underline-link `.2s ease-out` exists in CSS but is unconfirmed. Breakpoints 640 / 768 / 1024 / 1280 / 1440px.

## §2 Header (sticky)
- "Atelier Nord Craft is an integrated creative agency." + pill "CONTACT" (hover: instant underline).
- Giant wordmark "Atelier Nord Craft", first letter a solid circle, cropped at the bottom of the first viewport.

## §3 Hero
- Dark sizzle-reel area, empty at the top, small play triangle bottom right; playback starts after scrolling.

## §4 Work cards (in order)
- "WE BUILD BREAK" / "THROUGH BRANDS." ("BREAK" underlined) + Fizzly card: can copy "fizzly", "Be Gut Happy. Be Gut Healthy.", "Ginger Lime", "For a Healthy Gut", "4g Sugar", "Prebiotic Soda"; caption "FIZZLY" / "THIRSTY FOR MORE: REDESIGNING FIZZLY".
- "PAMPERED KID" / "WELCOME TO CAPSULE CULTURE".
- "HOUSE OF ORRIN" / "A MEN'S PERSONAL CARE BRAND PRIMED FOR BIG-BOX RETAIL." (packs: "PRECISION SHAVE CREAM", "ULTRA COMFORT SHAVE GEL", "THE CALMING AFTERSHAVE", "6.7 FL. OZ. | 189 G", "1.7 FL. OZ. | 50 ML").
- "NAP HOLLOW" / "FINDING THE SNACKING SWEET SPOT" (wafels: "SNICKERDOODLE", "DUTCH CARAMEL & VANILLA", "HONEY & OATS", "CHOCOLATE BROWNIE", "NET WT. 1.16 OZ (33.0g)").
- "GRIT EYEWEAR" / "DON'T WORRY, BE GRITTY" ("Grit®" / "Eyewear").
- "CLEARFIELD" / "A POWERFULLY CLEAN NEW LOOK." ("60 LAUNDRY LOADS", "POWERFUL CLEAN & 100% PLASTIC-FREE").
- "WE MAKE WORK THAT" / "WORKS." ("WORK" underlined) + "NOODLISH - MAC'S BACK BABY" ("NOODLES, NICER.", "AGED WHITE CHEDDAR AND SHELLS").
- List: "WEDGE - A TASTE OF ITALY IN EVERY BOX" · "ORVA - A CPG (AND K-POP) SENSATION" · "PALMGLOW - A SMOOTH NEW PLATFORM FOR A SCENT-SATIONAL BRAND" · "FIZZCO DESIGN + INNOVATION - REDESIGNING FIZZCO'S GLOBAL DESIGN PORTFOLIO" · "RESTORE HALL - LAUNCHING THE FIRST SOCIAL WELLNESS CLUB." · "OH CRUNCH! PICKLING CO. - PICKLES, PERFECTED: REFRESHING OH CRUNCH!" · "SIGN OUR BOOK" · "VIII(N) THE EIGHTH ESTATE - REVOLUTIONIZING WINE WITH A COURTSIDE LEGEND" · "WISETREATS - EXPANDING THE CANDY UNIVERSE WITH WISETREATS." · "BREWVITA - WE HELPED BREWVITA FOLLOW THEIR GUT" · "BRIGHTSIDE - BRIDGING THE GAP BETWEEN CANNABIS & WELLNESS." · "MAVO - THE WELLNESS BRAND FOR CITY DOGS AND THEIR HUMANS." · "OFFBEAT - THIS OFFBEAT IS READY FOR PRIME TIME" · "PAWKIN - RESHAPING PET CARE FOR TODAY".

## §5 Services
- "AT THE INTER SECTIONS THAT MATTER." · "BRAND" "WEB" "CONTENT" "COMMUNITY" "GROWTH" · "PEOPLE COME TO US TO:"
- "01" "Launch their new brand or refresh their current one." · "02" "Create a best-in-class ecommerce experience." · "03" "Create digitally-native content." · "Drive Sales & awareness through paid campaigns." · "05" "Plan & manage their social accounts." · "06" "Serve as an extension of their team."

## §6 Clients
- "WE PARTNER WITH BRANDS" / "WE BELIEVE IN." — logo tiles "Searchly", "FIZZCO", "fizzmaker®", "VALCOURE", "LA MAQUILLE", "NEW YORK", "PamperedKid™", "Brightsmile", "WISE TREATS", "CHICKPOPS", "fizzly", "NOODLISH", "PEBBLE TOSS" — then "AND HAVE FUN DOING IT."

## §7 Job listings and Around the Studio
- "JOB LISTINGS": "Contractor Interest Form" NYC / LA / MKE / REMOTE · "Influencer & Creator Partnerships Manager" NYC / LA / MKE / REMOTE · "Project Manager Contractor Interest Form" NYC / MKE / LA · "Studio Coordinator (Milwaukee)" MKE · "General Employment Inquiry" NYC / LA / MKE / REMOTE.
- "AROUND THE STUDIO": "Atelier Nord Craft wins AdBeat 2027 Team Visionary Award" · "Atelier Nord Craft launches new Zabel family syrup line, Motif." · "Atelier Nord Craft rebrands confectionary brand Nap Hollow" · "An integrated campaign launch for Crispo's Peanut butter flavor" · "Atelier Nord Craft launches new ecommerce website and content for Palmglow" · "Atelier Nord Craft evolves Oh Crunch!'s iconic packaging" · "Atelier Nord Craft gives Clearfield a retail-forward rebrand" · "Atelier Nord Craft relaunches Fizzly's global digital experience." · "Atelier Nord Craft takes gold at '25 Packline Awards for Orrin packaging" · "Atelier Nord Craft launches House Of Orrin. A big-box men's grooming brand".

## §8 Connect, FAQ, footer
- "CONNECT WITH A Atelier Nord Craft." · "FOR NEW BUSINESS INQUIRIES" "hello@ateliernordcraft.example →" · "FOR JOB OPPS" "job board →" · "INSTAGRAM" "@Atelier Nord Craft.studios" · "FOR PR & COLLABS" "hello@ateliernordcraft.example".
- One empty black viewport.
- FAQ: "DO YOU WORK IN RETAINERS? PROJECTS?" + · "CAN WE HAVE A QUOTE?" + · "WHEN CAN WE START?" + · "HAVE YOU WORKED WITH CELEBRITY BRANDS?" +
- Footer: "COOKIE SETTINGS" · giant wordmark with a hand photo, cropped · "© 2026 Atelier Nord Craft, INC." between small peace symbols · "PRIVACY POLICY".

## §9 Fizzly work page
- Same header. Full-bleed looping marquee of the big "Ginger Lime" can ("For a Healthy Gut", "Be Gut Happy. Be Gut Healthy.", "4g Sugar"), 12.000 s loop.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Hero sizzle reel | Scroll / autoplay, loop | Verified | 23.018 s |
| 2 | Fizzly card video | Autoplay, loop | Verified | 12.000 s |
| 3 | ORVA / Sign Our Book card playback | Autoplay | Unconfirmed | not recorded |
| 4 | "CONTACT" underline | Hover | Unconfirmed (instant) | not recorded |
| 5 | Fizzly card hover | Hover | Unconfirmed (none) | not recorded |
| 6 | Sticky header | Scroll | Static | — |
| 7 | "BREAK" underline | Scroll | Unconfirmed | not recorded |
| 8 | Fizzly page marquee layout | Load | Differs between loads | not recorded |

## Responsive
Only desktop observed. Below 768px: cards full width, headings scale with clamp, logo grid 2 columns.

## What Does Not Exist
No cookie banner, no newsletter, no prices, no captured FAQ answers, no service number "04".

## Build
One self-contained `index.html`, inline CSS/JS, no external assets, no `<video>`; hash route for the Fizzly page.

## Verify
Wordmark cropped at first-viewport bottom; reel loop 23.018 s and Fizzly loop 12 s; empty black viewport before the FAQ; Fizzly card opens the work page.
