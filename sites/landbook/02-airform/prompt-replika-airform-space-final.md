# Solstice Works 31 — Single-product company landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds sites exactly as observed: same layout, copy, numbers, colours and behaviour, nothing added or "improved".

## Goal
Build a 1:1 replica of the Solstice Works 31 homepage (solsticeworks31.example), a fictional liquid-cooled heat pump sold direct with an on-page price and an Order button. One self-contained `index.html`, inline CSS and JS.

## Rules
- Copy text verbatim; keep numbers and prices exactly ("$4,200", "$8,400+", "$750").
- Minimal, Apple-style, very light cool blue-grey page. Light-to-medium display weight, sentence-case headings (not all caps, not extra-bold). Generic sans-serif stack only.
- The hero product is a photoreal 3D render on the source: rebuild it as CSS/SVG shapes (tall slim silver unit) that rotates and splits on scroll.
- Do not invent taglines, hero sub-copy, feature body text, or accordion contents that were not recorded; use short neutral placeholders where a block needs content.
- No `<video>`, no external assets, no pricing page. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
"Solstice Works 31" by Solstice Works Industries. Published palette: #E8EDF2, #B9BEC5, #565F68, #636C75, #969DA4, #4A5766, #3A3E42, #A7B5C7, #626E7D, #A3AEBE. Background #E8EDF2; giant wordmark in a pale blue-grey gradient fading to white; body text dark grey (#3A3E42 / #565F68); secondary #969DA4 / #636C75. No strong accent colour.

## §2 Header
Floating glassy pill nav (light blur). Left: logo. Links: Residential, Multihome, Sign in, Order (button on the right). Language picker "EN".

## §3 Hero
Huge centred gradient wordmark "Solstice Works 31" with the tall silver unit in front. On scroll the unit rotates and separates into two parts (horizontal indoor unit, vertical ribbed outdoor unit) while the wordmark fades. Control "Play handle animation".

## §4 One system. Two parts.
Title "One system. Two parts." Grid of 5 photo tiles (render as gradient panels).

## §5 Numbered features
01 Easy to install / 02 The smallest system ever / 03 Liquid Cooling.

## §6 Just add water
Title "Just add water". Points: water-cooled, no refrigerant.

## §7 The smallest system ever (price)
Title "The smallest system ever". Solstice Works 31 $4,200 vs competitors $8,400+.

## §8 Machine intelligence
Thermostat dial labelled "Machine intelligence". Thermostat $750, included in unit price.

## §9 Take a closer look
Title "Take a closer look". Accordion with 7 buttons: Dark Blue/Color, Wing Panel, Ambient Lighting, Smart Sensor, Liquid Cooling, Silent Operation, Smart Control.

## §10 Impossibly thin
Title "Impossibly thin". 1 mm grille slats, 10.2 cm depth.

## §11 Installed in an afternoon
Title "Installed in an afternoon". Tabs: Photo / Play animation.

## §12 Technical Specs
Groups: Performance / Size / Power / Sensing / Features / Controls; indoor vs outdoor. Values: 1,700 sq ft; 240V/20A; 60 dBA indoor / 57 dBA outdoor; EER 25.6; HSPF 16; SEER2 30.1.

## §13 Designed in Hawaii
Title "Designed in Hawaii".

## §14 Waitlist
Single email field to join the waitlist.

## §15 Footer
"STAY UP TO DATE" email signup. Product: Residential, Multihome, Compare heat pumps, Order. Company: About, Careers, Your account, Contact. Legal: Privacy, Terms, Warranty. "© 2026 Solstice Works Industries".

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Hero unit rotate + split | scroll | Unit turns and separates into two parts |
| 2 | Wordmark fade | scroll | Gradient wordmark fades as the unit splits |
| 3 | Closer-look accordion | click | One item opens, others close |
| 4 | Install tabs | click | Photo / Play animation swap |
| 5 | Section reveal | scroll | Gentle fade-up |
| 6 | Glass nav | scroll | Stays floating with blur |
Durations were not measured; use smooth natural values.

## Responsive
Desktop observed. Under 900px stack grids and the specs table into one column; keep the pill nav.

## What Does Not Exist
No separate pricing page, no video, audio or map, no dark mode, no popups or cookie banner, no cart or checkout, no prices other than $4,200 and $750, no pagination. Sign in / Your account are behind login and not built.

## Build
One `index.html`, sections in the order above, imagery as CSS/SVG, scroll-driven hero via JS reading scroll progress.

## Verify
Compare section order, verbatim headings, prices and spec values; confirm the hero split animates on scroll and is static under reduced motion.
