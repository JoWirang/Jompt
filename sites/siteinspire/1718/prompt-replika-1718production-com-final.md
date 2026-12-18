# Cedar & Linen House — Fashion Production Services Portfolio (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding a minimal, typography-led portfolio site for a Paris production services and art buying company that works in fashion and luxury.

## Goal
Produce ONE self-contained `index.html` (inline CSS and JS, no external assets, no images) that reproduces the homepage and the About view described below, using the copy verbatim.

## Rules
1. Copy text verbatim as given, including odd spellings. Do not complete text that was hidden or cut off; mark hidden letters with "…".
2. Describe colours in words only; the site is plain black on white. Use generic font families only (serif, monospace).
3. Animation durations are "not recorded" unless stated as verified. Only verified motion is animated; everything else stays static.
4. No cookie banner, pop-up, loader, audio or video. Photos become labelled placeholders.
5. Write capitals literally; do not use CSS text-transform.
6. Notes in "What Does Not Exist" never appear in the build.

---

# Replica Specification

## §1 Identity
- Name: Cedar & Linen House — https://cedarlinenhouse.example
- Type: production services / art buying studio for fashion and luxury; one homepage project list plus a second page, /about.
- Languages: English (About copy) and French (project names). No login, no age gate, no cookie modal observed.

## §2 Colour and Type
- Plain white background, black text, practically monochrome.
- Giant serif wordmark "Cedar & Linen House" spanning the viewport width.
- Giant black serif project names, one per line, centred.
- Small serif capitals for the header; small monospace for the About columns.

## §3 Header
- Not visible at the very top. After scrolling: small "Cedar & Linen House" logo top left, "OVERVIEW" / "ABOUT" top right.
- "ABOUT" opens /about. Hover on either link: no visible change.

## §4 Hero
- Centred small serif capitals: "FULL CREATIVE PRODUCTION & ART BUYING SERVICES" / "FILM | PRINT | DIGITAL CONTENT".
- Below it the giant wordmark "Cedar & Linen House".

## §5 Project List
A scrolling list of giant project names with one fashion photograph fixed in the centre, covering the middle of the list and changing with the item in view. Names (letters hidden behind the photo shown with "…"):
- Clarelle
- Solenne Winter in Provence
- Duplex Journal x Dorian Lake
- Lauvray Show FW26
- Other Folio x Maren Valois
- The Fa…urnal
- Zerra …wned
- Harr…ar Italia
- Doran Es…e Parfum
- Solenne - Le Valérie
- Sixtine vol.13
- The Rowan
- The Gentle Hour
- Ch…uty
- Arc…me +
- Zerra Home
- Copernal x Pumalo
Centre photographs observed (placeholders): a magazine cover with a model in white sunglasses, "SPRING-SUMMER 2025" and dictionary text beginning "Transaction noun … An occasion when someone buys or sells something, or when money is exchanged or the activity of buying or selling something."; a model in red fur; three people outdoors on grass, one holding a camera; on hover of "Solenne Winter in Provence", a château / country house.
- The list loops: the first five names repeat after the last.

## §6 Footer
- No footer was reached. Build none.

## §7 About Page (/about)
- Header: "Cedar & Linen House" left, "ABOUT" centre, "OVERVIEW" right.
- Heading "AN AESTHETIC AND AN ETHIC", then verbatim paragraphs:
  - "Founded in 2014 in Paris, Cedar & Linen House is a production services company specializing in the fashion and luxury industries. We support our customers in the realization of tailor-made productions (photo campaigns, films, lookbooks & e-commerce) with high standards and a constant emphasis on quality, efficiency, and human touch. Cedar & Linen House also supports creation and young talents by assisting them with the production of their editorial projects. Our team puts at the heart of their work a passion for images and the care given to those who make them."
  - "We work with both major luxury brands and young designers, adapting our methods and teams to each project."
  - "All our productions are built around a charter of transparency with regard to the ethics of our service providers, sourcing and raw materials. Naturally, it also guarantees sustainability, recycling and the rational use of energy."
  - "Cedar & Linen House's commitment to the environment goes hand in hand with an overriding concern for people. On a day-to-day basis within the company, as well as on the productions it sets up for its customers, Cedar & Linen House takes care to ensure the well-being of all those involved."
  - "Today, more than ever, aesthetics rhymes with ethics."
  - "14 Passage Lumen, 75000 Paris +33 (0)1 00 00 00 00 hello@cedarlinenhouse.example" / "Follow us on Photogram"
- Two long small monospace columns:
  - "BRANDS": Alarie, Alla Carte Folio, Annabel Review, A Folio Curated By, Other Folio Magazine, Other Man Folio, Arcade Homme+, Armelle, Bervani, Cap 70420.
  - "COLLABORATORS": Accoudo Studio [set designer], Adam Pell [photographer], Adrien Duval [photographer], Alba Meroni [stylist], Allegra Venn [stylist], Alexandre Silvain [film & art director], Daniel Brisset [director of photography], David De Quiroga [set designer].

## §8A Motion Table
| No. | Element | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Centre photo swaps on project-name hover | Hover | Not yet verified | not recorded |
| 2 | Name list scrolls, centre photo follows item in view | Scroll | Not yet verified | not recorded |
| 3 | Giant wordmark appears on plain white page | Load | Not yet verified | not recorded |
| 4 | OVERVIEW / ABOUT hover — no visible change | Hover | Not yet verified | not recorded |

Verified: 0 of 4. Build hover as an instant placeholder swap with no transition. Terminal-only reference (not mapped): photo fade 200 ms + transform 800 ms, list 800 ms, easing cubic-bezier(.215,.61,.355,1).

## Responsive
Only desktop was observed. Reference breakpoints: 600px, 860px, 1024px. Scale giant type with vw units (about 8-10vw).

## What Does Not Exist
- No footer, cookie modal, age gate, loader, video or audio.
- Remaining BRANDS / COLLABORATORS entries were not observed; do not invent them.
- Full dictionary text on the magazine cover was not observed.

## Build
Single `index.html`; homepage and About as two views toggled by the header links; fixed centre placeholder over the list; generic serif and monospace stacks; respect prefers-reduced-motion.

## Verify
All copy above appears verbatim; hidden letters shown as "…"; no external requests; hover on "Solenne Winter in Provence" shows the château placeholder.
