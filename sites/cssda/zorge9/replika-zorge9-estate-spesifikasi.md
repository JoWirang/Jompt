# Replica Specification — Meridian Studio House

- URL: https://meridianstudiohouse.example
- Site type: luxury apartments / premium real estate (one long page with section URLs)
- Observed: 26 Nov 2026 (live browser, 2 reloads); terminal check 27 Nov 2026
- Colours and fonts are described in words only (no hex or font names published).

## 1. Identity
Wordmark "Meridian Studio House Nº9"; tab title "Business class apartments Meridian Studio House|Luxury Real Estate".

## 2. Site map
One long page; the URL changes with the section in view (/location, /penthouses). /apartments is the same page anchored to "SPLENDID APARTMENTS". Hamburger menu pages were not opened.

## 3. Palette (described)
Black page, white text, warm gold/tan accent (sunset photo, "PURCHASE CONDITIONS", cookie ACCEPT underline), pink-orange sunset sky, grey thin preloader letters, white-line floor plans on black. Measured hex in CSS: #000, #fff, #666, #ce0000.

## 4. Typography (described)
Huge thin capitals (elegant serif/sans mix) for headings; small wide-tracked caps for labels. A geometric sans with Helvetica/Arial fallback.

## 5. Page order
Preloader → sticky header → hero (black left panel + sunset towers + H1 + sub-text + "О проекте" + 17s video) → "LIFE ON YOUR OWN TERMS" → "LOCATION" (card carousel) → "MAP OF THE AREA" → "IT'S A WORLD THAT ADAPTS TO YOU" → "ARCHITECTURE" → "GALLERY" ("/11 PHOTOS") → "DAILY SCHEDULE" (carousel, "07:00") → "FITNESS CLUB WITH A 25M SWIMMING POOL" → "PRIVATE 2 - ACRE PARK" → "SPLENDID APARTMENTS" (tabs + floor plan) → "TECHNOLOGIES AND SERVICES" → "PENTHOUSES WITH GLASS ROOFS" → minimal footer ("© 2026 Meridian Studio House №9", "SITE BY NORTHWAKE STUDIO", "^") → cookie dialog bottom centre.

## 6. Section copy
The verbatim copy of every section is listed in prompt-replika-zorge9-estate-final.md §4–§17. Truncated texts in the capture stay truncated. The "С" in "СITY" is Cyrillic. Home control item mentions "THE ORBIT OPEN SOFTWARE PLATFORM C...".

## 7. Components and interaction
Sticky header; section-following URL; hero video with controls ("Pause (k)", "1x, Speed", "Unmute (m)", volume 0, "0:03 / 0:17", "Settings", "Picture in picture", "Full screen"); Location carousel; Daily Schedule carousel; apartment tabs (only STUDIOS observed); hamburger "открыть меню" not opened; no forms, login, purchases or prices.

## 8A. Motion
| # | Motion | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Preloader + loading bar | load | verified | not recorded |
| 2 | Hero video (muted) | load | verified | 17s clip |
| 3 | Text reveal (letter-spacing / word split) | load / scroll | verified | 1.6s + 40ms per line / + 10ms per char |
| 4 | Location carousel | Previous/Next | verified | not recorded |
| 5 | Daily Schedule carousel | Previous/Next | verified | not recorded |
| 6 | Giant wordmark over apartments | scroll | verified | not recorded |
| 7 | Hamburger menu | click | not observed | — |
| 8 | Daily Schedule slides after "07:00" | Next | not observed | — |

Measured CSS: .animation--text calc(lines × 40ms + 1.6s); .animation--title calc(chars × 10ms + 1.6s); .animation--block 1.6s; intro logo 1.6s; slow .8s; fast .2s; preloader slide-out has properties only (no duration). Breakpoints min-width 568/668/721/980/1200/1440/1920/2400px; radii 3/6/10px.

## 10. Responsive
Desktop only (1919×1079). Tablet and mobile not verified.

## 11. Not present
Prices, address, phone, email, footer navigation, search/cart/account/language icons, sign-in, purchases.

## 12. Uncertain
Truncated texts; tabs other than STUDIOS; Daily Schedule slides after "07:00"; hamburger menu contents; one image still pending at one scroll position.
