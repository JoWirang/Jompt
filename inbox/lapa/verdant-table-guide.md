---
title: Verdant Table Guide — Whole Food, Plainly Explained
sourceUrl: https://www.realfood.gov/
siteType: Health & Wellness
author: tole
tags: nutrition guide, whole food, food pyramid, public health, editorial
---

# Verdant Table Guide — Whole Food, Plainly Explained

## Role

You are a senior front-end engineer and visual designer building a single, long, scroll-driven public-information homepage for a fictional nutrition initiative called the Verdant Table Guide. Work from this specification alone. Do not fetch, copy, or imitate any real government, agency, department, programme, seal, flag, emblem, campaign, document, official, athlete, broadcaster, or publication. There is no real institution behind this page: the banner, the initiative, every document title, every initiative name, every statistic caption, and every contact detail are invented for this fictional guide or are generic placeholders. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a plain static treatment instead and say so in code comments only if needed.

## Goal

Build one self-contained homepage that argues, calmly and at length, for eating recognisable whole food. The page should feel like a poster that learned to scroll: a near-black and cream ground, warm off-white panels, soft red and golden accents, very large bold condensed headlines, small uppercase monospace-style labels, and colourful food placeholder panels arranged first as a wide hero film area, later as a pyramid, and finally as a horizontal strip. The reading journey is deliberate and linear. A slim information banner and a floating pill navigation frame the page. A huge two-line headline introduces the argument beside a wide film placeholder. Three large percentage cards state the problem. A long passage darkens word by word as the reader scrolls through the case against heavily processed food. A pyramid assembled from thirty-eight labelled food panels turns the argument into a picture, with three selectable food groups beneath it. A short dinner-table passage, a resources shelf of four documents, five fictional community initiatives, nine frequently asked questions, a closing invitation, and a three-panel food strip complete the page. There is no conventional footer. Motion is scroll-led and unhurried: the pill navigation tracks the section, words darken, numbers count, food panels settle into the pyramid, and the final strip drifts sideways. Nothing gates the content, nothing pops up, and the page is fully readable with motion disabled.

## Rules

- Fictionalise everything. The brand is the Verdant Table Guide. Never name or depict a real government, agency, department, ministry, programme, benefit scheme, regulator, standards body, school system, armed force, official, spokesperson, athlete, event, broadcaster, or publication. Never draw a seal, crest, coat of arms, flag, or official-looking emblem. The top banner is a plain fictional information strip with a simple striped placeholder panel, not a national symbol.
- One page only. Do not build a second page, a document viewer, a download service, a sign-up flow, a search tool, a map, a nearby-food finder, an assistant or ask bar, an account area, or a shop. Document rows, initiative rows, and the closing button are inert visual elements or in-page anchors.
- No cookie, consent, privacy, or tracking banner of any kind, in any language. No announcement bar beyond the slim fictional information strip described below, no intro loader, no splash screen, no percentage preloader, and no enter gate. The page loads straight into the headline.
- No real photography, illustration files, logos, screenshots, or video files. Every image, film, poster, and food picture is a labelled placeholder media box: a flat panel in the palette with a short centred caption such as "Placeholder: bowl of oats". Never hotlink media and never embed a third-party player.
- All links are inert placeholders pointing at `https://verdant-table.example/` paths or `#` anchors within the page. The only email address shown uses an `.example` domain, for example `guide@verdant-table.example`. No real address, telephone number, or postal address appears anywhere.
- Use only the seven measured hex values listed in §1 for colour. Do not invent additional brand hexes. Tints, hairlines, dimmed words, and shadows are derived by opacity over those seven values.
- Typography is described by character, not by proprietary family name: a heavy condensed grotesque sans for headlines and figures, a clean neutral sans for body copy, and a monospace-style sans for the banner and small labels, all from system or open font stacks.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it, and do not present scroll-linked progress as if it had a fixed duration.
- Respect `prefers-reduced-motion`: with it set, every passage is fully dark, every number shows its final value, the pyramid is assembled, the final strip is still, and no entrance, reveal, or scrub effect runs.
- Keep the page accessible: semantic landmarks, one logical heading order, visible focus states, sufficient contrast for body text on cream and near-black, captions on every placeholder box, real buttons for the pill dots, food-group selectors, play control, menu control, and FAQ rows, and `aria-expanded` on anything that expands.
- The build is a single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript for scroll tracking, counting, word darkening, food-group selection, and the FAQ. No frameworks, no external requests, no analytics, no tracking pixels.

