# Sightline Lab — Artist-Led Creative Studio (1:1 Replica Prompt)

## Role
You are a senior creative front-end developer who builds scroll-choreographed studio sites: section-by-section background changes, a pinned featured-work sequence, rotating headline words and blur-focus lists.

## Goal
Build a 1:1 replica of Sightline Lab, a fictional artist-led creative studio (film, CGI, visual identity, immersive experience) with offices in Vietnam, China and France. Two views: a long homepage and a /work grid reached through a solid dark-blue transition screen.

## Rules
- Copy text verbatim, including the deliberate quirks: "Ho Chi Minh city" (lower-case "city"), "PeakRidge" (no space) and "© 2027 All rights reserved."
- Do not add sections, team member names, project titles on /work, newsletter, marquee or arrow icons not specified.
- Do not build the loader or the cookie banner.
- The page background changes per section on scroll with an 800ms `cubic-bezier(0.165,0.84,0.44,1)` opacity cross-fade.
- Hover on "VIEW ALL PROJECTS" and thumbnails shows no visible change (the link is simply underlined).
- No `<video>`, no external images: the globe, glowing orb, blue-lit head, film posters and team portraits are CSS placeholders.
- Respect `prefers-reduced-motion`: no word cycling, no blur transitions, no pinning; show content statically.

---

# Replica Specification

## §1 Identity
- Name: **Sightline Lab**. Tagline in hero: "WE ARE AN ARTIST — LED CREATIVE" + rotating word ("AGENCY" / "STUDIO" / "COLLECTIVE"). "Since 2020".
- Second view tab title: "Work | Sightline Lab".
- Contact: "hello@sightlinelab.example".

## §2 Site Map
- `/` homepage (sections 1–7 in a left rail).
- `/work` grid view, opened by "VIEW ALL PROJECTS" after a solid dark-blue transition screen (about 10 s on the original; use ~1.2 s in the build and document it).
- Top bar: "Menu" (left), logo "Sightline Lab", "Let's chat →", language marker "VN | CN | FR" (right edge).
- Left rail: "1 — Introduction", "2 — What we do", "3 — Featured work", "4 — Our team", "5 — They trust us", "6 — Awards", "7 — Press".

## §3 Colour Palette
| Token | Value | Use |
|---|---|---|
| `--yellow` | `#FFFDE2` | Cream text on navy; pale-yellow Featured work ground |
| `--navy` | `#051236` | Hero, team, clients, press, footer grounds |
| `--blue` | `#1740A9` | Work transition screen, accents |
| `--red` | `#D9352A` (approx.) | "What we do" ground |
| `--pale-blue` | `#CFDDF7` (approx.) | Awards ground |
| `--orange` | `#FF6A1A` (approx.) | Active thumbnail border, glowing orb |
| `--ink` | `#111111` | Text on light grounds |
Background order on scroll: navy → red → pale yellow → navy → navy → pale blue → navy.

## §4 Typography
- Sans: a neutral grotesque (stand-in "Inter" / "Helvetica Neue"), bold for headings. H1 size: 4rem mobile, 6.4rem ≥768px, 11rem ≥1200px.
- Serif italic accents (stand-in "Instrument Serif" italic): "Since 2020", "What we do", "They trust us", "We are on", office names, the rotating words and the /work filters.
- Body 16–20px; rail and labels 12px.

## §5 General Layout
- Fixed top bar; fixed left rail showing the active number and label.
- Each section is at least 100vh with generous padding; the global background layer behind all sections cross-fades to the active section's colour.
- Header uses `mix-blend-mode` with a .4s `cubic-bezier(0.165,0.84,0.44,1)` transition.

## §6 Section Order
1. Hero 2. About 3. What we do 4. Featured work (pinned) 5. Our team 6. They trust us 7. Awards 8. We are on (Press) 9. Footer — then /work.

## §7 Per-Section Spec
### 7.1 Hero (navy)
"WE ARE AN ARTIST — LED CREATIVE" + rotating word cycling AGENCY / STUDIO / COLLECTIVE, each change blurring out and sharpening in. "Since 2020" in serif italic. "Scroll" indicator bottom centre with a 3s linear infinite bar animation.

### 7.2 About
"We create films, immersive experiences, and brands from another perspective — one that is curious, human, and made to be felt."
"We work across many industries, helping founders and teams stay curious, bold, and in motion."

### 7.3 What we do (red)
Heading "What we do" (serif italic). List: "Film", "CGI Production", "Visual identity", "Immersive experience", "Creative direction", "Interactive web".

