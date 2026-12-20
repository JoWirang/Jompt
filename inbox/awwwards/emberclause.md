---
title: Emberclause
sourceUrl: https://terms.so/
siteType: Tech & SaaS
author: tole
tags: contract-ai, gradient-hero, typewriter, demo-cards, minimal-saas
---

# Emberclause

## Role

You are a front-end developer building the website of Emberclause, a fictional minimal agreement-signing tool whose contracts are plain markdown written and edited in the browser. The site has two views. The homepage is the primary build: a minimal top navigation over a very tall dark-red gradient hero carrying small floating monospace phrases, a large headline that types itself in, and a white demo card at the hero's foot; then three stacked feature cards, each holding a small looping animated product demo with a pause button; then a "Start from any agreement" section, a closing section, and a plain footer with two link columns. The second view is a customer-stories page reached from the navigation: a typed heading, an intro line, two story cards, and the same footer. No real photography, video, or artwork is loaded anywhere: every product surface is a labelled placeholder box or a small mocked interface built from plain text and flat tones, and no video or audio element exists.

## Goal

The site should feel like a document that learned to glow. Almost everything is quiet black text on white in a single centred column, and all of the drama is spent in one place: the hero, a deep burgundy field that burns through bright orange-red and cools to off-white as it descends, with small typewriter-style phrases drifting around a large white headline that types itself out letter by letter and ends in a row of softly blinking dots. Below the hero the temperature drops: bordered white cards, pale grey-blue demo surfaces, small plain text, and tiny looping demonstrations of drafting, asking, and commenting, each pausable. Type splits into two voices: a clean plain sans-serif for headings, body copy, and interface text, and a small monospace for the floating hero phrases, so the page reads half product, half manuscript margin. Motion is quick and precise rather than theatrical: pieces fade in while rising a few pixels over a few hundred milliseconds with a strong ease-out curve, navigation colour and its pill highlight glide in a quarter of a second, demo elements arrive in small staggered steps, and only the blinking dots and the drifting phrases loop forever. Everything ends settled and fully readable.

## Rules

- Use only the fictional product name, company names, people, and copy in this prompt. Invent no further customers, statistics, prices, dates, awards, or contact details.
- Keep the palette to the six measured hex values below. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity. The hero gradient runs from the measured dark reds through a bright orange-red named in words only, cooling to off-white.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing; the two disclosed stand-in typing speeds are the only exception and are labelled as stand-ins wherever they appear.
- On load the hero headline types itself in at the disclosed stand-in speed, the blinking dots pulse at the measured 720 ms cycle with staggered delays, the floating phrases drift at the measured 1700 ms cycle, and the hero call-to-action chips arrive over 480 ms. The white demo card rests at the hero's foot.
- Each of the three feature cards contains a small looping animated demo that types at the disclosed stand-in speed and loops; each card's pause button genuinely pauses and resumes its own demo and nothing else.
- Content pieces reveal once as they enter view, fading in while rising about eight pixels over 240 ms (a few larger pieces over 300 ms), then rest fully visible. Nothing parallaxes, pins, or scrubs.
- Navigation links change colour over 250 ms on hover while a pill-shaped highlight glides behind them over the same 250 ms. Buttons shift their background over 150 ms and nudge over 160 ms. The only working movements between views are opening the stories view from its navigation link and returning via the asterisk-like logo; every other link and button is inert and navigates nowhere.
- No banner, consent prompt, popup, chat widget, video, or audio element appears anywhere.

# Replica Specification

## §1 Palette and type

Six measured colours carry the identity, three dark reds from the hero gradient and three blues from links and interface accents:

- `#3a0303` — near-black burgundy, the darkest measured stop at the top of the hero gradient.
- `#420603` — deep oxblood red, a measured mid stop of the hero gradient.
- `#4d0903` — dark ember red, the lightest of the measured dark stops, where the gradient begins to warm.
- `#005eeb` — strong signal blue, used for primary links and key interface accents.
- `#2563eb` — clear product blue, used for buttons and interactive highlights inside the demos.
- `#0083f5` — bright sky blue, the lightest measured blue, used sparingly for small accents and markers.

