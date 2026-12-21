---
title: Hollow Briar Chronicle
sourceUrl: https://taintedstory.com/
siteType: Art & Culture
author: tole
tags: graphic-novel, dark-fantasy, character-sections, storybook, long-scroll
---

# Hollow Briar Chronicle

## Role

You are a front-end developer building a one-page landing site for Hollow Briar Chronicle, a fictional graphic-novel series whose first book is The Ashen Boy, written and illustrated by the fictional author Maren Ellis Vale. The page is a very long, slow, storybook scroll: a dark forest hero carrying one enormous gold gothic-style word, a spaced small-capitals subtitle and author line, a round yellow award badge, and a torn cream-paper edge; an introductory passage on cream paper; a short story summary; seven character sections, each with a large small-capitals name, a handwritten-style tagline, several paragraphs of prose, and illustrated panels; a contact section with a single email address; and a closing section inviting the reader into the full story. Every person, character, place, group, animal, address, and line of copy in this prompt is invented for this build. Add nothing beyond this specification: no navigation menu, no header bar, no footer link columns, no shop, no price, no newsletter form, no search box, no social icons, no video, no audio, and no banner of any kind.

## Goal

One self-contained page that feels like opening an old illustrated book found in a wood: near-black tree silhouettes and deep forest green against a dark warm-brown ground, gold lettering for the title and character names, cream paper panels for the opening passages, near-black serif prose on the cream, cream prose on the dark sections, a restrained red accent reserved for two short warning lines, and a single round yellow badge. Typography carries the mood as much as colour: a decorative blackletter-style display face for the one-word hero title, a small-caps serif for the subtitle, the author line, and the character names, a handwritten script character for the intro heading, the taglines, and the closing note, and a plain readable serif for all body prose. The page is deliberately still. Rendered capture at desktop and mobile sizes found exactly one moving behaviour — a link colour transition on hover — and no entrance animations, no parallax drift, no looping motion, and no scroll-triggered reveals. That stillness is part of the design and must be preserved: everything else rests in its final readable state from the moment it appears. All illustration is represented by labelled placeholder panels; nothing external is loaded.

## Rules

- Use only the fictional title, book, author, characters, places, groups, animal, address, and copy written in this prompt. Never substitute a real book, author, illustrator, publisher, or award.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including gradients, shadows, borders, placeholder fills, hover states, or inline styles. Any tone outside that list — muted purple shadow areas in the artwork, for example — is described in words only and mixed from the measured colours at partial opacity, or omitted.
- Motion must follow the motion table exactly. The single recorded behaviour is the story-link colour transition of 400 ms with its recorded easing. Where a duration is marked not recorded, keep the element still or change state plainly with no invented timing. In particular, do not invent parallax for the arrow, wood, or contact artwork, do not fade or slide sections in on scroll, and do not animate the badge, the torn edge, or the character names.
- Respect reduced-motion preferences: when reduced motion is requested, remove the link colour transition so the hover change is instant, and keep all content exactly as readable as in the default state.
- All links point to in-page anchors or to addresses ending in .example. The contact address is read@hollowbriar.example. The full-story link and the award badge link point to .example addresses; the full story itself is never embedded, gated, or reproduced.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: illustration, boy beneath black trees". Panels are rectangular with square corners; only the award badge is a circle.
- No banner, popup, newsletter prompt, chat widget, age gate, or password prompt appears anywhere on the page. In particular, build no consent or cookie banner of any kind, in any language, and no small floating consent icon either.
- There is no form anywhere on the page: no contact form, no signup field, no button element. The only interactive elements are three links — the badge, the email address, and the full-story link.
- Keep the reading order exactly as specified: hero, intro, summary, the seven character sections in their given order, contact, closing. Do not reorder, merge, or drop a character section, and keep each section's panel count as specified.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Dark warm brown #2a2520: the page ground behind and between the dark sections, and the deepest tone of the forest artwork.
- Near-black #191715: body text on cream paper, the darkest tree silhouettes, and the ink of the intro and summary passages.
- Gold #d7a74a: the hero title, the character names, the closing heading, and other display lettering on dark ground.
- Cream #f4ecd8: the paper panels of the intro and summary, the torn paper edge, and body prose on dark sections; the subtitle sits in this cream at roughly nine-tenths opacity.
- Warning red #a81f04: exactly two short accent lines in the intro, and nothing else on the page.
- Badge yellow #f0bd00: the round award badge and its lettering ground.
- Forest green #384732: the mid-tone of the woodland artwork panels, hedges, and foliage areas.

