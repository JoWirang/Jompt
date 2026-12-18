# Arjun Mehta Prime — Design Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds a playful, colourful design-studio portfolio exactly as observed: verbatim copy, recorded motion only, nothing invented.

## Goal
Build a 1:1 replica of Arjun Mehta Prime (arjunmehtaprime.example), a fictional Brooklyn design studio, as observed live on Thu 26 Nov 2026 (desktop 1919×998, no sign-in, no forms). One self-contained `index.html` with hash views: Home (`#/`), Info (`#/info`), the project pages MMA Family Festival (`#/work/mma-family-festival`) and Niko Bendel Studio (`#/work/niko-bendel-studio`), and a 404 view for any other path (`#/pricing`, `#/about`, `#/blog`, `#/contact`, `#/careers`, `#/work`). "News" opens a right side panel, not a page.

## Rules
- Copy text verbatim, keep capitals and the original typo "© Copyright2026" (no space). Keep numbers and dates: "Feb 15–19, 2025", "Est. 2019", "36-page booklet", award years 2017–2026.
- Add nothing: no extra sections, pages, buttons, forms, pop-ups, cookie banner, newsletter, badges, eyebrows, marquees, arrows. There is no loader, no carousel, no counter, no input field anywhere.
- Keep the interaction models: all index tiles visible at once; News is a side panel; Contact in the header is a hover control with the tooltip "Copy hello@arjunmehtaprime.example" (not a page).
- Keep transient motion running: the hero ball spins continuously and changes pattern; the header mascot changes expression; "Currently creating:" rotates through its five variants. Their durations were not recorded (driven by JS) — choose calm values.
- Hover on the project grid: the hovered tile stays sharp while the others blur — `transition: all .2s ease-in-out` (measured).
- No `<video>`: the many video elements on the project pages (31 and 49, none played) and the one spotlight video ("Unable to play media.") are labelled panels. Photos are labelled placeholder panels.
- No site prices: the only "$" text is inside client artwork on the MMA poster: "$35 Adults, $5 Children (2 and up)".
- Colours (visual estimates + CSS tokens): white `#ffffff` background, near-black `#111111` / `#0f0f0f` text, grey `#666666`, light dividers `#e5e5e5`, accent `#8bc3bd`, hover `#e78f4e`; hero ball blue `#2b4eff`, purple `#7b4dff`, red triangle `#ff3b30`, mascot cheeks `#ff6b6b`. Type: bold grotesque sans for headings (a narrow grotesque in CSS) and a light serif accent; small all-caps labels; regular sans body. Use generic stacks; do not make headings extra-bold. Radii 14–50px and pills; soft tile shadows; container about 1200px; light theme on every page.
- Desktop only observed; mobile is a simple stacked build choice.

---

# Replica Specification

## §1 Header (all pages)
Left: "Work" (→ Home), "News" (button → side panel). Centre: animated mascot-face logo (eyes, mouth, red cheeks, hair silhouette; expression changes). Right: "Info" (→ Info), "Contact" (hover tooltip "Copy hello@arjunmehtaprime.example").

## §2 Home — hero
No conventional H1, no CTA. Centre: large spinning ball (patterns: blue face, purple kaleidoscope, blue with a red triangle). Bottom-left: "Arjun Mehta Prime is a design studio driven by craft, culture and imagination." Bottom-right: "Currently creating:" + rotating "A new global skincare brand" / "New branding for your favorite haircare" / "A dynamic new site for the funnest production house in Europe" / "A new identity for the world's most popular game" / "More family fun for MMA Annex".

## §3 Home — Project Index Filter
"Project Index Filter Index by:" — "All" (checked), "3D Design", "Animation", "Art/Creative Direction", "Brand Identity", "Campaign", "Copywriting", "Digital Design", "Illustration", "Motion Graphics", "Naming", "Packaging", "Social", "Strategy", "Video". Filter behaviour not recorded.

## §4 Home — Project index (30 tiles, in order)
MMA Family Festival, Honour Rally, Niko Bendel Studio, Clikk, Plain Basics, Rocca, Bellie board game, Maruki, MMA March Party, Rick Berry, Clarique Minis, Brain, TeaTime, Apex Women, Le Puzzl, Bellie, Gaggle I/O, OutCourt, Bellie, Gaggle Search On, Hilde, Bellie, Lorne Entertainment, Bellie's Dreampop, Blokk, Bellie product drops, Girlglance, Interior, Bellie launch, Follow us on Instagram. Only the first and third open project pages.

## §5 Home — Project Spotlights
"Project Spotlights" — 11 tilted image/video articles (including MMA Family Festival, Maruki, Le Puzzl, Clikk; other titles are image-based and not recorded). One video panel "Unable to play media."; the MMA poster artwork contains "$35 Adults, $5 Children (2 and up)".

## §6 Footer (all pages)
"Contact" — "hello@arjunmehtaprime.example" — "Follow" — "@arjunmehtaprimeinc" — "Driven by craft, culture and imagination. Est. 2019, Brooklyn, New York City." — "Arjun Mehta Prime is the design partnership of Creative Directors Noelle Lacroix & Jerome Ellison." — "Website developed by Lawton Pixel. © Copyright2026".