# Replica Specification

## §1 Palette and type

Measured palette — use these seven values and no other brand hexes:

- Warm cream `#F3F0D6` — the main page ground and the pale panels that carry dark text. This is the colour the whole page breathes on; large areas of it separate the near-black passages.
- Warm off-white `#f8f2e5` — raised cards, the resources shelf, document rows, and light panels sitting on the cream ground. Slightly lighter and warmer than the ground, never stark.
- Near-black `#000` — the darkest passages, headline text on cream, the floating pill at its darkest, and the closing invitation band. Text on it is cream or off-white.
- Pale grey `#e5e5e5` — hairline dividers, quiet card edges, inactive pill dots, and the lightest placeholder fills.
- Mid grey `#a1a1a1` — secondary captions, inactive labels, dimmed passage words at reduced opacity, and muted placeholder captions. Never use it for essential body text at small sizes.
- Soft red `#ff7077` — the warning accent: the bars above the three percentage cards, the active pill dot, small markers in the processed-food list, and one highlighted word in the closing invitation. Use it sparingly so it keeps its alarm value.
- Golden yellow `#fcbb00` — the hopeful accent: the play control, the selected food-group marker, small ticks beside initiative rows, and the closing button. Always pair it with near-black text.

Colour behaviour: the page alternates cream and near-black in long bands rather than in small stripes, so scrolling feels like moving between a printed leaflet and a dark cinema. Food placeholder panels bring the only saturated variety, and even they are flat palette fills with captions, grouped so the pyramid reads as one colourful object on a quiet ground. Soft red means "the problem"; golden yellow means "the way out". Never swap those roles, and never introduce a second red or a second yellow.

Typography, by character:

- Headlines: a heavy, bold, condensed grotesque sans, tightly tracked, with very tight line-height, set in sentence case or title case but never letterspaced. The hero headline is enormous and viewport-scaled — about 16.5vw on narrow screens — broken over two lines with the second line indented. Section headings are large but clearly subordinate, roughly 40–64px on desktop, and the closing invitation returns to near-hero scale.
- Figures: the three percentages use the same heavy condensed character at about 48px on desktop and about 40px at smaller widths, with tabular alignment so the count-up does not jitter sideways.
- Eyebrows and labels: small uppercase monospace-style labels, letter-spaced, sitting above section headings or beside rules. The top banner uses the same character at about 11–12px.
- Body: a regular-weight neutral sans at about 16–18px with a line-height near 1.55. Long passages are set larger, about 20–28px, because they are meant to be read slowly while they darken.
- Buttons and pill labels: semibold neutral sans, sentence case, compact. Document rows and initiative titles are semibold sans at about 18–20px.
- Captions inside placeholder boxes: small uppercase monospace-style text, centred, muted, naming the missing picture in plain words.

Layout rhythm: a centred content column with wide side margins on desktop, very generous vertical padding between bands, hairline dividers in pale grey, and cards with rounded corners in the 12–28px range. The pill navigation and the play control are fully rounded. Nothing is sharp-cornered except the full-bleed near-black bands and the striped banner placeholder.

## §2 Information banner and floating pill navigation

At the very top sits a slim information strip on near-black or deep cream, about 36–44px tall. On the left, a small striped placeholder panel captioned "Placeholder: guide mark" — three flat horizontal stripes in soft red, cream, and golden yellow, with no stars, no shield, and no emblem of any kind. Beside it, small uppercase monospace-style text along the lines of "A fictional public-information guide to eating whole food". On the right, a quiet text link labelled "About this guide" pointing at an in-page anchor. The strip is static; it does not dismiss, expand, or follow the reader.

Below it, the main header row carries the wordmark "Verdant Table" in heavy condensed type on the left and a simple "Menu" button on the right. The menu button is inert in this build: it may toggle a short stacked list of the seven section anchors, but it must not open a mega-menu, a search field, or an account panel.

The signature navigation element is a floating pill, fixed near the bottom centre of the viewport on desktop and centred above the lower edge on phones. It is a fully rounded near-black capsule with a soft shadow, containing the current section name in cream semibold type and a row of seven small circular dots. The seven sections, in order, are: "Start", "The Problem", "The Answer", "The Pyramid", "Resources", "In Practice", and "Questions". As the reader scrolls, the name in the pill changes to the section currently in view and the matching dot fills with soft red while the others stay pale grey at low opacity. Each dot is a real button with an accessible label naming its section, and activating a dot smooth-scrolls to that section unless reduced motion is preferred, in which case it jumps. The pill must never cover body text permanently: give sections enough bottom padding that the last lines of each band can scroll clear of it, and add scroll margin to every anchored section.