Everything else is a colour word, never a further hex value. The hero gradient descends from the measured burgundy through the measured ember red into a bright orange-red described in words only, then cools through a pale warm tint to off-white where it meets the page. Hero text is white. The page ground below the hero is white, body text is black, demo cards sit on a pale grey-blue ground, and small demo text is dark grey-black. Feature cards are white with a light grey border. The asterisk-like logo is white over the hero and black on light grounds. Placeholder labels sit centred on their panels in black or white at partial opacity, whichever reads against the tone.

Type works in two voices. The working voice is a clean, plain sans-serif: large and medium-weight for the hero headline and section headings, regular and small for body copy, navigation, demo text, and footer links. Headings are generous but never enormous; the hero headline is the largest text on the site and wraps across several lines in the centred column. The second voice is a small monospace, typewriter-style face used only for the floating hero phrases, set small and quiet so the phrases read as marginal notes drifting around the headline. Demo interface text is smaller still, plain sans-serif, like a real product surface shrunk into a card. Corners are generously rounded on the white demo card and the feature cards, moderately rounded on buttons and demo surfaces, and square on the page edges themselves. The whole layout is one centred column with wide white margins on large screens; nothing spans edge to edge except the hero gradient and the footer ground.

## Header

A minimal header sits at the top of both views, transparent over the hero on the homepage and plain white on the stories view. On the left is the logo: a simple asterisk-like mark, white over the dark hero. On the right are four small plain text links in a row: "Stories", "Pricing", "Log in", and "Sign up", the last set slightly apart as the primary action. The header is quiet furniture: no search field, no menu button on wide screens, nothing that sticks or shrinks on scroll; it scrolls away with the page like ordinary content.

Hovering a navigation link changes its colour over 250 ms with the easing cubic-bezier(0.77, 0, 0.175, 1), a smooth in-out glide, while a soft pill-shaped highlight behind the links slides and resizes to sit behind the hovered item, its width and position transitioning over the same 250 ms with the same easing. Moving the pointer away settles the highlight back and the colour returns over the same timing. Only two header elements actually go anywhere: "Stories" switches to the stories view, and the asterisk-like logo switches back to the homepage view. "Pricing", "Log in", and "Sign up" are inert; clicking them does nothing and navigates nowhere, and no pricing, login, or signup page exists behind them.

## Hero

The homepage opens with a very tall hero, several screens of gradient at its fullest, descending from near-black burgundy at the top through deep ember red into bright orange-red and finally cooling to off-white at its foot, where the white demo card waits. The composition is a single centred column: the headline in large white plain sans-serif, the floating phrases scattered around it at the margins, and generous empty gradient above and below, so the section feels like a held breath rather than a banner.

On load, the headline types itself out letter by letter: "Draft an agreement with AI. Ask it anything. Negotiate in the margins. You will never open a signing portal again." The typing runs at a disclosed stand-in speed of 40 ms per character; the true typing speed was not recorded, so this stand-in is a presentation choice, not a measured value, and the sentence takes several seconds to complete. At the end of the typed headline sits a small row of dots that blink in sequence: each dot pulses over a 720 ms cycle with ease-in-out keyframe easing, the dots staggered by 90 ms delays (0 ms, 90 ms, 180 ms, 270 ms, 360 ms), looping forever like a thinking indicator. The dots keep blinking after the headline finishes, a quiet cursor of thought at the end of the sentence.

Around the headline drift five small floating phrases in the monospace voice, white at partial opacity, each a fragment of a working day:

- "Bring on a contractor for the summer."
- "Consulting agreement, hourly, capped."
- "a one-page letter of intent"
- "Which agreements expire this quarter?"
- "What does our mutual NDA actually say?"

The phrases float gently and continuously, each completing a drift cycle over 1700 ms with the easing cubic-bezier(0.66, 0, 0.34, 1), an even in-out sway, looping without pause and slightly out of phase with one another so the field never moves in lockstep. This drift timing comes from the measured stylesheet; it is the hero's ambient motion and nothing else in the hero moves except the typing, the dots, and the arrival of the call-to-action chips, which fade in while rising over 480 ms with cubic-bezier(0.23, 1, 0.32, 1) shortly after load. Nothing in the hero is a link or a button beyond those chips, which are inert, and hovering the phrases or headline changes nothing. Under reduced motion the headline rests complete, the dots and phrases rest still, and the chips rest visible.

