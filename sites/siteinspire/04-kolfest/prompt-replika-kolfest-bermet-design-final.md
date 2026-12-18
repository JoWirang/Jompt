# Sightline 19 — Festival Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds big-type festival sites exactly as observed, without adding or "improving" anything.

## Goal
Build a 1:1 replica of the Sightline 19 homepage, a fictional lakeside festival of music, contemporary art, nomadic culture and nature. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`).

## Rules
- Copy text verbatim, including the numbering of the line-up and the date facts.
- Full-bleed imagery dominates: draw it with CSS gradients (graffiti mural, canyon reds and browns, dusk sky). Huge bold tight display type; small uppercase labels. Generic font stacks only.
- The source has a grey loader with the counter "08" and a cookie banner with "ACCEPT" / "DECLINE": keep both, short and non-blocking.
- The FAQ is an accordion: answers stay hidden until opened.
- Add nothing else. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Sightline 19", wordmark "S◇GHTLINE 19" (sightline19.example). Type: festival landing page, multi-page (Gallery, Tours, About, Open Call). Palette: loader grey ~#9A9A9A–#B0B0B0, canyon ~#8A4A2E–#A85A38, graffiti red ~#C0392B and blue ~#2E5AAC, dusk ~#3A4666–#7A6A8A, white text, dark-blue ~#1B2A6B for button text and the ACCEPT button.

## §2 Loader
Grey screen with the counter "08"; then the hero photo appears.

## §3 Header
Left: "GALLERY" / "TOURS" / "ABOUT" / "OPEN CALL". Centre: wordmark "S◇GHTLINE 19". Right: white button "GET CITY PASS" with dark-blue text.

## §4 Hero
Rotating full-bleed photo (graffiti mural, then a canyon landscape). Giant white headline "The city of nomadic future". Bottom-right standfirst: "A place where music, contemporary art, nomadic culture and breathtaking nature come together to imagine new ways of living, creating and connecting." Second button "GET CITY PASS".

## §5 Intro
"For a few days every summer, a new city emerges on the southern shore of Lake Varenkol, Northmere" with two photos: a performer in a sun headdress at dusk; a fashion show in silver suits near a geodesic dome at sunset.

## §6 City Pass benefits
Title "One ticket opens the whole city for all three days". Eight icon cards: "Three days" — "entry for the full run"; "Music stages"; "Workshops" — "workshops and masterclasses"; "Practices" — "meditation, yoga and more"; "Gallery"; "Cinema" — "films by young directors"; "Installations" — "light and art installations"; "Forum" — "talks by international speakers and partner giveaways".

## §7 Line-up
Title "Line up Sightline 19 2026". Numbered clickable list of 18: 01 Solvane (Artist), 02 Kharu (DJ), 03 Kivane (DJ), 04 Maro Blue (DJ), 05 Padrin (DJ), 06 Aimò (DJ), 07 Aleksei Morrow (DJ), 08 Kelato (DJ), 09 Mira Brennet (DJ), 10 Iniiiron (DJ), 11 Edrigo (DJ), 12 Qarasand (Artist), 13 Slav Sunmoor (DJ), 14 Aisaru (Artist), 15 Fuyan (DJ), 16 Henrik Thorne (DJ), 17 Ön (ӨН) (Artist), 18 Vardo (Artist).

## §8 Partners
Title "The people who build the city together with us". Twelve: MapGrid, Bazaar Plaza, Flashline, Cultural Office of Westmark, Liberta, Lindenhaus Institute, Steppe Sport, Steppe Camp, Creative Hubs, Alpine Cultural Fund, Ironline Gym, Full Charge.

## §9 FAQ (accordion)
Title "Your questions answered before you arrive in the city". Group "TICKETS": "Where can I buy tickets offline?" (Altaven office, Lakeside Row 12, 10:00–18:00 Mon–Fri; +00 555 010 470; hello@sightline19.example); "What is included in the ticket price?". Group "VENUE AND TRANSFERS": "When and where does Sightline 19 take place?" (16, 17 and 18 July 2027, southern shore of Lake Varenkol; 301 km, about 3–4 hours by car from Altaven); "How do I get to the festival from Altaven, Kessara or Doruna?" (transfers by bus and minibus). Line "NO ANSWER? TEXT US ON TELEGRAM".

## §10 Closing / footer
"See you in the city by the lake from 16 to 18 July". "CONTACTS" — "+00 555 010 470", "hello@sightline19.example". "OFFICE" — "Altaven, Lakeside Row 12, Mon–Fri 10:00–18:00". "© 2026, All rights reserved", "Privacy", "By sightline19.example". "FOLLOW" — "Instagram", "Facebook", "YouTube". Cookie banner: "ACCEPT" / "DECLINE".

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Loader | load | Grey screen with "08" gives way to the hero |
| 2 | Hero rotation | auto | Full-bleed photos cross-fade (mural → canyon) |
| 3 | FAQ | click | Item expands to show its answer |
| 4 | Cookie banner | click | ACCEPT or DECLINE dismisses it |
Durations were not measured.

## Responsive
Desktop observed only. Under 800px stack the header, scale the headline down and use two-column benefit cards.

## What Does Not Exist
No search, language switcher, cart, live clock or hamburger on desktop; no buttons in the hero beyond "GET CITY PASS".

## Build
Single `index.html`, inline CSS/JS; imagery as layered gradients; accordion with `<details>` or JS.

## Verify
- All copy verbatim; 18 artists and 12 partners present.
- Loader and cookie banner dismiss; accordion works.
- No external requests; motion stops under `prefers-reduced-motion`.