## §3 Hero

The hero opens on warm cream. A small uppercase eyebrow reads along the lines of "A plain guide to recognisable food". Beneath it, the headline in huge heavy condensed type over two lines, the second line indented, along the lines of "Whole Food" over "Wins the Table". Keep the break and the indent; they are the poster's signature. Under the headline, one introductory paragraph of three or four sentences in larger body type: the fictional community in this guide is inventive in many ways yet unwell in one stubborn way; heavily processed food has quietly crowded out ordinary meals, and with it have come excess weight, blood-sugar trouble, heart strain, and shorter lives; the remedy offered here is deliberately unglamorous — cook and eat food that still resembles what it came from.

Below the paragraph sits the film area, about 80vw wide and centred, with rounded corners. It is a placeholder media box captioned "Placeholder: short film — market stalls, home kitchens, shared tables", filled with a near-black panel and a soft duotone treatment suggested by layered palette fills. Centred on it is a fully rounded golden play control labelled "Watch the short film" with a simple triangular play glyph drawn in CSS. Activating the control does nothing beyond a brief pressed state; no video loads, no player opens, and no external service is contacted. A small caption under the film area notes, in muted type, that the film is a placeholder in this build. The hero entrance is a single calm rise-and-settle of the headline block (see §8A); there is no loader before it and nothing blocks scrolling.

## §4 The problem in three numbers

The next band, still on cream, opens with an eyebrow such as "Where things stand" and a large heading along the lines of "The State of the Table". A one-line subheading follows, plainly saying that the community is unwell and the pattern is easy to see. Below, three stat cards in a row on desktop, stacked on phones. Each card is off-white with rounded corners, a horizontal soft-red bar across its top edge, a huge condensed percentage figure, and a two-line caption. The invented figures for this fictional guide are:

- 48% — of adults in the guide's fictional survey live with raised or borderline blood sugar.
- 72% — of adults carry at least one long-term condition linked to everyday eating.
- 88% — of the fictional community's health spending goes on treating diet-related illness.

Each figure counts up from zero when the band enters the viewport and settles on its final value; the count itself has no recorded duration, so implement it as a smooth scroll-triggered count without claiming a measured timing, and show final values immediately under reduced motion or if scripting fails. Captions are muted body text, never smaller than 14px. Do not add a fourth card, a chart, a source line naming a real body, or a footnote with a real publication.

## §5 The long passage — drawing a line

This is the editorial heart of the page: a long near-black band with cream text, read slowly. It opens with a small uppercase label referencing an older fictional food chart from decades ago, along the lines of "Since the old chart of 1994" — a fictional artefact of this guide's world, not a real publication. Then a sequence of passages, each a short paragraph in large body type:

1. For decades, well-meant advice in this fictional community steered everyday shopping toward packaged, heavily processed food, and long-term illness has climbed to record levels in the guide's telling.
2. A large heading, set word by word so it can darken as it is read, stating that the crisis has an ordinary answer already sitting in the kitchen.
3. For the first time in the guide's fictional history, its advice says plainly: steer clear of ultra-processed food. This is presented not as a legal definition and not as an attack on any maker, but as a day-to-day household truth.
4. A three-item list, each item marked with a small soft-red square, defining what counts as heavily processed here: packaged or ready-to-eat salty or sweet foods built on added sugars and salt; foods and drinks made with artificial flavours, synthetic dyes, artificial preservatives, or non-caloric sweeteners; and sweetened drinks such as cola-style sodas, sweetened juice drinks, and energy drinks. Keep the examples generic; name no brand.
5. A passage linking diets dominated by such foods to low mood, heart disease, type 2 diabetes, excess weight, some cancers, and shorter lives, and to very large yearly care costs in the fictional community.
6. A passage arguing that no health message in the guide is more urgent or better supported than limiting heavily processed food, noting an invented contrast: roughly two-thirds of a child's everyday eating in this fictional community is ultra-processed, against under a fifth in the guide's comparison communities. Present these as the guide's own illustrative figures, not as sourced statistics.
7. A passage saying food in its natural or lightly processed state supports health, while heavily processed food eaten at scale over years undermines it.
8. A closing passage saying that everyday eating shapes both lifespan and quality of life, and that choosing recognisable food ranks among the strongest health choices a person, a household, or a community can make.

