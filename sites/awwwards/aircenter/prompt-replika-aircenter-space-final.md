# Northbound — Office Tower Development Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds restrained luxury property sites: wide-spaced thin capitals, pale architecture imagery, pinned scroll sections and a frosted-glass menu.

## Goal
Build a 1:1 replica of "Northbound business center", a fictional three-tower office project in Port Ellery. One `index.html` with the home view and an About view. English copy verbatim, plus the one Russian heading.

## Rules
- Keep capitals literal and numbers exact: "14 TO 34", "490", "3,1 M", "8 М", "680 М2", "52.7 М2", "1610.5 М2".
- Keep the mixed-language heading "УВЕРЕННОСТЬ В Northbound".
- The cookie notice is static text, not a button.
- The menu overlay stays open after navigating to About (Escape or the menu button closes it as a safety fix).
- Tower photos, renders and plans are labelled image placeholders.
- No published hex or fonts: words only, thin generic sans; no external requests.

---

# Replica Specification

## §1 Preloader and top bar
Pale grey-white with a thin loading bar and a dark band in the top-left corner; then giant letters "N T H" spread apart. Top bar: dark pill with crossed-arrows (menu) and heart icons, wordmark "Northbound", black pill "CHOOSE AN OFFICE +". Static notice bottom-centre: "THIS WEBSITE USES COOKIES" "ACCEPT".

## §2 Hero (pinned, slow pan and zoom)
Rotating white tower against a pale sky. "IN THE HEART OF PORT ELLERY'S BUSINESS LIFE." / "A NEW PERSPECTIVE ON THE CITY" / "SCROLL".

## §3 The project
"ABOUT" "THE PROJECT" / "A NEW PERSPECTIVE ON THE CITY" / "Northbound IS THE NEW PROJECT OF NORDVIK GROUP. IT'S NOT JUST A BUSINESS CENTER, IT'S A MANIFESTO OF NEW LUXURY, INSPIRING A NEW WAY OF LIVING AND WORKING." / "14 TO 34 FLOORS", "3 BUILDINGS", "MORE THAN 60 AMENITIES".

## §4 The location
"THE BUSINESS CENTER IS SITUATED IN THE HEART OF PORT ELLERY'S DYNAMIC BUSINESS DISTRICT, AT THE INTERSECTION OF NORTHERN AVENUE AND VIKTOR HOLT STREET." / "EXPLORE" / "4 min TO THE METRO STATION HARBOR-PARK" / "6 min TO THE WESTGATE RAILWAY STATION" / "MORE ABOUT THE LOCATION". The plan image changes with scroll.

## §5 Parking (pinned, numbers count)
"PARKING" / "AN INSPIRING VIEW FOR WORK AND RELAXATION" / "THE PARKING LOT FEATURES A UNIQUE DESIGN AND HIGH-QUALITY FINISHES." / "MORE ABOUT PARKING" / "1 PARKING SPACE PER 65 M² OF OFFICE SPACE", "490 PARKING SPACES", "3,1 M CEILING HEIGHT".

## §6 Choose and footer
"CHOOSE AN OFFICE" / "BY PARAMETERS", "ON THE MASTER PLAN", "AN OFFICE". Footer: "© 2026 NORDVIK GROUP", "WEBSITE BY WIDE VECTOR", "ANY INFORMATION PROVIDED ON THIS WEBSITE IS FOR INFORMATIONAL PURPOSES ONLY AND UNDER NO CIRCUMSTANCES CONSTITUTES A PUBLIC OFFER. THE FINISHED PROPERTIES MAY DIFFER FROM THE 3D VISUALISATIONS PRESENTED. ALL MATERIALS PRESENTED ARE FOR GUIDANCE ONLY AND ARE SUBJECT TO CHANGE. ALL PHOTOGRAPHS BELONG TO THEIR RESPECTIVE OWNERS AND ARE USED FOR DEMONSTRATION PURPOSES. PLEASE DO NOT USE THE CONTENT POSTED HERE FOR COMMERCIAL PURPOSES."

## §7 Menu overlay
Large frosted panel with stacked white tower placeholder on the right: "ABOUT THE PROJECT", "LOCATION", "PROJECT MANAGEMENT", "INVESTMENT", "CONSTRUCTION PROGRESS", "NEWS AND OFFERS", "ABOUT THE DEVELOPER", "CHOOSE AN OFFICE", "CHOOSE A PARKING SPOT". The current item is pale grey, others black.

## §8 About view
"УВЕРЕННОСТЬ В Northbound" / "THE PROJECT: CONFIDENCE IN Northbound"; three buildings "B1 / 20 FLOORS", "B2 / 34 FLOORS", "B3 / 14 FLOORS"; sections "ARCHITECTURE OF EFFICIENCY", "EVERYTHING REVOLVES AROUND YOU", "HEADQUARTERS FOR VISIONARIES", "A SPACE OF OPPORTUNITIES" ("8 М CEILING HEIGHT ABOVE", "680 М2 MAXIMUM LOBBY AREA", lobby list "VISITOR LOUNGE AREAS", "RECEPTION ZONES", "SMART MAILBOXES", "DEDICATED AREAS FOR ATMS", "LOBBY BAR", "CENTRALIZED SCENTING AND BACKGROUND MUSIC SYSTEM", "SHOE-CLEANING MACHINES AND UMBRELLA WRAPPING STATIONS"), "MAXIMUM AUTONOMY", "SERVICE EXCELLENCE", "PREMIUM TECHNOLOGIES" (elevators up to 5 M/S, 490-space parking with 3.1 M driveways, VIP elevator, drop-off, turnstiles, EV charging, 24/7 security), "INNOVATIVE ENGINEERING" (service elevators, air conditioning with at least 60 M³/HOUR per person, Wi-Fi, BMS, at least 100 W per sq m, fire safety), "LAYOUT SOLUTIONS" ("52.7 М2 MINIMUM OFFICE AREA", "1610.5 М2 MAXIMUM FULL-FLOOR AREA", "4", ceilings up to 3.96 M and 4.6 M, units "79 М2", "136.1 М2", "220.4 М2", "340 М2", "763.4 М2", "1566.7 М2"), "CHOOSE AN OFFICE", breadcrumb "HOME / ABOUT THE PROJECT".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Loading bar and spreading letters | load | verified |
| 2 | Hero pan and zoom while pinned | scroll | verified |
| 3 | Headline and big numbers reveal | scroll | verified |
| 4 | Location plan changes | scroll | verified |
| 5 | Parking numbers count, section pinned | scroll | verified |
| 6 | About images and headings slide in | scroll | verified |
| 7 | Menu opening motion, hovers, button transitions | — | unverified |

With `prefers-reduced-motion`: no preloader; sections not pinned, numbers final.

## Responsive
Only desktop was observed. Under 760px stack columns and let the menu panel fill the screen.

## What Does Not Exist
Percentage preloader, login, forms, purchases.

## Build
One `index.html`, sticky sections, hash view for About.

## Verify
- Menu opens, links to About and stays open; numbers exact.
- No external requests.
