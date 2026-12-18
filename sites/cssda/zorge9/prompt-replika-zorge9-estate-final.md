# Meridian Studio House — Luxury Residence One-Page Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds premium real-estate landing pages 1:1: black canvas, huge thin capitals, wide-tracked labels, carousels and a floor-plan selector.

## Goal
Build a 1:1 replica of the Meridian Studio House "Nº9" site (tab title "Business class apartments Meridian Studio House|Luxury Real Estate") — one long page whose URL follows the section in view (/location, /penthouses, /apartments). One `index.html`, copy verbatim.

## Rules
1. Copy text verbatim, including capitals and punctuation; do not fix typos.
2. The first letter of "СITY" is the Cyrillic "С" — keep it.
3. Texts cut off in the source capture ("LIFE ON YOUR OWN TERMS", "ARCHITECTURE", the end of "PRIVATE 2 - ACRE PARK", "TECHNOLOGIES AND SERVICES") stay cut off with "..." — do not complete them.
4. Do not add sections, prices, forms, newsletters, badges or extra UI. There are no prices anywhere.
5. The cookie dialog "THIS SITE COLLECTS COOKIE FILES" exists from first load (bottom centre); in the build "Accept cookies" closes it.
6. One long page; "CHOOSE AN APARTMENT" anchors to "SPLENDID APARTMENTS". Update the URL hash per section on scroll.
7. The hero has a 17-second muted video with player controls — build a poster panel with fake controls (no `<video>`).
8. Photos become CSS-gradient/SVG placeholders with the same composition.
9. Colours are described only: black page, white text, warm gold/tan accent, pink-orange sunset sky. Fonts: huge thin capitals (elegant sans/serif mix), small wide-tracked caps for labels — generic stacks.
10. Only animate what §8A lists; respect prefers-reduced-motion.

---

# Replica Specification

## §1 Identity
Wordmark "Meridian Studio House Nº9". Footer "© 2026 Meridian Studio House №9".

## §2 Preloader
Full black screen on every load: "Meridian Studio House Nº9" in large thin grey letters, "THE LUXURY OF EXPERIENCE" in small white caps, a thin loading bar. Slides out (transform + opacity; duration not recorded).

## §3 Sticky header
Left: large wordmark "Meridian Studio House Nº9" (also "Scroll to top of the page"). Right: "CHOOSE AN APARTMENT" + hamburger button labelled "открыть меню" (menu contents not observed). Also a "SKIP TO MAIN CONTENT" link. No search, cart, account or language icons.

## §4 Hero
Left black panel: woman in a black fur coat walking down a dark wood-panelled corridor, door sign "205" glowing vertically at right. Right: wide photo of three tall residential towers at sunset, pink-orange sky. H1 "Meridian Studio House - HOUSE WITH PRIVILEGES"; sub-text "PREMIUM RESIDENCE — THE EMBODIMENT OF YOUR STATUS"; link "О проекте". Video player controls: "Pause (k)", "1x, Speed", "Unmute (m)", volume 0, "0:03 / 0:17", "Settings", "Picture in picture", "Full screen".

## §5 LIFE ON YOUR OWN TERMS
Label "LIFE ON YOUR OWN TERMS". Text: "IT IS NOT JUST A TRIO OF LUXURIOUS BUILDINGS AND THE PREMIUM SERVICE OF A GRAND HOTEL. IT IS A HOME WHERE ..." Dark lounge interior photo.

## §6 LOCATION
"LOCATION" — "PRIVILEGE OF LOCATION". Text: "СITY SKYSCRAPERS AND ICONIC LANDMARKS ARE AT YOUR FEET. THE CAPITAL UNFOLDS BEFORE YOU LIKE A GRAND BOUQUET OF ENDLESS OPPORTUNITIES." Horizontal card carousel: "WALKING PARK", "SCHOOL", "SPORT CENTER", "EMBANKMENT", "RESTAURANTS" with "Previous item" / "Next item". Detail card: "WALKING PARK — FROM HERE — 5 MIN" with a park-path photo.

## §7 MAP OF THE AREA
"MAP OF THE AREA"; numbered pins "1", "2", "3", "4" + one unnamed pin; labels "HISTORICAL PARK", "LANDSCAPE PARK".

