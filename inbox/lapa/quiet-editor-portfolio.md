---
title: Quiet Editor — Code-Editor Portfolio
sourceUrl: https://finethought.com.au/
siteType: Portfolio
author: tole
tags: portfolio, code-editor, dark, monospace, developer
---

# Quiet Editor — Code-Editor Portfolio

## Role

You are an expert front-end developer and interaction designer. Build a single-page personal portfolio that presents its owner the way a code editor presents a file: an editor tab bar across the top, a narrow line-number gutter running down the left of the content, code-comment headings, syntax-coloured lines of small monospaced text, and one enormous wordmark sitting behind everything like a watermark. The fictional owner is Maren Vale, a front-end engineer and creative technologist. Every name, project, agency, and sentence in this specification is invented for the build; use exactly the fictional copy given here and do not substitute real people, real clients, or real brands.

The mood is quiet, precise, and nocturnal. This is not a loud agency landing page with hero photography and big marketing claims. It feels like opening someone's working file late at night: near-black panels, pale grey code, a muted navy highlight that follows the line you are reading, and a giant soft-edged word behind the text that you notice only after a second. Restraint is the design. If a choice would make the page feel like a template, a dashboard, or a sales page, it is the wrong choice.

## Goal

Recreate the structure, visual system, and measured motion of a code-editor portfolio homepage in one self-contained page:

1. An editor chrome: a top bar with one open file tab, a light-mode toggle button, and a sidebar button.
2. An intro written as code: a comment-style title, a role heading, a short persona paragraph, and a profile link, all numbered line by line, with giant background lettering behind them.
3. A skills section: four tool groups of five entries each, laid out as numbered code lines.
4. A projects section: eleven project rows, each carrying a project name, a platform, a collaborating studio, and a tech stack, rendered as interactive code lines with a hover highlight and a framed preview panel.
5. A contact block of two short lines and one call-to-action link.
6. A minimal footer with a greeting label and placeholder social links.

The page must read as one continuous file. Line numbers never restart casually; they imply a single document scrolling inside an editor window. Sections are separated by comment headings and blank numbered lines, not by cards, shadows, or coloured bands.

## Rules

- Use only the fictional copy in this specification. Do not invent extra sections, testimonials, statistics, client logos, pricing, or a blog.
- Use only the measured palette values listed in §1. Do not introduce additional hex colours. Tints needed for syntax colouring must come from that list.
- Describe type by character only. Do not name proprietary typefaces. Use a monospaced stack for code text, a clean grotesque sans for large headings, and a bold rounded display serif character for the giant background wordmark.
- Motion timings must come only from the Motion Table in §8A. Where the table says "not recorded", either leave the element static or use a clearly disclosed neutral stand-in in your build notes; never present an invented duration as measured.
- Do not build a cookie or consent banner of any kind.
- Do not build a working form. Contact is a link, not a form.
- All contact addresses and outbound links must use `.example` placeholders, for example `hello@marenvale.example`. No real domains anywhere in the build.
- All imagery is placeholder media boxes: framed, labelled rectangles that state what would appear there. Do not hotlink photographs or screenshots.
- Keep the editor illusion consistent: line numbers, comment punctuation, tab chrome, and syntax colouring must survive at both claimed viewports.
- Respect `prefers-reduced-motion`: when it is set, the cover, reveals, and background drift must resolve instantly to their final states.
- Interactive lines must be keyboard reachable, with a visible focus state at least as clear as the hover highlight.

# Replica Specification

## §1 Palette and type

### Palette (measured values only)

Use exactly these seven measured values; every other colour impression on the page is produced by layering, opacity, or these values at different sizes:

