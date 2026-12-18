# Final Prompt — 1:1 Replica of Axis Collective North

## Role
You are a senior creative developer rebuilding **Axis Collective North** — a people-first branding and digital design studio site — as a faithful, self-contained HTML5/CSS/JS replica.

## Goal
Rebuild the homepage and the Work view 1:1 in hierarchy, copy, colours, layout, components and motion — without adding, removing or "improving" anything. Copy text verbatim; text cut off in observation stays cut off. Do not build the loading counter. Replace the hero video (glass shape) and all photography with CSS/SVG compositions (NO `<video>`, NO external images). Technology: one self-contained HTML5 document with inline `<style>` and `<script>`; Work is a second view.

## Rules
- Brand identity uses ONLY `Axis Collective North`, `Axis Collective North™` and `https://axiscollectivenorth.example`.
- Client names, testimonial author, project copy and phone below are fictional stand-ins. Use them exactly as written.
- Preserve every hex value and §8A row verbatim.

---

# Replica Specification — Axis Collective North

- **URL:** `https://axiscollectivenorth.example`
- **Site type:** branding & digital design studio, rooted in Vienna and Cape Town
- **Language:** English
- **Observation:** 29 Nov 2026, desktop; loaded twice, full scroll, hover on `Work` and `About`, second page `/work`. No cookie banner.

## 1. Identity
- Site name: Axis Collective North™

## 2. Site Map
| Page | Status |
|---|---|
| Home | Loaded |
| Work | Loaded — build as second view (`All Work`, `Work filter`, two captions) |

## 3. Colour Palette
| Token | Hex | Usage |
|---|---|---|
| `--c-white` | `#FBFBF4` | Cream sections |
| `--c-whiter` | `#FFFFFF` | Text on dark, cards |
| `--c-black` | `#020202` | Hero, Featured Work panel, nav pill |
| `--c-grey-dark` | `#0E0E0E` | Footer |
| `--c-orange` | `#FF852D` | Italic accent words, footer panel |
| `--c-purple` | `#D796FF` | Glass shape |
| `--c-blue` | `#89C8FF` | Glass shape highlights |
| `--c-green` | `#AFFFA8` | Accent |
| `--c-yellow` | `#FDFF99` | Accent |
| `--c-grey` | `#666666` | Secondary text |
| `--c-grey-light` | `#F7F7F7` | FAQ rows |

## 4. Typography
- Headings: `"PP Migra", "Fraunces", Georgia, serif` — large; orange italic words.
- Body: `"PP Neue Montreal", "Helvetica Neue", Arial, sans-serif`.
- Root scale `html { font-size: .6944444444vw }` desktop, `1.3513513514vw` ≤1099px, `2.5vw` ≤499px.

## 5. General Layout
- Small dark nav pill at the top; full-black hero; cream sections; black Featured Work panel; dark footer with a large orange panel and a giant scattered wordmark.
- Breakpoints `1099px`, `499px`.

## 6. Section Order
Header → Hero → Inside Axis Collective North → Featured Work → Who we are → What we do → Testimonials → FAQ → Footer.

## 7. Per-Section Spec

### Header
Dark pill: `Axis Collective North™` · `Work` · `About` · `Services` · `Contact`. On scroll it collapses to logo + `…`.

### Hero (black)
- Big glass 3D shape in pink and purple; morphs from two big diagonal slabs into an armed star.
- `A people first` / `digital studio` (white); `Scroll to discover our world`.

### Inside Axis Collective North (cream)
- `Inside Axis Collective North` · `Crafting competitive` / `digital experiences` (italic words in orange)
- `Axis Collective North is a global branding and digital design agency rooted in Vienna and Cape Town. We live and breathe our craft, building brands, websites, and digital products that turn bold ideas into design that matters.`

### Featured Work (black panel)
- `Featured Work` · `Design without compromise. Explore our blend of digital product design, website design, and branding.` · `All Work •`
- Horizontal strip of large project frames that moves sideways on scroll; frame texts: `UX Design` · `View project` · `Confidence, when you need it.` · `Personal Loans, a Wallet Account & Life Cover. We're here for you when you need us!` · `brightpath` · `brightpath.example` · `Adaptable and Resilient like the Yucca Plant.` · `Packaging is universal, and we use it every day.` · `INCREASE REVENUE WITH OUR RETAIL SOLUTIONS` · `FIND YOUR PERFECT FIT`