## Hero demo card

At the foot of the hero, where the gradient has cooled to off-white, sits a wide white rounded card, the first product surface on the page. Inside it, two short lines of plain dark text introduce the tool: "Start with what you need." and beneath it "A few details. A first draft." The card is otherwise a calm mocked interface: a pale grey-blue writing surface, small plain demo text, and quiet controls, presented as a labelled placeholder panel reading "Demo panel: drafting workspace" wherever real interface detail would go. Its pieces arrive in small staggered steps as it enters view: the agreement rows fade in while rising over 240 ms with cubic-bezier(0.23, 1, 0.32, 1), neighbouring rows delayed by 50 ms and 100 ms so they cascade rather than land together, and the wider drafting workspace settles over 400 ms with the same easing. A small "saved" marker and a comment-count chip fade and rise over 240 ms as part of the same arrival. The card does not accept typing, submit anything, or navigate anywhere; it is a still life of the product, and its only motion is that one staggered arrival, after which it rests.

## Draft with AI

Below the hero, on white, the first feature section opens with the heading "Draft with AI" in large black sans-serif and the body line "Draft, review, and refine agreements by chatting with AI." Beneath the text sits a bordered white card with generously rounded corners holding a small looping animated demo on a pale grey-blue ground, with a small pause button at the card's top-right corner. Inside the demo, a chat exchange plays on a loop: a question is typed into a composer, thinking dots pulse, and an answer settles in beneath. The demo types its line at a disclosed stand-in speed of 60 ms per character, holds, clears, and begins again; the true typing speed was not recorded, so the stand-in is a presentation choice, not a measured value. The composer's text area fades and shifts over 160 ms with cubic-bezier(0.23, 1, 0.32, 1) as lines change, the question and answer blocks fade in while rising over 240 ms with the same easing, and the thinking dots reuse the hero's 720 ms ease-in-out pulse with 90 ms staggered delays. The pause button genuinely pauses this demo mid-loop and resumes it on a second click; its background shifts over 150 ms with a plain ease on hover and it nudges over 160 ms when pressed. Nothing else in the card is clickable, and the demo never accepts real input.

## Ask your agreements

The second feature section mirrors the first: the heading "Ask your agreements", the body line "Ask questions and get answers from your agreements in seconds.", and a bordered white rounded card with a looping demo and a pause button at its top-right. This demo shows a question being asked of a stored agreement: the typed question reads "When does our agreement with Northwind renew?" It types at the same disclosed stand-in speed of 60 ms per character, the question composer glides into place over 400 ms with cubic-bezier(0.77, 0, 0.175, 1), and the answer stack beneath fades in while rising over 240 ms with cubic-bezier(0.23, 1, 0.32, 1). A citation marker and a highlighted clause follow: the clause highlight sweeps in by clip-path over 300 ms with cubic-bezier(0.77, 0, 0.175, 1) while its background colour settles over 200 ms with a plain ease, and a small demo cursor glides across the surface over 500 ms with cubic-bezier(0.77, 0, 0.175, 1), fading in and out over 200 ms as it comes and goes. The loop then resets and plays again. The pause button pauses and resumes this demo only, with the same 150 ms hover background shift and 160 ms press nudge as the other cards. The demo is a labelled placeholder surface where fine interface detail would go, reading "Demo panel: question and answer", and it accepts no real questions.

## Comment with counterparties

The third feature section completes the trio: the heading "Comment with counterparties", the body line "Negotiate in the document, not in email threads.", and the same bordered white rounded card with a looping demo and a pause button at its top-right. This demo shows a document under negotiation. Its visible text reads "Design services agreement", "Studio Vale & Northwind", and "$12,000", set in small plain demo type on the pale grey-blue ground. A comment thread assembles beside the document: the thread and its replies fade in while rising over 240 ms with cubic-bezier(0.23, 1, 0.32, 1), a comment composer arrives over 240 ms, an empty-state note gives way to the first comment, a comment-count chip ticks in over 240 ms, and a resolved marker settles over 240 ms as the exchange closes. The demo cursor glides over 500 ms and fades over 200 ms as in the previous card, and the whole sequence loops. Typing inside the demo runs at the disclosed stand-in speed of 60 ms per character, labelled a stand-in wherever it appears. The pause button pauses and resumes this demo only. Where fine document detail would go, the surface is a labelled placeholder panel reading "Demo panel: document with comments"; no real commenting, editing, or signing is possible.