- `#222` — the near-black page ground. The whole viewport sits on this. It is not pure black; it has just enough lift that panels can read as darker or lighter against it.
- `#282828` — dark grey panel fill: the editor chrome bar, the line-number gutter column, the framed preview window interior, and alternating quiet surfaces.
- `#1c419a` — muted navy. This is the signature highlight: the full-width background of the code line currently hovered or focused, like the current-line highlight in an editor. Use it sparingly and only for that state and for deep syntax accents.
- `#2756c9` — brighter companion blue for syntax keywords, links in code lines, and the active tab indicator. It should feel like the same family as the navy, one step more luminous.
- `#85abf2` — pale periwinkle for secondary syntax tokens: strings, attributes, and quiet metadata such as platform and stack labels when they need to lift off the grey.
- `#eaeaea` — pale grey body code text. Most lines are set in this; it is softer than white and keeps the page nocturnal.
- `#ffffff` — white, reserved for the strongest headings, the active tab label, and the giant background wordmark at low opacity.

Syntax colouring scheme, applied consistently: comments in a dimmed version of the pale grey (use opacity, not a new colour); keywords and property names in `#2756c9`; string-like values and project names in `#85abf2` or `#eaeaea` depending on emphasis; punctuation, brackets, and line numbers at reduced opacity of `#eaeaea`; the hovered line's background in `#1c419a` with its text lifted to `#ffffff`. A pale pink impression may appear inside one framed preview placeholder as a labelled swatch area described in words; do not add a pink hex value.

### Type

Three type characters, no named fonts:

1. **Code text** — small, even-spaced, typewriter-style monospaced text. This carries almost everything: intro, skills, projects, contact, footer. Set it small (roughly 13–15px at desktop), with generous line-height so each numbered line breathes like a line in a file. Letterforms must be clearly monospaced so columns of labels align.
2. **Large headings** — a clean, neutral grotesque sans, used for the role heading and section titles inside the info panel. Tight tracking, sentence case, no decorative flourishes.
3. **Background wordmark** — huge, bold, rounded display lettering, set at a size that overflows the viewport width, in white at very low opacity, positioned behind the content and clipped by the viewport. It reads as atmosphere, not as a headline.

Hierarchy is deliberately flat. The code lines are the content; headings are only slightly larger or brighter. Nothing shouts except the background word, and even that whispers because of its opacity.

## §2 Editor chrome and top bar

The page opens inside an editor window that fills the viewport. Across the top sits a slim chrome bar in `#282828`, separated from the content by a hairline border in a dimmed grey.

- **Open tab:** on the left of the bar, one active tab labelled `maren-vale.js`, set in monospaced text, pale grey on a slightly lifted panel, with a thin `#2756c9` indicator along its top or bottom edge marking it active. The tab has the familiar editor shape: flat sides, a small close glyph area at its right end that is decorative in this build.
- **Light-mode toggle:** at the right end of the bar, a small icon button (a sun/moon style glyph drawn with inline SVG or CSS shapes). It toggles the theme state described in §8A: colours cross-fade rather than snapping. Its accessible label describes switching the colour mode.
- **Sidebar button:** beside the toggle, a second small icon button that opens and closes the info sidebar panel described in §7. Its accessible label is "Open sidebar" when closed and updates when open.
- The bar itself never scrolls away; content scrolls beneath it inside the editor area. Keep the bar height compact, roughly one to two code lines tall.

No logo, no navigation menu, no search field. The tab is the identity.

## §3 Intro — the opening lines of the file

Below the chrome, the document begins. A narrow gutter column in `#282828` carries right-aligned line numbers in dimmed monospaced text; the content column beside it carries the code lines. Every line of content aligns to a number. Blank lines still get numbers.

The opening lines, in order:

1. A comment-style title line: `//--- Maren Vale ---//` set as a code comment, dimmed, acting as the file's header comment.
2. A blank numbered line.
3. The role heading, in the grotesque sans at large size but still inside the numbered flow: "Front-end engineer & creative technologist". It may span two numbered lines with the ampersand starting the second visual line, the way a wrapped statement would.
4. A short persona paragraph in code text, two to three lines: Maren Vale is the working name of a front-end engineer who builds expressive, carefully finished websites for studios and small brands, working remotely and collaborating across time zones. Keep the tone plain and factual; no superlatives.
5. A profile link line, styled as a code link with a leading arrow glyph: "→ View profile", pointing to a `.example` placeholder. On hover it takes the navy line highlight like every interactive line.

