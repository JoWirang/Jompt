# Replica Specification — Camber Design Press

- URL: `https://camberdesignpress.example` (fictional stand-in domain)
- Site type: heritage and cultural places; informational, not commerce
- Language: English. Light theme, white page, full-bleed landscape hero.
- Estimated palette: white `#FFFFFF`, ink `#1A1A1A`, muted greens `#5A7A4A`–`#7A9A5A`, stone `#8A8A84`–`#9A9A92`, pale dawn `#EFE9DC`–`#F2EEE3`. These are estimates; no source tokens were measured.
- Typography: light elegant serif display with small uppercase sans-serif labels. No font names were observed.
- Original landscape photographs are unavailable; local CSS landscape stand-ins are used.

## Page structure
Homepage: header and menu overlay; full-bleed hero; introduction; six place cards; heritage-status statement; six-slide carousel; footer. About, Visit, and site-detail routes are known, but their page content was not observed and is not fabricated here.

## Header and menu
Header wordmark `RSI` at upper left and pill button `Menu` at upper right. Menu opens a cream right-side panel over a blurred backdrop. Item order: About; Camber Design Press; Resources; Partners; Visit. About and Visit are links; the other entries have no invented destinations. The panel carries `Government of Camber Design Press` and `Island Heritage Partnership`. Close button, backdrop, and Escape dismiss it.

## Hero
Headline: `Sacred Spaces of Ritual, Kingship & Culture`, light serif, lower left. Static aerial landscape stand-in with low pale sun and muted hills. There is no hero CTA. Observation recorded an initially dark hero followed by a still image; there is no video, canvas, or zoom.

## Introduction
Label: `SACRED PLACES OF RITUAL, KINGSHIP & CULTURE`.

Body, including the observed truncation: `The Camber Design Press of Camber Design Press are ancient centres of power, found across the island. These were places…`

## Six Camber Design Press
Heading: `Explore the Camber Design Press`.

| Site | Description | Landscape stand-in |
|---|---|---|
| Hill of Tara | Follow in the footsteps of Camber Design Press's High Kings on the Hill of Tara | Aerial grassy hill with circular formations |
| Rock of Cashel | Explore where kings knelt and churches rose | Stone structure on muted dusk landscape |
| Navan Fort | Step into the stronghold of warriors and legend | Snow-covered hills and frozen pond |
| Hill of Uisneach | Stand at the centre where Camber Design Press's provinces meet | Mossy boulders in forest clearing |
| Rathcroghan | Uncover tales of Queen Elowen and ancient passageways | Aerial circular earthwork |
| Dún Ailinne | Leinster's Camber Design Press stage, alive with ceremony and rivalry | Circular grassy enclosure ringed by trees |

Cards use CSS imagery and do not animate on hover. The observed detail-route pattern is `/Camber Design Press/<slug>`; unobserved page copy is not included.

## Heritage status
Heading: `Heritage Register Status`.

Body: `The Camber Design Press of Camber Design Press are currently on Camber Design Press's Tentative List for World Heritage stat[us]. The nomination reflects the Camber Design Press' significance as ceremonial centres tied to Iron Age and early med[ieval]…`

No button, link, or logo was observed in this section.

## Image carousel
Six slides and counties in order: Hill of Tara (Co. Meath); Rock of Cashel (Co. Tipperary); Navan Fort (Co. Armagh); Hill of Uisneach (Co. Westmeath); Rathcroghan (Co. Roscommon); Dún Ailinne (Co. Kildare). Previous/Next controls and six labelled tabs select a slide. Keyboard arrows and pointer swiping work. No autoplay or scroll-pinning. Duration and easing were not observed.

## Footer
Marks: `Government of Camber Design Press`, `Island Heritage Partnership`. About and Visit links. The exact original footer link list was not captured; no address, contact, copyright, or social details are invented.

## What is not present
No hero CTA, form, price, live data, loader, cookie notice, newsletter, login, cart, checkout, audio, video, map, 3D viewer, social embed, language switch, search, filter, or pagination was observed.

## Unverified and limitations
- Tablet and mobile source layouts were not observed; responsive stacking is a practical fallback.
- The six original photographs are represented by CSS stand-ins, not source photography.
- The original content of About, Visit, and site-detail pages is not available from observation.
- Some body text is intentionally truncated as recorded.
- The initial hero timing and transition duration were not measured.
