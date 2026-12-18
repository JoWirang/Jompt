# Final Prompt — 1:1 Replica of SignalOps

## Role
You are a senior frontend engineer rebuilding **SignalOps** — a warm, friendly humanoid-robot developer platform site for its robot **Sapling** — as a faithful, self-contained HTML5/CSS/JS replica.

## Goal
Rebuild the homepage and the Product page 1:1 in hierarchy, copy, numbers, colours, layout, components and motion — without adding, removing or "improving" anything. Copy text verbatim, including the missing spaces in `Research &education`, `Entertainment &experiences` and `everywhere peopledo.`, and the three Product descriptions that are cut off mid-word. Replace the hero video and photography with CSS/SVG compositions (NO `<video>`, NO external images). Technology: one self-contained HTML5 document with inline `<style>` and `<script>`; Product is a second view.

## Rules
- Brand identity uses ONLY `SignalOps`, `SignalOps Inc` and the robot name `Sapling`.
- Do not invent: the description of `Whole-body teleoperation` on the homepage, the industry tab contents, or the `Fun` spec values.
- Preserve every number and hex value verbatim.

---

# Replica Specification — SignalOps

- **URL:** `https://signalops.example`
- **Site type:** humanoid robot developer platform (Sapling Creator Edition)
- **Language:** English
- **Observation:** 27 Nov 2026, desktop, reloaded twice; Product opened as second page.

## 1. Identity
- Site name: SignalOps
- Product tab title: `Sapling Creator Edition | Humanoid Developer Platform | SignalOps`

## 2. Site Map
| Page | Status |
|---|---|
| Home | Loaded |
| Product | Loaded — second view |
| Company, Careers, News | Not opened — labels only |

## 3. Colour Palette
| Hex | Usage |
|---|---|
| `#ECE4D7` | Warm cream background |
| `#1F1A17` | Near-black brown text (estimate) |
| `#F16B46` | Orange-red `Request Robot` button, active nav, link hover |
| `#3E6FD8` | Brand blue — secondary button, play button (estimate) |
| `#FFFFFF` | Cards |
| `#8A8A55` / `#E9A5B5` / `#D8A93A` / `#3F8C8A` | Muted olive, pink, mustard, teal platform shapes (estimates) |
| `#CFE3B8` / `#F2C94C` | Pale green robot body, yellow joints (scene) |

## 4. Typography
- Headings: `"ABC Maxi", "Nunito", "Arial Rounded MT Bold", sans-serif` — bold, rounded, large.
- Body/nav: `Matter, Arial, sans-serif`, plain; `14px` / `18px` / `24px`.

## 5. General Layout
- Top nav: `Home` `Product` `Company` `Careers` `News` + orange-red button `Request Robot`.
- Rounded cards and media: radius `2rem` (most), `1.5rem`, `4rem` large media.
- Breakpoints `991px`, `767px`, `479px`.

## 6. Section Order
**Home:** nav + hero → workflows line → Human-like dexterity → A platform, not a product → audiences → A platform that does more → From idea to deployment → Explore industries → Real robots, real fun → Make it yours → footer.
**Product:** empty cream hero area + small video thumbnail → Full-stack capabilities → Developer-ready platform → Social, engaging, and expressive → Safety-first design → capability sections → Technical specifications → links → Make it yours → footer.

## 7. Per-Section Spec

### Hero
- Media: workshop scene, pale green Sapling robot with yellow joints on a table.
- `Capable, safe, fun. Robots for everyone.` · `Create new experiences.` · `Shipping today.` · `Play video` · `Trusted by` (logo row as neutral marks).

### Home sections
- `Sapling brings modern workflows to SignalOps, from idea to deployment with confidence.`
- `Human-like dexterity` — `Sapling's end-to-end manipulation stack powers dexterous skills, built for precision and flexibility.`
- `A platform, not a product.` — `Sapling is a full-stack humanoid platform — not a single-purpose machine — built to be reprogrammed, extended, and reimagined.`
- `For developers, enterprises, and researchers.`: `For developers` — `Rapidly test ideas with an open, full-stack platform built for experimentation and research.` · `For enterprises` — `Automate tasks with a fleet that handles repetitive, unsafe, or physically demanding work.` · `For researchers` — `A compact humanoid designed for labs and human-robot interaction research.`
- `A platform that does more` — `A flexible toolkit for every part of the robot: locomotion, manipulation, autonomy, and social interaction.` Blocks: `Whole-body teleoperation` (title only) · `Safety-first design` — `Sapling uses a tiered safety system, combining compliant joints, real-time speed limiting, and collision-aware motion to reduce risk around people.` · `Ready for developers` — `Build in minutes using the SignalOps SDK, simulator, and Python APIs.` · `Socially engaging` — `With expressive eyes, LED face, natural voice, and gesture responses, Sapling makes human-robot interaction feel intuitive.`
- `From idea to deployment in days` — `Get started today with our quick-start guides, docs, and real-world examples.`
- `Explore industries` — `Explore industries where Sapling is making an impact.` Tabs: `Retail` `Warehouse` `Healthcare` `Hospitality` `Research &education` `Entertainment &experiences` (contents not observed).
- `Real robots, real fun` — carousel of eight photos advancing horizontally.
- `Make it yours` — `Battery, grippers, and software included`.

