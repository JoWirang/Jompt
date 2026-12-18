# Alder Systems 82 — Illustrator & Motion Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds personal portfolio sites exactly as observed, without redesigning or adding anything.

## Goal
Build a 1:1 replica of Alder Systems 82 (aldersystems82.example), the fictional portfolio of a visual artist, illustrator and motion designer. One `index.html` with hash views: the home page, `#/about`, and one shared 404 template for `#/pricing`, `#/blog`, `#/contact` and `#/careers`. English copy verbatim.

## Rules
- Copy text verbatim. Add nothing: no testimonials, prices, statistics, cookie dialog, loader, video or iframe.
- Imagery is drawn as labelled CSS-gradient panels (collage, thumbnails, portraits), never real images.
- Colours and fonts in words: very light warm-cream page, near-black text, a saturated royal-blue hero/footer, a pink contact band, green pill buttons. A heavy condensed display face for giant headings, a plain sans for body. Use generic font stacks.
- Motion durations were not recorded; use gentle placeholders and respect `prefers-reduced-motion`.
- Only desktop was observed.

---

# Replica Specification

## §1 Identity
Name "Alder Systems 82"; site type: one-person illustration and motion-design portfolio; tab title "Alder Systems 82".

## §2 Header (persistent at the top)
Left links "BOARD", "COLLABS", "DRAW", "FILMS", "ABOUT"; right a green pill "LET'S CONNECT" and a menu icon.

## §3 Hero
The name set as two separate giant H1 lines, "Alder Systems" and "82", over a dense, colourful collage of illustrated portraits, animals, landscapes and objects on a light background. Small sub-headings "VISUAL ARTIST" and "ILLUSTRATOR"; lines "Based in Hollow Bay, Northport" and "Let's connect".

## §4 Featured Work
H2 "Featured Work"; three-column grid of six cards, each with a thumbnail, year, category, title, tags and a "VIEW" label:
- "2025 COLLAB — The Mysterious World — FILMS, ILLUSTRATION"
- "2024 DRAW — Jade's Inner Compass — ILLUSTRATION"
- "2025 COLLAB — Chasing The Light — FILMS"
- "2024 DRAW — The Power Of Now — ILLUSTRATION"
- "2024 COLLAB — Through My Lens — FILMS, ILLUSTRATION"
- "2025 DRAW — The Light Of The Night — ILLUSTRATION"

## §5 Image band
Wide image band with labels "Films" and "Illustrator" and the line "Curiosity. Instinct. Love for Storytelling."

## §6 About (pinned, scroll-driven)
H2 "About". Left text reveals word by word from light grey to black: a visual artist, illustrator and motion designer who "explores motion as a language of color, form and emotion", telling stories that are "both striking and deeply personal", with over four years across films, brand campaigns, editorial work and gallery projects. Rotating blue role words: "Visual Artist.", "Illustrator", "Motion designer.", "Artist". Right, a blue panel cycles five images: a red animal illustration; a 3D-software screenshot under a large clipped "PROCESS"; a black-and-white portrait; a sketch with "COMPASSIONATE", "EMPOWERED", "RESILIENT"; an upside-down figure with a frog.

## §7 Footer
Large solid-blue footer: "Explore — BOARD / COLLABS / DRAW / FILMS" left, "Follow — PHOTOGRAM / FOLIOHUB / PROFILENET / PINBOARD" right. Below, a pink band with huge white "Contact" and "hello@aldersystems82.example".

## §8 Status bar (fixed at the bottom on every view)
Blue dot "Available to work", "Last updated March 2026", and a live clock with a green dot, e.g. "Sat - 11:58:14 AM - Local time", updating every second.

## §9 About view
No H1 or H2. Solid-blue hero with "VISUAL" at the left, "ARTIST" at the right and a central portrait (a woman in green holding a red book, seated on a chair on a beach) that fades in. Same header; green "DOWNLOAD RESUME" pill at the bottom right. Copy: "Alder Systems 82 is a Hollow Bay-based motion designer and Illustrator exploring motion as a language of color, form, and emotion."; "With over four years of experience, she has created visuals for films, brand campaigns, editorial work, and gallery projects."; "I make visuals that make people feel something."; "Based in Hollow Bay, Northport"; "Worked with: Kestrel Films | Streamwell | Stride | Searchly | Tuneloop"; "Beyond the work: Film lover. Sketcher. Coffee enthusiast. Always exploring." H3 "AWARDS" with a list (repeated twice on the live page as a marquee):
"Reelhouse Staff Pick 2025 — Chasing The Light"; "Render Awards — Best Motion 2025 — The Mysterious World"; "New Ink Collective — Wood Pencil 2025 — Jade's Inner Compass"; "Webcraft Awards — Honourable Mention 2024 — Portfolio Website"; "The Bright Show — Bronze 2024 — Through My Lens"; "FolioHub — Feature 2024 — Jade's Inner Compass"; "Fresh Ones — Shortlist 2024 — The Power Of Now"; "Moving Image Awards — Best Student Film 2023 — The Light Of The Night".

## §10 404 template (pricing, blog, contact, careers)
Light-grey page, a huge black "404" as H1, one underlined link "← BACK TO HOME", nine small portrait thumbnails scattered around. No header, footer or other copy.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Hero name and collage fade in | load | not verified | not recorded |
| 2 | Header stays at the top | scroll | verified | — |
| 3 | About section pinned; words darken, blue panel swaps images | scroll | verified | scroll-driven |
| 4 | Role words rotate | time | verified by eye | not recorded |
| 5 | About portrait fades in | load | verified | not recorded |
| 6 | Live clock ticks | time | verified | every second |

## Responsive
Only desktop observed. Collapse the work grid to one column and stack the About text over the blue panel on narrow screens.

## What Does Not Exist
Testimonials, prices, stats, cookie dialog, loader, video, iframe, contact form; the 404 pages have no header or footer.

## Build
One `index.html`, inline CSS and JS, hash routing for home, `#/about` and the four 404 routes, sticky About panel driven by scroll, JS clock.

## Verify
- Home: header → hero → six work cards → band → pinned About → blue footer → pink Contact band; status bar always visible.
- `#/about` shows VISUAL/ARTIST hero, copy and eight awards; the four other routes show the same 404.
- No external requests; reduced motion stops the word reveal, rotation and fades.