Behind this whole opening, the giant background wordmark spells "Maren Vale" in the bold rounded display character, white at low opacity, partially cropped by the right and bottom edges of the viewport. It must never compete with the code text: if a reader squints, the code wins. Its scroll behaviour is specified in §8A.

## §4 Skills — four tool groups

A comment heading line introduces the section, for example `// Skills`, followed by a grotesque section heading "Skills" if the info panel pattern is used, or the comment alone in the main column. Keep one consistent pattern across sections.

Four groups, each introduced by a keyword-coloured group label line and followed by five entries. Entries are short tool or discipline names in code text, one per numbered line, indented one level from the group label like items in a list literal. Use these fictionalised, generic entries:

- **Development:** component frameworks, semantic markup, stylesheet architecture, scripting, templating languages.
- **Content systems:** headless content platforms, commerce platforms, theme development, structured content modelling, migration tooling.
- **Design:** interface design tools, prototyping, design systems, image editing, vector illustration.
- **Collaboration:** version control, project boards, team chat, documentation, file review.

That is twenty entries total, five per group, always. The rhythm matters: label, five lines, blank numbered line, next label. Do not turn this into logos, pills, progress bars, or percentages. It is a list in a file, and its plainness is the point.

## §5 Projects — eleven interactive lines

A comment heading `// Projects` introduces the longest section. Eleven project rows follow. Each row is one interactive code line (wrapping to a second visual line only on narrow screens) containing, in order:

- the project name, in the brightest code colour;
- a separator token, such as a comment slash or a dimmed dash;
- the platform, in pale periwinkle;
- the collaborating studio, in pale grey;
- the tech stack, in dimmed grey, set like a trailing comment.

Use exactly these eleven fictional projects:

1. Alder & Pine — commerce platform — Northlight Studio — component framework + server scripting
2. Assembly Rooms — content platform + bookings — Fieldnotes Agency — component framework + server scripting
3. Blackberry Fair — commerce platform — Goodweather Lab — markup/styles/scripts + templating
4. Bloomfield Stores — commerce platform + inventory — Northlight Studio — component library + server scripting
5. Fernwall — structured content platform — Goodweather Lab — component framework
6. Kestrel Clothing — commerce platform — Maren Vale Studio — markup/styles/scripts + templating
7. More Weather — headless content platform — More Weather — component framework
8. Provider Goods — commerce platform — Goodweather Lab — markup/styles/scripts + templating
9. Sable Portrait — content platform — Wren & Co. Studio — markup/styles/scripts + server scripting
10. Studio Massive — content platform — Northlight Studio — component library + server scripting
11. The Reading Room — content platform — The Reading Room — component library + server scripting

Behaviour of the rows:

- Hovering or keyboard-focusing a row highlights the entire line, gutter number included, in muted navy `#1c419a`, exactly like an editor's current-line highlight. Text on the highlighted line lifts to white.
- A framed preview panel accompanies the list: a window-chrome rectangle (title bar with three small dots, body in `#282828`) containing a placeholder media box labelled with the active project's name and the words "project preview". As the reader moves between rows, the placeholder label updates to the hovered or focused project. On desktop the preview sits beside or overlapping the list's right side; it must not push the code lines around as it changes.
- Rows are links to `.example` placeholder destinations. Activating one in this build goes nowhere real; the point is the line interaction, not navigation.
- No thumbnails inside the rows themselves, no cards, no grid of images. The list stays textual; the single framed preview carries the visual weight.

## §6 Contact and footer

After the projects, a blank numbered line, then the contact block as plain code lines:

- Line one, paraphrased in spirit: currently partnering with studios and designers in several countries on a freelance basis.
- Line two: open to ongoing collaborations, retained build partnerships, and the occasional unusual brief.
- A call-to-action link line with a leading arrow: "→ Contact me", pointing to `hello@marenvale.example`.

