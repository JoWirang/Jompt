# Final Prompt — 1:1 Replica of Kanso Objects Studio

## Role
You are a senior creative developer rebuilding **Kanso Objects Studio** — a luxury autobody and collision-repair group site with a quiet black/white editorial system — as a faithful, self-contained HTML5/CSS/JS replica.

## Goal
Rebuild the homepage and its menu overlay 1:1 in hierarchy, copy, colours, layout, components and motion — without adding, removing or "improving" anything. Copy text verbatim. Do not add booking forms, a shop or extra pages. Replace the hero video and all photography with CSS/SVG composition scenes (NO `<video>`, NO external images). Technology: one self-contained HTML5 document with inline `<style>` and `<script>`.

## Rules
- Brand identity uses ONLY `Kanso Objects Studio`, the wordmark `KOS`, `@kansoobjectsstudio` and `hello@kansoobjectsstudio.example`.
- Car marques, the certifying manufacturer, landmarks, phone and addresses below are fictional stand-ins. Use them exactly as written.
- No hex codes were published: the palette is strictly black and white with pale-grey inactive text.

---

# Replica Specification — Kanso Objects Studio

- **URL:** `https://kansoobjectsstudio.example`
- **Site type:** luxury autobody / collision repair group, certified by a prestige manufacturer
- **Language:** English
- **Observation:** 22–23 Nov 2026, desktop 1919×998; full scroll down and back, hover/click on gallery and menu, one reload.

## 1. Identity
- Site name: Kanso Objects Studio — `AUTOMOTIVE GROUP`, since 1989
- H1: `Exceptional is our standard`

## 2. Site Map
| View | Status |
|---|---|
| Home | Loaded, full scroll |
| Menu overlay | Opened via hamburger, closed via `Close menu` |

## 3. Colour Palette
| Hex | Usage |
|---|---|
| `#000000` | Preloader, hero, Tailored Solutions / Services |
| `#FFFFFF` | Certified section, Marques, footer, menu overlay |
| `#BDBDBD` | Inactive marque names, secondary text (pale grey) |
| `#5E7480` | Calm teal / blue-grey photography tone (scenes only) |

## 4. Typography
- One clean sans-serif family throughout: `"Neue Haas Grotesk Display", "Helvetica Neue", Arial, sans-serif`.
- H1 largest, medium weight, tight leading; marques list very large and bold-looking; eyebrows small uppercase wide-tracked; giant heavy `KOS` wordmark in the preloader and footer.

## 5. General Layout
- Fixed header: `Kanso Objects Studio` left, `AUTOMOTIVE GROUP` centre-top, pill `CONTACT` + hamburger `Open menu` right. Header colour inverts with the section underneath (white on black, black on white), reversibly.
- Sections alternate black / white.

## 6. Section Order
0. Preloader · 1. Header · 2. Hero · 3. Certified collision centre · 4. Marques · 5. Tailored Solutions + Services · 6. Footer · (Menu overlay)

## 7. Per-Section Spec

### Preloader
Black full screen; giant white `KOS` as wide as the page, cut off at the bottom; `Kanso Objects Studio` bottom-left; `AUTOMOTIVE GROUP` centre-top. Lifts to reveal the hero.

### Hero (black, full-screen scene)
- H1 on two lines: `Exceptional is / our standard`
- Centre-right caps: `THREE DECADES OF RESTORING EXCELLENCE AND REIGNITING THE JOY OF THE DRIVE.`
- Bottom-left `UNMUTE`, bottom-right link `Our story`.
- Scenes: near-black opening → showroom with a pale blue-grey sports coupé rear and a man at right → road scene, car driving away → harbour landmark at dusk with a grey coupé driving toward the camera.

