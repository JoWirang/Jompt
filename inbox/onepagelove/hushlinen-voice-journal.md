---
title: Hushlinen Voice Journal
sourceUrl: https://talkpillowtalk.com
siteType: Health & Wellness
author: tole
tags: voice-journal, wellbeing-app, testimonial-wall, guided-conversations, soft-editorial
---

# Hushlinen Voice Journal

## Role

You are a front-end developer building the website of Hushlinen, a fictional voice-journalling companion app. The build is a single, soft, lowercase-feeling homepage that runs, in order: a minimal header floating over a full-bleed bedroom hero photograph, carrying only a small wordmark on the left and one pill-shaped call to action on the right; a large friendly headline low over layered hero artwork, with oversized background lettering rising in behind it; a pale cream feature section introducing the app as a calm, uncluttered companion, with three items covering recording and transcription in many languages, personal pattern insights, and a private on-device space; a deep-green testimonial section where three horizontal rows of quote cards drift slowly sideways, each card carrying a portrait disc and a first name; a centred app-download prompt; a research-backed guided-conversations section with five topic cards in one horizontal row and arrow controls at the sides; a frequently-asked list covering privacy, who may use the app, whether it replaces therapy, and what benefits to expect; and a black footer with contact, social, resource and career columns.

Add nothing beyond this specification: no shop, no checkout, no account area, no login, no search, no pricing table, no blog and no second page. Privacy and terms are represented only as inert footer links, not as separate documents. Every link and button is an inert placeholder unless this prompt says otherwise, and nothing can be submitted anywhere on the page.

## Goal

One self-contained page that feels like the last quiet minutes before sleep: a warm bedroom photograph, cream and deep-green grounds, salmon and coral accents, white cards and a black footer. Type is a soft, rounded, lowercase-feeling sans-serif throughout — a large friendly headline, medium section headings and small plain labels. Motion is slow and gentle: hero lettering rising in once on load, testimonial rows drifting at very long linear periods, a slight fade on hovered controls, and question panels that expand smoothly. Where a duration was not recorded, do not invent one: keep that element settled in its final readable state. All photography and portraits are labelled placeholder panels or initial-letter discs, never embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, people, topics, figures and copy written in this prompt. Do not substitute real names, real testimonials or real contact details anywhere.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills; tints and transparency of those seven are the only variation allowed.
- Type is described by character only. Do not name or load any proprietary font; use a generic rounded, humanist sans-serif stack in regular and bold weights.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element settled with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, suppress the hero lettering rise, stop all three testimonial rows, and show every section settled and fully opaque at once.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@hushlinen.example and the press address is press@hushlinen.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: warm bedroom photograph, rumpled linen and low lamplight".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Counts are fixed: three feature items, three testimonial rows on wide screens (two on narrow screens), five guided-conversation topic cards, five frequently-asked questions and four footer columns. Keep them consistent everywhere they repeat.
- The page must stay fully readable with scripting disabled: no section may stay blank waiting for a scroll trigger, and question answers must remain reachable.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Pale cream #efe6b1: the feature section ground, soft card tints on the green section, and warm highlight washes behind topic cards.
- Off-white #f8f8f8: testimonial and topic card grounds, primary type on the deep-green and black grounds, and the header pill fill.
- Deep green #405a53: the testimonial section ground, headline and body type on cream, and the footer-adjacent dark panels.
- Sage grey #919e92: secondary text, captions, portrait-disc fills and quieter footer links.
- Coral #ff8074: the primary call to action, topic-card accents, question chevrons and hover emphasis.
- Salmon #f2a594: softer accent washes, portrait-disc alternates, feature-item markers and the download prompt ground tint.
- Black #000: the footer ground and the deepest type on light grounds.

Borders are thin hairlines in sage grey at low emphasis. Corner rounding is generous: cards and panels are softly rounded rectangles, portrait discs and the header call to action are fully rounded pills or circles. Shadows, where used at all, are soft and derived from the deep green or black at low opacity; never introduce a new hue for them. Photography is represented by placeholder panels in the cream, salmon and sage tones with deep-green labels; do not introduce extra hues for them.