## Start from any agreement

Below the three feature cards, a quieter text section carries the heading "Start from any agreement" and the body line "Use any agreement as a starting point, from a simple NDA to a complex master services agreement." There is no card, form, upload control, or button here; the section is two lines of type in the centred column with generous white space around them, a pause in the page's rhythm between the demonstrations and the close. Like the other content pieces, the heading and body reveal once as they enter view, fading in while rising about eight pixels over 240 ms with cubic-bezier(0.23, 1, 0.32, 1), then rest fully readable. Hovering changes nothing and nothing here is clickable.

## Closing section

The closing section returns to the argument of the hero with the heading "Never touch a signing portal again" in large black sans-serif, followed by the body line "Emberclause is a minimal agreement-signing tool. Agreements are markdown you write and edit in the browser;" — ending, as written, with a semicolon and no completion. Do not finish the sentence or add a following paragraph; the trailing semicolon is part of the page's character, a document still being drafted. The section sits on white in the centred column with the same one-time 240 ms fade-and-rise reveal as the other content pieces, and contains no button, form, or link. It is the last word before the footer, and it rests still once revealed.

## Footer

The footer is a plain white block with black text, separated from the closing section by white space rather than a rule. It opens by repeating the product line: "Emberclause is a minimal agreement-signing tool. Agreements are markdown you write and edit in the browser;" — semicolon and all. Below, two link columns stand side by side in small plain text. The first column is headed "Product" and lists "Sign up", "Log in", "Pricing", and "API docs". The second is headed "Company" and lists "Stories", "Contact", "Privacy", and "Legal". At the foot sits the copyright line "© 2025 Emberclause" and the contact address "hello@emberclause.example". Every footer link is inert and navigates nowhere, including "Stories" here; the working route to the stories view is the header link only. Footer links change colour over 250 ms with cubic-bezier(0.77, 0, 0.175, 1) on hover, matching the header. There is no newsletter field, no social row, no map, and no further legal text. The footer ends the page as quietly as the hero began loudly.

## Stories view