### 7.4 Featured work (pale yellow, pinned)
Six projects advance one at a time while pinned:
- "fromearth" — "Interactive web", "Visual identity" (rotating Earth globe)
- "Oriens Lumina Walks" — "Experiential", "Immersive experience" (orange glowing circle)
- "Year of the Rabbit" — "Film", "Campaign"
- "Maison Vellum Series" — "CGI Production", "Campaign"
- "Shan Jin" — "Film", "Campaign"
- "Perfection at Play" — "Film", "CGI Production"
The big title overlaps the image with a blend effect (`mix-blend-mode: difference`). A right-edge vertical thumbnail stack highlights the active project with an orange border. Then "VIEW ALL PROJECTS" (underlined).

### 7.5 Our team (navy)
"Our team" — "What started in China as a creative partnership which became the foundation of everything we've built. The curiosity never stops there." Portrait placeholders labelled "Anonymous" (no names).

### 7.6 They trust us (navy)
"They trust us" — "Nimbus One", "Lumière Beauty", "Maison Vellum", "PeakRidge", "NOWLENS", "Kestrel Motors", "Huaxing", "Tidemall", "Velocita", "Jade Spirit", "Fennel & Co", "Stridewell". Names cascade diagonally; the active name is sharp, the others faded/blurred.

### 7.7 Awards (pale blue)
"Awards" — "Site of the Day", "Honorable Mention", "Developer Award", "Gallery Pick of the Day", "Web Craft Website of the Day", "Creative Awards Gold", "Creative Awards Silver", "Web Honours Nominee", "Digital Laurels Winner", "Site of the Month". Items fade in on entering view: 1.2s `cubic-bezier(.33,1,.68,1)`, staggered by 0.05s per card. Film posters: "Night Goggles / HALFTONE", "LOSS | 逝去", "NOW | 正念", and a fourth green poster partly off-screen right.

### 7.8 We are on (navy)
"We are on" — "VOGA", "HYPEFRAME", "DAZZLE", "o-K", "NOWLENS", "MIXWAVE", "HIGHSTREET", "SHOWroom", "BOOOOOOST", "It's Good Here". The active row is sharp with a small thumbnail at its left; other rows are blurred.

### 7.9 Footer (navy)
Heading "Let's create [word] together" where the middle word rotates "something" / "impact" / "stories" / "future" with a slanted overlap mid-change. "Start a brief", "Contact us". Offices: "VIETNAM" — "Ho Chi Minh city", "+84 28 5550 0101"; "CHINA" — "Shanghai", "+86 137 5550 0102"; "FRANCE" — "Paris", "+33 6 55 50 01 03". "hello@sightlinelab.example", "Follow us" — "Facebook", "LinkedIn", "Instagram". "193 Lantern Road, Hong Kong". "© 2027 All rights reserved." "Sightline Lab".

### 7.10 /work
Left filter list in serif italic: "All projects 17", "CGI Production 13", "Brand Design 2", "Film 9", "Campaign 9", "Experiential 5". Right: image grid (Earth globe, orange glowing circle, blue-lit head cut at the bottom). No project titles as text.

## §8 Components & Interactions
Background cross-fade per section, rotating words, pinned featured sequence with thumbnail stack, active-number rail, blur-focus lists (clients, press), awards stagger, solid blue page transition.

### §8A Interaction table
| ID | Element | Trigger | Effect | Timing |
|---|---|---|---|---|
| 1 | Hero word | auto, continuous | AGENCY/STUDIO/COLLECTIVE blur out, sharpen in | ~2.4 s per word (stand-in) |
| 2 | Page background | scroll | Cross-fade per section | 800ms cubic-bezier(0.165,0.84,0.44,1) |
| 3 | Featured work | scroll (pinned) | One project at a time; globe rotates; thumbnail border | scroll-linked |
| 4 | Left rail | scroll | Active number + label change 1–7 | instant |
| 5 | Clients | scroll | Diagonal cascade, active sharp | scroll-linked |
| 6 | Press rows | scroll | Active row sharp + thumbnail | scroll-linked |
| 7 | Awards | in view | Fade-in, 0.05s stagger | 1.2s cubic-bezier(.33,1,.68,1) |
| 8 | Footer word | auto | something/impact/stories/future rotate | stand-in |
| 9 | VIEW ALL PROJECTS | click | Solid dark-blue screen, then /work | ~1.2 s in build |
| 10 | Scroll indicator | auto | Bar travels down | 3s linear infinite |

## Responsive
Only desktop was observed. Below 900px: hide the left rail, unpin Featured work into a vertical list, H1 at 4rem.

## What Does Not Exist
No loader, no cookie banner, no login or forms, no team names, no project titles on /work, no "No work yet" state, no hover effects on project links.

## Build
One self-contained `index.html`: inline CSS and vanilla JS, IntersectionObserver / scroll handler for backgrounds and focus lists, CSS-only placeholders.

## Verify
- Backgrounds change in the stated order with the 800ms ease.
- All quoted copy is exact; the quirks are kept.
- "VIEW ALL PROJECTS" leads to /work via a solid blue screen and back.