Typography by character: one soft, rounded, humanist sans-serif family in regular and bold weights carries everything. Headlines are large, friendly and set mostly in lowercase with tight leading; section headings are medium and bold; body copy is regular weight with generous line height; small labels are plain, sentence-case and quiet. Nothing is set in a monospaced or condensed face, and no label is shouted in capitals. Numerals in figures are tabular so counts align.

Layout character: full-bleed coloured sections with a wide centred column and generous vertical rhythm. The hero fills the first screen. The feature section centres its heading above three columns. Testimonial rows run edge to edge with no column constraint. Topic cards sit in one horizontal row that can overflow its column. Questions form a narrow centred list. The footer spreads four link columns across the width.

## Header and hero

The hero fills the first screen. Its background is a labelled placeholder panel filling the viewport: "Placeholder: warm bedroom photograph, rumpled cream linen, a low lamp and a phone resting face-down on the pillow". Layered over the photograph, behind the headline, sits oversized background lettering spelling a soft repeated word such as "hush hush hush" in off-white at low opacity; this lettering layer rises from a small downward offset and fades in once on load at the measured timing in the motion table, then rests.

A minimal header floats over the top of the hero with no bar, border or background of its own. On the left, the wordmark "hushlinen" in bold lowercase off-white type with a small coral dot after it. On the right, a single pill-shaped call to action labelled "start tonight" in deep-green type on an off-white fill, pointing to an in-page anchor. There is no navigation menu, no burger and no second header link at any width.

Low over the photograph, left-aligned within the centred column, sits the headline block: a huge bold lowercase off-white headline over two or three lines reading "say it out loud, then sleep on it", and beneath it a short supporting line: "A two-minute voice note before bed, transcribed on your phone, that quietly shows you what has been on your mind." Beneath the supporting line, a small quiet meta line reads "free to try · no account needed · works offline". The hero contains no form, no email field, no app-store badges and no scroll arrow; the photograph, lettering, headline and single pill are the whole of it.

## Feature section

A pale cream section. Centred at the top, a medium bold deep-green heading reading "a calm little companion" and a short centred lead line: "No feeds, no streaks, no audience. Just your own voice, kept kindly." Beneath, three columns, each with a small circular marker disc in salmon or coral carrying a simple drawn glyph (a microphone, a rising line, a closed padlock shape drawn in plain strokes), a bold deep-green item heading and two or three lines of body copy.

The three fictional items, in order: "speak, and it writes itself down" — recording and transcription in more than forty languages, handled on the phone so the words never travel; "notice your own weather" — gentle weekly pattern insights that surface recurring moods, people and worries without scoring or judging them; and "a room of your own" — a private, on-device space with no account, no feed and nothing shared unless the listener chooses to export it. The section renders settled: in the live character of the page its content appeared during scrolling, but no timing was recorded for that appearance, so nothing here waits, fades or rises on scroll.

## Testimonial wall

A deep-green section running full-bleed. Near the top, a centred bold off-white heading reading "how evenings sound now" with a short centred lead line in sage grey: "Short notes from people who talk to their pillow before they talk to anyone else." Beneath the heading, three horizontal rows of quote cards drift slowly sideways at the very long measured periods in the motion table: the first row travels one way, the second row travels the opposite way, and the third row — present only at wider sizes — travels the first way again. Each row is a repeated set of cards duplicated so the drift loops without a visible seam, and hovering a row pauses that row so a card can be read.

