---
title: The Quiet Room — Two Accounts of One Afternoon
sourceUrl: https://www.sbs.com.au/aviolentact
siteType: Editorial & Magazine
author: tole
tags: longform-story, dual-narrator, investigative, chaptered-reading, drag-panels
---

# The Quiet Room — Two Accounts of One Afternoon

## Role

You are a front-end developer building a single, very long, chaptered investigative long-form page for a fictional publisher, Northlight Review. The story is entirely fictional: two invented narrators retell, in alternating panels, the invented case of a man who was convicted over the deaths of his two flatmates, served years in prison, was later freed on appeal, and still lives with an unanswered question. One narrator is Elias Vane, the acquitted flatmate, writing in the first person. The other is Mara Quinn, an invented journalist reconstructing the same events from records, interviews, and court proceedings. Neither account is presented as the whole truth; the design's job is to keep both voices visible, side by side, for the entire reading experience.

In live order the page contains: fixed decorative side frames at the left and right edges; a fixed chapter menu on the left; a fixed reading-progress timeline rail on the right; small fixed share links and a publisher mark; fixed narrator "task" markers — a small portrait placeholder and arrow for each narrator at opposite edges; a full-screen intro chapter with the title, a standfirst, and one large question; four long chapters, each opened by an illustrated chapter-heading panel and then told as a sequence of alternating narrator panels with pull-quotes; a credits chapter; and a slim publisher footer. There is no other page, no article index, no comments, no newsletter form, and no commerce anywhere.

The signature interaction is the two-voice panel system. Within each chapter, the currently-read narrator's panel sits in the central reading column, fully opaque, while the other narrator's next panel waits offset toward its own edge, muted, as an invitation. Dragging or clicking the waiting panel brings that voice to the centre and sends the previous one to its edge. The reader can also simply scroll: panels arrive in story order regardless of which voice is centred, and no content is ever hidden behind the drag. On narrow screens the two voices stack in one column with the same alternating rhythm, and small portrait markers at the edges indicate whose turn is next.

Tone is sober and restrained. This is a story about grief, doubt, and a justice system under strain, told without graphic detail, without sensational imagery, and without naming any real person, place, institution, or case. Every name, date, quotation, and event in this prompt is invented for the build and must be used exactly as written. Placeholder panels stand in for all photography and illustration.

## Goal

One self-contained page that feels like a printed dossier crossed with a quiet gallery: a deep slate-navy ground with a fine repeating mesh texture, stone and warm-grey panels, white reading surfaces for one voice and warm grey for the other, and a single pale-yellow accent used sparingly for emphasis. Type does the characterisation — a typewriter-like slab serif for Elias, a light condensed grotesque for Mara, and a bold oblique geometric sans for chapter numbers, menu headings, drop caps, and pull-quotes. The page is long by design (tens of thousands of pixels at desktop size) and reads as a slow vertical descent through four chapters, guided at all times by the left chapter menu and the right progress rail. Motion is slow and deliberate where it exists at all: panels take a full second and a half to cross to the centre, pull-quote lines fade in one by one, and decorative corner rules grow over four seconds. Anything not measured rests still. Load nothing external and play no audio.

## Rules