Choosing "Stories" in the header replaces the homepage with the stories view, keeping the same minimal header (now on white, the asterisk-like logo in black) and the same footer. The view opens with a large heading that types itself in on load at the disclosed stand-in speed of 40 ms per character: "Switching to Emberclause means faster drafting, negotiating, and closing." Beneath it, an intro line in regular body text reads "Read stories of companies who are using Emberclause to overhaul the way they make agreements." Below the intro sit two story cards in the centred column, bordered white rounded cards in the same style as the feature cards but still, with no looping demo and no pause button. The first card is headed "Harbourline Capital" with the line "How Harbourline Capital cut five days from its path to proposal." The second is headed "Slate Advisory" with the line "How Slate Advisory is using Emberclause to simplify commercial agreements." Each card carries the link text "Read the story", which is inert and opens nothing; no full story page exists behind either card. The cards reveal once as they enter view, fading in while rising over 240 ms with cubic-bezier(0.23, 1, 0.32, 1), and their media areas, where a photograph would go, are labelled placeholder panels in flat pale tones reading "Story panel: office still life". The asterisk-like logo returns the visitor to the homepage; every other header and footer link stays inert on this view exactly as on the homepage.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Thinking dots pulse | Load, continuous | Dots at the end of the typed headline and in demo thinking states | Dots blink in sequence, looping forever | 720 ms | 0 / 90 / 180 / 270 / 360 ms staggered | ease-in-out per keyframe | home-opening-dot |
| Floating phrases drift | Load, continuous | Five monospace phrases around the hero headline | Phrases sway gently and continuously, slightly out of phase; timing from the measured stylesheet | 1700 ms | not recorded | cubic-bezier(0.66, 0, 0.34, 1) | orb-wave |
| Hero headline typewriter | Load | Hero headline, and the stories-view heading | Types out letter by letter over several seconds; true speed not recorded, built at the disclosed stand-in of 40 ms per character | not recorded | not recorded | not recorded | not recorded |
| Hero chips arrival | Load | Call-to-action chips in the hero | Chips fade in while rising, once | 480 ms | 0 ms | cubic-bezier(0.23, 1, 0.32, 1) | not recorded |
| Content reveal | Scroll | Headings, body blocks, cards, and demo pieces | Piece fades in while rising about eight pixels, once, then rests | 240 ms | 0 ms | cubic-bezier(0.23, 1, 0.32, 1) | not recorded |
| Large piece reveal | Scroll | Larger cards and panels | Piece fades in while rising, once, slightly slower than small pieces | 300 ms | 0 ms | cubic-bezier(0.23, 1, 0.32, 1) | not recorded |
| Demo row cascade | Scroll / loop | Agreement rows in the hero demo card | Rows fade in while rising in staggered steps | 240 ms | 0 / 50 / 100 ms staggered | cubic-bezier(0.23, 1, 0.32, 1) | not recorded |
| Drafting workspace settle | Scroll | Wide workspace surface in the hero demo card | Surface fades in while rising, once | 400 ms | 0 ms | cubic-bezier(0.23, 1, 0.32, 1) | not recorded |
| Question composer glide | Loop | Composer in the "Ask your agreements" demo | Composer glides into place | 400 ms | 0 ms | cubic-bezier(0.77, 0, 0.175, 1) | not recorded |
| Clause highlight sweep | Loop | Highlighted clause in the "Ask your agreements" demo | Highlight sweeps in by clip-path while its background settles over 200 ms ease | 300 ms | 0 ms | cubic-bezier(0.77, 0, 0.175, 1) | not recorded |
| Demo cursor glide | Loop | Small cursor inside the feature demos | Cursor glides across the demo surface and fades in and out over 200 ms | 500 ms | 0 ms | cubic-bezier(0.77, 0, 0.175, 1) | not recorded |
| Composer text change | Loop | Text area in the "Draft with AI" demo | Text area fades and shifts as typed lines change | 160 ms | 0 ms | cubic-bezier(0.23, 1, 0.32, 1) | not recorded |
| Feature demo typing | Load / loop | The three feature-card demos | Looping typed demonstration; true speed not recorded, built at the disclosed stand-in of 60 ms per character with a working pause button | not recorded | not recorded | not recorded | not recorded |
| Navigation hover colour | Hover | Header and footer links | Link colour glides to its hover state and back | 250 ms | 0 ms | cubic-bezier(0.77, 0, 0.175, 1) | not recorded |
| Navigation pill highlight | Hover | Pill highlight behind the header links | Highlight slides and resizes behind the hovered link, width and position together | 250 ms | 0 ms | cubic-bezier(0.77, 0, 0.175, 1) | not recorded |
| Button hover background | Hover | Pause buttons and demo buttons | Background colour shifts under the pointer | 150 ms | 0 ms | ease | not recorded |
| Button press nudge | Click | Pause buttons and demo buttons | Button nudges as it is pressed and settles back | 160 ms | 0 ms | cubic-bezier(0.23, 1, 0.32, 1) | not recorded |

Under reduced motion, the headline and stories heading rest complete, the dots and floating phrases rest still, reveals and arrivals rest fully visible, the demo loops rest on their final frame, and hover colour changes become instant state changes.

## Responsive

The layout was observed at a wide desktop size and a narrow phone size, and the same motion rendered at both: the 720 ms dot pulse, the 240 ms and 300 ms fade-and-rise reveals, the 250 ms navigation glide, and the demo sequences all ran on the narrow screen as on the wide one, with the page simply growing taller as the single centred column narrows. No breakpoint values are claimed, because none were verified. The build keeps one centred column at every width: the hero gradient stays full-bleed and tall, the headline wraps to more lines and scales down while keeping its typing and blinking dots, the floating phrases stay scattered around it without overlapping the text, the white demo card and the three feature cards go full-width within the column margins with their rounded corners, pause buttons, and looping demos intact, the two footer columns stack, and the stories cards stack in reading order. The header keeps the asterisk-like logo left and the four links right, shrinking their spacing on narrow screens; nothing is hidden, and no menu button appears. What happens at in-between widths was not verified beyond this single-column behaviour.