Each card is an off-white rounded rectangle carrying a short paraphrased-feeling statement in deep-green type, and beneath it a portrait disc — a sage or salmon circle with a single initial letter — beside a first name in bold and a small quiet detail such as a city or a habit. Twelve fictional cards repeat across the rows, with statements in the same gentle voice, for example: "I say the unsayable bit out loud and it loses its power by morning." (Mara — records after lights-out); "It noticed I only mention work on Sundays. That stung, then helped." (Jonah — Sunday worrier); "Two minutes, no typing, no audience. My head is quieter." (Priya — new parent); "The transcript caught a dream I would have lost by breakfast." (Tomas — vivid dreamer); "I talk through the argument before I have it. We argue less." (Elin — recently married); "No streaks to break. It forgives the nights I skip." (Sam — shift worker); "Hearing my own voice back made the worry sound smaller." (Noor — chronic overthinker); "My grandmother's language works too. That made me cry, in a good way." (Ana — bilingual household); "It is the first app that asks less of me, not more." (Felix — app minimalist); "I name one good thing a night. The list is longer than I thought." (Grace — gratitude sceptic); "Private enough for the real stuff. That is the whole point." (Omar — keeps a locked phone); "I fall asleep mid-sentence and it still keeps the thread." (June — falls asleep fast). No real person, quotation or portrait is referenced anywhere.

## Download prompt

A short centred band on the pale cream ground, or on a salmon tint wash of it. A bold deep-green line reading "tonight could be quieter" sits above a single large pill button labelled "get the app" in off-white type on coral, pointing to an in-page anchor. Beneath the button, a small quiet line reads "free for the first month · cancel in two taps". There are no store badges, no QR code, no phone mockup and no email field; the one button is the whole prompt.

## Guided conversations

A cream section. A bold deep-green heading reading "guided conversations, backed by research" with a lead line explaining, in paraphrase, that each short spoken exercise is shaped with sleep and relationship researchers and takes under five minutes. Beneath, five topic cards sit in one horizontal row that may overflow the column edge, with a circular arrow button at each side for stepping through the row; the arrows are inert placeholders in the build and the row may simply rest showing all five cards on wide screens.

