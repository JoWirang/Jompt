# Lumen Craft 65 — Community Navigation App Landing Page (1:1 Replica Prompt)

## Role
Rebuild the Lumen Craft 65 homepage and its live-map view as a self-contained, accessible approximation of the recorded observation. This is a reference reconstruction, not a redesign.

## Goal
Create one English page for a community-driven navigation app: sticky header, full-bleed highway hero, rounded black "Plan your drive" map panel, news carousel, partner and community blocks, four community cards, closing "Join the ride" call to action, multi-column footer, and a second in-page view for `/live-map/`. Replace the source photography and live map with CSS shapes or inline SVG.

## Rules
- Use only this prompt and the companion spesifikasi file in this folder; do not browse or copy source assets.
- Keep the stand-in brand `Lumen Craft 65` and the domain `lumencraft65.example` (plain text only).
- No video, audio, image files, iframes, external fonts, scripts or network requests. Inline CSS and JavaScript only.
- Use generic sans-serif font stacks; named source fonts are not available.
- Keep the address fields empty; do not invent routes, traffic data, prices, news stories or partner names.
- No cookie banner, pop-up or modal was observed. Do not add one.
- Support keyboard use, narrow screens and `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Lumen Craft 65 (`lumencraft65.example`) is a live map and navigation app built around a driver community. Language: English. No login gate, age gate or cookie banner. Observed on desktop, homepage loaded twice, plus the `/live-map/` page.

Palette (measured): text `#202124`, white `#FFFFFF`, primary blue `#1A73E8` (buttons), hover blue `#174EA6`, pale hover pill `#F8F9FA`, pale blue `#F6F9FE`, map panel `#000000`, neutrals `#DADCE0`, `#5F6368`, `#3C4043`, accent blue `#4285F4`, light blue `#D2E3FC`.

Type: bold white sans-serif display over the hero; dark body text on white. H1 is 36px, 48px on wide screens; hero display scales near `5vw`; body 16px. Radii: buttons 48px/100px (pill), header links 4px, map panel 24px, carousel image wraps 22px/36px, circles 50%.

## §2 Header
Sticky white header. Links in order: `Drivers`, `Partners`, `Communities`, `Plan Your Drive`, `Get Lumen Craft 65`, `Login`. Hovering `Drivers` shows a pale pill background (`#F8F9FA`), color change only. `Plan Your Drive` opens the live-map view. `Login` is not functional.

## §3 Hero
Full-bleed highway under a bright blue sky (draw as CSS gradient sky, road shapes and lane markings). Copy:
- `Never late again. Your 200M driver community's got you`
- H1 `A smarter map made for you`
- Blue pill button `Download Lumen Craft 65` (no visible hover change was recorded).

## §4 Plan-your-drive map panel
Rounded black panel (radius 24px, min-height about 520px) directly under the hero. Label `PLAN YOUR DRIVE`; empty fields `Choose starting point` and `Choose destination`. Map placeholder centred on `المدينة المنورة` (Medina, from the browser location during observation). Small print: `This site is protected by RoboShield.` (text only, not a banner). On first load the panel was dark grey; on reload it showed a rendered map.

## §5 Intersection statement
`Lumen Craft 65 lives at the intersection of human & technology - where every street feels local`

## §6 News and updates
Eyebrow `NEWS & UPDATES`; heading `Meet your ultimate driving mate`; copy `Discover smart features built around real human insights and effortless journeys.`; button `Get the app`. Carousel cards:
1. `Motorcycle mode` — `Ride safer with surface hazards and rider-friendly routing.`
2. `Lumen Craft 65 map mate` — `Your new AI-powered driving companion`
Auto-advances every 8 seconds with progress dots.

## §7 Partners
`Lumen Craft 65 FOR PARTNERS` — `Partner with us - join cities, event partners, and brands, keeping millions of drivers moving & connected.` — button `Become a partner`.