- Use only the fictional publisher, narrators, names, dates, quotations, and copy written in this prompt. Do not substitute real people, real cases, real places, or real institutions anywhere, and do not add graphic or sensational detail; the deaths are referred to plainly and briefly, never described.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, textures, and placeholder fills.
- Type is described by character only. Do not name or load any proprietary font; use generic stacks that evoke a typewriter slab serif, a light condensed grotesque, and a bold oblique geometric sans.
- Motion must follow §8A, whose timings are confirmed by rendered capture in both viewports and by measured stylesheet values. Anything not listed is not recorded and must rest settled — no invented parallax, reveals, or page transitions.
- Respect reduced-motion preferences: when reduced motion is requested, panels swap instantly, pull-quotes appear whole, corner rules rest at full size, and nothing slides or fades.
- All links point to in-page anchors or to addresses ending in .example. Share links, footer links, and the publisher mark are inert .example links.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: muted abstract illustration of layered paper shards in slate and stone".
- No banner, popup, award badge, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Both narrators' panels must remain reachable by ordinary scrolling and by keyboard. Dragging is an enhancement, never a gate: no text may exist only after a drag, a hover, or a click.
- Keep narrator attribution unambiguous: every panel is headed "By Elias Vane" or "By Mara Quinn", and each voice keeps its own surface colour and typeface throughout all four chapters.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Ink navy #343b56: the dominant ink — Elias's text on white, menu and credits text, chapter headings, and the deep ground behind the menu header and intro.
- Slate #3d4356: the intro chapter ground and secondary deep surfaces, a half-step lighter than the ink navy.
- Stone #b7b6aa: menu chapter numbers and headings at rest, the progress-rail guide and its tick marks, and quiet secondary text on dark grounds.
- Warm grey #d6d5c9: Mara's panel surface, the waiting (inactive) panel surface for either voice, and hairline divisions.
- Pale stone #eae9dd: the hover surface of a waiting panel, the lightest warm tone on the page.
- Pale yellow #faf5c8: a rare accent for emphasis marks and small highlights inside illustrated heading panels; never a text colour on light grounds.
- White #ffffff: Elias's panel surface, Mara's text on warm grey where contrast allows, the active reading surface, and text on the deep grounds.

No other colours appear: no red, no link blue, no success green. Depth comes from the slate grounds, the fine repeating mesh texture (drawn with the palette values only, at low contrast), and the contrast between white and warm-grey panels. The footer uses the same seven values — deep ink ground, stone text, white links — rather than introducing its own greys.

Typography by character, three voices. Elias speaks in a typewriter-like slab serif: even, mechanical letterforms, 16 px with 24 px line height on desktop. Mara speaks in a light condensed grotesque: narrow, quiet, journalistic, also 16 px / 24 px. Display type — chapter numbers, chapter headings, menu items, drop caps, pull-quotes, and credit titles — is a bold oblique geometric sans, always slightly slanted, uppercase for headings and menu labels with about 0.5 px letter spacing. Drop caps open each narrator panel at about 70 px with a 60 px line height, floated left. Pull-quotes run about 32 px / 38 px on desktop, stepping down at narrower widths. Menu chapter numbers sit at roughly calc(14px + 1.2vh) in stone at 40 percent opacity; menu headings at roughly calc(12px + 0.9vh). Credit titles are uppercase at roughly calc(12px + 0.8vw); credit items are 12 px. Body text never justifies into rivers; it reads as a calm left-aligned column.

Layout character: a central reading column flanked by generous margins where the fixed menu (about 190 px wide on the left), the progress rail (a 50 px column at the right, its guide a 12 px rounded bar), and the decorative side frames live. Narrator panels carry 20 px padding on desktop, 10 px on small screens, and a decorative corner rule — a "cornice" — at one corner, ink-navy for Elias, white for Mara. Pull-quote blocks break out of the column toward the narrator's own edge on wide screens (Elias's quotes pull left and right-align; Mara's pull right and left-align) and centre inside the column on narrow screens.

## Fixed chrome — side frames, menu, timeline, share links, task markers

Five fixed elements frame the reading column for the whole page. Decorative side-frame placeholder strips run down the far left and far right edges, full height, behind everything else; they are pure atmosphere — tall, narrow, muted abstract artwork in slate and stone — and never overlap text. The chapter menu is fixed at the left, about 190 px wide and full viewport height, with top padding around 3vh; it starts hidden off-canvas and is revealed once the reader leaves the intro (its reveal timing is not recorded — see §8A). The progress timeline is fixed at the right, about 15 px from the edge: a 90vh-tall rail whose stone guide bar carries small tick marks, one per story segment, and a dragger that tracks reading position; clicking or dragging on the rail jumps the page to the corresponding position. Small share links sit fixed at the top right, and the publisher mark sits fixed near the bottom left on desktop, moving to the top left on small screens. Finally, two narrator task markers — a small portrait placeholder (about 150 × 194 px artwork, shown smaller) with a directional arrow — wait at opposite edges, Elias's on one side and Mara's on the other, each in three tonal variants (deep, light, and blue-slate) that swap as reading state changes; on mobile they become 75 px-wide markers with arrows. All fixed chrome sits above the story panels but below nothing else; there are no modals.