Each card is an off-white rounded rectangle with a soft accent wash across its top in coral, salmon, sage, cream or deep green tints of the measured palette, a bold lowercase topic name, a one-line description and a small quiet duration label. The five fictional topics, in order: "unwinding the day" (a slow replay that lets the day finish — 4 minutes); "saying the hard thing kindly" (rehearsing a difficult conversation out loud — 5 minutes); "gratitude, specifically" (naming three concrete good moments — 3 minutes); "the worry parking lot" (setting tomorrow's worries down in one place — 4 minutes); and "letters you never send" (speaking the unsent letter, then letting it go — 5 minutes). No researcher, institution or study is named.

## Frequently asked questions

A narrow centred list on the cream ground, headed by a bold deep-green heading reading "questions, answered plainly". Five question rows are separated by hairlines; each row shows the question in bold deep-green type with a coral chevron at the right, and expands to reveal a short paraphrased answer at the measured timing in the motion table, the chevron rotating as it opens. Panels start closed; with scripting disabled the answers are simply present beneath their questions.

The five fictional questions and the shape of their answers: "is what I say really private?" — recordings and transcripts stay on the phone, nothing is uploaded, and export is always a deliberate choice; "who is this for?" — anyone whose head gets loud at night, with no diagnosis, account or subscription required to begin; "is this a replacement for therapy?" — plainly no; it is a journalling companion, and the answer signposts professional help for anyone struggling; "what will I actually notice?" — recurring themes, calmer evenings and a record of how worries change over weeks, with no scores or streaks; and "which languages does it understand?" — transcription in more than forty languages, including mixed-language notes, all processed on the device.

## Footer

A black footer. At the top, the wordmark "hushlinen" in bold lowercase off-white with its coral dot, beside a short line: "a quieter head, one voice note at a time." Beneath, four link columns in off-white and sage grey: "connect" (hello@hushlinen.example, press@hushlinen.example and a fictional phone number, +44 20 7946 0417); "follow" (three plain text social links pointing to .example addresses, with no icons copied from real platforms); "resources" (privacy, terms, accessibility and a help centre, all inert anchors); and "careers" (open roles and life at the studio, both inert anchors). The bottom bar carries the copyright line "© 2026 Hushlinen. Sleep well." on the left and "privacy" and "terms" links on the right. Footer links fade slightly on hover at the measured timing. There is no newsletter field, no address block beyond the fictional contact line and no back-to-top button.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. Rendered capture timings take priority, then measured stylesheet values, then script literals. Rendered capture passes at desktop 1440 × 900 and mobile 390 × 844 confirmed the measured values below: the lettering animation started once per viewport at 1200 ms with a 100 ms delay, the three desktop testimonial rows ran at 400000, 440000 and 900000 ms, the two mobile rows at 300000 and 340000 ms, and link/button opacity transitions started repeatedly at 200 ms. Anything without a measured value is marked not recorded rather than estimated.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Hero background lettering rises and fades in | Page load | Oversized background lettering layer behind the hero headline | 1200 ms | 100 ms | ease-in-out | Measured keyframe animation: the lettering rises from a small downward offset (about one percent of viewport height) and transparent to settled and opaque, holding its end state. It plays once and never repeats. |
| 2 | First testimonial row drifts sideways | Automatic, repeating | First row of quote cards on the deep-green wall | 400000 ms | 0 ms | linear | Measured infinite keyframe animation travelling one full repeated card-set width. The row is duplicated for a seamless loop, and hovering the row pauses it. |
| 3 | Second testimonial row drifts the opposite way | Automatic, repeating | Second row of quote cards | 440000 ms | 0 ms | linear | Measured infinite keyframe animation travelling one full repeated card-set width in reverse. Duplicated for a seamless loop; hovering pauses it. |
| 4 | Third testimonial row drifts sideways | Automatic, repeating | Third row of quote cards, wide screens only | 900000 ms | 0 ms | linear | Measured infinite keyframe animation travelling one repeated card-set width, starting from a negative offset so the row begins mid-set. The row is hidden below the tablet breakpoint; hovering pauses it. On mobile the two visible rows run at 300000 ms and 340000 ms instead, confirmed in rendered capture. |
| 5 | Links and buttons fade slightly | Hover | Header pill, download button and footer links | 200 ms | 0 ms | ease-in-out | Measured opacity transition declared for links and buttons generally. The shift is slight — a gentle softening, never a colour change or movement. |
| 6 | Question panel expands | Activating a question row | Frequently-asked answer panel and its chevron | 300 ms | 0 ms | ease | Measured maximum-height transition on the answer panel; the chevron rotates on its own slower measured timing of 800 ms. Panels start closed. |
| 7 | Feature section content appears | Scrolling into view | Cream feature section | not recorded | not recorded | not recorded | The section was observed first as a blank band with its content appearing during scrolling, but no measured timing maps to that appearance. Render it settled and fully opaque from load; do not invent a reveal. |
| 8 | Topic-card row stepping | Activating a side arrow | Guided-conversation card row | not recorded | not recorded | not recorded | Arrow controls exist beside the row, but no slide timing was recorded. The row may rest showing all five cards, or step plainly with no invented duration. |

No other motion exists. There is no parallax, no scroll-jacking, no counting-up statistics, no page-transition effect, no cursor follower and no autoplaying media. Anything not listed above rests in its final state from the moment the page loads. Under reduced-motion preferences the lettering appears settled, all three testimonial rows rest still, and question panels open without animation.

## Responsive

Responsive behaviour is claimed only where the measured stylesheet rules state it. A rendered capture at desktop and mobile sizes could not be completed for this specification, so the narrow layout beyond those measured rules is not verified; build to the description below, which follows the measured breakpoint rules and stacks every section in one column as width falls.

At desktop width: the header shows the wordmark and the single pill on one line over the full-screen hero; the headline sits low and left over the photograph with the background lettering behind it; the feature section shows its three items in three columns beneath the centred heading; the testimonial wall shows all three drifting rows edge to edge; the download prompt centres its single button; the five topic cards sit in one horizontal row with arrow buttons at the sides; the question list is a narrow centred column; and the footer spreads its four columns across the width.

At mobile width: the header keeps the wordmark and pill, smaller, with nothing else added; the hero headline wraps over more lines and stays low over the photograph; the three feature items stack in one column; the testimonial wall keeps two drifting rows and the third row is hidden, matching the measured rule that the third row displays only at or above the tablet breakpoint of 768 px and that the rows switch to their narrow-screen drift variants below it (300000 ms and 340000 ms linear for the first two rows respectively); the download button stays centred and comfortably tappable; topic cards step down to a horizontally scrollable row with one card dominant; questions stack full-width; and footer columns stack. Nothing scrolls horizontally except the intended testimonial and topic rows, and no text overflows its card.

## What does not exist

- No consent or cookie banner of any kind, and no popup, modal promotion, toast or newsletter prompt anywhere on the page.
- No shop, checkout, account, login, search, pricing table or booking interface.
- No working form, file input or submit button; every call to action is an inert placeholder.
- No embedded video, audio, map or social feed; all imagery is labelled placeholder panels and initial-letter discs, and no sound ever plays.
- No app-store badges, QR code or phone mockup in the download prompt.
- No navigation menu, burger or second header link; the header is a wordmark and one pill at every width.
- No real brand names, real people, real testimonials, real researchers or real contact details anywhere; every name, figure and address is the fictional one given in this prompt, and every address ends in .example.
- No parallax, scroll-jacking, counting-up numbers, cursor follower or page-transition effect.
- No second page; privacy and terms exist only as inert footer links.

## Build

Build one self-contained page with embedded styles and a small amount of embedded script for the question panels and the testimonial-row hover pause. Load no external fonts, images, scripts or stylesheets. Use a generic rounded, humanist sans-serif stack in regular and bold weights, set mostly in lowercase. Use only the seven measured hex values, with tints and transparency of those seven as the only variation. Render the bedroom photograph, layered hero artwork and any other imagery as labelled placeholder panels, and portraits as initial-letter discs. Keep all copy, counts and addresses exactly as written in this prompt, including the three feature items, three testimonial rows, five topic cards, five questions and four footer columns. Implement the motion table at its exact measured durations and delays; where a value is not recorded, do not invent one. Honour reduced-motion preferences by settling everything immediately. Make sure the page is fully readable and correctly laid out even with scripting disabled: no section may wait blank for a scroll trigger, and question answers must remain reachable.

## Verify

Check the finished page against this list before calling it done:

- The header floats over the hero with only the wordmark and one pill call to action; the hero is full-screen with the labelled bedroom placeholder, the rising background lettering (1200 ms, 100 ms delay, ease-in-out, once) and the headline low over the photograph.
- The cream feature section shows the centred heading and exactly three items — transcription in many languages, pattern insights and the private on-device space — rendered settled with no scroll reveal.
- The deep-green testimonial wall shows three drifting rows on wide screens at 400000 ms, 440000 ms and 900000 ms linear, the middle row travelling the opposite way, each row pausing on hover and looping seamlessly; below 768 px only two rows show, at 300000 ms and 340000 ms.
- Twelve fictional testimonial cards with initial-letter discs and first names repeat across the rows; no real person or quotation appears.
- The download prompt is one centred coral pill with its quiet meta line, and no store badges, QR code or form.
- Five fictional topic cards sit in one row with side arrows and no invented slide timing; each card carries its name, one-line description and duration label.
- Five questions expand over 300 ms with chevrons rotating over 800 ms, start closed, and remain readable with scripting disabled.
- Links and buttons fade slightly on hover over 200 ms ease-in-out, with no colour change or movement.
- The black footer shows the wordmark, the connect, follow, resources and careers columns, the fictional contact details and the copyright bar.
- At 1440 × 900 and at 390 × 844 the layout matches the responsive section, with no unintended horizontal scrolling and no overflowing text.
- No banner, popup, chat widget, working form, embedded media or external request exists anywhere on the page, and every address ends in .example.
