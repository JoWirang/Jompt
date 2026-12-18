# Currents Media West — Digital Film Archive / Exhibition Companion (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds editorial archive sites 1:1: near-black textured backgrounds, giant condensed uppercase type, outlined index rows with hover previews and oversized footer wordmarks.

## Goal
Build a 1:1 replica of Currents Media West (currentsmediawest.example), a digital archive and exhibition companion on the history of Black filmmaking in the United States — one long homepage plus the theme page "Introduction" as a view in one `index.html`. Build only from this specification.

## Rules
1. Copy text verbatim, including capitalisation and any typos.
2. Colours are described in words; hex codes and font names only as measured in §1. Never invent others.
3. Animation durations only where measured; otherwise "not recorded".
4. Add nothing that is not in the specification. No cookie/privacy banner or pop-up (none was seen).
5. The film area on the Introduction page is a dark placeholder; no video.

---

# Replica Specification

## §1 Identity
- Number 442 (DPS-500 #242); source: a design gallery. Type: digital archive / exhibition companion — one long page plus one theme page. Observed 28 Nov 2026, desktop; loaded twice, scrolled fully, hover tested on theme rows, "Introduction" opened. Live, no login.
- Colour (described): near-black background throughout; tall condensed uppercase type in pale yellow-green / pale cream for headings and theme rows; small pale uppercase sans for labels and navigation; lighter, smaller sans body text; speckled / textured dark background. Measured: `#fde48b` (pale yellow, also the hero SVG fill), `#242424`, `#000` (load background), `#fff`.
- Fonts measured: Keen Grotesk Black / Bold (headlines, themes), Hallmark Display Medium / Roman (body, labels) — use generic condensed and sans stacks.

## §2 Navigation
Full-width dark top bar: "Currents Media West" left; "EXPLORE THE THEMES" / "FILM & FILMMAKER DATABASE" / "INTERACTIVES" / "EDUCATION" / "INFO" / "SEARCH" right, in small pale capitals. No hamburger on desktop.

## §3 Hero
Very large pale yellow-green condensed capitals filling the viewport: "1898-1971" (small, top, with a thin rule), then "Currents Media West" and "BLACK Currents Media West". Bottom left: "Scroll To Explore" with a down arrow.

## §4 Intro Statement
Small pale label (left): "THE FIRST DEFINITIVE LOOK AT BLACK FILMMAKING IN THE UNITED STATES." Large pale text: "Explore the dynamic history of Black Currents Media West, and the artists who created it, through a digital archive of nearly 300 objects and original scholarship."

## §5 Featured Content (theme index)
Label "FEATURED CONTENT", then very large condensed outlined rows, each numbered: "1 Introduction", "2 Early Currents Media West, 1896–1915", "3 Race Films", "4 Music and Film", "5 Stars & Icons", "6 Freedom Movements", "7 Agency". Hover: the row fills solid pale yellow-green (others stay outlined) and a small square colour film still appears over the centre of the list.

## §6 Footer
- Label "Theme Index".
- Intro text: "Currents Media West IS A DIGITAL COMPANION TO THE EXHIBITION ORGANIZED BY THE HALLORAN MUSEUM OF MOVING IMAGE IN WESTPORT CITY, AND THE LAKESHORE INSTITUTE OF ARTS, PRESENTED AT THE HALLORAN MUSEUM AUGUST 21, 2022–APRIL 9, 2023 AND AT THE LAKESHORE INSTITUTE OF ARTS OCTOBER 15, 2023–JANUARY 28, 2024." / "Currents Media West 1898-1971 EXPLORES THE FILMMAKERS, MOVIE STARS, AND STORIES THAT SHAPED THE HISTORY OF BLACK Currents Media West."
- Columns: "FEATURED CONTENT" / "INTRODUCTION" / "EARLY Currents Media West, 1896–1915" / "RACE FILMS" / "MUSIC AND FILM" / "STARS & ICONS" / "FREEDOM MOVEMENTS" / "AGENCY"; "MOST POPULAR" / "SELECTED FILMS & FILMMAKERS"; "EXPLORE" / "TIMELINE" / "EDUCATION" / "BUY THE BOOK"; "ARCHIVE" / "SEARCH THE ARCHIVE" / "SELECTED FILMS" / "SELECTED FILMMAKERS" / "SELECTED COMPANIES"; "INFO" / "ABOUT" / "CONTACT" / "PRIVACY POLICY".
- Bottom: giant dark-grey outlined capitals "Currents Media West" and "© 2025 HALLORAN MUSEUM OF MOVING IMAGE".

## §7 Introduction View
- Tab title "Introduction". Sub-navigation in small pale green capitals: "OVERVIEW" / "FEATURED ESSAY" / "RELATED FILMS" / "RELATED FILMMAKERS" / "MEDIA GALLERY" / "ESSAYS", with "Introduction" left and "1" right.
- Very large sage-green condensed heading "Introduction" with a big "1" on the right.
- Large dark film area (placeholder) with small green italic caption "SOMETHING TENDER – THE EMBRACE (1898)".
- "THEME OVERVIEW" (small green label, left); right: quote ""History is not the past. It is the present. We carry our history with us. We are our history." — Josiah Bellweather, 1980 [1]" and "The first of Currents Media West's seven galleries, "Introduction," offers visitors a contemplative gloss on the exhibition's broader themes through a quartet of moments: a quote, a work of contemporary art, and two versions of the same short film."
- Further headings: "FEATURED ESSAY" / "What Is Black Currents Media West?", "RELATED FILMS" / "Something Tender—The Embrace 1898", "RELATED FILMMAKERS" / "Gracie Bowman Actor" / "Silas Sutter Actor", "MEDIA GALLERY", "ESSAYS". Links "MEET THE STARS", "Browse", "Connections" belong to this page.
- Same footer.

## §8A Motion Table
| # | Trigger | Element | Effect | Status | Duration |
|---|---|---|---|---|---|
| 1 | First load | Hero text | Near-black screen with a faint "1", then the full pale headline fades in | verified | not recorded |
| 2 | Scroll | Intro statement, theme rows | Appear on entering viewport | not observed | not recorded |
| 3 | Hover | Theme row + film still | Row fills solid; small colour still appears | not observed (reveal without measured motion) | not recorded |
| 4 | Reload | Whole page | Returns to previous scroll position; no new intro | not observed | not recorded |

No duration or easing was measurable in the CSS; do not force any value into §8A.

## Responsive
Only desktop observed; tablet and mobile not verified. Scale type with viewport units; stack footer columns on narrow screens.

## What Does Not Exist
No prices ("BUY THE BOOK" is only a link), no cookie banner, no login prompt, no forms, no error pages.

## Build
One `index.html`, inline CSS/JS, `#/introduction` view. Hero fade-in on first load (skipped under prefers-reduced-motion). Film still and film area as CSS gradients.

## Verify
Copy verbatim; seven theme rows with outline → solid fill on hover; footer columns complete; no external resources.