## §7 Info view (title "Arjun Mehta Prime - Info")
- "Welcome to Arjun Mehta Prime, thank you for being here."
- Large left-aligned heading: "Established in 2019 and led by Creative Directors Noelle Lacroix and Jerome Ellison, Arjun Mehta Prime is a design studio driven by craft, culture and imagination."
- "STUDIO APPROACH & PHILOSOPHY" (recorded only as a summary: playful new worlds, the core message condensed into its clearest visual form, cultural relevance and an ownable point of view — show as a marked placeholder).
- "CORE SERVICES": BRAND IDENTITY, ANIMATION, PUBLICATION DESIGN, CAMPAIGN IDEATION, ART DIRECTION, 3D DESIGN, COPYWRITING, RETAIL DESIGN, CREATIVE DIRECTION, ILLUSTRATION, NAMING, CONCEPT DEVELOPMENT, DIGITAL DESIGN, PACKAGING, APPAREL, RESEARCH/STRATEGY.
- "FEATURES, TALKS & AWARDS" (2017–2026), most recent: "2026 AGU Noelle Lacroix elected into Alliance Graphique Universelle"; "2026 EDGE FORUM Noelle Lacroix and Jerome Ellison of Arjun Mehta Prime join the speaker lineup at EDGE Forum Montreal 2026."; "2026 IT'S LOVELY THAT Meet Bonne Ellison: the family-run, slow-crafted skincare label from Arjun Mehta Prime"; control "SEE MORE AMP NEWS".
- "SELECT CLIENTS" — "Arjun Mehta Prime's clients range from boutique brands to Fortune 500 companies…" — MMA, APEX, GAGGLE, BELLIE, STRIDER, CLARIQUE, ADORA, ORCHARD, CHANTEL, LEVEN'S, SAMSON, ADOBO, SHIZEN.
- "CONTACT — For all enquiries, please contact hello@arjunmehtaprime.example" — "We are unfortunately not accepting applications for jobs or internships at this time."

## §8 News side panel
Right panel "Latest News" with dated press links (2026 "EDGE FORUM", "IT'S LOVELY THAT", "THE MARK REVIEW"; targets not recorded) and a "Close" button.

## §9 MMA Family Festival view (title "Arjun Mehta Prime - MMA Family Festival")
H1 "Festival identity for The Meridian Museum of Art — a first-of-its-kind family festival, "Another World"". Tags "Brand Identity, Campaign, Illustration, Animation, Social, Art/Creative Direction, Digital Design". "Visit Site". "Featured On: MMA Family Festival, It's Lovely That". Sections: "The Brief", "OOH Rollout", "Character Design", "Typographic System & Color Palette", "Festival Wristbands", "Festival Program" ("A 36-page booklet was designed…"), "Retail Merchandise", "Cafeteria Placemats and Staff Badges", "Website". Editions: "MMA Annex 2025 Family Festival edition: "Make Your Own World"" and "MMA's 2026 Family Festival edition: "Color Play"". Poster: "Family Festival: Another World — Spaces to play, create, and dream — Feb 15–19, 2025 — Tickets at meridianmuseum.example". Ends with "See more AMP Projects" (the same index) + footer.

## §10 Niko Bendel Studio view (title "Arjun Mehta Prime - Niko Bendel Studio")
H1 "We did it all for Niko Bendel Studio — with a sparkling new identity system, mascot and e-comm site." Tags "Brand Identity, Digital Design, Animation, Illustration, Packaging, 3D Design, Social, Video, Motion Graphics". "Visit Site". "Featured On: Niko Bendel Studio, It's Lovely That, The Mark Review, Design All Over, Mark New, Logomark Index". Text mentions "Optimum Pro, the identity's hero typeface", the mascot system, "Website", "Photography and Video — Niko Bendel Studio", "Website development — Lawton Pixel". A black video area with a "Sound on" button bottom centre (inert). Ends with "See more AMP Projects" + footer.

## §11 404 view
"404 Error — Page not found: /pricing" (the path follows the requested hash path) + "GO TO THE HOMEPAGE" button.

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Hero ball spins, pattern changes | auto | not recorded | verified |
| 2 | Header mascot expression changes | auto | not recorded | verified |
| 3 | "Currently creating:" rotates 5 variants | auto | not recorded | verified |
| 4 | Grid hover: hovered tile sharp, others blur | hover | 200ms ease-in-out | verified |
| 5 | Spotlight images tilted | load | — | verified |
| 6 | News side panel opens / closes | click "News" / "Close" | not recorded | verified |
| 7 | Contact hover tooltip | hover | not recorded | verified |
| 8 | Filter clicks, "SEE MORE AMP NEWS", "Sound on", copy control, "Visit Site", "GO TO THE HOMEPAGE" | click | — | not tested — inert |
| 9 | Loader, cookie/consent/newsletter pop-ups, forms, marquee/carousel, counters | — | — | do not exist |

## Responsive
Desktop only (1919×998). Stack the grid to two columns then one below 768px as a build choice.

## What Does Not Exist
No branded loader, no pricing, no About/Blog/Contact/Careers/Work pages (all 404), no contact form or any input, no cookie banner or pop-ups, no homepage H1 or hero CTA, no marquee, carousel or counter, no video controls.

## Build
One `index.html`, inline CSS and JS, hash routing (home, info, two projects, 404), SVG mascot and spinning ball, rotating text, blur-on-hover grid, side panel, labelled placeholders, generic font stacks, `prefers-reduced-motion` stops the spin and rotation.

## Verify
- "© Copyright2026" is unspaced; the 30 tiles are in order; the 404 shows the requested path.
- News opens and closes; hover blurs siblings; no media tags or external requests.
