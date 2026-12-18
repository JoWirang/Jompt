# Loom Works Group — One-Screen Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds minimal one-screen personal portfolios: a full-screen colourful swirl background, one large statement in four lines, and almost nothing else.

## Goal
Build a 1:1 replica of the Loom Works Group portfolio (fictional designer and creative coder; the stand-in name replaces the person's name everywhere). One `index.html` holds the one-screen home page (`#/`) and the Info page (`#/about`). The paths `#/pricing`, `#/blog`, `#/contact` and `#/careers` fall back to the home content. English copy verbatim.

## Rules
- Copy text verbatim, including "©2026" and the punctuation of "Designer, Creative Coder, & Thinker."
- Background: a fixed, full-screen swirl of purple, blue, magenta and orange over a dark base, drawn with layered CSS gradients (no canvas library, no images). Randomise the swirl slightly on each load, because the source swirl differed between views. Its real motion and timing were never verified; a very slow drift is a stand-in.
- One `<h1>` per view: the site statement. There is no "Information" H1 on the About page.
- No footer block: only "©2026" in the top-right corner. No header navigation bar, no announcement bar, no loader, no form.
- Links whose targets were never clicked ("Work", "Information", "Linkedup", "Instaframe" on home; every link on About; "Field&Form" in the H2) are dead links, except "Information", which opens the About view, and "Work", which returns home (reasonable stand-ins).
- Link hover: underline grows in width over 0.3 s ease; colour changes over 0.25 s ease (measured).
- Colours in words: dark base, saturated swirl of purple, blue, magenta and orange, white text. Font: one clean sans-serif stack. H1 and H2 both about 38 px (32 px at 1920 px and wider).
- Inline CSS and JS only, no external resources. Honour `prefers-reduced-motion` (swirl static).

---

# Replica Specification

## §1 Identity
- Site: Loom Works Group. Tab title home: "Loom Works Group — Graphic Designer"; About: "Information — Loom Works Group — Graphic Designer".
- Language English. Type: one-screen personal portfolio.

## §2 Home (single screen)
1. Full-screen swirl background (fixed position).
2. H1 in four lines: "Loom Works Group" / "Designer," / "Creative Coder," / "& Thinker."
3. H2 below: "Currently a Designer at Field&Form" ("Field&Form" is a link).
4. "©2026" top-right.
5. Small links "Work", "Information", "Linkedup", "Instaframe".

## §3 About view (`#/about`)
1. The same site H1 "Loom Works Group Designer, Creative Coder, & Thinker." (the only H1).
2. Four Info paragraphs:
   - "Hello, I'm Loom Works Group, a designer and creative coder with a passion for design and technology."
   - "I'm currently a Designer at Field&Form, working with great digital products. I was previously a designer at Octavo, working with Team Varley and Osric."
   - "I graduated from the Harlow School of Design, New York, with double honors and a BFA in Communication Design. My past experiences include Bramble, Orchard Computing, The Westbrook School, and NCU, working in various design capacities."
   - "I am most interested in the intersection of design and technology, helping create tools and experiences to pragmatically alleviate anxiety and humanize technology and design."
3. Links: Field&Form, Octavo, Varley, Osric, Harlow School of Design, Bramble, Orchard Computing, The Westbrook School, NCU, Email, Resume, Linkedup, Shotfolio, Portboard, Instaframe.

## §4 Fallback paths
`#/pricing`, `#/blog`, `#/contact`, `#/careers` show the home content (H1 + H2 + "©2026" + swirl). Record the fallback in an HTML comment, not as visible copy.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / easing | Status |
|---|---|---|---|---|---|
| 1 | One screen with colour swirl | load | Full-screen swirl over a dark base, different between views | fixed full-screen background; no keyframes in CSS | verified |
| 2 | H1 in four lines | load | Statement shown over the swirl | 38 px (32 px ≥ 1920 px); no animation | verified |
| 3 | H2 "Currently a Designer at Field&Form" | load | Shown under the H1 | 38 px (32 px ≥ 1920 px); no animation | verified |
| 4 | "©2026" top-right, no footer | load | Only the year mark | no animation | verified |
| 5 | Other paths fall back to home | load | /pricing, /blog, /contact, /careers show home content | client-side fallback; no transition | verified |
| 6 | About shows four paragraphs and links | load | Info text and links | no animation | verified |
| 7 | About links | click | Never clicked | underline width 0.3 s ease; colour 0.25 s ease | unverified |
| 8 | Home links "Work", "Information", "Linkedup", "Instaframe" | click | Never clicked | same hover values | unverified |
| 9 | "Field&Form" link in the H2 | click | Never clicked | same hover values | unverified |
| 10 | Swirl motion | load | Changes between views; timing never verified | stand-in 60 s slow drift | unverified |
| 11 | Contact form / newsletter | — | None | 0 forms | does not exist |
| 12 | Loader / spinner | — | None | — | does not exist |

## Responsive
Only desktop 1919 × 998 was observed. On narrow screens keep one column and scale the H1 down.

## What Does Not Exist
Footer block, header nav bar, prices, statistics, forms, loader, spinner, pricing or careers content.

## Build
One `index.html`, inline CSS and JS, hash routing, no external resources, generic sans-serif stack, CSS gradient swirl.

## Verify
- Exactly one H1 per view; no "Information" H1.
- The four About paragraphs match exactly.
- Fallback paths render the home content.