The footer closes the file: a final comment line, a greeting label "Say hello" as a link to the same `.example` address, and a short row of placeholder social links labelled in words (for example "Code", "Design", "Writing"), each pointing to a `.example` destination. End with a final numbered blank line and, if you like, a closing comment such as `// end of file`. Nothing else: no newsletter field, no map, no address block.

## §7 Info sidebar panel

The sidebar button in the chrome toggles an info panel that slides in from the side over or beside the editor area. The panel is a second editor surface in `#282828` with its own slim header and tab-like label. Inside it, in grotesque headings and code text:

- the owner's name as a large heading;
- the role line beneath it;
- a short availability note;
- a framed window placeholder, like the project preview, labelled "selected work preview", which settles into place with the scale-and-fade motion in §8A;
- a close button in the panel header.

The panel's headings fade in with the staggered opacity motion recorded in §8A. Closing the panel returns focus to the sidebar button. On the narrow viewport the panel covers most of the screen width; on desktop it occupies a portion of the right side while the code column remains partially visible. The panel must not trap the reader: the close control is always visible, and the underlying page state is unchanged when it closes.

## §8A Motion Table

Evidence hierarchy used here: rendered animation events observed in a real browser at 1440×900 and 390×844 first, then measured stylesheet transition values, then script literals, then live impression. Anything not observed is written as "not recorded" and must not be given an invented duration. The page is script-rendered; its stylesheet contains transitions only — no keyframe animations were measured in the source styles, and every rendered event observed was a CSS transition.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Cover fade-out | Page load | Full-viewport cover layer over the editor | 500ms | 0ms | ease | Rendered on both viewports: cover opacity transition, sampled from fully opaque to transparent. |
| 2 | Cover removal shift | Page load | Same cover layer | 0ms | 500ms | linear | Rendered on both viewports: the cover's horizontal position steps away after the fade, so it never blocks the page. |
| 3 | Theme colour cross-fade | Light-mode toggle (and sidebar state changes) | Code text, line numbers, gutter, chrome bar, tab, preview window chrome, background columns | 250ms | 0ms | ease | Rendered in bulk on both viewports: hundreds of simultaneous colour, background-colour, and border-colour transitions at this single timing when the theme state flipped. This is the page's dominant motion signature. |
| 4 | Info panel heading fade-in | Sidebar panel opening | Large name heading and two smaller headings inside the panel | 400ms | 125ms at desktop width; 500ms at mobile width | linear | Rendered on both viewports: heading opacity rising from 0, sampled mid-fade. The delay differs by viewport; preserve that difference. |
| 5 | Preview window settle | Sidebar panel opening / preview becoming active | Framed preview window inside the panel | opacity 125ms; transform 400ms | opacity 400ms; transform 500ms | linear | Rendered at mobile width: the window fades in quickly while scaling up from a small fraction of its size toward full size; the inner gallery surface counter-scales over the same 400ms. Desktop sampling caught the heading fades but not this window settle, so treat the desktop timing as the same values by stylesheet, not as separately rendered. |
| 6 | Panel slide | Sidebar toggle | Info sidebar container | 400ms | 0ms | ease | Rendered at mobile width as a horizontal position transition on the panel container. |
| 7 | Interactive line opacity | Hover / focus on project and link lines | Project rows and code links | 250ms | 0ms | ease | Measured stylesheet value for interactive line and link opacity, consistent with the rendered 250ms colour family in row 3. The navy background highlight itself appears with the hover state; its exact background timing was not separately isolated in rendered events, so do not claim a distinct measured duration for the highlight fill. |
| 8 | Link hover fade | Hover | Plain text links | 250ms | 0ms | ease | Measured stylesheet value for link hover opacity. |
| 9 | Background wordmark drift and scale | Scroll | Giant background lettering | not recorded | not recorded | not recorded | Observed in live impression: the lettering shifts and scales as the page scrolls. No rendered event isolated it during capture (the document scrolls inside the editor area), and no duration may be invented. Implement as a scroll-linked transform with no timed duration, or leave it static and disclose that choice. |
| 10 | Content reveal on scroll | Scroll | Section lines entering the viewport | not recorded | not recorded | not recorded | Observed in live impression only. No measured timing exists. If you implement reveals, keep them subtle, disclose the stand-in timing in build notes, and never present it as measured. A fully visible static rendering is also acceptable. |
| 11 | Typing effect with blinking cursor | Project detail view (not part of this homepage build) | Project title on a detail page | not recorded | not recorded | not recorded | Observed on a secondary page of the reference experience: the title types letter by letter with a blinking cursor. It is script-driven; there are no keyframe animations in the measured styles. This homepage build does not include a detail page, so do not add a typing hero. Recorded here only so the absence is deliberate. |
| 12 | Gallery slide cross-fade | Slide change in a framed gallery | Slides inside a preview window | 400ms | 0ms for the incoming slide; 400ms delay with 0ms duration for the outgoing slide | ease for incoming; linear for outgoing | Measured stylesheet values for gallery slides. Only relevant if the preview placeholder is extended into a multi-slide gallery; a single static placeholder needs no slide motion. |

