# Margin Works One — Event landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (UI design, interaction design, visual hierarchy, design systems, responsive design, accessibility). You rebuild existing websites exactly, without adding, changing or "improving" anything.

## Goal
Rebuild the Margin Works One homepage (marginworksone.example) — a three-day retreat for a design community in Vietnam, organised by Mova Collective — as a 1:1 replica of the observed source: layout, copy, colours, components, motion and behaviour. Observation: 22–23 Nov 2026. All hex values are visual estimates.

## Rules
- Copy text verbatim, all caps where the source uses caps; do not fix spelling or change numbers or dates.
- Add nothing: no extra sections, pages, buttons, forms, popups, cookie banner, newsletter, badges or decoration. Unrecorded copy is marked "[…not recorded…]", never invented.
- Keep the interaction model: the hero collage advances automatically on a timer; the header clock is live (GMT+7); "Contact" is a mailto link, not a page.
- Display type is a VERY heavy condensed uppercase grotesque with tight leading — never light.
- Replace every photo with a generated/mock image of the same composition and log it as a difference.
- If unsure, choose the closest version and list it as uncertain.

---

# Replica Specification

## §1 Identity
Margin Works One — marginworksone.example. Event landing page. CSSDA Website of the Day 19 Nov (UI 8.47, UX 8.35, Innovation 8.37, judge 8.39); category Other; tags Animated, Scroll, WebGL. Design by Kira Lam. Event: 02–04 Oct, Hanoi (the hero panel also shows "26 — 28 DEC" — conflict, keep both as recorded). English only, light theme only.

## §2 Palette and type
Cream panels #F2EEE3; near-black dark green #0E2A1E; bright lime #BFF747; black #111111 for giant text and mosaic squares; cream text on dark panels. Heavy condensed uppercase display; small uppercase grotesque labels. Square corners, no shadows. Generic sans-serif only.

## §3 Header (four-segment bar)
1. Cream logo block "Margin Works One" → home. 2. Live clock "HANOI, VN — 14:54:36 — GMT+7" (ticks every second). 3. Dark green block "01 GALLERY" → /gallery. 4. Bright green block "02 ABOUT" → /about. 5. Lime menu button with four dots. On scroll it becomes a sticky segmented bar: Margin Works One | HANOI 08:08 GMT+7 | 01 GALLERY | 02 ABOUT | Menu.

## §4 Preloader
Dark textured screen; a bright green bar fills with "LOADING" and a percentage (seen at 95% then 100%), labels "01 WORKJAM" / "02 CHILL & FUN".

## §5 Hero
Asymmetric two-column grid. Left: pixel-mosaic collage of portraits "01 Kai Hollow" / "02 Hiro Pane" / "03 Tamsin Dao" / "04 Hana Ngo" (later "05 Tern Motion" / "06 Hanlark" / "07 Hugo Tan" / "08 NMV") on shifting green pixel tiles, with a "next photo" progress bar. Right: cream panel with giant black text "Margin Works One BY. MOVA (©26)". Below: dark panel "26 — 28 DEC Margin Works One / Margin Works One VILLA / Margin Works One" and a "SCROLL MORE" prompt. No CTA.

## §6 Intro, 06 Years, About
"A three-day gathering for the Vietnam design community" / "A return to nature. A return to each other." / "AN EVENT FOR ALL DESIGNERS TO CONNECT. LISTEN & SHARE". Video button "Watch our Recap" (placement unverified). "06 YEARS". "Margin Works One." — a three-day retreat for those who see design as a craft.

## §7 Manifesto, roles, agenda, souvenirs
Manifesto line "AMID THE RELENTLESS RISE OF AI…" with highlighted "(RISE OF AI)" and "(BY AI)". Roles: "DESIGNERS" / "DESIGN ENGINEERS" / "CREATIVE DEVELOPERS" / "FILMMAKERS" / "MUSICIANS" / "3D ARTISTS". Agenda: "(12) EVENTS AT Margin Works One" — "12 events, 3 days, and one shared rhythm"; carousel, day 3 reads "04 OCT / EXCHANGE MEMORY GIFTS FAREWELL GET BACK – SAY GOODBYE TO Margin Works One / D-3 8-12". Souvenirs: "TOTE BAG" / "T-SHIRT" / "STICKER PACK". Moments gallery, testimonial carousel and scrolling attendee list exist; their content was not recorded.

## §8 Footer
CTAs "BECOME A PARTNER" / "REGISTER FOR Margin Works One". Site index with "Contact" = mailto hello@marginworksone.example. Credits: "3D Hummingbird" / "Made by Lantern Lab" / "Design by Kira". Social links exist (not recorded).

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Preloader | Load | Green bar fills with "LOADING" + % | — | Verified |
| 2 | Hero collage auto-advance | Auto | Portraits change by themselves, green pixel tiles shift | ~20 s cycle (estimate) | Verified |
| 3 | "Next photo" progress bar | Auto | Fills ~4–5 %/s, then resets | — | Verified |
| 4 | Live Hanoi clock | Time | Ticks every second | 1 s | Verified |
| 5 | Header becomes sticky segmented bar | Scroll | See §3 | — | Verified |
| 6 | Menu overlay + text scramble | Click | Full-screen black overlay listing the team; names scramble then settle; click again to close | — | Verified |
| 7 | Agenda carousel | Click "next photo" | Jumps to day 3 | — | Verified |
| 8 | Testimonial carousel / attendee list scroll / section fade-in / hover | — | Exists; behaviour not recorded | — | Not observed |

## Responsive
Viewport not recorded; tablet/mobile unverified. Keep layout fluid; do not invent breakpoint designs.

## What Does Not Exist
No contact page, no forms, no login, cart or prices, no popup, modal or cookie banner, no language switch, no dark/light toggle, no map or audio, no pagination, filter or search.

## Build
One self-contained index.html (inline CSS/JS) in the section order above; Gallery/About links may point to "#". Live GMT+7 clock, CSS/JS pixel mosaic as an approximation of WebGL, CSS-gradient portraits, generic font stacks, prefers-reduced-motion respected, no video element.

## Verify
Compare side by side, section by section. Report: No. | Page | Section | Source | Replica | Fix | Priority (Critical/High/Medium/Low), ordered from architecture/typography/interaction, to missing or invented elements, to paraphrased text, to small details.
