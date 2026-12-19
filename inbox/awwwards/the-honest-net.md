---
title: The Honest Net
sourceUrl: https://www.oceans.faith/moralcatch
siteType: Art, Culture & Media
author: tole
tags: scrollytelling, flagship-report, fisheries-justice, data-story, interactive-test
---

# The Honest Net

## Role

You are a front-end developer building a single long scrollytelling flagship-report page for the Shoreline Covenant, a fictional coalition of faith communities campaigning for a living sea. The page presents one report, "The Honest Net — Fisheries, Justice, and the Living Sea", as a slow vertical story: a cover with an engraved-fish illustration and a hanging tag of five questions, a report-and-toolkit card row, eight numbered chapters that each open on a full-bleed sepia photograph band and then settle into a centred serif text column with a drop cap and data-visualisation blocks built from rows of small fish pictograms, a closing statement, a six-question self-test with a sticky summary card, a three-step commitment block, a signup form, and a footer. Below the report sits a second view, the coalition's home page, as one further stacked section. Build only what this specification describes: no shop, no article index, no member login, no comment thread, no donation checkout.

## Goal

One self-contained page that reads like a printed report unrolled down the screen: warm parchment ground, elegant high-contrast serif headlines, small tracked uppercase sans labels, sepia photography, deep teal accents, and one red string tying the cover illustration to its tag. The reader should feel the argument accumulate chapter by chapter, with figures arriving as pictogram charts rather than tables. Every photograph and illustration is a labelled placeholder box; load nothing external, embed no video, and play no audio. Motion is scroll-linked and quiet: text blocks slip in and out as they cross the viewport, headline words arrive one by one, pictograms fill in a staggered wave, and the sticky header quietly renames the chapter you are inside.

## Rules

- Use only the fictional coalition, report title, people, places, figures, and copy written in this prompt. Nothing real is named anywhere on the page.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Sepia photographic warmth beyond those colours is described in words and mixed from them.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a value is marked not recorded, keep that element still or use a plain state change with no invented timing; in particular, never invent a hover effect for the download button or the test option cards, and never invent an opening animation for the contents menu.
- The cover subtitle, the chapter-eight quotation, and the footer line end mid-sentence exactly as written below. Do not complete them, tidy them, or add ellipses where none are shown.
- Respect reduced-motion preferences: when reduced motion is requested, show every block settled at once, stop the tag swing and the closing tail drift, fill pictograms instantly, and make the header label change plainly with no slide.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@shoreline-covenant.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: sepia photograph, small boats at first light".
- No banner, popup, newsletter prompt, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, and no small floating consent icon.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Warm parchment #f3eee4: the page ground from cover to footer, and the test summary card.
- Pale cream #faf8f2: card faces, option cards, form fields, and the engraved-fish panel.
- Deep sea-teal #0f4157: primary buttons, the footer field, chapter-band gradient depth, and headline ink where it is not black.
- Mid teal #388194: data figures, pictogram fish, commitment numerals, links, and secondary accents.
- Tag red #bd0000: the string and tag details on the cover illustration, and nothing else at large scale.
- Ochre #e3a33a: small warm markers, progress segments in the test summary, and the golden cast inside placeholder photography.
- Near-black #111111: body text, hairline rules at full strength, and the dark end of every photographic gradient.

Photography leans sepia: warm brown shadows, faded highlights, a sense of old paper. Describe that cast in words and mix it from ochre, near-black, and parchment rather than introducing new values. White text over the chapter bands is pale cream at full strength; muted text on dark fields is the same colour at reduced opacity.

Typography by character only, never by name. Headlines and chapter titles use an elegant high-contrast serif, large and calm, with tight leading and generous space above. Body copy is a regular book serif at roughly 18 to 20 px in a centred column about 680 px wide, line height near 1.65, opening each chapter with a drop cap roughly three lines tall. Labels, eyebrows, navigation, and buttons use a small uppercase sans-serif, widely tracked, around 11 to 13 px. Data figures are large serif numerals in mid teal with a small uppercase sans caption above them. Test questions use serif headings with sans-serif option cards. Buttons are pill-shaped where primary and outlined where secondary, with comfortable horizontal padding.

## Header and sticky chapter bar

