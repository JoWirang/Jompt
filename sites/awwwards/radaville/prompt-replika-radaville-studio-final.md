# Chronicle Nine — Multi-Disciplinary Design Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet, luxurious studio sites: an arched hero image, a scroll-driven project viewer and a full-screen menu.

## Goal
Build a 1:1 replica of Chronicle Nine (fictional, https://chroniclenine.example), a multi-disciplinary design studio (interior design, art direction, branding) in Brennfeld, Northland. One `index.html`: preloader with an "Enter" gate, the project viewer homepage, the full-screen menu and a second view "About". English copy verbatim.

## Rules
- Copy text verbatim. The homepage has no footer.
- Near-black preloader, dark burgundy-brown homepage, pale cream type, terracotta About page with cream text. Measured tokens include cream #f7f6ef and terracotta #995435.
- Tall narrow serif capitals for the wordmark, large elegant serif for project names, small plain sans for labels. Generic font stacks only.
- Project photos are labelled arch-shaped CSS placeholders. No audio even though the gate says "(CLICK ANYWHERE FOR SOUND)". No `<video>`/`<audio>`, no external resources.
- Stand-in: the preloader counter runs 0 → 100 over 2 s.

---

# Replica Specification

## §1 Identity
Chronicle Nine, a multi-disciplinary design studio. English. Observed 29 Nov 2026, desktop.

## §2 Preloader and gate
"Thinking Things | 0 | Into Existence" (counter to 100), "Chronicle Nine", "A MULTI-DISCIPLINARY DESIGN STUDIO", "Elevating Spaces, Defining Aesthetics, Cultivating Brands", "Enter", "....", "(CLICK ANYWHERE FOR SOUND)".

## §3 Header
"Chronicle Nine", "[ 00 ]", "Menu".

## §4 Project viewer (homepage)
Arched hero photo filling most of the screen, project name large over the photo. Labels "1 - 3", "01 Work", "....", "Year 2024", "Scroll", bottom row "hello@chroniclenine.example", "Brennfeld, Northland", "[ 01 ] [ 02 ] [ 03 ]".
Scrolling rotates the projects: "Casa Lumen" (1 - 3, Year 2024, [ 00 ]) → "Orrin's Oldtown" (2 - 3, Year 2018, [ 50 ]) → "Orrin's Downtown" (3 - 3, Year 2015, [ 100 ]) → back to Casa Lumen.

## §5 Menu
"Work", "About", "Curation", "Contact"; "01 Services": "Interior Design", "Art Direction", "Branding"; "02 Location": "Chronicle Nine GmbH", "Lindenhof 12", "00000 Brennfeld", "Northland"; "03 Social": "Instagram", "Spotify". Lines "Thinking Things Into Existence.", "Turning Ideas Into Meaningful Products.", "A Multi-Disciplinary Design Studio", "Privacy Policy | Imprint", "Elevating Spaces, Defining Aesthetics, Cultivating Brands."

## §6 About view
Terracotta page, large "STUDIO — PROFILE", "(About)", paragraph: "Chronicle Nine is a multi-disciplinary design studio and creative consultancy nestled in the vibrant city of Brennfeld, Northland. Established in 2024 by Elio Varrow, our expertise lies in the realms of interior design, art direction, and branding. Spatial design is not merely about arranging furniture and selecting colours — it's about creating spaces that resonate with meaning and purpose. A space is something greater than the sum of its parts. It becomes an immersive experience — an environment that transcends its physical elements to inspire connection, reflection, and a sense of belonging."

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Click "Enter" | Overlay / arch photo | Overlay slides up translate3d(0,-100%), photo fades in | Verified | transform 1.1 s cubic-bezier(0.76,0,0.24,1); opacity 0.8 s ease-in-out |
| 2 | Open About | "STUDIO — PROFILE" | Letters slide in | Verified | 1.1 s cubic-bezier(.165,.84,.44,1), opacity 0.6 s, delay 0.1 s |
| 3 | Load | Preloader counter | 0 → 100 | Not verified | stand-in 2 s |
| 4 | Scroll | Project viewer | Rotates projects | Not verified | scroll-driven |
| 5 | Hover | Photo / "Menu" | No visible change | Not verified | — |

## Responsive
Desktop only checked; breakpoints 450px and 1024px.

## What Does Not Exist
No footer, no audio, no cookie text, no pages for Curation, Contact, Instagram, Spotify, Privacy Policy or Imprint.

## Build
One self-contained `index.html`, inline CSS/JS, `prefers-reduced-motion` respected.

## Verify
Gate → viewer → menu → About and back via "Work"; copy verbatim; no external requests.