## §8 IT'S A WORLD THAT ADAPTS TO YOU
Heading only: "IT'S A WORLD THAT ADAPTS TO YOU".

## §9 ARCHITECTURE
"ARCHITECTURE": "THREE BUILDINGS IN THE STYLE OF ELEGANT NEW YORK SKYSCRAPERS REFLECT THE PERFECT COMBINATION OF SOPHISTIC..." Sub-labels: "PANORAMIC WINDOWS AND ARCHITECTURAL LIGHTING", "PREMIUM MATERIALS", "LUXURY IS EMBODIED IN EVERY DETAIL OF THE FINISHING MATERIALS IT IS IMPRINTED IN THE DELICATE PATTERN OF T..."

## §10 GALLERY
"GALLERY" — "/11 PHOTOS", link "VIEW"; dark marble lobby photo.

## §11 DAILY SCHEDULE
"DAILY SCHEDULE" carousel; first slide "07:00" — "ENJOY THE FIRST RAYS OF DAWN AS THE CITY UNFOLDS BEFORE YOU IN PANORAMIC WINDOWS, FILLING YOUR HOME WITH LIGHT AND SERENITY." Buttons "Previous item" / "Next item". Other slides were not captured — do not invent them.

## §12 FITNESS CLUB WITH A 25M SWIMMING POOL
"SPORT AND LUXURY COMBINE IN THE DESIGN OF THE SPACIOUS 25-METER SWIMMING POOL WITH 3 LANES. CRYSTAL CLEAR WATER, SOFT COMFORTABLE SUN LOUNGERS, LIGHT THAT DISSOLVES THE CONTOURS. AN ACTIVE WORKOUT IN SPORTY CHIC STYLE, RELAXED RELAXATION WITH A DETOX COCKTAIL, OR MEDITATION TO THE GENTLE SOUND OF WAVES — WHAT APPEALS TO YOU TODAY? THE SOOTHING SCENT OF WOOD AND THE CRACKLING OF HOT STONES IN THE SAUNA RESTORE YOUR STRENGTH AND CREATE A RESORT ATMOSPHERE ANY DAY YOU WISH. SMART TRAINERS WITH ARTIFICIAL INTELLIGENCE WILL HELP YOU MAINTAIN YOUR BEAUTY, STRENGTH, AND FLEXIBILITY. CROSSOVERS WITH HORIZONTAL BARS, POWER FRAMES, BUTTERFLY MACHINES — HERE, FITNESS BECOMES PREMIUM. FEEL IRONCLAD CONFIDENCE AND KNOCKOUT ALL DOUBTS ABOUT YOUR OWN ABILITIES. WHAT DOES IT TAKE? JUST HEAD DOWN TO THE BOXING GYM. PRECISELY BALANCED LEATHER PUNCHING BAGS, HANGING THAI BOXING BAGS, MODERN EQUIPMENT FOR DEVELOPING COORDINATION AND AGILITY — BECOME NOT JUST THE BEST, BUT THE MOST POWERFUL VERSION OF YOURSELF. THE YOGA STUDIO OFFERS A SMOOTH TRANSITION TO RELAXATION, BRINGING YOUR MIND AND BODY INTO HARMONY. SOFT LIGHTING, THE RELAXING VOICE OF THE INSTRUCTOR, AND THE CALM RHYTHM OF THE MOVEMENTS WILL HELP YOU FIND YOUR BALANCE."

## §13 PRIVATE 2 - ACRE PARK
"2-ACRE" / "FRESH AIR AND BIRDSONG WILL LEAD YOU TO YOUR OWN PARK. HERE, LUSH MAPLE TREES RUSTLE IN THE WIND AND BIRCH BRANCHES SWAY GENTLY. THE NATURE OF FREE TIME IS EMBODIED IN THE FREEDOM OF YOUR PLANS." / "RUSTLING TREE CROWNS, FLOWER BEDS AND A SCULPTURAL FOUNTAIN THAT REFRESHES ON HOT DAYS, SCATTERING SUN..."

