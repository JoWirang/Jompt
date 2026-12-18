# Camille Laurent West — Mosaic Artist Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds editorial artist portfolios: a giant condensed name over a portrait, full-bleed project photography and a black footer with a live clock.

## Goal
Build a 1:1 replica of Camille Laurent West (fictional, https://camillelaurentwest.example), an American mosaic artist and the Founder and Creative Director of Tesserae House — House of Mosaic Arts. One `index.html` with the homepage plus About, Contact and a plain 404 view. English copy verbatim.

## Rules
- Copy text verbatim. No prices, no forms, no cookie dialog.
- Off-white textured page, black loader/footer/About and Contact heroes, dark red accent (Philanthropy highlight, red pills, label dots), grey secondary text. Hex values are estimates.
- Huge condensed sans for display, small clean sans for body and nav, thin handwritten script for the "CW" monogram and "The art of creating a legacy". Generic font stacks only.
- Portrait, project photos, photo strip and fund logo are labelled CSS placeholders. No `<video>`, no external resources.
- The source has a black loader with the script "CW" monogram (about 4.5 s); keep it short.

---

# Replica Specification

## §1 Identity
Camille Laurent West — mosaic artist, architectural designer, philanthropist. Observed 27 Nov 2026, desktop 1919×998.

## §2 Header
Fixed. Left: thin script "CW" monogram. Right: "Home" (dark pill on home), "About", "Work", "Philanthropy", "Press", "Contact". White over dark sections.

## §3 Hero
Giant black condensed "Camille Laurent West" across the full width, a black-and-white portrait overlapping its centre, script "The art of creating a legacy" on the right. Bottom left "MOSAIC ARTIST / ARCHITECTURAL DESIGNER / PHILANTHROPIST"; bottom right "Camille Laurent West is an American mosaic artist and the Founder and Creative Director of Tesserae House — House of Mosaic Arts."; centre pill "BEGIN THE JOURNEY ↗"; corners "@2026" and "Palm Harbor, FL".

## §4 Selected Works
Full-bleed photo carousel, one project at a time, counter "02 — 08", label "Selected Works", left/right arrows, thumbnail strip. Titles: "CHATEAU REVIVAL - BEAUX ARTS", "MODERN TUSCAN - COBALT VOLUTE", "OLD WORLD - GRECO ROMAN", "HISTORICAL DESIGNATION - ART DECO", "MODERN - SACRED GEOMETRY", "HISTORICAL DESIGNATION - SPANISH BAROQUE", "PRAIRIE SCHOOL - PRAIRIE DATUM", "MEDITERRANEAN REVIVAL - OCEANIC". Slide 02 shows a long pool with blue mosaic water.

## §5 Recognition
Numbered rows with years: "01 LEDGER WEEKLY 2023-26", "02 OPEN ENCYCLOPEDIA 2023-26", "03 VASCA OGGI 2025", "04 POOLSIDE QUARTERLY 2021-26", "05 TIDEWATER MAGAZINE 2020-23", "06 FINE RESIDENCE 2012", "07 MAISON DECOR 2026".

## §6 Photo strip
Seven gallery/event photo placeholders.

## §7 Philanthropy
"● Philanthropy" (red dot). Giant uppercase: "IN 2023, Camille Laurent West AND MIRA HOLLENBECK ESTABLISHED THE TESSERA ARTS FUND, A GRANT PROGRAM DEDICATED TO SUPPORTING WORKING VISUAL ARTISTS" with "THE TESSERA ARTS FUND," in dark red. Round fund logo placeholder; red pill "READ THE FULL STORY ↗".

## §8 Footer (black)
"Camille Laurent West", "MOSAIC ARTIST / ARCHITECTURAL DESIGNER / PHILANTHROPIST", "NAVIGATION" (Home, About, Work, Philanthropy, Press, Contact), "FOR PRESS AND OTHER INQUIRIES", white pill "EMAIL", "Website created by", live clock like "21:27:17EST".

## §9 About view
Black hero "ABOUT" with a portrait inside the "O" and a red half-circle reading "ARCHITECTURAL DESIGNER • PHILANTHROPIST". "Camille Laurent West IS RECOGNIZED AS ONE OF THE LEADING FIGURES IN ARCHITECTURAL MOSAIC ART." Intro: founded the studio in 1999 and led more than 650 custom mosaic commissions. "Camille Laurent West FOUNDED TESSERAE HOUSE IN 1999." The eight titles listed twice. "OVER THE PAST TWENTY-FIVE YEARS, TESSERAE HOUSE — HOUSE OF MOSAIC ARTS HAS COMPLETED MORE THAN 650 BESPOKE MOSAIC COMMISSIONS UNDER Camille Laurent West'S CREATIVE DIRECTION." "Public Service" (Seabright Art Museum board, Palm Harbor Art Advisory Board), "Today", "READ THE FULL BIOGRAPHY".

## §10 Contact view
Black page, giant "CONTACT". Two charcoal cards with faint "1" and "2": "COMMISSIONS — Architectural mosaics, aquatic projects, private collections" + red pill "CONTACT ↗"; "PRESS & MEDIA — For interviews, media requests and publications" + red pill "PRESS INQUIRIES ↗".

## §11 404 view
White page, grey document icon with "!", "Page Not Found", "The page you are looking for doesn't exist or has been moved".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Loader | Bar, letters in/out, fade | Terminal | bar 3 s + exit 0.5 s + background 1 s; letters 0.6 s / 0.4 s, stagger 0.02 s |
| 2 | Click arrows | Works carousel | Slide change | Terminal | 1.2 s |
| 3 | Every second | Footer clock | Live EST time | Verified | 1 s |
| 4 | Scroll | Page | Smooth scroll | Verified | not measured |

## Responsive
Desktop only observed; stack columns under 900px.

## What Does Not Exist
No prices, no forms, no cookie dialog, no auto-advancing carousel, no /pricing, /blog or /careers content (404).

## Build
One self-contained `index.html`, inline CSS/JS, `prefers-reduced-motion` skips the loader.

## Verify
Copy verbatim, clock ticks, every view reachable, no external requests.
