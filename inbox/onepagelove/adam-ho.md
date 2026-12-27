---
title: Arlen Voss — Independent Studio Practice
sourceUrl: https://www.adamho.com/
siteType: Portfolio & Agency
author: tole
tags: portfolio, generative-identity, dense-index, tiny-type, experimental
---

# Arlen Voss — Independent Studio Practice

## Role

You are a front-end developer building a single, very long portfolio page for Arlen Voss, a fictional independent graphic designer and image maker. The page is not a conventional agency site. It behaves like a densely packed studio archive, a printed index, and a laboratory notebook at once: dozens of numbered projects, tiny captions, serial numbers, input labels, partner lists, press entries, and featured case studies are all stacked in one continuous scroll. There is no separate navigation bar in the usual sense, no hero photograph, no pricing, and no call-to-action band. The identity of the page comes from accumulation — many small pieces of information, set very small, arranged in strict columns, with occasional oversized display words and large placeholder image panels breaking the grid.

In live order the page contains: an opening header block with the words "Level" and "Class A", the studio name broken into fragments, and a column of descending serial numbers; an intro pane naming the practice; Input_001 "Particulars", a short note explaining that the showcase reorganises on refresh; Input_004 "Project List", a compact index of roughly forty numbered projects with disciplines; Input_002 "Positioning", a manifesto paragraph with numbered footnote-like markers woven into the sentences; a series of "Featured Work" case-study blocks, each with a project name, serial number, disciplines, year, an "i. Overview" text and sometimes a "ii." system note beside large image placeholders; Input_003 "Projects", the full archive of fifty numbered project cards with title, disciplines, a one- or two-sentence description, a deliverable line, and a year; then Input_005 "Partners", a short partner list; Input_006 "Profile", two short biography paragraphs; Input_007 "Prospect", an enquiries note with an arrow link; Input_008 "Full Partner List", a long multi-column roster; Input_009 "Press", dated press and award entries with arrow markers; and Input_010 "End", a closing link block with enquiries, archive, artwork, and social labels. That is the whole page. Add nothing beyond it: no search, no filter bar, no testimonials, no newsletter form, no shop, no second page.

Every project, partner, publication, and person named in this prompt is fictional. Use exactly the invented names given here and do not substitute real clients or real contact details. All links point to in-page anchors or addresses ending in .example and go nowhere. All photography, artwork, and video are labelled placeholder panels; embed no external media.

## Goal

One self-contained page that feels like a working designer's filing system made public. The ground is white, the ink is near-black blue, and the only recurring accent is a soft violet used for links and a few large words, with a pale lavender wash behind hovered links. Almost everything is set at 10–12 px in a tight mixture of plain grotesque, typewriter-like mono, and old-style serif characters, with line height close to 106 percent, so the page reads as dense annotation rather than marketing copy. Hierarchy is created by position, numbering, and scale contrast: tiny captions sit next to display words several viewport-widths tall. Motion is quiet and mechanical — short opacity fades as images and serial blocks appear, 200 ms background-colour shifts on hovered collaborator names, a 300 ms max-width easing on expanding sub-text, and a soft 800 ms click ripple. Nothing bounces, slides in from off-screen, or parallaxes in the recorded evidence; where a timing is not recorded, do not invent one. The custom cursor is a small dark square dot with the native cursor hidden on desktop. Load nothing external and play no audio.

## Rules

- Use only the fictional names, projects, partners, publications, and copy written in this prompt. The archive inventory is exact in count: fifty numbered projects in Input_003, six featured case studies, and the partner and press lists as given.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills, and selection colour.
- Type is described by character only. Do not name or load any proprietary font; use generic grotesque, monospace/typewriter, and serif stacks to suggest the three voices.
- Motion must follow §8A, whose timings are confirmed by rendered capture in both viewports and by measured stylesheet and script values. Anything not listed is not recorded and must rest settled.
- Respect reduced-motion preferences: show everything settled at once, images fully opaque, no ripple, no fades.
- All links point to in-page anchors or to .example addresses. The enquiries address is hello@arlen-voss.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: brand identity board, violet shapes on white".
- Build no banner, popup, award badge, chat widget, or consent or cookie banner of any kind.
- Serial numbers are part of the design. Keep each project's number identical everywhere it repeats — in the project list, in featured blocks, and in the archive.
- The page reorganises in spirit, not in fact: the particulars note may say the showcase rearranges on refresh, but the build itself keeps the fixed order specified here.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #ffffff: page ground, card grounds, and text on dark selection.
- Ink navy-black #00050c: primary text, captions, serial numbers, and hairline borders.
- Soft black #212122: secondary text, dark panels, and the marquee-like dark strips.
- Violet #948eff: link text, the large script-like display words, and current-link colour.
- Pale lavender #e6e5ff: hover wash behind violet links.
- Deep navy #020c1a: text-selection background, with white selected text.
- Warm paper #ebe6e3: quiet placeholder and loader-panel ground.