## §14 SPLENDID APARTMENTS
Tabs "STUDIOS", "1BR", "2BR", "3BR", "WITH TERRACES", "PENTHOUSE" (only STUDIOS observed). STUDIOS: giant white "26-30 M²", white-line floor plan on black with areas "4,02", "5,04", "19,56", bottom left "PURCHASE CONDITIONS: MORTGAGE, 0% INSTALLMENT PLAN, TRADE-IN". The giant wordmark overlays/fades over this section on scroll.

## §15 TECHNOLOGIES AND SERVICES
- "DIGITAL ELEVATOR — THE INTELLIGENT SYSTEM CAN INDEPENDENTLY DETERMINE WHEN THE RESIDENT IS RETURNING HOME AND CALL THE LIF[T]..."
- "HOME CONTROL CENTER — VIDEO CAMERAS IN THE COMPLEX SEND DATA TO A SINGLE CONTROL ROOM, WHILE THE ORBIT OPEN SOFTWARE PLATFORM C..."
- "BELLMAN SERVICE — TAKE THE FIRST STEP INTO YOUR NEW HOME WITH EASE AND CONFIDENCE. WE WILL PROVIDE PROFESSIONAL SUPPORT I..."

## §16 PENTHOUSES WITH GLASS ROOFS
"CLIMB TO THE TOP, GAZE AT THE SKY THAT HAS BECOME MUCH CLOSER, AND TAKE YOUR PLACE AMONG THE STARS. PENTHOUSE OWNERS HAVE ACCESS TO ALL DIMENSIONS: THE HEIGHT OF THE HORIZON, THE WIDTH OF THE PANORAMA, AND THE LENGTH OF THE ADMIRING GAZE. SUNBEAMS LIGHT UP THE TRANSPARENT WINDOWS ABOVE YOUR HEAD AND REFLECT THE COLORS OF THE SUNSET. WITH HIGH CEILINGS AND ELEGANT DECOR, PENTHOUSES GIVE YOU THE FEELING OF FLYING OVER THE LUXURIOUS LANDSCAPE OF YOUR OWN LIFE." Stats: "4.2 M — CEILINGS HEIGHT", "3.6 M — WINDOW HEIGHT", "PRIVATE TERRACES — THIS IS NOT JUST A PLACE TO RELAX, IT'S AN EXTENSION OF YOUR HOME WHERE YOU CAN REALISE YOUR BOLD IDEAS FOR CREATING A GARDEN, A SPACE FOR EVENING GATHERINGS OR A PLACE TO ENJOY PEACE AND QUIET UNDER THE STARS." Photo: dining room, long table, grey upholstered chairs, tall windows.

## §17 Footer + cookie dialog
Minimal black footer: "© 2026 Meridian Studio House №9", link "SITE BY NORTHWAKE STUDIO", "^" scroll-to-top. No address, phone, email or footer nav. Cookie dialog bottom centre: "THIS SITE COLLECTS COOKIE FILES", link "About cookies", underlined button "Accept cookies".

## §8A Motion Table
| # | Motion | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Preloader + loading bar, slide-out | load | not recorded (build: ~1.6s) | verified |
| 2 | Hero video playing, muted | load | 17s clip (build: fake progress) | verified |
| 3 | Text reveal (letter-spacing / word split) | load / scroll | 1.6s + 40ms per line (text), + 10ms per char (titles) | verified |
| 4 | Location carousel slides | Previous/Next | not recorded | verified |
| 5 | Daily Schedule carousel | Previous/Next | not recorded | verified |
| 6 | Giant wordmark overlays/fades over apartments | scroll | not recorded | verified |
| 7 | Hamburger menu | click | — | not observed |

## Responsive
Only desktop (1919×1079) observed. Source breakpoints min-width 568/668/721/980/1200/1440/1920/2400px. Build: below 900px hero stacks, carousels stay horizontally scrollable.

## What Does Not Exist
Prices, address, phone, email, footer navigation, search/cart/account/language icons, sign-in, forms.

## Build
Single self-contained `index.html`, inline CSS/JS, gradient/SVG imagery, no `<video>`, no external resources, generic fonts, `prefers-reduced-motion` respected.

## Verify
Preloader exits; header sticky; all sections in order with verbatim (incl. truncated) copy; carousels move; tabs switch active label; cookie dialog closes; no external URLs.
