# Julian Weber Prime — Creative Developer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds experimental "desktop OS" portfolio pages: one fixed screen of overlapping panels over a faint grid, with live system readouts.

## Goal
Rebuild the fictional Julian Weber Prime portfolio (https://julianweberprime.example), a creative developer based in Paris / Rotterdam, 1:1. One `index.html`: a single fixed screen (not a long scrolling page) plus one shared labelled 404 view (hash `#/404`) that stands in for the five paths that fail on the original (/pricing, /about, /blog, /contact, /careers).

## Rules
- Copy text verbatim, including the footer misspelling "PHOTOGRAMM ↗" (kept as is). Truncated or unreadable items stay truncated; do not invent client references in the About paragraph or unreadable thumbnail titles.
- Colours (approximate): very pale grey / off-white page (#f4f2ee) with a faint grid, black (#111) and white, turquoise card (#2aa5a0), tall iridescent purple / blue / white central object, accent blues #1b17ee and #001eff, red #ff5142. Type: small uppercase monospace / sans labels; the background words "CREATIVE" / "DEVELOPER" in a huge blackletter (Gothic) display face (use a generic fallback stack).
- No loader, no cookie dialog, no prices, no hero heading, no linear sections, no carousel or hover effects. The 3D object is a labelled CSS shape, not WebGL. The portrait is a labelled placeholder. Tool logos are text wordmarks only.
- The six icon buttons, the "Open" buttons and all footer links are inert.
- No `<video>`, no external resources. Desktop only observed (1919×998 reference); shrink gracefully, hide horizontal overflow.

---

# Replica Specification

## §1 Top bar
Black pill labels: "Julian Weber Prime", "CREATIVE DEVELOPER", "PARIS / ROTTERDAM", button "+", "CODEHUB", button "+". At top right, one black pill with six icon-only buttons: "Switch language", "Unmute sound", "Change scene object", "Switch to dark mode", "Reset layout", "Toggle grid".

## §2 Centre
Behind the panels, huge black blackletter words "CREATIVE" (top row) and "DEVELOPER" (bottom row), partly covered. In the middle a tall liquid-chrome object in white, purple, blue and black, with simple CSS motion.

## §3 Left column
[WORK/LIST]: black header, white text, button "Open". Numbered list: "[0] FORTUVA", "[1] ALTITUDE 202", "[2] KELVARA", "[3] PALOMARE", "[4] APEXA", "[5] JULES BERNIER", "[6] TECHHAVEN", "[7] MUM STUDIO", "[8] ERNEST DONOVAN", "[9] LA RIVIÈRE", "[10] L’ESCAPADE", "[11] Julian Weber Prime" (some entries carry a small symbol after the name).
[WORK/GRID]: a stack of about twelve thin horizontal thumbnail strips (colourful, labelled placeholders); legible fragments only: "paycard", "ARCADE", "par les techs", "grandes enseignes".

## §4 Centre top
Two collapsed hatched grey bars: "[WORK/DETAILS]" and "[WORK/IMAGES]" with "SCROLL : 0% / 100%". No project detail or image carousel is open.

## §5 Right column
Portrait placeholder (pixelated black-grey mosaic, about 280×374 px, caption "Julian Weber Prime"). [ABOUT]: black header, button "Open"; first line "Co-founder of Kelvara Studio"; summarised paragraph (path from architecture to entrepreneurship via craft; cares about doing things right and building a company people can trust; always dreamed of being free, and proud of what is created); client references are cut off, do not invent. The paragraph runs a text-scramble effect (random symbols such as "%=BD{DEM}} ]=%DO_JZSI GEY(<") that resolves to text.
[AWARDS]: header "NB. X39"; turquoise card: "W.", "Honors.", "Oct 03, 2026", "Julian Weber Prime.", "By KELVARA STUDIO / Julian Weber Prime / Jules BERNIER", footer "gallery winners".
[STACK]: grey tiles with text wordmarks: "React Kit", "Cloud", "Headless CMS", "Edge Host", "Tween Lib", "3D Lib", "Smooth Lib", "Utility CSS", "Code Editor", "Codehub", "Assistant", "Fruit Co".

## §6 System text (faint, small, bottom centre; live via JS)
"NETWORK — TYPE: ONLINE, PING: 219 MS, HTTP: HTTP/2". "SESSION — CURRENT TIME: 05:26:11, SESSION DURATION: 00:04:47, MOUSE SPEED: 0 PX/S, AVERAGE FPS: 15, DISTANCE SCROLLED: 466 PX, CLICKS: 0, HOVER COUNT: 0, KEYS PRESSED: 0". "SYSTEM — BROWSER: CHROME 157, OS: UNKNOWN, VIEWPORT: 1919 × 998, DISPLAY: 1X, REFRESH RATE: 60 HZ, LANG: EN-US, TIMEZONE: UTC +3, REGION: ASIA/RIYADH". "SHORTCUTS — [T] LANGUAGE, [S] SOUND, [O] CHANGE OBJECT, [D] DARK MODE / LIGHT MODE, [L] RESET LAYOUT, [G] SHOW GRID, [M] MAP, [H] CODEHUB, [E] EXPLODE, [0] PROJECT : FORTUVA, [1] PROJECT : ALTITUDE 202, [2] PROJECT : KELVARA". The clock ticks each second, session duration counts up, ping and FPS drift, and the distance-scrolled counter rises with scrolling.

## §7 Bottom bar
Left buttons: "LINKEDUP ↗", "CODEHUB ↗", "PHOTOGRAMM ↗", "GALLERY ↗". Right: "DESIGNED AND DEVELOPED BY KELVARA STUDIO".

## §8 404 view (`#/404`)
One shared page for the five failing paths: heading "APPLICATION ERROR: A CLIENT-SIDE EXCEPTION HAS OCCURRED (SEE THE BROWSER CONSOLE FOR MORE INFORMATION", otherwise nearly blank pale grey. The header and footer links from the home view are present, plus a small annotation that the page is a stand-in. No message, no navigation back to content.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Live clock ticks every second | Load | Verified | 1 s |
| 2 | Session duration counts up | Load | Verified | not recorded |
| 3 | PING changes (167, 193, 219, 269 MS) | Load | Verified | not recorded |
| 4 | AVERAGE FPS changes (18, 15, 14) | Load | Verified | not recorded |
| 5 | DISTANCE SCROLLED rises (78, 132, 396, 466 PX) | Scroll | Verified | not recorded |
| 6 | [WORK/GRID] grows taller, [WORK/DETAILS] and [WORK/IMAGES] shift | Scroll | Verified | not recorded |
| 7 | [ABOUT] text scramble | Load | Verified | not timed |
| 8 | Iridescent object motion | Load | Not observed (simple CSS bob, 6 s ease-in-out infinite, terminal only) | — |
| 9 | Loader, carousel, hover effects | — | Do not exist | — |

## Responsive
Fixed desktop layout that shrinks sensibly; `overflow-x: hidden`.

## What Does Not Exist
Loader, cookie dialog, prices, linear sections, content for /pricing /about /blog /contact /careers, carousel, slideshow, hover effects.

## Build
One `index.html`, inline CSS and JS, hash view for the 404, `prefers-reduced-motion` disables the bobbing object, scramble and rearrangement animation.

## Verify
- All panel labels, list entries and system text strings match.
- Clock, session duration and scroll counter update; panels rearrange on scroll; the scramble resolves.
- `#/404` shows the shared error page. No `<video>`, no external requests.
