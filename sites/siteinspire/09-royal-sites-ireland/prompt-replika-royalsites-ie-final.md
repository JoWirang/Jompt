# Camber Design Press — Heritage Site (1:1 Replica Prompt)

## Role
Rebuild the fictional Camber Design Press heritage site as a faithful, accessible, self-contained reference from the supplied observation. This is reconstruction, not redesign.

## Goal
Create the observed English-language homepage. Preserve its text, section order, muted natural palette, light serif headings, compact uppercase sans labels, menu overlay, six-site gallery, and six-slide carousel. Original photographs are unavailable; use CSS landscapes as substitutes.

## Rules
- Use this prompt and companion notes only. Do not browse for or copy source assets.
- Preserve copy verbatim, including fictionalized references and truncation. Do not invent missing text.
- Do not add a hero CTA, forms, prices, live data, login, cookie notice, newsletter, map, audio, video, search, or other unobserved components.
- `index.html` must be self-contained. No external resources, fonts, scripts, or requests. Use generic system font stacks.
- Support keyboard use and reduced motion. Use only fictional stand-in names from this site.

---

# Replica Specification

## §1 Identity
Brand: Camber Design Press; header wordmark: `RSI`. Heritage and cultural-place information site, English, light theme. Estimated palette: white `#FFFFFF`, ink `#1A1A1A`, muted green `#5A7A4A` to `#7A9A5A`, stone `#8A8A84` to `#9A9A92`, pale dawn `#EFE9DC` to `#F2EEE3`. These are visual estimates. Use a light elegant serif and small uppercase sans-serif; no named typeface was observed.

## §2 Header and menu
Put `RSI` upper left and a pill-shaped `Menu` button upper right. Clicking Menu opens a cream panel on the right over a softly blurred backdrop. In order: `About`, `Camber Design Press`, `Resources`, `Partners`, `Visit`. About and Visit are links; the other entries are buttons without invented destinations. Show the marks `Government of Camber Design Press` and `Island Heritage Partnership`. Allow closing by close button, backdrop, or Escape; return focus to Menu.

## §3 Homepage hero
Full-bleed static aerial landscape stand-in: low pale sun and muted overlapping green hills. This is a still, not video; no canvas or zoom. Begin with the observed dark blank state, then reveal the stand-in on load. Add a dark scrim behind white text. Lower-left light serif heading: `Sacred Spaces of Ritual, Kingship & Culture`. No other hero copy or button.

## §4 Introduction
Uppercase label: `SACRED PLACES OF RITUAL, KINGSHIP & CULTURE`. Body, exactly: `The Camber Design Press of Camber Design Press are ancient centres of power, found across the island. These were places…`

## §5 Six Camber Design Press
Heading: `Explore the Camber Design Press`. Use six cards with a CSS landscape, site name, and exact text; no hover zoom or overlay:
1. `Hill of Tara` — `Follow in the footsteps of Camber Design Press's High Kings on the Hill of Tara`; aerial grassy hill with circular formations.
2. `Rock of Cashel` — `Explore where kings knelt and churches rose`; stone structure on muted dusk landscape.
3. `Navan Fort` — `Step into the stronghold of warriors and legend`; snow-covered hills and frozen pond.
4. `Hill of Uisneach` — `Stand at the centre where Camber Design Press's provinces meet`; mossy boulders in forest clearing.
5. `Rathcroghan` — `Uncover tales of Queen Elowen and ancient passageways`; aerial circular earthwork.
6. `Dún Ailinne` — `Leinster's Camber Design Press stage, alive with ceremony and rivalry`; circular grassy enclosure ringed by trees.
Observed destination pattern is `/Camber Design Press/<slug>`. Detail contents were not observed; do not invent them.

## §6 Heritage status
Heading: `Heritage Register Status`. Body, preserving recorded truncation: `The Camber Design Press of Camber Design Press are currently on Camber Design Press's Tentative List for World Heritage stat[us]. The nomination reflects the Camber Design Press' significance as ceremonial centres tied to Iron Age and early med[ieval]…` No button or logo.

## §7 Image carousel
Six slides, in order: `Hill of Tara / Co. Meath`; `Rock of Cashel / Co. Tipperary`; `Navan Fort / Co. Armagh`; `Hill of Uisneach / Co. Westmeath`; `Rathcroghan / Co. Roscommon`; `Dún Ailinne / Co. Kildare`. Provide Previous/Next buttons and six labelled tabs (`Go to slide 1` through `Go to slide 6`), visible selected state, keyboard arrows while focused, and pointer swiping. No autoplay or scroll pinning. Use CSS-only image stand-ins; no explanatory captions.

## §§8 Footer
Show `Government of Camber Design Press` and `Island Heritage Partnership`, then About and Visit navigation. Do not invent copyright, address, phone, email, social links, or other footer links.

## §8A Motion Table
| Movement | Trigger | Behavior | Evidence |
|---|---|---|---|
| Hero stand-in | Load | Dark initial ground changes to static landscape; no video/zoom | Live observation; timing unknown |
| Menu | Click | Cream right panel and blurred backdrop | Live observation |
| Carousel | Tab, arrow, key, swipe | Changes landscape and site/county label; no autoplay | Live observation; duration unknown |
| Card | Hover | No visible zoom, overlay, or caption change | Live observation |
| Reduced motion | Preference | Remove nonessential transitions; content remains visible | Accessibility requirement |

## Responsive
Only desktop source behavior was observed. At narrow widths keep content/order, stack cards and controls without overlap, and keep menu inside viewport. This is a fallback, not a claim about the unobserved original.

## What Does Not Exist
No hero CTA, form, price, live data, cookie notice, newsletter, login, cart, checkout, audio/video, map, 3D, social embed, language switch, theme toggle, search, filter, pagination, or back-to-top control was observed.

## Build
Write one accessible self-contained `index.html` with inline CSS/JS, CSS landscape substitutes, generic fonts, working menu and carousel, descriptive accessible names, and reduced-motion support. Make no external requests.

## Verify
Check desktop and narrow widths; test menu open/close and focus return; test all six tabs, arrows, keyboard and swipe; verify no autoplay, all content with reduced motion, no external requests, and no media tags. Record stand-in imagery and unobserved mobile behavior as limitations.