## Chapter menu

The menu is a vertical stack that fills the viewport height, distributing its items evenly. At its top is a deep ink-navy header block (about 16vw wide, 8.5vw tall on desktop) carrying the story's small logo placeholder over the mesh texture. Below it, one item per chapter: a large stone chapter number at 40 percent opacity, an uppercase bold-oblique chapter heading in stone, and beneath it two small uppercase sub-menu buttons — one per narrator — labelled with the narrator's name, so the reader can jump to either voice's first panel in that chapter. A credits item closes the stack. Headings and sub-menu buttons rest at full opacity in stone; hovering one drops it to 60 percent opacity instantly, and it recovers over 500 ms ease-out when the pointer leaves (timing in §8A). The chapter currently being read is marked active in the menu; the exact active styling beyond opacity is not recorded, so keep it to full opacity and a pale-yellow tick. On small screens the desktop menu is replaced by a mobile menu: a menu icon at the top opens a full-height slide-over panel with the same chapter items (number and heading on one line, narrator sub-buttons beneath), a hero placeholder at its top, gradient fades at its scroll edges, and a close icon. Menu jumps scroll the page to the chapter; the scroll behaviour timing is not recorded, so use the platform default and never trap the reader.

## Intro chapter

The page opens on a full-screen intro over the slate ground with the fine mesh texture. Centred in it: the title "The Quiet Room" in large bold-oblique display type, then the standfirst in a calmer measure: "He says he slept through the first attack and woke to the second. Freed after eight years, Elias Vane is a free man — but the deaths of his two flatmates remain unexplained." Then, set apart and larger, the question the whole story circles: "Who was in the flat that afternoon?" A scroll hint — a small animated placeholder cue near the lower centre, about 18vw wide on desktop — invites the reader downward, and drag hints at the left and right edges (small canvas-style placeholder cues, about 750 × 750 artwork shown small) teach the panel gesture before the first chapter begins. A loading spinner placeholder may show while the page prepares and then disappears; its timing is not recorded. The intro contains no buttons, no form, and no navigation beyond the fixed chrome; scrolling is the only way in, and that is intentional.

## The two-voice panel system

Every chapter after its heading is a sequence of narrator panels in strict story order, alternating voices. Each panel is an article with 20 px padding, a drop cap on its first paragraph, a decorative corner cornice, an attribution line ("By Elias Vane" or "By Mara Quinn"), body paragraphs in that voice's typeface, and optionally one pull-quote block whose lines fade in sequence when it enters view (timing in §8A). Elias's panels are white with ink-navy typewriter text; Mara's panels are warm grey with white condensed text, her corner rule in white. The panel being read sits centred and fully opaque. The next panel of the other voice waits offset toward its own edge — translated about 375 px outward — at reduced presence on the warm-grey waiting surface, with a resize-style cursor signalling it can be pulled in. Hovering a waiting panel lightens its surface from warm grey to pale stone over 200 ms ease-out. Dragging or clicking it slides it to the centre over 1500 ms with a long decelerating curve while its opacity rises over 1000 ms ease-out, and the previously centred panel retreats to its edge. Scrolling alone also advances the story: as each panel reaches the reading position it becomes the centred voice automatically. Panel text is not selectable during drag, but must remain selectable and readable at rest and fully reachable by keyboard focus in story order. Illustrated image panels and short video-placeholder panels with a title line may interrupt the text sequence inside a chapter, full column width, labelled as placeholders.

## Chapter One — The Afternoon

An illustrated heading panel opens the chapter: layered abstract shards and cloud-like shapes in slate, stone, white, and a touch of pale yellow, with the chapter number and the heading "Chapter One" — no literal scene, no figures, no weapons. Then four panels alternate. Elias, first: a quiet first-person account of an ordinary early afternoon — waking late after night work, a television murmuring in the next room, sounds he could not place, a door he was afraid to open, and the decision he has regretted ever since; he describes calling for help and waiting outside, in plain language with no graphic detail, ending on the pull-quote "I locked the door. I have lived inside that minute ever since." Mara answers with the record: responders arriving to a quiet street, a distressed young man outside the flat, and the first official timeline of the day, noting where the record is firm and where it already disagrees with itself. Elias returns for the hours that followed — questions, a long interview, the story he told then and has never changed. Mara closes the chapter by walking the flatmates' ordinary morning backwards: lectures, messages, a missed routine, and the ten unaccounted minutes the whole case would later turn on, ending "Ten minutes later, everything had changed."