No other colours appear in the interface chrome. Project placeholder panels may be labelled as containing colour, but their fills stay within the seven values above — white, warm paper, pale lavender, violet, soft black. Hover states are expressed by background washes and opacity, never by new hues.

Typography by character, three voices used interchangeably at small sizes. First, a plain neutral grotesque for captions, metadata, and most body text: 11 px is the dominant size, with 10 px and 12 px close behind, line height about 106–122 percent, tight letter spacing. Second, a typewriter/monospace voice for serial numbers, input labels, dates, and index entries, also 11–12 px, giving the archive its typed-inventory feel. Third, an old-style serif voice for the positioning manifesto, case-study overviews, and occasional italic-feeling asides, 12–16 px. Against this smallness, display words are enormous: featured project names and script-like words run at roughly 4–6 vw, and the largest hero fragments approach 12 vw, with line height compressed to about 70–80 percent so letters nearly touch the line above. Uppercase is used sparingly, mainly for small labels with slight letter spacing; most text is sentence case. Numerals are tabular in effect because they sit in fixed columns. Hierarchy comes from numbering, column position, and extreme scale contrast, not from bold display weights.

Layout character: a full-width column with narrow side margins, divided into many thin columns. Metadata sits in narrow left rails; descriptions occupy a measure of roughly 28–32 characters; image panels span wider columns. Sections are introduced by a small "Input_00X" label plus a plain section name, never by a large heading. Hairlines and white space separate blocks. Corner radius is mostly zero — the archive is square-cornered — with occasional 20 px pill radius on current-link chips. The page is long: well over ten viewport heights on desktop, longer still on mobile.

## Opening header and serial column

The page opens without a navigation bar. At the top, small typewriter labels read "Level" and "Class" with the grade "A" beside them, like a specimen classification. The studio name appears broken into fragments across lines — "Arlen Voss", a comma, the initials "I.", "S.", "P.", a semicolon, then the words "Independent", "Studio", "Practice" — set large, mixing serif and grotesque characters, as if the name were being assembled from type specimens. A "100%" marker sits near the name. Down one side runs a column of descending serial numbers — 50, 49, 48 and so on down through the teens, then a second run ascending 1 to 20 — in tiny mono type, pointer-events none, purely decorative indexing. The native cursor is hidden and replaced by a 10 px dark square dot at 80 percent opacity that follows the pointer (timing in §8A); small 6 px square vector points may trail near it. On touch devices there is no custom cursor. Nothing in the header is a menu; the name block is not a link.

## Intro pane

Directly below, an intro pane restates the practice plainly: "Arlen Voss, I.S.P." and "Independent Studio Practice of Arlen Voss", in small grotesque type. This pane is the closest thing to a hero and it is deliberately plain — no image, no button. It may sit over or beside a large warm-paper placeholder panel labelled "Placeholder: generative identity artwork, violet and ink shapes". Keep it quiet; the density that follows is the spectacle.

## Input_001 — Particulars

Label "Input_001", title "Particulars". Three short paragraphs in 11 px grotesque, measure about 32 characters: first, that upon refresh the showcase as seen in this iteration will reorganise, as there are trillions of combinations of information; second, that this version was designed and developed through one year and launched late that year for the following season, and that the showcase has been refreshed every year since the practice began; third, a credit line in the form "Arlen Voss for Arlen Voss, I.S.P." followed by season and version lines such as "Season: 24-25+, -26" and "Ver. 10*C, 2.0P" in mono type. This block explains the archive's logic and must read as a studio note, not marketing.

## Input_004 — Project List