General motion character: everything is short, soft, and colour-led. There is no bouncing, no spring overshoot, no parallax theatre. The single most important behaviour is row 3: when the theme flips, the entire file cross-fades its colours over 250ms like an editor switching themes. The second is the cover: a half-second fade that hands over to the document. Headings and windows inside the panel arrive with linear fades, slightly delayed, as if the panel's contents load a beat after the panel itself.

## Responsive

Only two viewports are claimed, because only two were observed: **1440×900** (desktop) and **390×844** (mobile). Do not claim verified behaviour at any other size; between and beyond those points, use fluid layout that degrades gracefully and say so honestly.

- At 1440×900: chrome bar full width; gutter and code column left of centre with comfortable margins; giant wordmark cropped by the right edge; project preview window beside the list; info panel occupying the right portion when open. Heading fade delay in the panel is 125ms at this width.
- At 390×844: the editor still fills the screen; the gutter narrows but line numbers remain; code lines wrap rather than overflow, and wrapped continuations keep their line number alignment; project rows may wrap their metadata onto a second visual line while keeping the single highlight across both; the preview window stacks below or overlays the list without covering the row being read; the info panel covers most of the width, its heading fade delay is 500ms, and the preview window settle (row 5) and panel slide (row 6) were rendered at this width.
- The background wordmark scales down but stays cropped and atmospheric at both sizes; it must never cause horizontal scrolling.
- Touch targets for the chrome buttons and project rows must remain comfortably tappable at 390px wide, even though the visual text stays small.

## What does not exist

- No cookie or consent banner.
- No form of any kind: no contact form, newsletter field, or search box.
- No hero photograph, video, canvas scene, or background image. The only "media" is labelled placeholder boxes inside framed windows.
- No marquee, ticker, carousel on the homepage, slider controls, or auto-advancing anything.
- No navigation menu, mega-menu, breadcrumbs, or pagination.
- No testimonials, client logo wall, statistics counters, pricing tables, or FAQ.
- No blog, article list, or news section.
- No typing animation in the homepage hero; that effect belongs to a detail view that is not built here.
- No loading spinner or percentage preloader; the cover fade in §8A is the entire entrance.
- No social feed embeds and no real outbound destinations; every link is a `.example` placeholder.
- No light theme design beyond the colour cross-fade state: the toggle flips the palette relationship (pale ground, dark code) using the same measured values inverted in role, with the 250ms cross-fade. Do not invent a second brand palette for it.

## Build

Build one self-contained page. Semantic structure: a header for the editor chrome, a main region for the numbered document, sections for intro, skills, projects, and contact, a complementary panel for the info sidebar, and a footer. Line numbers are presentational: generate them with CSS counters or a parallel gutter column so screen readers hear the content, not a stream of numbers. Mark the gutter `aria-hidden`.