## Chapter Two — The Suspicion

The heading panel repeats the abstract shard language in a different arrangement. Mara opens: with no other suspect, attention settled on the flatmate who was home — his fingerprints where he said he had touched things in fear, a purchase days earlier that looked damning in hindsight, a reputation among friends that read badly in a courtroom. Elias responds to the portrait being built of him: the nickname, the night-shift hours, the diary, the small lies about trivial things that made the big truth harder to believe, pull-quote "I lied about small things. It cost me the right to be believed about the large one." Mara reconstructs the search for a motive — money, resentment, a shared business idea — and how each theory thinned under scrutiny. Elias closes with arrest, charge, and the strange calm of finally knowing what he was accused of.

## Chapter Three — The Trial

The heading panel again, shards and cloud shapes, chapter number three. Elias opens on the courtroom: the story told about him in the third person, the afternoon rebuilt minute by minute by people who were not there. Mara lays out the forensic arguments on both sides in plain terms — timing, traces, what the physical evidence could and could not say — with a pull-quote "The evidence was asked to speak. Mostly, it declined." The voices alternate more quickly here: short panels, claim and answer, the defence's unanswered questions set against the prosecution's clean narrative. Elias describes the verdict and the sentence in a few restrained paragraphs. Mara ends the chapter on the years that followed — appeals refused, a file that would not close, and the small group of people who kept reading it.

## Chapter Four — The Opening

The final heading panel, the shard motif resolving toward white and pale yellow. Elias opens on the appeal hearing: new readings of old evidence, judges asking the questions the first court had not. Mara explains, carefully and without triumph, why the convictions could not stand — doubt where certainty had been claimed — and what an acquittal does and does not settle. Elias describes release and the flight home in quiet detail, pull-quote "Freedom arrived without an explanation attached." Mara closes the story proper: two families still without an answer, a case file still open, and the question from the intro returned, unanswered, as the final line of the chapter: "Who was in the flat that afternoon?" No new suspect is named, no theory is endorsed, and the page offers no verdict of its own.

## Credits chapter

After Chapter Four, a centred credits chapter in ink navy on the light ground. It opens with the heading "Credits" and three short editorial notes in this sense: Northlight Review thanks Elias Vane for his assistance; he did not review or approve the story before publication and does not endorse it; the publisher retained full editorial control. A line notes that Elias's panels are adapted from his fictional memoir, "Ninety-Nine Months". A pull-quote from Elias sits above the credit list. The credits themselves are a two-column list — role right-aligned, name left-aligned — under uppercase bold-oblique credit titles, covering writing, editing, design, development, illustration, and production, all with invented names. On small screens the list collapses to one centred column at 10 px. Generous bottom margin (about 140 px) ends the chapter.

## Publisher footer