### Footer
`SignalOps, building a world where robots operate everywhere peopledo.` · `Designed in New York City.` · `Assembled in America.` · `Explore`: `Product` `Technical specifications` `Technical report` `Press kit` · `About`: `Company` `Careers` `News` · `Social`: `YouTube` `X (Twitter)` `LinkedIn` `Instagram` `Contact us` · `© 2026 SignalOps Inc` · `Privacy Policy` · `Data Processing Addendum`

### Product view
- Hero area empty cream; small video thumbnail bottom-right (Sapling face, blue play button).
- `Full-stack capabilities` — `Supports autonomy out-of-the-box, with built-in movement, control, and social behaviors ready for re`
- `Developer-ready platform` — `A modular software stack, powerful onboard compute, and core APIs give you everything you need to bu`
- `Social, engaging, and expressive`
- `Safety-first design` — `Designed for safer human interaction with lightweight materials, a soft exterior, minimized pinch po`
- Capabilities: `Compliant, capable locomotion` (`Follows your lead`, `Capable transitions`, `Stable and balanced`, `Quick on its feet`) · `Whole-body teleoperation` (`Floor-to-countertop reach`, `Robust, integrated grippers`, `Easy to pilot`, `Companion app`) · `Modular autonomy` (`Navigation`, `Mapping`, `Human awareness`) · `Socially engaging` (`Interactive behaviors`, `Conversation-driven`, `Dynamic expressions`) · `Safety-first design` (`Tiered safety system`, `Fun-sized and lightweight`, `Soft to the touch`)
- `Technical specifications` tabs: `Overview` (`DoF 29`, `Height 107 cm`, `Weight 22.7 kg`, `Exterior Soft to the touch`) · `Human Interaction` (`Articulated eyebrows`, `Full color, 360 degree facial LED array`, `2 DoF neck`, `Directional microphone array`, `Dual speakers, high fidelity`) · `Manipulation` (`Robust and durable 1 DoF grippers`, `Rubberized interior`, `6 DoF arms`) · `Sensing & Perception` (`Stereo depth camera`, `4x time-of-flight sensors`, `Torso IMU`, `64GB edge AI compute module`, `1 TB SSD`) · `Usability` (`Swappable battery (Runtime 3 – 3.5 h)`, `Ergonomic handle`, `E-Stop`, `Ethernet port`) · `Locomotion` (`5 DoF legs`, `Low-impact feet`) · `Fun` (no values recorded — leave empty)
- Links `Full specs (PDF)`, `Technical report`; `Make it yours` — `Battery, grippers, and software included` — `Request Robot`.

## 8. Components & Interactions
- Headings and cards fade and rise into view on scroll.
- Spec tabs switch panels; industry tabs switch active state only.
- Links: `border-color .2s`; slider dots `background-color .1s, color .1s`.
- Hover on `Request Robot` / `Product`: no clear change observed.

### §8A. Motion — Per-Animation Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Headings and cards fade + rise in | Scroll | Verified | not recorded; stand-in 700ms |
| 2 | Hero video plays (workshop scene) | Load | Verified | not recorded; stand-in gentle loop |
| 3 | Hover `Request Robot` / `Product` | Hover | Not verified | — |
| 4 | `Real robots, real fun` carousel advances horizontally | Auto | Verified | not recorded; stand-in 3.5s per slide |

## Responsive
- Desktop only observed. Use `991px` / `767px` / `479px`: cards 2 → 1 column; nav collapses to `Request Robot` + menu icon.

## What Does Not Exist
- No `Meet Sapling` hero heading on Product, no industry tab contents, no `Fun` values, no login, no forms, no cookie banner.

## Build
- One `index.html`, inline CSS/JS, Home/Product views; respect `prefers-reduced-motion`.

## Verify
- Missing spaces preserved; cut-off Product sentences preserved; spec tabs work; carousel advances.