A slim header sits at the top of the cover: the coalition wordmark "Shoreline Covenant" at the left in serif, then three quiet navigation links — "Explore the story", "Take the test", "Download the Report" — and an outlined pill button reading "MAKE A COMMITMENT" at the right. As the reader scrolls into the chapters, a sticky bar takes over: it carries the report title, a running chapter label of the form "The Honest Net | 1 OF 8 What's in the Net?", and a "Contents" control at the right. The chapter label updates as each chapter band passes, sliding with the measured timing in the motion table, and a hairline rule under the bar deepens in colour when the publications area is reached, at its measured timing. The contents control is a plain label in this build; its menu behaviour was not recorded, so no dropdown is built and activating it does nothing beyond focus styling. On narrow screens the navigation links collapse away and only the wordmark, the chapter label, and the contents control remain; the exact collapse width was not recorded.

## Cover

The cover is centred on the parchment ground. Two small uppercase labels sit near the top: "FLAGSHIP REPORT" and "MARCH 2027". The title "The Honest Net" stands in very large serif, with the subtitle line "Fisheries, Justice, and the Living Sea" beneath it in smaller serif. Below that, a single sentence in regular serif, kept truncated exactly as written: "Follow a fish from the sea to your plate, and discover the human and ecological story behind your". A deep sea-teal pill button reads "Download Report & Toolkit ↓". Under it, two underlined entry links sit side by side: "Explore the story → ABOUT 10 MINUTES" and "Take the Honest Net test → ABOUT 2 MINUTES", the time notes in small tracked uppercase.

The lower half of the cover is a large engraved-fish illustration, built as a labelled placeholder panel in pale cream: "Placeholder: engraved fish in fine cross-hatched line, facing left". A red string runs from the fish's mouth to a paper tag hanging at the right of the panel. The tag is headed "WHAT ELSE WAS TAKEN?" and lists five underlined questions: "Who caught it?", "Who profited?", "Who went hungry?", "Who went unpaid?", and "Was its life ours to take?". On arrival the string draws itself in and the tag settles with a short swing, both at the measured timings in the motion table; after that the cover is still. No hover change is recorded for the download button, so none is built.

## Explore the report & toolkit

A section headed "Explore the report & toolkit" in serif, with the supporting line "Read the full evidence, get the key findings, or use the toolkit to guide decisions." Three cards stand in a row on desktop, each pale cream with a hairline border and generous padding. The first reads "Full report — The full argument and evidence." with the link "Download full report (opens in a new tab)". The second reads "Summary report — The whole idea in about 10 minutes." with three links: "Open PDF (opens in a new tab)", "Download the summary report in English", and "Télécharger le rapport de synthèse en français". The third reads "Practical toolkit — For decisions in faith institutions." with the link "Download toolkit (opens in a new tab)". Links are underlined text with the measured underline-colour transition on hover; they point to .example addresses and open nothing real. On narrow screens the cards stack in one column; the exact stacking width was not recorded.

## Chapter 1 — What's in the Net?

Every chapter follows the same rhythm, described once here and repeated eight times. It opens with a full-bleed sepia photograph band, a labelled placeholder such as "Placeholder: sepia photograph, nets drying on a harbour wall", darkened by a gradient toward the bottom, with the large serif chapter title in pale cream over it. Below the band, a small uppercase label repeats the position, for example "CHAPTER 1 OF 8 — What's in the Net?", then the centred text column begins with a drop cap. Finding statements appear as pull lines in larger serif, and each data block pairs a small uppercase caption with a large teal figure and rows of small fish pictograms that fill in a staggered wave as the block enters view.

Chapter 1 carries three findings. "Finding 1. A healthy stock can still hide an unjust fishery." with the caption "ASSESSED MARINE STOCKS, 2024" and the figure "58.7%". "Finding 2. Forced labour remains hidden at sea." with "FISHERS IN FORCED LABOUR" and "141,000". "Finding 3. Edible fish can leave the coast while local food becomes harder to afford." with "AQUATIC FOOD AVAILABLE PER PERSON, 2024" and "19.8kg", broken down as "West shore 8.4 kg, World 19.8 kg, East shore 24.6 kg". The chapter closes on the line "By the time a label appears, most of the story has already happened."

## Chapter 2 — The Fisher of Port Anselm

The band placeholder reads "Placeholder: sepia photograph, a lone fisher mending nets at dawn". The label reads "CHAPTER 2 OF 8 — The Fisher of Port Anselm". The column tells one man's working life in short paragraphs, opening on the pull line "Each year, he travels farther and returns with less." One data block: caption "SMALL-SCALE FISHERIES", figure "54.6M jobs", with its pictogram row.

## Chapter 3 — What a catch contains