Implementation notes:

- The cover layer is a fixed full-viewport element in the page ground colour. On load it fades out over 500ms with ease, then steps out of the way with a 0ms shift delayed 500ms, and is removed from the accessibility tree and pointer events thereafter. If scripts fail, the cover must not hide the page: default to visible content with the cover as an enhancement, or remove the cover with a no-script fallback.
- Theme state is a single class or attribute on the root element. Every coloured surface transitions colour, background-color, and border-color over 250ms ease so the flip matches row 3 of the Motion Table. This includes code text, gutter, chrome, tab, borders, and window frames.
- Project rows are list items containing links. The hover and focus highlight paints the full row including its gutter number cell in `#1c419a`. Updating the preview placeholder label on hover/focus is a small script enhancement; without script, the preview shows the first project.
- The info panel is toggled by the sidebar button, slides over 400ms ease, and its headings fade in over 400ms linear with the viewport-dependent delay (125ms desktop, 500ms mobile). The preview window inside settles with opacity 125ms linear delayed 400ms and transform 400ms linear delayed 500ms, scaling from small to full while its inner surface counter-scales.
- The background wordmark is a fixed or absolutely positioned layer behind the content, `aria-hidden`, pointer-events none, clipped by the viewport. Any scroll-linked drift must be transform-only, respect reduced motion, and carry no invented timed duration.
- Placeholder media boxes: a framed rectangle with window chrome (title bar, three dots), a flat `#282828` body, a centred label naming the project and the words "preview placeholder", and optionally a described pale-pink swatch area in words for the clothing project. No external images.
- Fonts: system stacks only, chosen by character — a monospaced stack for code, a grotesque sans stack for headings, and a bold rounded display stack for the wordmark. No webfont downloads and no proprietary names.
- Colours: only the seven measured hex values in §1, plus opacity variations of them. Search your stylesheet before finishing; any other hex value is a defect.
- Links: every `href` is a `.example` placeholder or a `mailto:` to a `.example` address. The only real URL associated with this specification lives in its metadata, never in the built page.

## Verify

Before calling the build done, check each of these against the finished page:

1. **Structure:** chrome bar with one tab labelled `maren-vale.js`, a light-mode toggle, and a sidebar button; intro with comment title, role heading, persona lines, and profile link; skills with four groups of five; eleven project rows with name, platform, studio, and stack; contact block with two lines and a call to action; footer with greeting and placeholder social links. Nothing extra from the "What does not exist" list.
2. **Line numbers:** every content line, including blanks, aligns to a gutter number at both 1440×900 and 390×844, and wrapped lines do not break the alignment or cause horizontal scrolling.
3. **Palette:** the stylesheet contains only `#222`, `#282828`, `#1c419a`, `#2756c9`, `#85abf2`, `#eaeaea`, and `#ffffff` as hex values. The hovered project line is navy `#1c419a` across its full width, gutter included.
4. **Motion:** cover fades over 500ms and clears after a 500ms delay; theme flip cross-fades colours over 250ms ease everywhere at once; panel headings fade over 400ms linear with 125ms delay at desktop width and 500ms at mobile width; preview window settles with the 125ms/400ms opacity and 400ms/500ms transform timings; panel slides over 400ms. No other timed motion claims measured status, and any stand-in timing is disclosed in build notes.
5. **Interaction:** project rows highlight on hover and on keyboard focus, the preview label follows the active row, the sidebar opens and closes with focus returned to its button, and the theme toggle flips and flips back cleanly.
6. **Honesty checks:** no cookie banner, no form, no real domains, no hotlinked media, no proprietary font names, no invented durations presented as measured, and responsive claims limited to 1440×900 and 390×844.
7. **Reduced motion:** with `prefers-reduced-motion` set, the page arrives in its final state immediately — no cover fade, no sliding panel, no drifting wordmark — with all content readable.