Muted purple-grey shadow tones may appear inside placeholder artwork descriptions, but they carry no hex value in this list: describe them in words and mix them from near-black and forest green at partial opacity, never introducing a further hex value. Shadows, where used at all, are soft and warm, mixed from near-black at low opacity. Corners are square throughout; no rounded corners are recorded anywhere except the circular badge itself. There are no hairline rules, no card borders, and no button shapes, because the page has no cards or buttons.

Type is specified by character only, using generic stacks. The hero title uses a decorative gothic blackletter-style display face, very large — roughly 80 px at the narrowest recorded size rising to about 180 px at the widest — set as a single word with tight leading. The subtitle, the author line, and the character names use a small-caps serif character: the subtitle ranges roughly 24–42 px with wide letter-spacing, the author line roughly 14–32 px with letter-spacing near 0.36 em and rendered entirely in lowercase, and the character names roughly 67–120 px in gold. The intro heading, every character tagline, and the closing manuscript note use a handwritten script character, slightly irregular as if penned: the intro heading roughly 22–32 px, taglines roughly 18–30 px, and the manuscript note roughly 20–35 px. Body prose uses a plain serif at roughly 18–20 px with generous line-height and a comfortable measure, never stretched edge to edge. The two red accent lines sit at roughly 18–23 px. The closing heading is large small-caps serif, roughly 55–100 px across two lines with tight leading. The full-story link ranges roughly 14–27 px, the contact paragraph roughly 14–18 px, and the email address roughly 18–24 px. No proprietary typeface is named or loaded; choose generic stacks that match these characters.

## §2 Hero

The page opens on a full-width dark forest scene: two layered artwork panels, a nearer band of black tree silhouettes over a deeper forest background, both labelled placeholders — "Placeholder: illustration, black tree silhouettes" and "Placeholder: illustration, deep forest background". Centred over the trees sits the single-word title "Hollowbriar" in the gold gothic display face at its largest recorded size, dominating the first screen. Beneath it, the subtitle "The Ashen Boy" appears in spaced cream small capitals, and beneath that the author line "maren ellis vale" in smaller lowercase spaced small capitals. A round yellow award badge overlaps the scene as a circular placeholder panel labelled "Placeholder: award badge" with the generic words "Design Award" set inside it; it is a link to an .example address and carries no real award name, year, or category. The bottom of the hero is finished with a torn cream-paper edge — an irregular jagged zigzag cut, as if the dark page had been ripped to reveal the cream sheet beneath — which leads directly into the intro. There is no navigation, no logo lockup beyond the title itself, no scroll cue arrow, and no call-to-action button in the hero. The hero is completely still: no drifting mist, no swaying trees, no title reveal, and no badge spin or pulse is recorded, so none is built.

## §3 Intro — A Marked Child

Immediately below the torn edge, the cream paper panel carries the intro. Its heading, "A Marked Child", is set in the handwritten script character in near-black. The prose opens with the line "He was marked before he was born, and nobody has told him why." and continues for several short paragraphs of invented storybook prose: a village that keeps its shutters closed after dusk, a midwife who would not speak of the birth, a grey thumbprint-like mark between the boy's shoulder blades that no washing removes, and neighbours who cross the lane rather than pass him. Two short lines within the passage are picked out in the warning red — invented lines in the spirit of "The wood remembers." and "Do not follow the pale lights." — and these are the only red elements on the entire page. The text column is centred with wide cream margins on both sides, giving the passage the feel of a page from a printed book rather than a web article. No illustration panel interrupts the intro, no drop cap is recorded, and no pull-quote styling is used beyond the two red lines. The passage simply ends and the paper continues into the summary.

