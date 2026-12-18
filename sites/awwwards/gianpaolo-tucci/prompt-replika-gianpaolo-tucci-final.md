# Cinder Press Group — Creative Director Timeline Portfolio (1:1 Replica Prompt)

## Role
You are a senior creative front-end developer who builds typography-led, horizontally scrolling timeline portfolios driven by vertical scroll.

## Goal
Build a 1:1 replica of Cinder Press Group, the portfolio of a fictional Berlin creative director working on experimental typography and AI-native experiences. It is one page: a long horizontal timeline moved by vertical scroll, opening with a dense typographic wall and ending on a dotted black Contact panel.

## Rules
- Single page only; no extra routes (all other paths are a plain 404, not part of this build).
- Do not build the boot loader. No video, no autoplay carousel, no popup, modal, marquee, counter or typing effect, no cookie banner, no footer.
- Copy text verbatim. The small low-opacity text in the typographic wall is a repeated summary of the About copy, not new copy.
- Project imagery: labelled CSS panels; only "K47" has a dark purple-blue gradient image.
- Respect `prefers-reduced-motion`: convert the horizontal track into a normal vertical page and drop reveals.

---

# Replica Specification

## §1 Identity
- Name: **Cinder Press Group**.
- Document title: "Cinder Press Group — Creative Director, Berlin · AI-native experiences".
- Positioning line: "This is not a portfolio. This is a timeline of a shift."
- Email: "hello@cinderpressgroup.example".

## §2 Site Map
One page. Header: left button "Cinder Press Group↓Cinder Press Group" (a two-line flip label), right nav "Work", "Index", "About", "Contact" (each scrolls the timeline to its panel).

## §3 Colour Palette
| Token | Value | Use |
|---|---|---|
| `--paper` | `#F5F1E7` | Main ground |
| `--ink` | `#0D0D0C` | Main text, Contact ground |
| `--mute` | `#6F6B62` | Secondary text |
| `--faint` | `#BEB9AC` | Low-opacity wall columns, rules |
| `--accent` | `#1F2BD6` | Links / focus |
| `--go` | `#13A35E` | Progress dot, some stats and labels |
| `--sheet` | `#F8F5EE` | Raised panels |
| `--k47` | `#2A2350` | "K47" project gradient |

## §4 Typography
- Display / body: "Instrument Sans"; italic accents: "Instrument Serif"; dotted display numerals: "Doto"; labels: "DM Mono" (all Google Fonts, with system fallbacks).
- H1 `clamp(72px,16vw,250px)`, line-height .84, revealed by spans sliding up (`transform 1.2s cubic-bezier(.22,1,.36,1) .3s`).
- Panel headings 60px desktop / 36px at ≤820px.
- Wall text 9–11px in repeated columns at opacities from .15 to .7; a few bold paragraphs at the centre.

## §5 General Layout
- A fixed full-height stage; a horizontal track (`display:flex`) translated on X by vertical scroll progress (`body` height = track width).
- Thin progress line fixed at the bottom with a green dot that moves with scroll (`box-shadow .4s` glow).
- Pill radius 999px; discs 50%.
- Main ease `cubic-bezier(.22,1,.36,1)`.

## §6 Section Order
1. Header 2. Hero / typographic wall 3. Selected work (12 items, 2024 → 2019) 4. Work detail panel 5. About 6. Contact (end of page).

## §7 Per-Section Spec
### 7.1 Hero / typographic wall
Dense full-screen wall of repeated columns of the About text at varying opacity, black on cream, with bold paragraphs in the centre. Heading "Cinder Press Group — Creative Director, Berlin" and the line "This is not a portfolio. This is a timeline of a shift." Black pill at bottom centre: "SCROLL ↓". Control caption: "Work, in time order. Arrow keys travel, Enter opens."

### 7.2 Selected work
Heading "Selected work". Twelve items on the timeline with year markers:
"Velora Icons" (2024), "Montvale City of Makers" (2024), "Montvale 3.0" (2024), "Imperfect Studies" (2023), "Sienna Health Systems" (2023), "Lynx Terrain Motors" (2022), "Farlight Apparel" (2021), "Alliant Vision" (2021), "Searchly Auditorial" (2021), "Mont Argent" (2021), "Puna Design to Fade" (2020), "Searchly Account" (2019).
Each item: labelled image panel (470 × 294 ratio), title, year; Enter or click opens the detail panel.

### 7.3 Work detail
"← Timeline", "Case study", "Next project", the "K47" image (dark purple-blue gradient) with label "2025", and project pills: "Montvale", "Velora", "K47", "Searchly", "Mont Argent", "Puna", "Lynx", "Farlight", "Imperfect", "Sienna", "Stridewell", "Alliant". The image enters with a curtain reveal (1.15s `cubic-bezier(.77,0,.18,1)`) and image scale-in (1.65s).

### 7.4 About
Heading "About", line "I'm Cinder Press Group, and I design things." Summary: 15+ years of work; earlier roles at Norda Mobile and Waymark Maps; agency work for Montvale, Searchly, Unisphere and K47; current work at Sienna Health Systems and on "Shift OS"; 12 personas. Stats: "+35%", "+83%", "97%", "30+". "Featured in": "Site Gallery", "ADC Northland", "The Daily Ledger", "Slantline", "Design Weekly", "It's Good Here", "Creative Reviewers", "SiteMuse".

### 7.5 Contact (end)
Black dotted ground (radial-gradient dot pattern). Heading "Contact", big line "Let's make something.", link "hello@cinderpressgroup.example", buttons "COPY ADDRESS" and "WRITE", links "LINKEDIN", "@IMPERFECT_STUDIES", "SHIFT.OS". No footer after it.

## §8 Components & Interactions
- Scroll-driven horizontal track; arrow keys move to previous / next work item; Enter opens the focused item.
- Progress line + green dot.
- `[data-rv]` reveal: opacity 1s, transform 1.2s with the main ease.
- Hover: links change colour / opacity in .3s; image panels un-grey via `filter .8s`.
- "COPY ADDRESS" copies the email and confirms in place.

### §8A Interaction table
| ID | Element | Trigger | Effect | Timing |
|---|---|---|---|---|
| 1 | Track | vertical scroll | Timeline moves sideways | scroll-linked |
| 2 | Progress dot | scroll | Dot travels along the bottom line | box-shadow .4s |
| 3 | H1 spans | load | Slide up into place | 1.2s, delay .3s |
| 4 | Work item | click / Enter | Opens detail with curtain reveal | 1.15s / 1.65s |
| 5 | Nav buttons | click | Jump to panel | .7s settle |
| 6 | Links / images | hover | Colour / filter change | .3s / .8s |

## Responsive
Only desktop was observed. At ≤820px headings drop to 36px and the track becomes a vertical stack.

## What Does Not Exist
No loader, no 404 build, no video, no carousel autoplay, no popup or modal, no marquee, no counters, no typing effect, no cookie banner, no footer, no prices.

## Build
One self-contained `index.html`, inline CSS / JS, Google Fonts optional with system fallbacks, CSS-only image panels.

## Verify
- Scrolling down moves the timeline left; the dot follows.
- Arrow keys and Enter work on the work items.
- All copy is exact and the page ends on Contact.