## §8 Communities
`Lumen Craft 65 FOR COMMUNITIES` — `A million neighbors looking out for you. A map built by locals, for locals.` — button `Find your community`.

`MEET THE COMMUNITIES`, four cards:
- `Map editors` — `Own your streets - edit and fix Lumen Craft 65 map for instant real-world impact.` — `Become a map editor`
- `Beta testers` — `Get behind the wheel early to help shape our newest driving features.` — `Join the beta community`
- `Motorcyclists` — `Ride smarter, share local insights and road hazards to power navigation.` — `Join the community`
- `Localizers` — `Translate our voice to match the unique authentic rhythms of your city.` — `Learn more`

## §9 Join the ride and footer
`JOIN THE RIDE` — `The companion that gets you - and gets you there. Download Lumen Craft 65.`

Footer columns: `Lumen Craft 65 for Drivers` (`Plan Your Drive`); `Lumen Craft 65 for Partners` (`Partner with Lumen Craft 65`, `Lumen Craft 65 for Cities`, `Lumen Craft 65 Beacons`, `Event Partners`, `Partner Stories`); `Lumen Craft 65 for Communities` (`Lumen Craft 65 Communities`, `Map Editors`, `Beta Testers`, `Localizers`, `Motorcyclists`, `Lumen Craft 65 Map Editor`); `About Lumen Craft 65` (`About Us`, `Contact Us`, `FAQ`); `Support` (`Help Center`, `Fix a Map Issue`, `Community Wiki`, `Community Forums`, `Lumen Craft 65 Academy`, `Suggestion Box`). Bottom: `Terms of Use`, `Copyright Notice`, `Privacy Policy`, `Download Lumen Craft 65`, `Log in`, `© 2006 - 2026 Lumen Craft 65 Mobile. All Rights Reserved.`

## §10 Live-map view (`/live-map/`)
Second view in the same file, opened by `Plan Your Drive`, with a way back home. Full-screen map placeholder centred on `المدينة المنورة`. Panel: `Driving directions`, empty `Choose starting point` and `Choose destination`, `Leave now`. Links: `Log in`, `About Lumen Craft 65`, `Community`, `Partners`, `Support`, `Terms`, `Notices`, `How suggestions work`, `Send to your phone`, `Lumen Craft 65`, `Navigation & Live Traffic`.

## §8A Motion Table
| # | Trigger | Element | Behavior | Status | Duration |
|---|---|---|---|---|---|
| 1 | Runs on its own | News carousel | Card crossfades `Motorcycle mode` → `Lumen Craft 65 map mate` | Verified | 8 s auto-advance cycle (measured). Do not use a 0.3 s crossfade value; any fade is a visual simplification |
| 2 | Hover `Drivers` | Nav link | Pale pill background appears | Not verified | Measured CSS: 0.2 s background/color |
| 3 | Hover `Download Lumen Craft 65` | Blue button | No visible change | Not verified | — |
| 4 | Scroll | Header | Stays pinned at top | Not verified | Measured CSS: 0.3 s background/shadow |
| 5 | Page load | Map panel | Dark placeholder, then rendered map | Not verified | — |

## Responsive
Only desktop was checked. Breakpoints measured at 600, 768, 1024, 1440 and 1600px. Page gutters 28px, 40px and 72px on wider screens. On narrow screens stack the hero copy, map fields, cards and footer columns; wrap the nav into a scrollable row.

## What Does Not Exist
No cookie banner, pop-up, modal, loader, video, pricing, filled addresses, traffic data or testimonial section. The bot-check line is small print, not a banner. The real live map cannot be embedded.

## Build
One self-contained `index.html` with inline CSS and JavaScript. Hero highway and maps drawn with CSS gradients and inline SVG. Working carousel (8 s auto-advance, paused under reduced motion), sticky header, view switch between home and live-map, empty form fields that do not submit.

## Verify
Check every recorded string in order, both views, the 8 s carousel, the empty fields, mobile reflow and reduced motion. Scan the HTML for external URLs and media tags.