As the reader scrolls through this band, the words darken — or, on the near-black ground, brighten from dimmed cream to full cream — word by word in reading order, so the passage appears to be underlined by attention itself. Words not yet reached sit at reduced opacity; words already passed stay fully lit. Scrolling back up reverses the effect gently. Under reduced motion, or without scripting, the entire passage is fully lit from the start. The per-word transition timing is in §8A; the scroll linkage itself has no fixed duration.

## §6 The pyramid

The page returns to cream for its centrepiece. An eyebrow such as "The picture to remember" sits above a large heading along the lines of "Eat Recognisable Food". Beneath it, a pyramid assembled from thirty-eight labelled food placeholder panels. The panels are small rounded rectangles with flat palette fills in varied tints — derived only by opacity over the seven measured values — each captioned in tiny uppercase type with a generic food name. Arrange them in stacked rows that narrow toward the top, widest at the base, so the silhouette is unmistakably a pyramid even before any caption is read. The thirty-eight generic foods, grouped as they sit in the structure, are: milk, olive oil, salmon, chicken, tinned tuna, avocado, cheese, yoghurt, steak, ground beef, a bowl of rice and beans, prawns, butter, walnuts in the shell, walnut kernels, almonds, peanuts, eggs, broccoli, lettuce, blueberries, a strawberry, more blueberries, another strawberry, tomatoes, frozen peas, bananas, carrots, green beans, butternut squash, apples, a cut apple, oranges, potatoes, grapes, bread, a bowl of oats, and loose oats. Generic food names are fine; brand names, packaging, and labels are not.

As the pyramid band scrolls into view, the panels settle into place from slightly offset positions, row by row, so the pyramid appears to assemble itself (see §8A). Under reduced motion the pyramid is simply present, fully assembled. Beside or beneath the pyramid, three selector buttons name the food groups: "Protein, Dairy and Healthy Fats", "Vegetables and Fruit", and "Whole Grains". Selecting one highlights its button with a golden marker, emphasises the corresponding region of the pyramid by raising those panels to full opacity while dimming the rest, and shows that group's section below. All three groups must remain reachable by keyboard, and with scripting disabled all three sections are simply stacked and readable.

## §7 The three food groups

Three sections follow, each with a large heading, one paragraph, and a target figure set as a bold condensed callout. Only the selected group needs to be emphasised at a time, but none may be hidden from assistive technology without a proper tab pattern.

- Protein, Dairy and Healthy Fats. The paragraph says the guide ends the old quarrel with protein: build each meal around good-quality protein, rich in nutrients, from animal and plant sources alike, with whole-food fats — olives, avocados, nuts, seeds, eggs, seafood, meats, and full-fat dairy. The callout gives the guide's invented target range of about 1.2–1.6 grams of protein per kilogram of body weight per day, presented as this fictional guide's own suggestion.
- Vegetables and Fruit. The paragraph puts vegetables and fruit at the heart of the guide's eating pattern: eat many kinds, whole and colourful and nutrient-packed, much as they grow, fresh and barely processed. The callout suggests three servings of vegetables and two servings of fruit a day.
- Whole Grains. The paragraph encourages whole grains and discourages refined carbohydrates: favour fibre-rich whole grains and cut back sharply on heavily refined grains that crowd out real nourishment. The callout suggests two to four servings a day.

Each section may carry two or three larger placeholder panels captioned with generic foods from that group. Keep the tone encouraging and practical; no medical promises, no disease-cure claims, no supplement sales, and no before-and-after imagery.

## §8 The dinner-table passage

A short, quiet band on off-white carries one large passage, set in the same large body type as §5 but fully lit: real health starts at the dinner table, not in the medicine cabinet, and this guide brings real, whole, nutrient-rich food back to the centre of everyday health. Give it generous padding above and below and nothing else — no button, no image, no statistic. Its emptiness is the point; it is the breath between the argument and the paperwork.

## §9 Resources shelf

On cream, an eyebrow such as "Read further" and a large heading, simply "Resources". A short introduction explains that the shelf holds the studies, advice, and how-to material behind the guide: the research summary, the policy direction, and the daily servings chart. Below, five document rows, each an off-white rounded card with a small document glyph drawn in CSS, a semibold title, a one-line description, and a muted format label. The five invented items are:

