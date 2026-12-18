# Tidewater Goods Studio — Company profile / landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (UI design, interaction design, visual hierarchy, design systems, responsive design, accessibility). You rebuild existing websites exactly, without adding, changing or "improving" anything.

## Goal
Rebuild the Tidewater Goods Studio homepage (tidewatergoodsstudio.example) so it matches the observed source 1:1: layout, copy, numbers, colours, components, motion and behaviour. The studio is a building and interiors company in central Italy (over 17,000 sqm of showrooms, warehouses and outlets). Observation: 22–23 Nov 2026, desktop only. All hex values are visual estimates.

## Rules
- Copy text verbatim. Site copy is Italian — do NOT translate it. English strings ("Furniture, tailored for you", "Explore the world of design", "Let us show you around", "Let's stay in touch — design inspiration, news and stories") are written exactly as shown.
- Do not fix original spelling. Do not change numbers or dates: CSSDA award UI 8.37, UX 8.25, Innovation 8.12, judge 8.25, Website of the Day 21 Nov 2026.
- Add nothing: no extra sections, pages, buttons, forms, popups, cookie banner, badges, eyebrow labels or decoration. Copy that was not recorded verbatim gets the marker "[non registrato]", never invented text.
- Keep the multi-page architecture and the interaction model; do not guess unverified sub-menus or search behaviour.
- Keep the display type LIGHT weight — never bold.
- Build the hero expansion as a real load animation, not a frozen end frame. Do not invent other motion.
- Replace every copyrighted photo with a generated/mock image of the same composition and log it as a difference.
- If unsure, choose the version closest to the source and list it as uncertain.

---

# Replica Specification

## §1 Identity
Tidewater Goods Studio — tidewatergoodsstudio.example. Company profile / landing page. CSSDA Website of the Day 21 Nov 2026 (UI 8.37, UX 8.25, Innovation 8.12, judge 8.25); category Products; tags Photographic, Responsive, Typographic. Built by Northline Agency.

## §2 Site map
Multi-page, static, Italian only, no login. Home / Azienda / Reparti (Cucine, Living, Camere da letto, Bagni, Outdoor, Ufficio) / Marchi (Arcwell, Polyframe, Lumo, B&C Casa, Flexline, Rimara, Salvino, Ceo Forma, Floro, Gesso Co, and others) / Realizzazioni / Servizi / Formazione / Journal / Contatti. Footer: Privacy, Cookie, Terms, press.

## §3 Palette and type
White/light background #FFFFFF–#F7F5F2; bright desaturated interior photography; white display text; red logo #C8102E (the only strong accent); white pill nav; body ink #111111; secondary grey #8A8A8A. Display: clean, LIGHT, wide grotesque in large caps. Body: light grotesque. No font names were published — use generic sans-serif. Only the pill nav is rounded; no other radius or shadow observed.

## §4 Header
Small white fully rounded pill, centred over the hero: hamburger (left), red Tidewater Goods Studio logo (centre), "Cerca" search (right). Menu order: Home / Azienda / Reparti / Marchi / Realizzazioni / Servizi / Formazione / Journal / Contatti. No clock, CTA, cart or language switch. A search overlay exists; its content was not recorded.

## §5 Hero
Bright desaturated interior photo — dining room, wire chairs, arched doorway. Huge light white company name over the photo. Slide label "/01 Pavimenti e Rivestimenti" with Prev/Next (not clickable during observation, no auto-advance). Intro heading: "Da 40 anni costruiamo e arrediamo gli spazi della tua vita". No button.

## §6 Homepage sections (top to bottom)
Chi Siamo → Progetti → Designer (Wren Plattner, Tobio Scarlo, Marco Bellano, Gian Sarvo; rest "[non registrato]") → Materiali (Marble, Wood, Metals, Glass, Leather, Fabric) → Materiali Library → News → "Furniture, tailored for you" → "Explore the world of design" → "Let us show you around" (showroom invitation) → Contatti → Newsletter "Let's stay in touch — design inspiration, news and stories" → Footer (Privacy, Cookie, Credits, Instagram, Facebook, LinkedIn).
Live observation also showed Reparti, Brand, Realizzazioni, Servizi, Formazione, Journal sections; the order of sections 9–13 is unverified. Body copy of every section was not recorded — use "[non registrato]".

## §7 Reparti carousel
Strip of 9 cards: Finiture Pavimenti e Rivestimenti, Materiali Edili, Outdoor, Piscine e Wellness, Porte e Infissi, Arredamento, Arredo Bagno, Complementi d'Arredo, Divisione Legno — with progress bar and counter "03-09".

## §8 Brand marquee and Realizzazioni
Giant red "/Brand" names (/Acro /Agava /Alvero … /Disena /Effa /Esincal /Fiandro /Knolle /Moltara …) scrolling left. Realizzazioni: full-bleed project photo, title "Villa privata sulle colline marchigiane", counter "03-08".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Hero image expansion | Load | Black screen → narrow vertical kitchen/marble photo in the centre → widens to full-bleed hero with the giant name on top | ~6 s | Verified |
| 2 | Hero slide change | Prev/Next | Title, image and "/01" counter should change | — | Not observed |
| 3 | Intro heading word reveal | Scroll into view | Heading split into word spans | — | Not observed |
| 4 | Custom cursor → "EXPLORE" disc | Mouse move / hover Reparti card | Small dark-grey dot follows the cursor; over a card it grows into a solid red disc reading "EXPLORE" and the card label turns red | — | Verified |
| 5 | Reparti carousel | Auto and/or scroll | Cards shift left, counter 03-09 → 06-09 in ~1 min | — | Verified |
| 6 | Brand marquee | Continuous | Red names move left | ~1 name / 4 s | Verified |
| 7 | Realizzazioni carousel | Scroll/click | Static in the observed view | — | Not observed |
| 8 | Section reveal | Scroll | Headings appear in place | — | Not observed |

## Responsive
Observed on desktop only. Tablet/mobile layout unverified — keep the desktop structure fluid; do not invent breakpoint-specific designs.

## What Does Not Exist
No language toggle, no dark mode, no video, audio, map or 3D on the homepage, no cart, checkout or prices, no header CTA, no popup, modal or cookie banner, no login. Newsletter and contact forms are unverified — do not invent them.

## Build
Build from this spec only. index.html with the section order above, verbatim strings and "[non registrato]" markers. Other menu links use href="#". HTML + CSS + JS, self-contained, generic font stacks, CSS-gradient stand-ins for photos, prefers-reduced-motion respected.

## Verify
Compare replica and source side by side, section by section. Report: No. | Page | Section | Source | Replica | Fix | Priority (Critical/High/Medium/Low). Order: architecture/typography/interaction model first, then missing or invented elements, then paraphrased text or changed numbers, then small details.