A slim footer bar closes the page: deep ink ground, stone text at 12 px with 24 px line height, padding about 13 px by 24 px, items wrapping with 16 px gaps. It carries the publisher name "Northlight Review", and three inert links — "Terms & Conditions", "Privacy", "Complaints" — in white, underlined on hover, all pointing to .example addresses. The footer may stick to the bottom of the viewport once reached; it contains no form, no social feed, and no further navigation.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. Rendered captures at desktop 1440 × 900 and mobile 390 × 844 loaded the full page (about 46919 px tall on desktop, 41920 px on mobile) and recorded 216 started animations on desktop and 104 on mobile, with no consent or checkpoint artifacts among them. The families agree with the measured stylesheet: waiting panels slide in over 1500 ms while fading over 1000 ms; pull-quote lines fade over 250 ms with staggered delays; menu items recover opacity over 500 ms; panel corner cornices grow over 4000 ms on desktop. A few rendered background-colour events showed shortened or lengthened fractional durations where a hover reversed mid-transition; those are interruptions of the 200 ms hover transition, not separate timings, and are not specified. Rows below state only what the rendered events and stylesheet support; anything unmapped rests settled.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Waiting panel slides to centre | Drag, click, or scroll arrival | Inactive narrator panel, from about 375 px offset to centred | 1500 ms | 0 ms | cubic-bezier(0, 0.5, 0.2, 1) | Rendered capture in both viewports; stylesheet transform transition |
| 2 | Waiting panel fades in | Same as row 1 | Inactive narrator panel opacity, 0 to 1 | 1000 ms | 0 ms | ease-out | Rendered capture in both viewports; stylesheet opacity transition |
| 3 | Waiting panel hover lightens | Hover | Waiting panel background, warm grey to pale stone | 200 ms | 0 ms | ease-out | Rendered capture in both viewports; stylesheet background-colour transition on hover |
| 4 | Pull-quote lines fade in sequence | Quote entering view on scroll | Quote block and its lines, one after another | 250 ms per line | 150 ms, 300 ms, 450 ms, 600 ms by line position | ease-out | Rendered capture in both viewports; stylesheet opacity transitions with stepped delays |
| 5 | Menu item opacity recovers | Pointer leaving a chapter heading or narrator sub-button | Menu heading and sub-menu button, 0.6 to 1 opacity | 500 ms | 0 ms | ease-out | Rendered capture on desktop; stylesheet opacity transition |
| 6 | Menu item hover dims | Hover | Menu heading and sub-menu button, 1 to 0.6 opacity | 0 ms (instant) | 0 ms | ease-out | Stylesheet hover transition of 0 ms |
| 7 | Panel corner cornice grows | Panel becoming active | Decorative corner rule, width, height, and max-height together | 4000 ms | 0 ms | ease | Rendered capture on desktop; stylesheet width/height/max-height transition |
| 8 | Chapter menu reveal | Leaving the intro | Fixed left menu sliding in | not recorded | not recorded | not recorded | Menu rests off-canvas then appears; no timing measured |
| 9 | Progress rail dragger tracking and jump | Scroll, rail click, or rail drag | Timeline dragger position | not recorded | not recorded | not recorded | Position follows scroll; no transition measured |
| 10 | Task marker variant swap | Reading state change | Narrator portrait marker tonal variants and arrows | not recorded | not recorded | not recorded | Variants swap; no timing measured |
| 11 | Chapter heading illustration | Chapter entering view | Abstract shard heading panel | not recorded | not recorded | not recorded | Illustrated panel rests as a still placeholder |
| 12 | Scroll and drag hints | Intro and first panel approach | Hint cues at centre and edges | not recorded | not recorded | not recorded | Hint artwork is a still placeholder |
| 13 | Loading spinner | Page load | Centred spinner placeholder | not recorded | not recorded | not recorded | Appears then disappears; no timing measured |
| 14 | Mobile menu slide-over | Menu icon and close icon | Full-height mobile menu panel | not recorded | not recorded | not recorded | Opens and closes; no timing measured |

No other motion exists in this specification. There is no parallax, no marquee, no auto-playing media, no page-transition effect, and no scroll-jacking: ordinary scrolling always works and always advances the story. Anything not listed above rests in its final state, and under reduced-motion preferences every transition above must settle at once — panels centred, quotes whole, cornices full-size, menu items at rest opacity.

## Responsive

Responsive behaviour is verified at the two captured ends — desktop 1440 × 900 (about 46919 px tall) and mobile 390 × 844 (about 41920 px tall) — with measured stylesheet steps at about 1049 px, 767 px, 740 px landscape, 700 px, 521 px, 500 px, and 430 px, plus height-based steps; intermediate widths were not screenshot-inspected, so only the ends and the measured steps are specified.

At wide widths: the fixed menu (about 190 px), progress rail (50 px column at the right), side frames, share links, publisher mark, and task markers all frame a central reading column; narrator panels offset about 375 px toward their edge while waiting; pull-quotes break out toward the narrator's edge; drop caps sit at 70 px; body text is 16 px / 24 px.