The band placeholder reads "Placeholder: sepia photograph, crates of silver fish on a pier". The label reads "CHAPTER 3 OF 8 — What a catch contains". The pull line reads "Every fish also has a life before it has a price." One data block: caption "AQUATIC ANIMALS, 2025", figure "182Mt", with its pictogram row.

## Chapter 4 — What the price of a fish hides

The band placeholder reads "Placeholder: sepia photograph, auction hall scales and chalk prices". The label reads "CHAPTER 4 OF 8 — What the price of a fish hides". It carries "Finding 4. Public money can keep industrial fishing power at sea." with the caption "CAPACITY-ENHANCING SUBSIDIES, 2019" and the figure "US$19.6 billion". The chapter closes on "Where the fish goes, and who can still afford it, is part of the catch."

## Chapter 5 — Work, safety and coercion

The band placeholder reads "Placeholder: sepia photograph, crew silhouettes on a night deck". The label reads "CHAPTER 5 OF 8 — Work, safety and coercion". The pull line reads "No livelihood should depend on coercion, captivity or the exploitation of a child." This chapter has no finding number and no data figure; the column stands alone, and none is invented for it.

## Chapter 6 — Fishing rights and the living sea

The band placeholder reads "Placeholder: sepia photograph, trawl doors rising through green water". The label reads "CHAPTER 6 OF 8 — Fishing rights and the living sea". It carries "Finding 6. Before it was catch, it was alive." with the caption "DISCARDS FROM BOTTOM TRAWLS, 2011–2015" and the figure "43%". The chapter closes on the short line "An extinction cannot be reversed."

## Chapter 7 — The Honest Net Framework

The band placeholder reads "Placeholder: sepia photograph, a harbour ledger open on a wooden table". The label reads "CHAPTER 7 OF 8 — The Honest Net Framework". Two pull lines carry the argument: "Where an actor has a duty and practical capacity to know, avoidable ignorance is a failure." and "A contract does not erase responsibility for a decision that caused harm." Like chapter 5, this chapter has no finding number and no data figure, and none is invented.

## Chapter 8 — Responsibility and repair

The band placeholder reads "Placeholder: sepia photograph, children releasing a fish at the water's edge". The label reads "CHAPTER 8 OF 8 — Responsibility and repair". A block headed "FIVE TESTS OF RESPONSIBILITY" lists five words in a row: Authority, Benefit, Causation, Leverage, Capacity. Then "Finding 7. Responsibility should follow power." A calls block headed "WHAT WE ARE CALLING FOR" lists five rows, each an actor and a deadline in small uppercase: "Governments and international bodies — WITHIN 3 YEARS"; "Companies across the supply chain — NOW"; "Buyers and public procurement — WITHIN 12 MONTHS"; "Banks, insurers and investors — NOW"; "Faith, conservation and human-rights institutions — NOW".

A quotation block follows, attributed to a fictional programme director, Mara Ilves of the fictional Harbourlight Relief Trust, kept truncated exactly as written: "One question I keep coming back to is: where are the children in this conversation? It struck me tha…". The chapter closes with the large serif question "Whose future are we catching?" and a quiet link "READ THE FULL REFLECTION 2 MIN". A small engraved fish tail drifts slowly at the foot of the closing area, moving across the full scroll range of its section at the measured rate in the motion table.

## Closing

A centred closing statement in large serif: "What we take from the sea should never make life impossible for those who remain." Beneath it, three entry rows with small uppercase labels: "TEST YOUR LAST FISH MEAL — Take the Honest Net test"; "SHORELINE HIGH AMBITION COALITION — Make a commitment"; "REPORT, SUMMARY AND TOOLKIT — Explore the report & toolkit". Each row anchors to its section further down or back up the page.

## The Honest Net test

The test section is headed by the labels "THE HONEST NET TEST" and "ABOUT 2 MINUTES", then the serif question "How much of your last fish meal could you actually see?" and the line "Think of the last fish or seafood you ate. Try the six questions before you look anything up." A small field labelled "YOUR LAST FISH MEAL Optional" takes a free-text answer.

The body of the section is two columns. On the left, six numbered questions, each a serif heading over a two-by-two grid of radio option cards: Q1 "Can you name the fish?"; Q2 "Can you see the workers?"; Q3 "Can you see the shore?"; Q4 "Can you see the water?"; Q5 "Can you see the animals?"; Q6 "Can you see who had the power?". The option wording was not recorded, so each card is a blank selectable slot labelled only "Option A", "Option B", "Option C", or "Option D" as a build device; do not invent answer text. Selecting a card marks it with a teal border and a filled radio dot as a plain state change; no hover timing is recorded for the cards, so none is built.