1. "Watch: the guide in ninety seconds" — a short film summary, shown as plain text with a play glyph; it opens nothing.
2. "The Evidence Appendices" — supporting tables behind the guide, labelled as a document download.
3. "The Evidence Behind the Guide" — the full research summary, labelled as a document download.
4. "The Daily Servings Chart" — a one-page kitchen-wall chart, labelled as a document download.
5. "The Verdant Table Guide, Full Edition" — the complete guide, labelled as a document download.

Every row is inert: activating it does nothing, downloads nothing, and leaves the page. Beneath the shelf, a muted accessibility note says the material is still being checked for accessibility and invites readers who need another format to write to `guide@verdant-table.example`. No real document title, publisher, or file format branding appears anywhere.

## §10 In practice — five community initiatives

A near-black band returns for the practical chapter. An eyebrow such as "Already under way" sits above a large cream heading along the lines of "The Community Returns to the Table". A short introduction says the fictional community has reset its everyday food policy with resolve, and that whole, nutrient-rich food is back at the centre of its shared health. Five initiative rows follow, each with a golden tick marker, a semibold title, and a two-sentence description. All five are invented and generic; none names a real body, scheme, or place:

1. Sweet drinks out of food support — local teams in the guide's world agree that food-support money no longer buys sweetened drinks or sweets, freeing more help for nourishing, recognisable food.
2. Real food in shared canteens — everyday buying rules for school and workplace canteens in the fictional community are being rewritten so shared meals serve more whole food by default.
3. Clearer standards for infant feeding — the guide's fictional standards circle is carrying out its first complete re-examination of infant-formula nutrition rules in a generation.
4. Synthetic dyes on the way out — a community-wide timetable replaces petroleum-derived food dyes with natural colourings, shelf by shelf.
5. Honest labels for new ingredients — tighter transparency and careful safety review before any new ingredient reaches the shared food supply, with plain-language summaries anyone can read.

Rows are separated by hairlines at low opacity. Nothing here is a link, a form, or a pledge button; the chapter is a report, not a funnel.

## §11 Frequently asked questions

Back on cream, a large heading, "Frequently Asked Questions", above nine question rows separated by hairlines. Each row is a real button showing the question in semibold type and a plus marker that rotates into a cross when open. Activating a question expands its answer beneath it; activating it again collapses it. Only one answer needs to open at a time, the control must work by keyboard, and `aria-expanded` must track the state. The nine invented questions and the shape of their answers are:

1. What is the new pyramid? — A picture of everyday eating in this guide: protein, dairy, and healthy fats given generous room, vegetables and fruit at the centre, whole grains in a smaller supporting place.
2. Why does it matter? — Because the old picture, in the guide's telling, quietly favoured packaged food, and the community's health followed the picture.
3. What does eating recognisable food mean? — Choosing food that still resembles what it came from, cooked simply, with ingredient lists a home cook would recognise.
4. Why the emphasis on protein and vegetables? — Because together they make meals filling and nutrient-rich, which is what keeps heavily processed food from filling the gaps.
5. Are fats part of this way of eating? — Yes: whole-food fats such as olives, avocados, nuts, seeds, eggs, and full-fat dairy are welcomed; industrial trans fats are not mentioned as food at all.
6. How does the guide treat added sugars? — As an occasional extra, not a foundation: sweetened drinks and sweets move to the margins of everyday eating.
7. Where do grains fit? — Whole grains have a real but supporting place; heavily refined grains are the ones to cut back sharply.
8. What about hydration? — Water first, plainly and often; sweetened drinks are treated as treats, not thirst-quenchers.
9. Is this a strict diet? — No. The guide describes a pattern for ordinary days, with room for celebrations, preferences, and budgets; it is a compass, not a rulebook.

Answers are two to four plain sentences each, written for this fictional guide, with no medical promises and no references to real publications. The expand timing is measured and appears in §8A; do not substitute a generic accordion duration.

## §12 Closing invitation and food strip

The closing band is near-black with cream type. A huge condensed heading over two lines, along the lines of "Eat Recognisable Food." over "Pass It On.", with one word picked out in soft red. Beneath it, one inviting line: join in backing the guide, and help more neighbours choose food with better information and better health in mind. A fully rounded golden button labelled "Get Involved" sits below; it is inert, or points at the `.example` contact anchor, and it must not open a mail client pre-addressed to any real recipient. A muted line may repeat the contact, `guide@verdant-table.example`.