## §4 Story summary

The cream paper continues into a short summary block. It opens with the standalone line "This is not a story about heroes." set as its own paragraph, followed by one or two invented sentences explaining what the book is instead: a slow, strange tale of a marked boy, the creatures who watch over him, and a wood that gives nothing away for free. The summary is brief — a breath between the intro and the character sections — and carries no heading, no panel, no list of contents, and no purchase or pre-order information. Below the summary the cream paper ends and the page returns to the dark warm-brown ground for the remainder of the scroll. The transition is a plain edge; only the hero carries the torn-paper treatment.

## §5 Character section — Ash

The first character section introduces the protagonist on dark ground. His name, "Ash", appears in large gold small capitals, followed by a handwritten tagline in cream script — an invented line such as "the boy the wood keeps calling back". Three illustration placeholder panels accompany the section, labelled for a stand of dark woods, a green shoot pushing through leaf litter, and an arrow resting against a tree trunk. Several paragraphs of invented prose follow: Ash is a quiet boy from the fictional village of Hollowmere who hears his name in the trees on still evenings, who is kind to creatures others fear, and whose grey mark aches whenever the pale lights appear between the trunks. The prose is cream serif on the dark ground, in a centred column, with the panels arranged around and between the paragraphs as a printed picture book might place them. No statistics, no power list, and no quotation block appear; the section is name, tagline, panels, and prose only.

## §6 Character section — The Widow

The second section presents "The Widow" in the same large gold small capitals, with a script tagline in the spirit of "she knows what the mark means". Three placeholder panels accompany her: fallen leaves, a second drift of leaves, and a cat — the fictional cat Biscuit, who follows her and is described in the prose as the only creature in Hollowmere who is never afraid of Ash. The invented paragraphs describe an old woman at the edge of the wood who gathers herbs, mends what others throw away, and answers questions with questions; the village calls her a witch when it thinks she cannot hear, and brings her soup when it needs her. Her section keeps the same rhythm as the first — name, tagline, three panels, prose — so the reader settles into the pattern of the long scroll. Nothing in the section moves or reveals on scroll.

## §7 Character section — Bram

The third section introduces "Bram", with a script tagline such as "he maps paths that move". Two placeholder panels accompany him, labelled for the village of Hollowmere at dusk and for the forest edge beyond it. The invented prose presents Bram as a young pathfinder of the fictional Galeborn, a loose company of wind-readers and road-keepers, who charts the wood's shifting tracks in a notebook nobody else can read and who is the first to treat Ash as a person rather than an omen. The section is slightly shorter than the first two, matching its two panels. Name in gold small capitals, tagline in cream script, cream serif prose, dark ground — the pattern holds exactly.

## §8 Character section — Fenwick and Marigold

The fourth section is a paired portrait: the names "Fenwick", "&", and "Marigold" are set as three large gold small-capital lines, and each of the pair receives their own handwritten tagline — invented lines in the spirit of "he can mend anything except a silence" and "she sings the lane lamps lit". Two placeholder panels accompany them, labelled for a village play performed on a makeshift stage and for the inside of a warm inn. The invented prose describes a married pair who run the Hollowmere inn, keep a table always set for travellers who may never arrive, and are the closest thing Ash has to a family. Both taglines appear before the prose, one under each name grouping, preserving the paired structure. No other section uses two taglines except the final character section, which mirrors this one.

## §9 Character section — Nettie and Nessa

The fifth section is the second paired portrait and the most densely illustrated on the page. The names "Nettie", "&", and "Nessa" appear in large gold small capitals with a single shared script tagline, an invented line such as "small hands, long memories". Ten small placeholder panels accompany the section: nine labelled for acorns, caps, and gathered woodland stores, and one larger panel labelled for a dense shrubbery — the home of the fictional Hedgerow Gnomes, over whom the pair keep watch, with the fictional Acorn Collective of squirrels forever negotiating for winter stores. The invented prose is playful in tone: the two gnome-keepers settle disputes between the hedgerow households, count every acorn twice, and hide small useful things in Ash's pockets when he is not looking. The ten panels form a loose scattered cluster rather than a strict grid, like specimens laid out on a page. The section keeps the dark ground, gold names, cream script, and cream prose of the pattern.