### Who we are (cream)
- Very large `Who` / `we are` (blur → sharp on scroll) + magazine photo panel.
- `Axis Collective North is a people-first design studio that cares as much about your business and product as you do. We're big on honesty, collaboration, and good coffee, the foundations of every great partnership. No project is too small for our A-game and we pour the same craft and care into every brief. Our promise is simple: to guide you with a steady, nurturing hand and turn your ideas, big or small, into brands, websites, and experiences that truly matter.`
- `Discover Our Spark`

### What we do (cream)
- `01 Digital Product Design` · `02 Website & Ecommerce Design` (open: `We design distinctive, user-friendly websites that bring brands to life. Combining intuitive user experience strategy and thoughtful interface design, we create bespoke digital experiences for marketing websites and ecommerce platforms.`) · `03 Branding Design & Strategy`
- `Discover our services and how we shape purpose-driven digital and branding experiences.` · `What We Do`

### Testimonials (cream)
- `Some words from our valued clients`
- Centre card: `The team at Axis Collective North have been amazing and critical to our UI/UX journey, they challenge our thoughts for the better and have allowed us to become South Africa's fastest-growing Buy Now Pay Later platform. I cannot recommend them enough.` — `Daniel Marsh` — `Former CEO, PayLater One`; side cards cut off at the edges.

### FAQ (cream)
`Frequently Asked Questions` — collapsed: `How long does it take to build a website?` · `How much does a website or branding project cost?` · `What services does Axis Collective North offer?` · `How do we start working together?` · `Do you work with startups or only established businesses?` · `Where is Axis Collective North based?`

### Footer (dark + orange panel)
- `Site index`: `Home` `Work` `About` `Services` `Privacy Policy` · `Social`: `Instagram` `Facebook` `LinkedIn` `Pixelhall` `Foliohub`
- Orange panel: `Contact Us •` · `Tell us about your project.` · `Let's collaborate.` · `+27 (0) 70 555 0136` · `Write Us` · `Newsletter Signup`
- Live clock `HH:MM:SS (GMT+2)`; small phone mock `Axis Collective North 3h` · `9:41`.
- Giant scattered wordmark `Axis Collective North` in pale and dark letters, cut off.

### Work view
`All Work` · `Work filter` · frames captioned `FIND YOUR PERFECT FIT` and `Adaptable and Resilient like the Yucca Plant.`

## 8. Components & Interactions
- `Work` / `All Work •` open the Work view; logo returns home.
- FAQ rows toggle open/closed.
- Hover on nav items shows no visible change.

### §8A. Motion — Per-Animation Table
| # | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Loading counter | `0` → `2`/`3` → `4`/`5` → `9`/`9` | Not built | — |
| 2 | Auto | Hero glass shape | Two slabs → armed star | Verified | not recorded; stand-in 3s morph |
| 3 | Scroll | Nav pill | Collapses to logo + `…` | Not verified | not recorded |
| 4 | Scroll | Featured Work strip | Moves sideways | Verified | scroll-driven |
| 5 | Scroll | `Who` / `we are` | Blur → sharp, `Who` first | Verified | not recorded; stand-in 0.6s |
| 6 | Scroll | Footer giant letters | Scatter to new positions | Verified | scroll-driven |
| 7 | Time | Footer clock | Live seconds `07:48:46` → `07:49:00 (GMT+2)` | Verified | 1s tick |
| 8 | — | Testimonial carousel | No change observed — static | Not verified | — |

## Responsive
- Desktop only observed. Apply the root font-size scale at `1099px` and `499px`; stack two-column blocks.

## What Does Not Exist
- No loading overlay, no cookie banner, no newsletter form panel, no project detail pages.

## Build
- One `index.html`, inline CSS/JS, Home/Work views; respect `prefers-reduced-motion`.

## Verify
- Clock ticks every second in GMT+2; strip and footer letters move with scroll; `Who` sharpens before `we are`.
