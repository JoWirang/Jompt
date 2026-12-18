# Northbound 266 — Design & Motion Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds minimalist design-studio portfolios exactly as observed, including their reveal behaviour, without inventing projects or copy.

## Goal
Build a 1:1 replica of Northbound 266 (northbound266.example), a fictional design and motion studio with offices in Toronto and São Paulo. One `index.html` with hash views: home (`#/`), `#/contact`, `#/careers`. `#/pricing`, `#/about` and `#/blog` redirect to home (they did on the source) and show a small note. English copy verbatim.

## Rules
- Use only recorded copy. Seventeen of the 36 work tiles were not individually named: build them as unnamed tiles plus a note panel; do not invent names.
- The 12 "Pixel Streaming" iframes rendered as blank white rectangles: build them as blank white labelled panels, never as iframes.
- No `<video>`, `<img>` or `<iframe>`. No cookie banner, prices or testimonials (none exist).
- The home hero is entirely black except for the logo on first view; the H1 is in the structure from load but only fades in (on a pale background) after scrolling.
- The footer greeting rotates (one greeting visible at a time) and the local clocks tick; build the greeting rotation and show the last observed times as static values.
- Colours: clean white page, black text, black hero. Font: one neutral grotesk sans; H1 32px / 42px line-height / letter-spacing -0.02em. Generic stacks only.

---

# Replica Specification

## §1 Identity
Name "Northbound 266"; tab title "Northbound 266"; site type: design and motion studio; footer line "Northbound 266 is a Forever Company".

## §2 Header
Brand "Northbound 266" + navigation "Work", "Studio", "Contact", "Careers" (the site calls its about section "Studio").

## §3 Hero
Black full-screen hero with the logo only. After scrolling, the H1 fades in on a pale background: "Most innovation goes unseen. Not because it isn't remarkable, but because it lives somewhere the eye can't reach. We make it impossible to miss."

## §4 Work grid (36 tiles)
Each tile: client + project type (plain link text, not headings):
"Northbound 266: AI Film" (Brand Identity); "Lumora: Skyline Worlds" (Brand); "Corelane: CoreONE" (Product Film); "Courtside on Channel 9" (Brand Identity); "Vantage TV: Outer Colony" (Title Sequence); "Arena Sports: College Football" (Brand); "Maison Ardent: Ardent Holiday 2024" (Campaign); "Valcourt Paris: VP Diamonds" (Film); "Horlogerie Brant: Spirit of Big Bloom" (Product Film); "Horlogerie Brant: Droplet Edition" (Product Film); "Horlogerie Brant: MX-10 Tourbillon" (Product Film); "Kindred Card: All Roads Lead to You" (Brand Film); "Tally Pay: The Receipt" (Product Film); "Ember Games: Worlds 2022" (Esports); "Horlogerie Brant: Theo Lark" (Product Film); "Northbound 266: Brand Refresh" (Brand Identity); "Ardo" (Brand Film); "Stackwell: Router" (Product Film); "Nimbus Systems: Avatars" (Film).
Then 12 blank white "Pixel Streaming" panels and 5 unnamed tiles ("Work tile — client and project type not recorded in the report.").
Note panel: "Note: the work grid holds 36 projects in total. The remaining 17 tiles (further Horlogerie Brant, Apex Racing, Resona, Cadence Fit, Starbright Studios, Northshelf, Lumora and other entries) were not individually named in the report — their positions in the grid were not recorded. Twelve iframes, all labelled "Pixel Streaming", rendered as blank white rectangles with no visible content, controls or motion. Many tiles were blank white when first scrolled into view and faded in as images loaded."

## §5 Footer
- H2 greeting (rotating, one visible at a time; home order "Kon'nichiwa! Bonjour! Hello! Hola! Aloha! Shalom!"; "Hola!" was the one visible in the footer screenshot) + H2 "Creative strength through diversity".
- Toronto: "21 Example St, Toronto, Ontario, M0M 0A0, Canada", "555.010.1873", "Toronto 8:53AM".
- São Paulo: "Rua Exemplo 100, São Paulo, SP, 00000-000, Brazil", "555.010.1873" (the Toronto number is repeated), "São Paulo 10:53AM".
- Note: clocks ticked during the session (Toronto 8:51AM → 8:53AM, São Paulo 10:51AM → 10:53AM); built as the last observed static times.
- "Sign up to our newsletter" + confirmation text "Thank you for subscribing!".
- "Northbound 266 is a Forever Company" + "[Certified Social Enterprise badge]".
- "Vimeo · LinkedIn · Instagram · Behance" + "© 2026 Northbound 266".

## §6 Redirect notes (`#/pricing`, `#/about`, `#/blog`)
Show home with a note: "/pricing redirected to the homepage — no separate pricing page and no price, currency or plan anywhere." / "/about redirected to the homepage — the site navigation calls this section "Studio", not "About"." / "/blog redirected to the homepage."

## §7 Contact view (tab "Contact | Northbound 266")
No H1 at all. H2 "New Business" — hello@northbound266.example. H2 "Offices" — H3 "Northbound 266 Toronto" (address and phone above) and H3 "Northbound 266 São Paulo" (address and the same phone). H2 "Representation" — "Open Roster", hello@northbound266.example, "+1 555 010 2252". H2 "Careers" — a short paragraph directing applicants to hello@northbound266.example. The right half of the top of the page is a large blank white area (layout, not a failed load). Footer greeting order: "Shalom! Kon'nichiwa! Aloha! Bonjour! Hello! Hola!".

## §8 Careers view (tab "Careers | Northbound 266")
H1 "Careers"; intro inviting applications and freelance applications via a "here." link; H2 "Available Positions": "Director (Hybrid Toronto, Canada or Remote)", "Sr. Artist", "Art Director". The top area starts blank white and the text fades in from near-white to black. Footer greeting order: "Hello! Bonjour! Shalom! Hola! Kon'nichiwa! Aloha!".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Black hero; H1 fades in on a pale background | scroll | verified | not recorded (use 0.6 s cubic-bezier(.65,0,.35,1)) |
| 2 | Tiles and text fade from near-white to full | load / scroll | verified | not recorded |
| 3 | Footer greeting rotates | time | verified | interval not recorded |
| 4 | Footer clocks tick | time | verified | built static |
| 5 | Colour transition (links) | hover | measured in CSS | 0.4 s ease-out |
| 6 | Opacity transition | reveal | measured in CSS | 0.6 s cubic-bezier(.65,0,.35,1), 0.3 s delay |
| 7 | Top transition / slideDown keyframes | menu | measured in CSS | 1 s cubic-bezier(.65,0,.35,1) |
| 8 | Careers top blank, then text fades in | load | verified | not recorded |

## Responsive
Measured breakpoints: 767 / 768 / 1439 px; radius 50% for round items, otherwise square. Grid: 3 columns on desktop, 2 on tablet, 1 below 768px.

## What Does Not Exist
Cookie banner, prices, testimonials, videos, a separate About/Pricing/Blog page, an H1 on Contact, names for 17 tiles.

## Build
One `index.html`, inline CSS and JS; IntersectionObserver fade-ins; scroll-triggered hero H1 reveal; rotating greeting with per-view order; hash routing with per-view titles and redirect notes; reduced motion shows everything immediately.

## Verify
- Hero black at first, H1 visible after scrolling.
- 19 named tiles, 12 blank Pixel Streaming panels, 5 unnamed tiles, plus the note.
- Contact has no H1; Careers has H1 + three positions.
- No external requests, no `<video>`, `<img>` or `<iframe>`.