## §10 Character section — Flint

The sixth section introduces "Flint", with a script tagline such as "the wood is his workshop". Three placeholder panels accompany him, labelled for a wooden foot or carved boot, a stack of cut timber, and a brass compass. The invented prose presents a solitary woodcarver who lost a foot to a falling branch years ago, carved himself a wooden replacement that he re-carves every spring, and navigates by a compass that points not north but toward whatever he has lost. He is gruff, funny, and the only adult who speaks to Ash about the mark directly. The section returns to the three-panel rhythm of the opening character sections, with the same gold name, cream script tagline, and cream serif prose on dark ground.

## §11 Character section — Sorrel

The seventh and final character section introduces "Sorrel", who, like the innkeeping pair, receives two handwritten taglines — invented lines in the spirit of "she whistles, and the wood answers" and "keeper of the oldest tree". Two placeholder panels accompany her, labelled for a carved wooden whistle and for a great old tree. The invented prose describes a girl a little older than Ash who tends the oldest tree in the wood, speaks to it in whistled phrases, and is the first to warn him that the pale lights have begun appearing closer to the village. Her section closes the character sequence; after her prose, the page moves to contact without any summary grid, cast list, or recap of the seven sections.

## §12 Contact

The contact section sits on dark ground with a single wide placeholder panel labelled for a quiet contact scene — a cottage window, a desk, a letter half-written. A short invented paragraph in cream serif invites readers, booksellers, and curious strangers to write, in the spirit of: questions about the book, the wood, or the boy are welcome, and every letter is read even if replies are slow. The email address read@hollowbriar.example appears on its own line at roughly 18–24 px as a mail link to that .example address, and a short invented closing line follows, in the spirit of "Write kindly; the wood is listening." There is no contact form, no name or message field, no button, no postal address, no telephone number, and no social profile link. The email address is the only contact route on the page.

## §13 Closing — And So the Hollow Opens

The final section returns to the dark forest mood of the hero. Its heading, "And So the Hollow Opens", is set in large gold small capitals across two lines. Beneath it, a handwritten manuscript note in cream script — an invented line in the spirit of "the first book is written; ask, and the gate may open" — explains that the full story is shared by request rather than posted openly. Two decorative placeholder panels accompany the section, labelled for forest artwork details. The page ends with a single link, "Read the full story", pointing to an .example address. This link is the one element on the page with recorded motion: its colour transitions on hover over 400 ms. No password field, gate form, or embedded reader appears; the link simply leads away to the .example address. There is no footer, no copyright line, no back-to-top control, and no further content after the link — the long scroll simply ends in the dark.

## §8A Motion Table

Rendered capture at 1440 by 900 and at 390 by 844, together with measured stylesheet values, recorded exactly one moving behaviour. Everything else on the page is still.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Link colour change | Hover over the "Read the full story" link | Full-story link | 400 ms | 0 ms | cubic-bezier(0.44, 0, 0.56, 1) | Rendered capture recorded this colour transition starting on hover at both desktop and mobile sizes, matching the single measured stylesheet transition value; no other animation events were recorded at either size. |

All other motion is not recorded and must not be built:

- Hero title, subtitle, author line, and badge entrance: not recorded — present and still from load.
- Torn paper edge movement: not recorded — a static jagged edge.
- Section or paragraph reveal on scroll: not recorded — content is simply present as the reader scrolls; the page is very long (roughly 21,118 px tall at the desktop capture size and roughly 18,280 px at the mobile capture size) and scrolls plainly.
- Parallax drift on the arrow, timber, or contact artwork: not recorded — artwork panels are static, whatever their subject.
- Hover effects on the badge, the email address, character names, or panels: not recorded — only the full-story link changes colour on hover.
- Looping, ambient, or idle animation of any kind: not recorded — nothing pulses, sways, floats, or shimmers.
- Page-load loader or intro sequence: not recorded — the hero is simply there.

## Responsive

