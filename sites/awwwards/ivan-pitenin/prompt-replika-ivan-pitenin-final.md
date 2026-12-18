# Studio Vesper Craft — Concrete-Cube Developer Portfolio (1:1 Replica Prompt)

## Role
You are a creative front-end developer who builds dark, architectural portfolios: speckled concrete forms in a charcoal void, condensed uppercase type, and a cube you rotate to choose where to go.

## Goal
Rebuild the portfolio of Studio Vesper Craft, a fictional front-end developer living in the fictional city of Hoshigawa (studiovespercraft.example), as one `index.html`: loader, a one-viewport hub (`#/`), `#/about-me`, `#/works`, `#/gen-art`, `#/contact` and a 404 (`#/pricing`, `#/about`, `#/blog`, `#/careers`). Title "Studio Vesper Craft — Front-end Developer in Hoshigawa".

## Rules
- Copy text verbatim; keep numbers.
- The hub never scrolls the page; wheel or PageDown only turns the cube.
- Project images and the generative artworks on the monitors are labelled placeholder boxes; do not draw art.
- Only the NAME step of the contact form was observed; do not invent later steps.
- No prices, cookie banner, autoplay video, carousel or popup.
- Colours are visual estimates; use generic condensed grotesque stacks.

---

# Replica Specification

## §1 Colours and type
Background #080808–#141414; speckled warm concrete #C9C4B8; text #E7E7E2; muted #84847D; pink #E86A9B and blue-violet #6A8FE8 on monitors; error #E45A4D. Condensed grotesque, mostly uppercase, very large display headings, small widely tracked labels.

## §2 Chrome
Fixed header: "Studio Vesper Craft" left; "EN JP RU" right (EN active). Left edge a live clock (UTC+9); right edge "HOSHIGAWA, JP". Fixed bottom navigation of the four spaces with "SELECT A SPACE TO ENTER". A small ring follows the pointer; a fine grain flickers.

## §3 Loader
Dark full screen, wordmark top left, centred stage label and percentage: "01 / CONCRETE AND LIGHT" at 0%, then "03 / TEXTS". A sweeping line.

## §4 Hub
"Studio Vesper Craft", "BASED IN HOSHIGAWA", "FRONT-END", "DEVELOPER", "SCROLL TO START ↓"; a large concrete cube with faces "01 / ABOUT ME", "02 / WORKS", "03 / GEN.ART", "04 / CONTACT".

## §5 About me
"ABOUT ME" / "A person behind the code." Five panels on a concrete slab:
"01 WHO I AM": "I'm Studio Vesper Craft — a front-end developer from Russia, currently living in Hoshigawa, Japan."
"02 WHAT I DO": "I turn Figma designs into fast, responsive websites." / "I've been writing code for 7 years. For the past 4 of those, I have been focused on front-end development."
"03 WHAT I WORK WITH": "TypeScript, JavaScript, React, Vue, Nuxt, Next.js, GSAP, Three.js, Node.js, PostgreSQL, Docker, Git, Figma"
"04 HOW I WORK": "01 Concept → 02 Design → 03 Code → 04 Testing and launch" and "I like to dig into the details and do things right: code should be readable, and the interface should just work — on any device."
"05 HOW WE CAN WORK TOGETHER": "I speak 3 languages: Russian, English and Japanese.", "I have completed 20+ projects and launched 15 of them into production.", "I've also worked in 2 cities — Arvanis and Hoshigawa.", "My work has received 4 awards."
Close: "GOT A PROJECT IN MIND?" / "GET IN TOUCH" / "VIEW WORKS ↗".

## §6 Works
"WORKS" / "Selected works." Five large concrete slab cards, image above caption, each "VIEW PROJECT ↗":
- HANAMI (2025): "An e-commerce experience for a Japanese beauty brand." / "A store where the texture of the product is felt in every interaction." / "Website of the Day"
- VRL MAGAZINE (2024): "An interactive fashion magazine." / "Honorable Mention"
- VOLTAGATTO (2025): "An e-commerce experience for electric motorcycles." / "Honorable Mention"
- RYO ASAKURA (2023): "A portfolio for a Japanese architect." / "Honorable Mention"
- KITELINE (2024): "A website for a design education project." / "Website of the Day"

## §7 Generative art
"GENERATIVE ART" / "Code and motion." / "SCROLL TO EXPLORE ↓" / "SELECT A MONITOR ↑". Five CRT monitors on concrete pedestals inside a concrete frame: "01 ARCHAIC PATTERNS", "02 TRUCHET TRIBUTE", "03 CROSSING", "04 TRANSITIONS", "05 ABYSS".

## §8 Contact
"CONTACT" / "GET IN TOUCH." / "For projects, collaborations, or anything else." / "EMAIL ↗" "TELEGRAM ↗" "LINKEDIN ↗" / "OR SCROLL TO SEND A MESSAGE ↓". Stepped form "01 — 04": "NAME", placeholder "Your name", required, "NEXT" (empty field shakes).

## §9 404
Black, concrete cube with a glowing digital "404", "PAGE NOT FOUND", "This space could not be found.", "RETURN HOME". Title "404 — Studio Vesper Craft".

## §8A Motion Table
| # | Motion | Trigger | Values | Status |
|---|---|---|---|---|
| 1 | Loader with sweeping line | load | sweep 2.6s ease-in-out; leave .36s | verified |
| 2 | Hub cube turns | scroll | JS | verified |
| 3 | Concrete slab transition into a space | navigation | .35s opacity | verified |
| 4 | About panels and work cards slide in | scroll | not recorded | verified |
| 5 | Clock ticks | time | 1s | verified |
| 6 | Pointer ring | pointer | no transition | verified |
| 7 | Grain | time | 1s step-end | measured |
| 8 | Invalid field shake | submit | .3s ease-in-out | measured |

## Responsive
Breakpoints 760px, 390px, 360px: the cube shrinks, side labels move into the header area, cards stack.

## What Does Not Exist
Prices, cookie banner, autoplay video or carousel, popup, footer.

## Build
One `index.html`, inline CSS/JS, CSS 3D cube. Reduced motion: no loader, grain, ring or slide-ins; the cube turns without easing.

## Verify
- The hub turns the cube without scrolling; each face and nav item opens its space.
- `#/careers` shows the 404 cube.