On the right, a sticky cream summary card headed "BEHIND YOUR LAST FISH MEAL" shows six progress segments in ochre and the count "0 OF 6 ANSWERED", updating as answers are chosen; the update itself is a plain state change, since no live-update timing was recorded. Beneath the questions sit the quiet actions "Print your answers" and "Clear the answers", and the reassurance line "Your answers stay in this browser." Nothing is sent anywhere. On narrow screens the summary card stacks above the questions and stops being sticky; the exact width was not recorded.

## Commitment

A section headed "Make a commitment" with three numbered steps in a row, each a large teal numeral over a serif word: 1 "Review", 2 "Decide", 3 "Commit". Beneath, an outlined pill button reads "REGISTER YOUR INSTITUTION" and points to shoreline-covenant.example/pledge. The steps stack vertically on narrow screens.

## Signup

A section headed "Join the movement" with the line "Sign up to receive news, updates and resources direct to your inbox." Three labelled fields in a row on desktop — "FIRST NAME", "LAST NAME", "EMAIL ADDRESS" — and a deep sea-teal pill button reading "SIGN UP". The form is a front-end artefact: submitting shows a plain confirmation line in place and sends nothing anywhere. A small note under the form reads "This form is protected by a bot check." as static text only; no bot-check widget is built.

## Footer

The footer sits on the deep sea-teal field with pale cream text, centred. The coalition wordmark stands at the top, then the line kept truncated exactly as written: "The Shoreline Covenant is a multi-faith campaign launched at the 2026 World Sea Conference to…". Beneath it, the small uppercase line "SHORELINE COVENANT, MARCH 2027", the contact address hello@shoreline-covenant.example, and two outlined buttons: "BACK TO THE START", which returns to the cover, and "SHARE THE HONEST NET", which is a plain labelled control that copies nothing and opens nothing.

## Second view — coalition home

Below the footer, separated by a clear break, sits the coalition's home page as a second stacked view on the parchment ground. It opens with the large serif statement "FAITH COMMUNITIES, ACTING TOGETHER FOR THE SEA." and two buttons, "Join the Coalition" and "Publications". Then, in order: a section headed "An invitation to the world's faiths"; a section headed "The Coalition" with four quiet links — Pledge, Register, Report, Stand together; a section headed "New from the Shoreline Covenant" with three publication cards titled "The Missing Blue", "The Honest Net", and "The Sea Vocabulary", each a labelled placeholder cover; a "Publications" list; a statistics band headed "Turning the Tide" showing the two figures exactly as written, "0+ faith organizations" and "0M+ people", never corrected or completed; and closing sections headed "Voices", "From the Sea Summit to the Climate Talks", and "Stay with us", the last carrying the same three-field signup pattern as the report page. Teal headings, pale yellow washes mixed from ochre and parchment, and small orange-toned arrows in ochre mark this view's slightly brighter register.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 1,401 started animations and the mobile capture at 390 by 844 recorded 435. Most of the desktop motion is scroll-linked rather than clock-based: text blocks, pull lines, chapter openers, and voice figures carry paired in-and-out animations whose recorded duration is the length of their scroll range, expressed as a percentage of the scroll timeline, so taller blocks travel over longer ranges. Implement these with a view-progress timeline: each block slips in over the first 12 percent of its range, holds, and slips out as it leaves. Clock-based effects — the pictogram fill, the tag settle, the string draw, the header label slide — carry ordinary millisecond durations. Anything marked not recorded must stay still or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Scroll | Chapter text blocks, pull lines, chapter openers | Block slips in: fades and rises into place, completing within the first 12% of its scroll range, then holds | Scroll range recorded 1.1–33.6 (median 7.5) percent of timeline, scaling with block height | linear |
| Scroll | Same blocks leaving the viewport | Block slips out as it exits, fill forwards | Scroll range recorded 0.9–27.8 (median 6.7) percent of timeline | linear |
| Scroll | Headline and pull-line words, one span per word | Each word fades and rises in sequence as the line crosses the viewport | Scroll range 14 percent of timeline per word | linear |
| Scroll | Voice and quotation figures | Figure slips in like the text blocks, completing within the first 12% of its range | Scroll range recorded 6.5–24.8 (median 11.9) percent of timeline | linear |
| Scroll | Fish pictogram marks in data blocks | Marks fade in one after another in a staggered wave, 5 ms apart, delays running 0–970 ms across a chart | 500 ms per mark | ease |
| Page load | Cover tag | Tag swings and settles into its hanging position | 840 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Page load | Cover red string | String draws itself from the fish's mouth to the tag | 650 ms | cubic-bezier(0.45, 0, 0.25, 1) |
| Scroll | Sticky header chapter label | Label slides to the new chapter name as each chapter band passes | 420 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Sticky header identity block | Identity fades as the bar changes state | 350 ms | ease |
| Scroll | Sticky header bottom rule | Rule deepens in colour when the publications area is reached | 400 ms | ease |
| Hover | Publication and text links | Underline colour deepens | 200 ms desktop, 180 ms mobile | ease |
| Scroll | Closing engraved fish tail | Tail drifts slowly across the whole scroll range of the closing section | Scroll range 100 percent of timeline | linear |
| Scroll | Chapter photograph bands | Parallax drift of the photograph under its title | not recorded | not recorded |
| Click | Header contents control | Menu opening behaviour | not recorded | not recorded |
| Click | Test option cards and summary card | Summary count and progress update | not recorded | not recorded |
| Hover | Download button and test option cards | Any hover change | not recorded | not recorded |