The page was captured rendered at exactly two sizes — desktop 1440 by 900 and mobile 390 by 844 — and this specification claims those two sizes only. At the desktop size the page is roughly 21,118 px tall; at the mobile size roughly 18,280 px tall; in both cases it is one continuous vertical scroll with no horizontal scrolling, no sidebar, and no navigation to collapse. Measured stylesheet breakpoints sit at 768 px, 1024 px, and 1440 px, and type scales across them: the hero title from roughly 80 px at narrow widths to about 180 px at the widest, character names from roughly 67 px to about 120 px, and body prose holding near 18–20 px throughout. At the mobile size the same order is preserved — hero, intro, summary, seven character sections, contact, closing — with the centred text column narrowing to the screen, panels stacking in reading order, the ten small panels of the gnome-keepers' section wrapping into fewer columns, and the badge remaining a circle overlapping the hero scene. The single recorded motion, the 400 ms link colour transition, was observed at both captured sizes. No claim is made about any other viewport, orientation, or device.

## What does not exist

- No navigation menu, header bar, logo lockup, breadcrumb, or footer of any kind.
- No shop, price, edition list, pre-order button, or purchase link.
- No form, input field, button element, search box, newsletter signup, or comment area.
- No video, audio, embedded reader, flip-book, password gate, or age gate.
- No cookie or consent banner, popup, chat widget, or floating icon of any kind, in any language.
- No social media icons or profile links; the email address is the only contact route.
- No cast grid, character index, chapter list, or contents page; the seven sections are encountered only by scrolling.
- No testimonials, reviews, press quotes, ratings, or sales figures; the round badge carries only the generic words "Design Award".
- No entrance animation, scroll reveal, parallax, hover effect beyond the one link colour change, loader, or ambient motion.
- No second page: the badge, email, and full-story links are the only links, and all lead to .example addresses.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no scripts loaded from elsewhere, and no network calls of any kind. Use generic font stacks chosen by character — a decorative gothic blackletter-style display stack for the hero title, a small-caps serif stack for the subtitle, author line, character names, and closing heading, a handwritten script stack for the intro heading, taglines, and manuscript note, and a plain serif stack for body prose. Every illustration is a labelled placeholder panel using only the seven measured colours at full or partial opacity, rectangular with square corners, except the circular badge. Keep the exact section order and panel counts: hero with two forest panels, badge, and torn edge; cream intro; cream summary; Ash with three panels; The Widow with three; Bram with two; Fenwick and Marigold with two and two taglines; Nettie and Nessa with ten small panels; Flint with three; Sorrel with two and two taglines; contact with one panel and the email link; closing with two panels and the full-story link. Implement the single recorded motion exactly — the full-story link colour transition of 400 ms, no delay, cubic-bezier(0.44, 0, 0.56, 1) — and nothing else that moves. Under reduced-motion preferences, remove that transition so the hover change is instant. All copy is the invented copy described here, all links lead to .example addresses or in-page anchors, and the page reads coherently with placeholders unfilled and scripting disabled.

## Verify

- Check that the only hex values anywhere in the build are the seven listed in the palette section.
- Check the section order and counts: hero, intro, summary, seven character sections in order with panel counts three, three, two, two, ten, three, two, then contact with one panel, then closing with two panels.
- Check that the only motion on the page is the full-story link colour transition of 400 ms with cubic-bezier(0.44, 0, 0.56, 1) and no delay, and that it becomes instant under reduced-motion preferences.
- Check that nothing animates on load, on scroll, or on hover anywhere else — no reveals, no parallax, no badge motion, no ambient loops.
- Check that every name, place, group, animal, and line of copy is the fictional one written in this prompt, that the badge reads only "Design Award", that links end in .example, and that the only email address is read@hollowbriar.example.
- Check that no navigation, footer, form, button, shop, price, video, audio, gate, banner, or social link exists in the build.
- Check the layout at 1440 by 900 and at 390 by 844, including the very long single-column scroll at both sizes, and make no claim about any other size.
- Check that all placeholder panels carry descriptive labels and the page reads coherently with placeholders unfilled.