The page ends with a food strip: a paraphrased heading along the lines of "Recognisable food, in pictures", and a horizontal row of three large placeholder panels captioned "Placeholder: steak", "Placeholder: salmon", and "Placeholder: chicken". As the reader scrolls through this final band, the row drifts sideways, so the three panels pass like dishes along a counter (see §8A). Under reduced motion the row is still and fully visible, wrapping or shrinking to fit rather than hiding any panel. There is no conventional footer: no link columns, no legal paragraph, no social icons, no copyright line naming any real body. A single muted line may close the page, along the lines of "Verdant Table Guide — a fictional demonstration page", and nothing more.

## §8A Motion Table

Motion is limited to the rows below. Durations and easings are measured values from rendered capture and from the page's own measured styles; anything not listed here does not animate, and anything marked "not recorded" must not be given an invented millisecond value. Scroll-linked effects are driven by scroll position, so their progress has no fixed duration even where a per-element transition is measured.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Hero headline block entrance — rise and settle | Page load | Hero content block | 800ms | 0ms | cubic-bezier(0.25, 1, 0.5, 1) | One calm entrance for the headline block as a whole, not a per-letter cascade. No loader precedes it. Disabled under reduced motion, where the hero is simply present. |
| 2 | Word-by-word passage lighting | Scroll through §5 | Individual word spans in the long passage | 200ms opacity per word | 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Words brighten from dimmed cream to full cream in reading order as scroll reaches them. The scroll linkage itself has no fixed duration. |
| 3 | Word-by-word passage dimming, reverse | Scroll back up through §5 | Individual word spans | 500ms opacity per word | 0ms | cubic-bezier(0.4, 1, 0.4, 1) | The return journey is slower and softer than the lighting, so scrolling up feels like a gentle re-read rather than a reset. |
| 4 | Floating pill dot colour change | Scroll, section change | Pill navigation dots | 150ms background-color | 0ms | ease | The newly active dot fills soft red; the previous dot returns to pale grey. |
| 5 | Floating pill label colour change | Scroll, section change | Pill section name | 150ms color | 0ms | ease | Pairs with row 4 so name and dot change together. |
| 6 | Floating pill label swap | Scroll, section change | Pill section name | 300ms | 0ms, and 200ms for the incoming name in the fuller sequence | ease-out | The outgoing name leaves first; the incoming name settles after the short delay. Keep the pill width change smooth and never let it jump. |
| 7 | Floating pill active-dot emphasis | Scroll, section change | Active pill dot | 650ms | 0ms | Sampled easing curve; approximate with a soft ease-out | A brief emphasis on the newly active dot. Do not bounce it and do not scale the whole pill. |
| 8 | Page ground colour shift | Scroll between bands | Page background | 150ms background-color | 0ms | ease | The ground eases between cream and near-black at band boundaries instead of snapping. |
| 9 | Pyramid panel settle | Scroll into §6 | Food placeholder panels in the pyramid | 250ms per panel | Staggered by row; exact stagger not recorded | ease-out | Panels arrive from slight offsets and settle into the pyramid silhouette, row by row. Final positions are the assembled pyramid. |
| 10 | Pyramid panel emphasis in | Food-group selection or scroll emphasis | Food panel containers | 200ms | 0ms | cubic-bezier(0.1, 0.9, 0.3, 1.05) | The slight overshoot in the curve gives selected panels a gentle pop. Keep the visible change small. |
| 11 | Pyramid panel emphasis out | Food-group deselection | Food panel containers | 300ms | 0ms | ease-in | Non-selected panels recede to reduced opacity more slowly than they arrived. |
| 12 | Food-group panel content in | Selecting a food group | Group content panel | 500ms | 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | The chosen group's text and callout settle in with the same curve as the passage lighting. |
| 13 | Food-group panel content out | Selecting another group | Previous group content panel | 300ms | 0ms | ease-in | The previous group leaves quickly and quietly; never leave two groups half-visible. |
| 14 | Card reveal | Scroll into view | Stat cards, document rows, initiative rows | 500ms | 0ms | Sampled easing curve; approximate with a soft ease-out | Cards fade and rise a short distance once, when first reached. Do not re-hide them on scroll up. |
| 15 | Section heading reveal | Scroll into view | Large section headings | 700ms | 0ms | Sampled easing curve; approximate with a soft ease-out | Headings settle slightly more slowly than cards, giving each band a calm arrival. |
| 16 | FAQ answer expand and collapse | Click or keyboard activation | FAQ answer region | 120ms | 0ms | cubic-bezier(0.2, 0.8, 0.4, 1) | A quick, tidy expansion. This is a measured value; do not replace it with a generic accordion timing. |
| 17 | FAQ marker rotation, opening | Click or keyboard activation | Plus marker on the question row | 160ms transform | 0ms | cubic-bezier(0.65, 0.1, 0.6, 1) | The plus rotates toward a cross as the answer opens. |
| 18 | FAQ marker rotation, closing | Click or keyboard activation | Plus marker on the question row | 200ms transform | 0ms | cubic-bezier(0.85, 0.05, 0.1, 1) | Closing is a touch slower than opening, matching rows 2 and 3. |
| 19 | Button and row hover | Hover or focus | Play control, closing button, document rows, question rows | 200ms background-color and color | 0ms | cubic-bezier(0.23, 1, 0.32, 1) | The standard hover curve of the page. Colour only; no lift, no shadow bloom. |
| 20 | Play control press | Hover, focus, or press | Golden play control | 200ms transform and background | 0ms | ease | A small, confident press state. It opens nothing. |
| 21 | Statistics count-up | Scroll into view | The three percentage figures | Not recorded | Not recorded | Not recorded | Figures count from zero to their final values. Implement a smooth count without claiming a measured duration; final values show immediately under reduced motion. |
| 22 | Hero film scrub | Scroll through the hero | Film placeholder panel | Not recorded | Not recorded | Not recorded | The placeholder may shift its layered fills subtly with scroll. No fixed duration exists; keep it barely perceptible and still under reduced motion. |
| 23 | Final food strip drift | Scroll through §12 | Three-panel food row | Not recorded | Not recorded | Not recorded | The row translates sideways with scroll progress. No fixed duration exists; all three panels must remain reachable and visible at rest. |
| 24 | Menu opening | Activating the Menu button | Stacked section list | Not recorded | Not recorded | Not recorded | A plain show-and-hide of the seven anchors is enough. Do not invent a measured menu animation. |