Label "Input_004", title "Project List". A compact index of the archive's headline projects, each row giving a fictional project name, its serial number, and its disciplines in tiny type, arranged in several narrow columns so the whole list reads as one dense table. Use these entries in this order, keeping numbers consistent with the archive below: Northlight 48 — Brand Identity, Website, Development; Marigold 47 — Brand Identity; Proofset 45 — Branding, Interaction Design; Fieldnotes 44 — Poster; Fernway 43 — Branding, Interaction Design; Meridian Fund 42 — Brand, Interaction Design; Alba 41 — Brand, Logo, Interaction Design; Namegrid 40 — Brand, Logo, Interaction Design; Deepfield 39 — Brand, Website; Prismfield Labs 38 — Branding, Website; Commonplace 37 — Brand, Interaction Design; Halloway 36 — Logo, Brand, Art Direction; Tone Foundry 33 — Art; Longform 30 — Website Dev; Liquid Studies 29 — Art; Collectiva 27 — Brand; The Signal 26 — Branding; Pocketbank 25 — Product; Daniel Vale x TF 23 — Art; Osha x TF 22 — Art; Pocketbank 21 — Illustration; Trelliswork 18 — Brand, Interaction Design; Liquid Studies 1 — Brand, Website, Art; Scenery Paints 2 — Print; Pocketbank 4 — Interaction Design; Vector & Tokens 5 — Art; Coinhouse 6 — Brand, Art Direction; Staywell 7 — Brand, Art Direction; Runner Lab 8 — Interaction Design; Formless 9 — Brand, Website; Tone Foundry 10 — Brand, Site, Product; Moonledger 11 — Brand; Woolline 12 — Brand, Site, Dev; Designers' Fund 13 — Graphic; Axeline 14 — Logo, Brand, Website; Prismfield 16 — Brand; Artefact 17 — Brand; Monoline 19 — Brand, Website. A small "Tap to dismiss" hint may appear at the edge of this block on touch layouts; it dismisses nothing in this build and is decorative. Rows are inert text or in-page anchors; hovering a collaborator-style name washes its background (timing in §8A).

## Input_002 — Positioning

Label "Input_002", title "Positioning", with a small "Draw_137" and "Relative" annotation nearby in mono type. One manifesto paragraph in the serif voice, larger than the captions, with numbered markers 1 to 8 woven into the sentences like footnote calls, and key phrases set as violet links with the pale-lavender hover wash. The paragraph reads, in substance: the practice is the independent studio practice of Arlen Voss, a designer raised and based in a dense northern borough; as a 1 graphic designer and 2 image maker, he places emphasis on delving into the nuances of 3 protean, 4 generative and 5 intuitive brand identities, and on showcasing those findings through exploratory interaction design and emerging media; his motivation is to 6 research the interplay of art and design, taking notes and chords from different canons of the past, the present, and interpretations of the future; this can be observed through his project Liquid Studies, where creative expression and the ability to experiment with different approaches of art and technologies form a 7 symbiotic relationship with his personal and commercial work; 8 make it a bit different. Keep the numbered markers superscript-small and the violet phrases exactly as the linked phrases above. The hanging-indent style applies: first line flush, continuation lines indented about 22 px.

## Featured Work blocks

Six featured case studies follow, each introduced by a small "Featured Work" label with its own input number, then the project name set very large (4–6 vw, compressed line height), serial number, disciplines, a one-line summary, and year. Beside or below the name sit large placeholder image panels — labelled, square-cornered, in warm paper, pale lavender, violet, or soft black — that fade in as they enter (timing in §8A), initially covered by a flat colour placeholder that itself fades out. Under the panels, an "i. Overview" heading in tiny type introduces two or three short paragraphs; some blocks add a "ii." system note. The six, in order:

1. Marigold, 46 in the featured run, Logo and Brand Identity, 2025. Summary: visual brand identity for Marigold. Overview: Marigold is software built for marketers and a product built for brand expression; the drafting table is the starting ground for unfiltered ideas; type labels evoke words meaning something when written out; the clusters bring you back into the network.
2. Proofset, 45, Brand and Interaction Design, 2024. Summary: visual brand identity and interaction design for Proofset. Overview: Proofset sets out to prove the world's software; the identity is a reinterpretation of code's complexion, designed to compose the beautifully puzzling. ii. Shape System: an illustration system of impossibly beautiful puzzles that can never be solved, with select colour combinations made for the hero illustrations.
3. Northlight, 48, Brand, Website and Development, 2025. Summary: visual brand identity and interaction design for Northlight. Overview: Northlight is an early-stage technology fund accelerating a programmable future; the silhouette is concrete, geometric, and digitally modernist. ii. Shape System: a bespoke tool creating procedurally generated blocks in this silhouette, spawning infinite iterations.
4. Meridian Fund, 42, Brand and Interaction Design, 2024. Summary: visual brand identity and interaction design for Meridian Fund. Overview: an investment firm focusing on research at the frontier; the refreshed identity ties together rich visual tapestries of impossible shapes, a node system representing the inkling of a new idea, and a typeface system rooted in deep research and exploration.
5. Fernway, 43, Brand and Interaction Design, 2024. Summary: visual brand identity and interaction design for Fernway. Overview: Fernway is a generative media platform for developers; the core concept relies on the typographic system, three-pronged — the camera, the typewriter, and the processor; the image, the words, and the machine, all crucial primitives of what makes the technology itself.
6. Namegrid, 40, Brand and Interaction Design, 2024. Summary: visual brand identity and interaction design for Namegrid. Overview: the naming service is a crucial touchpoint for its network ecosystem, a digital identity; the identity features an expanded colour system with analog roots but undeniably digital, pathways to navigate a new network, and a typographic system reflecting the maturity and scale at which the ecosystem is growing.

A seventh, shorter featured block for Halloway, 36, Brand and Art Direction, 2024, may close the run: a web3 gaming and lifestyle company using a core blue in its own materials — described in words only, not shown — with generative shards of infinite possibility, a cross-hair as a visual element tying in the gaming aspect and a native grid, ii. Cross-hair, grids paying homage to comic books, iii. Grids. Keep all featured imagery as labelled placeholders; no video actually plays, though panels may be labelled "Placeholder: looping brand film still".

## Input_003 — Projects archive

Label "Input_003", title "Projects". The full archive: fifty numbered project cards in descending-then-ascending serial order, each card containing a placeholder image panel, the project title, serial number, disciplines, a one- or two-sentence description, a deliverable line, and a year, all in 10–11 px type with the title slightly larger. Cards sit in a multi-column grid; image panels fade in over flat colour placeholders as the reader scrolls (timing in §8A). Some cards are art studies with underscore titles and no description beyond the title repeated. The fifty, with number, disciplines, and year — write a one-sentence fictional description and deliverable line for each in the same dry tone as the featured overviews:

plaid_study 50 Illustration 2026; monograph_i 49 SPEC 2026; Northlight 48 Brand Identity, Website, Development 2025; Marigold 47 Brand Identity 2025; _existencies 46 Art 2023; Proofset 45 Branding, Interaction Design 2024; Fieldnotes 44 Poster 2024; Fernway 43 Branding, Interaction Design 2024; Meridian Fund 42 Brand, Interaction Design 2024; Alba 41 Brand, Logo, Interaction Design 2024; Namegrid 40 Brand, Logo, Interaction Design 2024; Deepfield 39 Brand, Website 2024; Prismfield Labs 38 Branding, Website 2024; Commonplace 37 Brand, Interaction Design 2024; Halloway 36 Logo, Brand, Art Direction 2024; _riso.acid 35 Art 2024; _floralstones 34 Art 2023; Tone Foundry 33 Art 2022; _shelving-study 32 Art 2023; _blue-compression 31 Art 2022; Longform 30 Website Dev 2020; Liquid Studies 29 Art 2023; Pocketbank 28 Art 2021; Collectiva 27 Brand 2022; The Signal 26 Branding 2018; Pocketbank 25 Product 2021; Pocketbank 24 Art 2021; Daniel Vale x TF 23 Art 2022; Osha x TF 22 Art 2022; Pocketbank 21 Illustration 2021; Trelliswork 18 Brand, Interaction Design 2021; Liquid Studies 1 Brand, Website, Art 2022; Scenery Paints 2 Print 2019; Pocketbank 3 Art 2021; Pocketbank 4 Interaction Design 2022; Vector & Tokens 5 Art 2022; Coinhouse 6 Brand, Art Direction 2020; Staywell 7 Brand, Art Direction 2019; Runner Lab 8 Interaction Design 2020; Formless 9 Brand, Website 2018; Tone Foundry 10 Brand, Site, Product 2021; Moonledger 11 Brand 2023; Woolline 12 Brand, Site, Dev 2023; Designers' Fund 13 Graphic 2022; Axeline 14 Logo, Brand, Website 2022; Shaken 15 Art 2023; Prismfield 16 Brand 2023; Artefact 17 Brand 2023; Monoline 19 Brand, Website 2023; _HyperFUTURISM 20 Art 2024.

