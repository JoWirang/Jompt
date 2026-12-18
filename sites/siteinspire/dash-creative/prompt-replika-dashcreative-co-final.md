# Solstice Roasters Lab — E-commerce agency portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds dark, motion-led agency sites with mixed sans/italic-serif headlines, a glossy 3D centrepiece and project-card columns.

## Goal
Build a 1:1 replica of the Solstice Roasters Lab site (solsticeroasterslab.example): a one-viewport homepage plus the Work page, as one self-contained `index.html` (hash view `#work`).

## Rules
1. Copy text verbatim, including odd spellings and joined words. Do not complete truncated text.
2. Colours are described in words; no invented hex for the source. Fonts use generic families only (sans-serif, serif, monospace).
3. Durations stay "not recorded" unless measured. Build stand-in durations are implementation values, not site values.
4. No cookie banner or pop-up (none was seen). No audio. No video.
5. Write capitals literally; no CSS text-transform.
6. Text that exists only in page data (Notes section) is not built.
7. Only Verified rows of §8A move in the build; the rest stay static.

---

# Replica Specification

## §1 Identity
- Solstice Roasters Lab — e-commerce / Shopframe agency (project portfolio + recognition). English. No login, age gate or cookie modal.
- Black background, white text; sans-serif mixed with italic serif ("Magnetic" and "brands"). A large glossy orange-red 3D ribbon "S" centres the hero. Dark project cards; a hovered card turns light grey. Measured fonts: Mesavan Sans and Kioro (generic stacks in the build).

## §2 Header and navigation
- Top left: logo "Solstice Roasters Lab". Centre/right: "Work", "About", "Services", "Contact".
- Right: card "Start a project" with "Complete our project form to start your digital journey."
- About, Services and Contact were not opened.

## §3 Hero
- Headline: "Magnetic commerce for ambitious brands" ("Magnetic" and "brands" in italic serif). Centre: large glossy orange-red 3D ribbon "S".

## §4 Homepage project column
- "Brewhall" / "Redesign and Shopframe 2.0 build for modern coffee collective Brewhall."
- "Kindle & Co" (description unreadable).
- "Pocketa" / "Brand identity + Shopframe store creation for next-gen wellness brand Pocketa."
- "Verdane by Sage" / "Redesign and Shopframe 2.0 build for luxury wellbeing brand Verdane"
- "Fermenta" / "Award-winning Shopframe 2.0 relaunch for non-alcoholic beer brand Fermenta."
- "Glass Spring" (description unreadable). "Nuvela" (description unreadable).
- The homepage is one viewport; scrolling adds no new section. No prices, no footer on the homepage.

## §5 Work page
- Heading: "Multi-award-winning Shopframe websites for founder-led brands".
- Grid of the same seven projects (names only).
- "Recognition" / "We're proud to have our work recognised by leading industry awards for design, innovation, and resul" (truncated).
- Rows: "Pocketa" / "Marvel Web Awards, SOTD Winner" / "2026"; "Pocketa" / "WEBCRAFT Honorable Mention" / "2026"; "Pocketa" / "The Storefront Design Awards, SOTD Winner" / "2026"; "Fermenta" / "Lumen Awards, Best F&B Website (Gold)" / "2025"; "Fermenta" / "WEBCRAFT Honorable Mention" / "2025"; "Fermenta" / "Pixelnote Honor" / "2025"; "Freehaven" / "Lumen Awards, Best B2B Website (Shortlist)" / "2024"; "Sora Gardens" / "Design Index" / "2023".

## §6 Footer (Work page)
"Like what you see?" / "Tell us about your project" / "hello@solsticeroasterslab.example", the "Start a project" card, "London" / "12:11am" (static), and "Work", "About", "Services", "Contact".

## §8A Motion Table
| # | Movement / Element | Trigger / Location | Status | Duration / Easing |
|---|---|---|---|---|
| 1 | First load: fully black, then hero + ribbon appear | Load, hero | Not observed | not recorded |
| 2 | Reload: stays black 13+ s, never renders | Reload, homepage | Not observed | not recorded |
| 3 | 3D ribbon "S" slowly rotates / changes orientation | Continuous + scroll, hero | Verified | not recorded |
| 4 | Project grid + Recognition rows fade in from black | Scroll, Work page | Verified | not recorded |
| 5 | Project card hover turns light grey | Hover, project cards | Not observed | not recorded |

Terminal-only: nav letter rollover transform .55s cubic-bezier(.76,0,.24,1), stagger .025s per letter; generic transitions .3s cubic-bezier(.165,.84,.44,1).

## Responsive
Only desktop was checked. Stand-in: the card column stacks under the hero below 800px.

## What Does Not Exist
Cookie modal, prices, homepage footer, About/Services/Contact content, the project form contents, audio, video.

## Notes (spec only, not built)
Unreadable descriptions for Kindle & Co, Glass Spring and Nuvela; Work page descriptions; the truncated Recognition intro; the failed reload (built as the rendered state).

## Build
One `index.html`, inline CSS/JS, no external resources. The ribbon is an inline SVG with a slow stand-in rotation; scroll reveal uses IntersectionObserver with a 0.6 s stand-in fade; card hover is an instant colour swap. Respect `prefers-reduced-motion`.

## Verify
All copy verbatim; italics on "Magnetic" and "brands"; Work page with eight Recognition rows; no external URL, no video, no cookie banner.
