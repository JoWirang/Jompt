# Beacon Labs 166 — Typographic Awards Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds monochrome typographic sites exactly as observed.

## Goal
Build a 1:1 replica of the Beacon Labs 166 International Typographic Awards 2024 homepage, a fictional awards programme for typographic excellence. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`).

## Rules
- Copy text verbatim; truncated fragments stay truncated with "…". Prices in £ as recorded.
- Pure monochrome: black ~#000000 and off-white ~#F5F2EA only, no accent colour.
- Typography is the whole design: giant scattered letters I, S, T, D in a serif/sans hybrid; small plain uppercase sans for body. Generic font stacks only.
- Add nothing beyond the sections below. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Beacon Labs 166" (beaconlabs166.example). Type: awards programme site; pages About, Categories, Judges; "Enter Now" goes to an external entry platform.

## §2 Hero
Full-screen black field; only "MENU" (top right) shows at first, then the animated letters I, S, T, D appear with phrases running between and through them: "THE CHANGING SHAPE OF LANGUAGE", "BEACON SOCIETY OF TYPE DESIGNERS", "OF TYPOGRAPHIC" — one runs diagonally, one vertically. No CTA besides "MENU".

## §3 Menu overlay
Full screen, 12 items in order: HOME, ABOUT, WHY ENTER, JUDGES 2024, WINNERS 2024, CATEGORIES, HOW TO ENTER, ELIGIBILITY, KEY DATES, FAQS, CONTACT, ENTER NOW.

## §4 Intro
"Beacon Labs 166 INTERNATIONAL TYPOGRAPHIC AWARDS 2024 — Recognising and rewarding typographic excellence since 1992, the 2024 Beacon Labs 166 International Typographic…" Eligibility: work produced, launched or published between 1 January 2022 and 31 December 2023; student work is not eligible. "Download an information pack HERE and enter your work now." Membership gives an entry discount. "WE CHAMPION THE CHANGING SHAPE OF LANGUAGE" with "READ MORE".

## §5 Why Enter
"Like all activities the Society is involved with, the Beacon Labs 166's International Typographic Awards sets o…" and "Encompassing more than just aesthetics or traditional craft skills, the awards offer a space to cele…" with "READ MORE".

## §6 Judges 2024
Paul Barrow (PB), Astra Stavely and others. "Previous judges include Wim Croft, Rudi Bauer, Lucia Robbins, Dawson Carr, Vera Dittmer, Jim Northam, Zack Kyle, Hamish Moor, Carol Robbins and Erik Spielmann." "FIND OUT MORE ABOUT THE 2024 JUDGES".

## §7 Categories
Identity, Print, Motion & Digital, Type Design, Environmental, Packaging, Books, Other Works. "LEARN MORE ABOUT THE CATEGORIES HERE".

## §8 How to Enter (four numbered steps)
1 Eligibility — work produced 1 Jan 2022–31 Dec 2023. 2 Cost per entry — Early bird members £75 / non-members £95; members £95 / non-members £125. 3 Deadline — Early bird 6 December 2023, closing date 14 February 2024. 4 Enter — register an account "HERE" to enter the 2024 Awards. "READ OUR FAQS".

## §9 Submit your work / Key Dates
Huge block "ENTER NOW". Early bird entries 6 December 2023; Submission deadline 14 February 2024; Winners notified 21 May 2024; Awards ceremony 18 October 2024.

## §10 Sponsors & Partners and footer
Media Partners: Iris Magazine, Grafika Weekly, Visorama. Supporting Partners: Kiln Type, Mercantile Type, B3-Type, Design Revisited, Fedrano Papers, Feliz Type, Fennel Print, St Brigid Foundation, Surtipos, The Forge Types, Tipoteca Westmark Fondazione, Typotheka. Footer: "Beacon Labs 166 INTERNATIONAL TYPOGRAPHIC AWARDS 2024", About / Judges / Categories / FAQs / Contact / Credits, Terms & Conditions, Privacy Policy, "Follow us on:" Instagram, X, Facebook, final "ENTER NOW".

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Hero letters | load/auto | Giant letters and phrases move and settle on black |
| 2 | Menu | click | Full-screen overlay opens; Esc or MENU closes it |
| 3 | Link hover | hover | Uppercase links underline |
Durations were not measured.

## Responsive
Desktop observed. Under 800px letters scale down, steps and dates stack.

## What Does Not Exist
No colour accents, cookie banner, popup, video, map, login on this domain, language switcher or light mode.

## Build
Single `index.html`, inline CSS/JS; hero letters as absolutely positioned text animated with CSS.

## Verify
- Copy verbatim, 12 menu items, 8 categories, 4 steps, 4 key dates. No external requests; reduced motion respected.