General motion character: everything is scroll-led and settles softly; the only overshoot is the barely perceptible curve in row 10. Reveals happen once. There is no parallax beyond the film placeholder's subtle shift, no scroll-jacking, no pinned sequence that traps the reader, no cursor follower, no animated background, and no looping animation anywhere on the page. If a motion cannot be tied to a row above, it does not happen.

## Responsive

The layout was verified at two sizes only: a desktop viewport of 1440×900 and a phone viewport of 390×844, both rendered in capture. Design fluidly between and beyond them, but do not claim other sizes were checked.

- At 1440×900: wide content column, hero headline at poster scale with its indented second line, film area about 80vw, three stat cards in a row, the long passage in a comfortable measure, the pyramid centred with its thirty-eight panels legible, food-group sections in a wide two-part layout, document and initiative rows full width, FAQ in a single column, and the floating pill centred near the bottom edge.
- At 390×844: everything stacks into a single column. The hero headline scales with the viewport at about 16.5vw while keeping its two-line break and indent. The film area goes nearly full width. Stat cards stack one per row with figures near 40px. The long passage keeps its word-by-word lighting at a readable size. Pyramid panels shrink but keep their captions and silhouette; if captions would become illegible, reduce panel count per row visually by allowing the pyramid to scale as one object rather than reflowing it into a list. Food-group selectors wrap into a row of three compact buttons. Document rows, initiative rows, and FAQ rows stack with generous tap targets. The final food strip shows its three panels without horizontal page scrolling. The floating pill stays centred, shrinks its label if needed, and never covers the closing button.
- Between those sizes, use fluid type scaling and sensible breakpoints — multi-column arrangements collapse below roughly 900px and the layout becomes fully single-column below roughly 640px — but treat those intermediate behaviours as engineering judgement, not verified observation.
- Touch targets on the phone layout are at least 44px tall. Anchored sections carry scroll margin so the pill and banner never cover a heading. No horizontal scrollbar at either verified size; the food strip's drift is clipped by its container.

## What does not exist