An earlier stylesheet inspection also measured a generic quote-block fade-up of 800 ms with cubic-bezier(0.4, 0, 0.2, 1), rising 20 to 25 px; the rendered capture supersedes it with the scroll-linked slip system above, so build the slip system and treat the 800 ms value as historical only.

## Responsive

The desktop layout was captured at 1440 by 900 and the mobile layout at 390 by 844. On mobile the single centred column remains, the three toolkit cards and the three commitment steps stack, the test summary card moves above the questions and stops sticking, the signup fields stack, and the header keeps only the wordmark, chapter label, and contents control. The mobile capture recorded the pictogram fill, the header label slide, the header rule change, the closing tail drift, and the link underline transition, but it did not record the scroll-linked slip, word, or voice animations, so whether those run identically on small screens is not verified; build them the same and let reduced-motion rules govern. Exact breakpoint widths, the small-screen size of the cover illustration and tag, and the chapter-band height on mobile were not recorded. Nothing may cause page-level horizontal scrolling at any width.

## What does not exist

- No consent or cookie banner, popup, newsletter prompt, chat widget, or floating consent icon.
- No video, no audio, no autoplay, and no sound toggle.
- No contents dropdown menu; the control is a static label.
- No invented answer text on the test option cards; they stay blank slots labelled Option A to Option D.
- No finding number or data figure in chapters 5 and 7, and no Finding 5 anywhere.
- No completed versions of the truncated cover subtitle, quotation, or footer line, and no corrected versions of the "0+" and "0M+" figures.
- No hover effect on the download button or the test option cards.
- No real photographs, illustrations, logos, or external assets; every image is a labelled placeholder box.
- No login, checkout, donation flow, comment thread, or search.
- No third-party award badge or floating ribbon on the page edge.

## Build

Build one self-contained page with the header, cover, toolkit cards, eight chapters in order, closing, test, commitment, signup, footer, and the coalition-home second view stacked below. Use only the seven measured hex values and typography described by character. Implement the scroll-linked slip, word, and voice reveals with a view-progress timeline so blocks arrive and leave with scrolling, the pictogram fill as a 500 ms ease fade staggered 5 ms per mark, the cover string draw and tag settle on load, and the sticky header label slide at 420 ms. Keep the test fully client-side: selecting options updates the summary count and progress segments as plain state changes, print and clear act locally, and nothing is transmitted. The signup form shows an in-place confirmation and sends nothing. All links anchor in-page or end in .example. Honour reduced-motion by settling everything immediately and stopping the tag swing and tail drift.

## Verify

Check the page top to bottom against this specification: cover labels, truncated subtitle, five tag questions, and both entry links; three toolkit cards with their exact link labels; eight chapters in order with the right labels, findings, captions, and figures, and no figure in chapters 5 or 7; the five responsibility tests and five calls with their deadlines; the truncated quotation; the six test questions with blank option slots and a summary that starts at "0 OF 6 ANSWERED"; the three commitment steps; the three signup fields; the truncated footer line; and the second view with its uncorrected "0+" and "0M+" figures. Confirm only the seven measured hex values appear, no font is named, no real brand, person, place, or domain appears anywhere, every contact ends in .example, and no consent banner exists. Scroll the full page slowly and confirm blocks slip in and out, words arrive in sequence, pictograms fill in a 5 ms stagger, and the header label renames each chapter; then enable reduced motion and confirm everything is settled and still. Finally, resize to a narrow phone width and confirm stacking, no horizontal scrolling, and a legible cover tag.