At about 1049 px and below: the desktop chapter menu items give way to the mobile pattern — a menu icon opens the full-height slide-over with chapter numbers and headings on one line and narrator sub-buttons beneath; panel padding tightens; pull-quotes centre inside the column at about 22 px; task markers become 75 px-wide edge markers with arrows; the publisher mark moves to the top left. At about 500 px and below: panels run near full width at 10 px padding, pull-quotes step down further (about 14 px at the smallest step), credits collapse to one centred 10 px column, and the hint cue widens to about half the viewport. Landscape phones get their own tightened steps. The two voices keep their surfaces, typefaces, attribution, and alternating order at every width; on touch devices the drag becomes a swipe or a tap on the waiting panel, and plain scrolling always suffices. The build may choose its own breakpoint values as long as no width breaks, overlaps, or clips content, and no intermediate behaviour is claimed as verified.

## What does not exist

- No real person, case, place, institution, or publication anywhere; every name and event is the fictional one given in this prompt, and every address ends in .example.
- No graphic detail, sensational imagery, crime-scene photography, or depiction of weapons; illustration is abstract shards and cloud shapes, and all media are labelled placeholders.
- No verdict of the page's own: no named alternative suspect, no endorsed theory, no reader poll, no comments.
- No article index, related-stories rail, newsletter form, paywall, account area, or commerce of any kind.
- No consent or cookie banner of any kind, and no popup, toast, chat widget, or award badge.
- No auto-playing audio or video; video panels are still placeholders with a title line.
- No parallax, marquee, scroll-jacking, or scroll-triggered motion beyond §8A; scrolling always works and no content is gated behind drag, hover, or click.
- No external fonts, images, scripts, or stylesheets; textures are drawn from the seven palette values only.

## Build

Build one self-contained page with embedded styles and minimal script only for the panel centring (drag, click, and scroll arrival), the menu reveal and mobile slide-over, the progress-rail tracking and jump, the task-marker state, and the pull-quote line sequencing. With scripting disabled, the intro, all four chapters with both voices in story order, the credits, and the footer must still read correctly top to bottom, with panels centred and quotes whole. Load no external fonts, images, scripts, or stylesheets. Use generic type stacks evoking a typewriter slab serif, a light condensed grotesque, and a bold oblique geometric sans. Use only the seven measured hex values; never write any other colour as hex. Render every photograph, portrait, illustration, hint cue, and video as a labelled placeholder panel. Keep all copy, names, chapter order, narrator alternation, and addresses exactly as written in this prompt. Honour reduced-motion preferences by settling everything immediately, and keep every panel reachable by keyboard in story order.

## Verify

Check the finished page against this list before calling it done:

- The page opens on the slate intro with "The Quiet Room", the standfirst, and the question "Who was in the flat that afternoon?", with scroll and drag hints and no buttons or form.
- Fixed chrome frames the whole read: side-frame placeholders, left chapter menu, right progress rail with ticks and dragger, share links, publisher mark, and both narrator task markers.
- The menu lists four chapters with stone numbers, uppercase headings, and one sub-button per narrator, plus credits; hover dims instantly and recovers over 500 ms; on small screens the slide-over menu replaces it.
- Each chapter opens with an abstract shard heading panel, then alternates Elias (white, typewriter slab) and Mara (warm grey, light condensed) panels, each attributed, each with a drop cap and corner cornice.
- The waiting panel sits offset about 375 px toward its edge, lightens on hover over 200 ms, and slides to centre over 1500 ms while fading over 1000 ms on drag, click, or scroll arrival; plain scrolling and keyboard reach every panel.
- Pull-quote lines fade in sequence at 250 ms with 150/300/450/600 ms delays; cornices grow over 4000 ms on desktop; nothing else moves.
- Chapter order and content match the specification: the afternoon, the suspicion, the trial, the opening, ending on the unanswered question with no theory endorsed.
- Credits carry the three editorial notes, the memoir line, the pull-quote, and the two-column role/name list; the footer carries the publisher name and Terms & Conditions, Privacy, and Complaints as .example links.
- At wide and narrow widths the layout behaves as described with no horizontal scrolling, overlap, or clipped text, and both voices keep their identity at every width.
- No banner, popup, chat widget, embedded media, graphic detail, real name, or external request exists anywhere on the page, and every address ends in .example.