Note the deliberate gaps and repeats: numbers 18 then 1, Pocketbank appearing five times, Liquid Studies twice. Preserve them; the archive's numbering is intentionally non-sequential. After the grid, the studio name repeats once in small type as a divider.

## Input_005 — Partners and Input_006 — Profile

Input_005, "Partners": a short list of fictional partner names in small grotesque columns — Scenery Paints, Trelliswork, Vector & Tokens, Longform, Fernway, Commonplace, Coinhouse, Moonledger, Axeline, Monoline, Marigold, Namegrid, Artefact, Prismfield, Staywell. Names are inert text; hovering washes the background (timing in §8A).

Input_006, "Profile": two short paragraphs. First: before forming the practice, Arlen worked in-house on design teams at two large product companies and collaborated with design-forward brands across finance, publishing, travel, and messaging. Second: his primary focus is creating large-scale visual brand identities and interaction design for emerging technology companies. Keep both paragraphs under forty words each, 11 px, narrow measure.

## Input_007 — Prospect

Input_007, "Prospect": one sentence — for new business and press inquiries, please fill out the form, or find his contact information below — followed by an arrow link "↗ Inquiries" pointing to hello@arlen-voss.example. There is no actual form in this build; the sentence and the arrow link are the whole block. The arrow is part of the label.

## Input_008 — Full Partner List

Input_008, "Full Partner List": a long roster of roughly forty fictional names in several narrow columns of 11 px type, reading as a wall of small print: Northlight, Marigold, Searchlight, Babylon Systems, Proofset, Sendlarge, Fernway, Meridian Fund, Deepfield, Namegrid, Public Radio, Helpdesk Co, Divergence Ventures, Stinkless Studios, Vectorlab, Halloway, Prismfield, Something Else, Woolline, TheYes Co, Postbox, Bitlink, Sitebuilder, Coinhouse, Huge Studio, Scenery Paints, Monoline, Rainbow Wallet, Axeline, Tone Foundry, Supporting Cast, Artefact, Longform, The Signal, Formless, Designers' Fund, Petal, Staywell, Messenger Co, Squarely, Dropfolder, Figment, Pocketbank. No logos, no links required; hover wash only.

## Input_009 — Press

Input_009, "Press": dated entries, each with a fictional publication name, a date in M.D.YYYY mono form, an arrow marker "↗", and a headline line. Eight to ten entries in this spirit: Type Journal, 11.28.2023, "Artefact identity, featured typeface"; Fonts In Use Weekly, 7.11.2022, "Serif and mono for Tone Foundry"; Northlight, 6.5.2024, "In conversation with Arlen Voss"; Noun Project Daily, 1.1.2022, "Interview, top creatives curated by the editors"; Communication Arts Review, 1.1.2020, "Virtual hub for Designers' Fund"; Awards Annual, 5.8.2020, "Site of the Day"; FWA Review, 5.1.2020, "Q&A insights"; Web Awards, 4.4.2023, "People's Voice winner"; It's Nice That Weekly, 6.8.2023, "Designer Arlen Voss on trusting your gut"; Interface Lovers, 11.30.2020, "How Arlen Voss blurs the lines of branding, interaction and art". Entries are inert or .example links.

## Input_010 — End

Input_010, "End": a closing block headed "Links" with four small entries — Inquiries, 2022 Archive, Liquid Studies, Social — then social labels Twitter, Threads, Linkedin, Instagram as plain text links to .example addresses. No icons, no footer columns, no copyright line beyond the studio name if desired. The page simply stops, the way an index stops.

## §8A Motion Table

