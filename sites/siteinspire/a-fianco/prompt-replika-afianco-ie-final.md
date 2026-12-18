# Craft Cohort Lab — Italian Wine Bar ("Vineria") Site (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding a one-screen homepage and a wine-list page for a small Italian wine bar.

## Goal
Produce ONE self-contained `index.html` (inline CSS and JS, no external assets, no images) reproducing the homepage and the Wine view below, with verbatim copy.

## Rules
1. Copy text verbatim; do not complete cut-off text.
2. Serif type throughout via generic serif stacks only.
3. Only rows marked Verified in §8A are animated; others stay static.
4. No cookie banner, pop-up, audio or video. The source blob is a looping video; build it as a CSS shape that slowly morphs.
5. Write capitals literally; no text-transform.

---

# Replica Specification

## §1 Identity
- Name: A Craft Cohort Lab — https://craftcohortlab.example
- Type: Italian restaurant / wine bar ("vineria"); homepage + Wine page. English. No login, no cookie modal.

## §2 Colour and Type
- White background, near-black text, light serif throughout.
- Centre blob solid near-black.
- Active filter pill "Sparkling" solid near-black with white text; other pills are plain text. Pill radius about 30px.

## §3 Navigation
- Left column, large serif links: "About", "Wine", "Dine", "Book", "Gallery", "Vouchers", "Private Parties", "Granello".
- Bottom left, large: "A Craft Cohort Lab" (returns home).
- Hover on nav: no visible change.

## §4 Homepage Hero
- Centre: large organic near-black blob.
- Right, serif headline: "A little vineria packed full of all sorts of exciting Italian wines in the heart of Elmbrook."
- On scroll the second headline replaces it: "Italian sourced wines and seasonal food that makes the wine shine."
- One screen only: no other sections, no prices, no footer.

## §5 Wine Page
- Same left nav, "Wine" shown indented/bold.
- Filter pills: "Sparkling" (active), "Calabrian White", "Other White from the South", "White from the North".
- Heading "Sparkling" (name / producer, grape, region / price, no currency symbol):
  - "Prosecco" / "La Vera, Prosecco, Veneto" / "36"
  - "Giorno Colfondo | ORG" / "Giorno, Glera, Veneto" / "42"
  - "Andiera Rosato Frizzante | BD FIVI" / "Rocca di Carlento, Barbera, Piemonte" / "45"
  - "Amico Frizz | BD FIVI" / "Castello di Stellano, Riesling, Lombardia" / "48"
  - "Bi Fri | FIVI" / "Podere il Salvento, Sauvignon Blanc/Trebbiano Modenese, Emilia-Romagna" / "50"
  - "Foddreé | BD" / "Fabio Ferrante, Cataratto, Sicily" / "52"
  - "Cichin | FIVI" / "Podere il Salvento, Lambrusco Benetti, Emilia-Romagna" / "55"
  - "Oi Zibibbo (Metodo Classico) | BD" / "Marco Romeo, Zibibbo, Calabria" / "72"
- Heading "Calabrian White":
  - "Cala | ORG" / "Tenuta del Conforte for GRANELLO, Greco Bianco/Trebbiano, Calabria" / "36"
  - "Ciro Bianco | ORG" / "Fezzana, Greco Bianco, Calabria" / "38"
  - "Ciro Bianco | FIVI" / "Coste di Franza, Greco Bianco, Calabria" / "39"
  - "Zaleuco | FIVI" / "Le Morelle, Mantonico, Calabria" / "45"
  - "Ansonica | ORG" / "Cataldo Calavetta, Ansonica, Calabria" / "45"

## §6 Footer
- None observed. Build none.

## §8A Motion Table
| No. | Element | Trigger | Status | Duration / Easing |
|---|---|---|---|---|
| 1 | All text starts very pale, fades to black | Load / reload | Verified | 1 s cubic-bezier(.645,.045,.355,1) |
| 2 | Blob slowly morphs (round to pear/flower) and drifts | Continuous | Verified | not recorded (replica stand-in 14 s) |
| 3 | First headline leaves, second slides in | Scroll | Verified | 1 s cubic-bezier(.645,.045,.355,1) |
| 4 | Page change fade | Click "Wine" | Verified | 0.3 s |
| 5 | Nav hover — no change | Hover | Not yet verified | not recorded |

## Responsive
Only desktop observed. Reference breakpoint 720px: stack nav above content, shrink the blob.

## What Does Not Exist
- No footer, prices on the homepage, cookie banner, form or login.
- The cut-off fifth filter and the cut-off row "Fatto coi Piedi" are not built.
- The grey flower-shaped blob during page change is video content; not built.

## Build
Single `index.html`; two views toggled by nav; CSS border-radius blob with slow morph keyframes; load fade; scroll-triggered headline swap; prefers-reduced-motion stops all motion.

## Verify
All copy verbatim; prices without currency; no external requests; the blob morph stops under reduced motion.