### Certified collision centre (white)
- Eyebrow `VALEN CERTIFIED` / `COLLISION CENTRE`
- H2: `KOS is recognised as an official Valen Certified Collision Centre, one of only a select few in Australia.`
- Large click-to-advance gallery: frame 1 pale blue-grey coupé, rear three-quarter, dark building, white supercar behind; frame 2 close-up of a hand painting a car body. On hover a small square `NEXT` preview follows the pointer (offset bottom-right) showing the next slide; clicking the main photo advances.

### Marques (white)
- Eyebrow `MARQUES`; statement `KOS SPECIALISE EXCLUSIVELY WITH THE WORLD’S MOST PRESTIGIOUS MARQUES.`
- List: `Valen`, `Bellmont`, `Ferro`, `Royce-Ardent`, `Aston Vale`, `Lambrecht`, `McAllan`, `Merrow-AMX`, `Bavaro M`, `Aurel RS`, `Range Warden`, `Maserin`.
- Sticky square photo at centre-right showing the active marque's badge; active name solid black, others pale grey; scroll position and hover both set the active marque.

### Tailored Solutions + Services (black)
- Eyebrow `TAILORED SOLUTIONS`
- Paragraph-heading: `At KOS, we offer a complete end-to-end service experience for owners of luxury and high-performance vehicles. From collision repair and detailing, to transport, collection and courtesy vehicles, we provide a service equal to the expectations they bring.`
- `OUR SERVICES` in the right column, thin-ruled rows: `01 Insurance Repairs`, `02 Claims Management`, `03 Privately Commissioned Repairs`, `04 High-end Detailing, Ceramic Coating, Paint Protection Film Packages`, `05 Vehicle Transport & Collection`, `06 Prestige Courtesy Vehicle Program`. Left ~60% stays empty black. Hover produces no visible change.

### Footer (white)
- `Kanso Objects Studio` · `Automotive Group. Sydney, Australia.` · `1989 © 2026 KOS. All Rights Reserved.`
- Nav `Services` `Partners` `About` `Contact` `Careers`; email field `Enter your email` + `SIGN UP`.
- Giant `KOS` wordmark as wide as the page.
- Columns: `@kansoobjectsstudio` · `Privacy` · `Contact` — `(02) 5550 1989`, `hello@kansoobjectsstudio.example`, `8am – 5pm Monday to Friday` · `KOS HQ` — `120 Harbour Road, Southbank NSW 2000`, `hello@kansoobjectsstudio.example` · `Kanso Objects Studio Studio` — `18 Foundry Street, Eastlake NSW 2015`, `hello@kansoobjectsstudio.example`

### Menu overlay
Full-screen white; large `Services` `Partners` `About` `Contact` `Careers` left; the contact block bottom-right; `Close menu` returns to the same scroll position.

## 8. Components & Interactions
- Header colour inversion per section.
- Gallery `NEXT` cursor preview; click advances.
- Marques active state on scroll + hover.
- Menu overlay open/close.

### §8A. Motion — Per-Animation Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Preloader lifts to reveal hero | Load | Verified | not recorded; stand-in 900ms |
| 2 | Hero scenes advance | Auto | Verified | not recorded; stand-in 4s per scene |
| 3 | Header colour inverts by section | Scroll | Verified | not recorded; stand-in 300ms |
| 4 | `NEXT` preview follows pointer | Hover | Verified | not recorded |
| 5 | Gallery advances | Click | Verified | not recorded; stand-in 600ms |
| 6 | Active marque + badge swap | Scroll / hover | Verified | not recorded; stand-in 300ms |
| 7 | Menu overlay | Click | Verified | not recorded; stand-in 500ms |

## Responsive
- Desktop only observed. Under `767px` stack Services under the heading, shrink marques to `11vw`.

## What Does Not Exist
- No booking form, no shop, no configurator, no cookie banner.

## Build
- One `index.html`, inline CSS/JS; respect `prefers-reduced-motion`.

## Verify
- Header inverts on every section boundary both directions; marque hover updates badge; gallery advances on click.