- No cookie, consent, privacy, or tracking banner, in any language, at any point.
- No real government, agency, department, programme, seal, crest, flag, emblem, official, or spokesperson, and no imitation of any of them.
- No intro loader, splash screen, preloader percentage, enter gate, or age gate.
- No working video player, embedded third-party media, live stream, or downloadable file; the film area and document rows are inert placeholders.
- No second page, document viewer, search tool, map, nearby-food finder, assistant or ask bar, account area, sign-up form, or shop.
- No real photography, illustration files, logos, packaging, or brand names; labelled placeholder media boxes only.
- No chat widget, support bubble, newsletter pop-up, exit-intent modal, timed overlay, or survey prompt of any kind.
- No conventional footer with link columns, legal text, or social icons.
- No looping animation, marquee, carousel autoplay, parallax scene, scroll-jacking, pinned trap sequence, or cursor effect.
- No real statistics, sourced claims, medical promises, disease-cure language, supplement sales, or before-and-after imagery.
- No external fonts from a proprietary foundry, no icon font, no third-party scripts, analytics, or tracking.

## Build

Deliver one self-contained HTML file. Structure it semantically: a header containing the information strip, wordmark, and menu button; a main element containing the hero, problem, long passage, pyramid, three food groups, dinner-table passage, resources, initiatives, FAQ, closing invitation, and food strip as sections with labelled headings; the floating pill as a navigation landmark; and the single muted closing line where a footer would otherwise sit. Style with embedded CSS using custom properties for the seven measured hex values from §1 and for the easing curves that recur in §8A. Implement the hero entrance with the measured 800ms timing and disable it under `prefers-reduced-motion`. Implement word-by-word lighting by wrapping passage words in spans from script — never in the static markup, so the passage is fully readable without scripting — and driving their opacity from scroll position with the measured 200ms lighting and 500ms dimming transitions. Implement the pill tracking with an IntersectionObserver over the seven sections, updating the name and dots with rows 4–7. Implement the count-up, pyramid settle, card and heading reveals, and food-strip drift from scroll position or a once-only observer, using only the timings in §8A and leaving final states visible if scripting fails. Implement food-group selection and the FAQ with real buttons, `aria-expanded` or a proper tab pattern, and the measured expand and marker timings. All placeholder media boxes are divs with a flat palette fill at low opacity, a hairline border, and a centred caption. All links point to `#` anchors or `https://verdant-table.example/` paths; the only email shown is `guide@verdant-table.example`. No external requests of any kind.

## Verify

Before finishing, check the build against this list:

- The page loads straight into the hero with no loader, banner, gate, seal, flag, or emblem, and the headline block settles in over 800ms.
- Scrolling through the long passage lights its words one by one in reading order, scrolling back up dims them more slowly, and with reduced motion the passage is simply fully lit.
- The floating pill names the current section among the seven, its active dot is soft red, and every dot reaches its section by pointer and keyboard without the pill covering headings or the closing button.
- The three figures count from zero to 48%, 72%, and 88% once, and show their final values immediately under reduced motion or without scripting.
- The pyramid holds exactly thirty-eight captioned food panels in a clear pyramid silhouette, settles row by row, and each of the three food-group selectors emphasises its region and shows its group.
- The resources shelf shows five inert rows, the initiatives chapter shows five invented rows, and the FAQ holds nine questions expanding over 120ms with rotating markers and correct `aria-expanded` states.
- The closing invitation and the three-panel food strip end the page with no conventional footer, and the strip drifts only with scroll and rests fully visible.
- Only the seven measured hex values from §1 appear as colour; soft red always signals the problem and golden yellow always signals the way out, paired with near-black text.
- Headline type is heavy, condensed, and tight, at poster scale in the hero and about 16.5vw on narrow screens; labels are small, uppercase, and monospace in character.
- Every image and film area is a captioned placeholder box; there are no external image, font, script, stylesheet, or media requests, and nothing downloads.
- No real institution, programme, person, event, publication, statistic, or contact detail appears anywhere; the fictional Verdant Table Guide is the only brand, and contacts use `.example`.
- At 1440×900 the multi-column arrangements hold; at 390×844 everything stacks in one column with no horizontal scrolling and touch targets of at least 44px.
- Keyboard users can reach the menu, pill dots, play control, food-group selectors, FAQ rows, and closing button, always with a visible focus state.
- There is no cookie banner, announcement pop-up, chat widget, modal, or dropdown mega-menu anywhere in the build.