## What does not exist

- No cookie banner, consent prompt, popup, or chat widget anywhere.
- No video or audio element; all product surfaces are labelled placeholder panels or mocked interface text.
- No pricing, login, signup, contact, privacy, legal, or API page; those links are inert on both views.
- No full story page behind either story card; "Read the story" opens nothing.
- No real drafting, chatting, questioning, commenting, editing, or signing; the demos are loops and accept no input.
- No measured typing speed; the 40 ms and 60 ms per-character speeds are disclosed stand-ins, not recorded values.
- No completion of the closing sentence; it ends with its semicolon in both the closing section and the footer.
- No scroll motion beyond the recorded 240 ms and 300 ms fade-and-rise reveals; nothing parallaxes, pins, or scrubs.
- No hero motion beyond the typing, the 720 ms dots, the 1700 ms phrase drift, and the 480 ms chip arrival.
- No statistics, prices, awards, testimonials, or customer logos beyond the two fictional story cards.
- No further hex colours beyond the six measured values, and no proprietary typeface names.

## Build

Build two views in one page: the homepage and the stories view, switching between them when the header "Stories" link or the asterisk-like logo is activated. Use the six measured hex values exactly as given and colour words for everything else; the hero gradient runs from the measured burgundy and ember reds through a bright orange-red named in words to off-white. Set headings, body copy, navigation, and demo text in a clean plain sans-serif and the floating hero phrases in a small monospace. Render every product surface as a labelled placeholder panel in a flat pale tone or as mocked interface text, with labels centred at partial opacity. Implement only the recorded motion: the 720 ms ease-in-out dot pulse with 90 ms staggered delays, the 1700 ms cubic-bezier(0.66, 0, 0.34, 1) phrase drift, the 480 ms hero chip arrival, the 240 ms and 300 ms cubic-bezier(0.23, 1, 0.32, 1) fade-and-rise reveals with the demo rows staggered by 50 ms and 100 ms, the 400 ms workspace settle and question-composer glide, the 300 ms clause-highlight sweep with its 200 ms background settle, the 500 ms demo-cursor glide with 200 ms fades, the 160 ms composer text change, the 250 ms cubic-bezier(0.77, 0, 0.175, 1) navigation colour and pill-highlight glide, the 150 ms button hover background, and the 160 ms button press nudge. Type the hero headline and stories heading at the disclosed stand-in of 40 ms per character and each feature demo at the disclosed stand-in of 60 ms per character, looping, with each pause button genuinely pausing and resuming its own demo. Keep every other element settled, and honour reduced motion by resting everything in its final state.

## Verify

Check that the header shows the asterisk-like logo and the four links, that hovering a link glides its colour and the pill highlight over 250 ms, and that only "Stories" and the logo switch views. Check that the hero gradient descends from burgundy through orange-red to off-white, that the headline types in at the disclosed stand-in speed and ends in dots pulsing over 720 ms with staggered delays, that the five monospace phrases drift on the 1700 ms cycle, that the chips arrive over 480 ms, and that the white demo card rests at the hero's foot with its two lines and staggered row arrival. Check that the three feature cards appear in order with their headings, body lines, looping demos, and working pause buttons, including the Northwind question, the clause-highlight sweep, the demo cursor, and the design-services document with its comment thread. Check that "Start from any agreement" and the closing section follow, the closing sentence ending in its semicolon, and that content pieces reveal over 240 ms or 300 ms as they enter view. Check that the footer repeats the product line, carries the Product and Company columns, the copyright line, and the example contact address, with every footer link inert. On the stories view, check the typed heading, the intro line, the two fictional story cards with inert "Read the story" links, and the shared header and footer. Confirm no banner, video, audio, extra hex colour, proprietary typeface name, or invented copy appears anywhere, and that at a narrow width the single column holds with the same motion and nothing hidden.