All timings below are measured: rendered capture in both viewports first, then stylesheet and script values. Anything not listed is not recorded and must rest settled.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Featured and case-study image panels, on entering | Opacity 0 to 1 over flat colour placeholder | 500 ms | ease-in-out | Capture, both viewports, the dominant event |
| Colour placeholder under each image | Opacity 1 to 0 as image arrives | 500 ms | ease-in-out | Capture, both viewports |
| Serial blocks, on scroll into view | Opacity fade-in | 300 ms | ease-in-out | Capture, both viewports |
| Serial blocks, secondary pass | Opacity fade | 200 ms | ease-out | Capture, desktop |
| Archive list items, on scroll | Opacity fade-in | 125 ms | ease-out | Capture, desktop |
| Sub-text and case-study text expansion | Max-width expansion | 300 ms | cubic-bezier(0.48, 0.001, 0.25, 1) | Capture, both viewports; stylesheet |
| Collaborator and partner names, hover | Background-colour wash | 200 ms | ease | Capture, both viewports; stylesheet |
| Two-up spans, hover | Background-colour wash | 200 ms | ease | Capture, both viewports |
| Video placeholder wrappers | Opacity fade | 125 ms | ease-out | Capture, both viewports |
| Click anywhere | Ripple circle scaling 0.5 to 2, opacity 1 to 0 | 800 ms | ease-out in script; linear per-keyframe in capture | Capture and script |
| Custom cursor dot, pointer move | Transform follow | 50 ms | ease | Stylesheet |
| Thin row strips | Transform | 15 ms | not recorded | Stylesheet |
| Buttons and chips, hover | All-property transition | 200–300 ms | ease / cubic-bezier(0.48, 0.001, 0.25, 1) | Stylesheet |
| Loading spinner, if shown | Rotation, infinite | 800 ms | linear | Stylesheet keyframes |

Not recorded: any marquee speed, any parallax, any scroll-jacking, any page-transition, any hover scale on cards, any menu animation. The dark strips and marquee-like bands rest static in this build. Image pixelisation effects, dither patterns, and generative canvas work are represented by the flat colour placeholder fade only; their internal timing is not recorded. Reduced motion: everything settled, no ripple, native cursor restored.

## Responsive

Measured breakpoints in the stylesheet are 991 px, 767 px, and 479 px. Above 991 px the archive uses its full multi-column grid, the project list spreads across several columns, and the serial column runs down the side. Between 768 px and 991 px columns narrow and some decorative blocks hide. At and below 767 px the grid collapses toward two columns, featured names scale with viewport width, and metadata rails stack above descriptions. At and below 479 px the layout is essentially single-column: project cards full width, partner and press lists in one or two narrow columns, display words still large relative to the screen, body text remaining 11 px. The captured mobile page is longer than desktop, which is expected: the same fifty projects stack taller. The custom cursor and hover washes are desktop-only; on touch, fades still occur on scroll and the click ripple may appear on tap. Do not shrink the tiny type further on mobile — 11 px is the floor — and do not introduce a hamburger menu at any width; there is no navigation to collapse.

## What does not exist

No navigation bar, no hamburger menu, no search, no filters, no sort control. No hero photograph, no video that actually plays, no audio. No pricing, no services list with rates, no testimonials, no client logos as images. No newsletter form, no contact form fields, no map. No blog, no separate project detail pages — featured blocks and archive cards are the whole record. No social icons, only text labels. No banner, popup, chat widget, award badge, or consent or cookie banner of any kind. No dark mode toggle. Nothing loads from outside the page.

## Build

Build one self-contained page: header fragments and serial column, intro pane, Input_001 particulars, Input_004 project list, Input_002 positioning, six featured blocks plus the Halloway closer, Input_003 fifty-card archive, Input_005 partners, Input_006 profile, Input_007 prospect, Input_008 full partner list, Input_009 press, Input_010 end links. Use the seven hex values only. Set captions at 11 px in grotesque and mono voices, manifesto and overviews in the serif voice, featured names at 4–6 vw with compressed line height. Image areas are labelled placeholder panels in warm paper, pale lavender, violet, or soft black, each starting covered by a flat colour layer that fades out over 500 ms ease-in-out as the panel fades in. Implement the §8A fades, hover washes, max-width expansion, 50 ms cursor dot with hidden native cursor on fine pointers, and the 800 ms click ripple. Keep serial numbers consistent across list, featured, and archive. All links in-page or .example. Honour reduced motion by settling everything and restoring the native cursor.

## Verify

Check that the fifty archive cards are present with correct numbers, including the gaps and repeats; that the project list numbers match the archive; that only the seven palette hex values appear anywhere; that no real client, publication, or person is named; that every link is an in-page anchor or ends in .example; that image panels are labelled placeholders with the 500 ms fade; that hover washes run 200 ms and text expansion 300 ms with the specified easing; that the cursor dot follows at 50 ms on desktop and is absent on touch; that at 479 px and below the page is single-column with type no smaller than 11 px and no menu appears; that reduced motion settles all fades and removes the ripple; and that no banner of any kind is present.
