---
title: Movara
sourceUrl: https://stivio.ai
siteType: Tech & SaaS
author: tole
tags: image-to-video, ai-generator, upload-hero, credit-pricing, scroll-statement
---

# Movara

## Role

You are a front-end developer building the website of Movara, a fictional online tool that turns a still photograph into a short moving video clip with the help of an AI model. The build is one single long homepage; there are no other pages. From top to bottom it contains: a slim sticky header with an uppercase wordmark on the left, text navigation in the middle, and a sign-in line plus a pill button on the right; a split hero whose left half is a near-black panel carrying a large headline, one supporting sentence, a pale upload card with a dashed drop area and a motion-description field, and a small reassurance line, while the right half is a full-bleed media panel that drifts very slowly; a three-step "how it works" row; a six-card feature grid; a full-width near-black statement band whose large sentence brightens word by word as the visitor scrolls; a three-column use-case section with two plain statistics above the cards; a pricing section with a three-way billing toggle and three plan cards, the middle one dark and badged as most popular; a plain price list of six fictional generation models; a list of eleven frequently asked questions shown collapsed; a closing call-to-action band; and a multi-column footer. No real photography, video, logo artwork, or product screenshot is loaded anywhere: every image or moving-media area is a labelled placeholder box describing, in words, the picture or clip it stands in for. The upload control, the generate button, the sign-in controls, and every footer link are inert decoration; nothing is uploaded, generated, purchased, or signed into.

## Goal

The page should feel like a quiet, confident creative tool: warm off-white ground, near-black ink, cream text on the two dark bands, and colour used only in small, earthy accents — deep moss green and burnt terracotta, with warm stone greys for hairlines and card borders. The first screen is the strongest statement: a black panel of type and one pale card against a slowly drifting photographic panel, so the product's promise — a still image beginning to move — is felt before it is explained. Below the hero everything calms down into centred single-column sections, generous empty space, small uppercase labels, large regular-weight headlines, and white cards with muted grey text. Motion is restrained and mostly tied to arrival and scrolling: hero elements rise and fade in one after another on load, section blocks do the same as they enter view, the statement sentence lights up word by word with scroll position, the hero media drifts on a very long slow loop, and links simply change colour on hover. Nothing bounces, nothing spins for decoration, and nothing parallaxes beyond that one slow drift.

## Rules

- Use only the fictional brand, model names, prices, credit counts, statistics, and copy given in this prompt. Invent no further clients, testimonials, awards, dates, integrations, or contact details.
- Keep the palette to the six measured hex values listed in §1. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- No proprietary font names anywhere. Describe type by character only, as specified in §1.
- Every media area is a labelled placeholder box with a short written description of what it stands in for. Load no real image, video, icon font, or logo artwork; simple geometric marks drawn with CSS are allowed where a small symbol is specified.
- The upload area, motion-description field, generate button, billing toggle, pricing buttons, question rows, sign-in controls, and footer links are inert: they may show the hover colour changes specified in §8A, but they must not open a file picker, submit anything, change prices, expand answers, or navigate anywhere except the in-page anchors named in this prompt.
- The only contact address on the page is the fictional `.example` address given in the footer section. Add no other address, phone number, or social handle.
- Do not build any cookie banner, consent bar, privacy pop-up, newsletter form, chat widget, or notification toast. None of those exist on this page.
- Copy is reproduced exactly as written in this prompt, including punctuation and capitalisation. Do not complete, correct, or extend any sentence.

# Replica Specification

## §1 Palette and type

Measured colours — use exactly these six hex values and no others:

- `#1a1714` — warm near-black. The hero's left panel, the statement band, the dark pricing card, the closing band's dark elements, and primary text on light ground.
- `#345a40` — deep moss green. Small accents only: step numbers, selected toggle state, and the generate button's resting ground.
- `#4a7c59` — softer moss green. Hover state of the green accents and small highlights inside placeholder boxes.
- `#b4552d` — burnt terracotta. Used sparingly: the "Most popular" badge and one accent word or mark per dark band at most.
- `#c9bfae` — warm stone. Hairline borders on cards, the dashed upload outline at rest, and muted labels on light ground.
- `#d8cfc0` — pale warm stone. Card fills that sit below white, placeholder-box grounds, and the unlit words of the statement sentence before they brighten.

Everything else is a colour word: the page ground is a warm off-white, cards are white, text on the dark bands is cream, secondary text on dark is cream at reduced opacity, and secondary text on light is a muted warm grey. Shadows, where needed, are black at low opacity; never a tinted hex.

Type is described by character, never by name. Two voices only. Display voice: a clean, plain, humanist sans-serif at regular weight, set large with tight leading for the hero headline and section headlines — no bold display type anywhere, the size alone carries the emphasis. Interface voice: the same plain sans-serif family character at small sizes for navigation, buttons, labels, cards, and body copy. Section labels and the model price-list heading are short, uppercase, and letter-spaced. The wordmark is uppercase sans-serif followed by a small asterisk-like star mark. Body copy is small, relaxed in leading, and muted in colour; headlines are near-black on light ground and cream on dark.

## Header

A slim sticky header sits at the top of the viewport and stays there while the page scrolls. Left: the wordmark "MOVARA*" in uppercase, the star set as a small raised mark. Centre: three text links, "Studio", "How it works", and "Pricing", followed by "FAQ" — "How it works", "Pricing", and "FAQ" are in-page anchors to their sections below; "Studio" is inert. Right: a quiet "Sign in" text button and a dark pill button labelled "Open Studio", both inert. The header ground begins transparent over the hero and, once the page has scrolled, settles into a frosted off-white with a hairline bottom border; that change of background, border colour, and backdrop blur is a single smooth transition (see §8A). Navigation links rest in muted warm grey and darken to near-black on hover; the sign-in line and the pill button likewise shift colour on hover. On narrow screens the centre links disappear and a plain square menu button appears at the right; the menu button is inert and opens nothing in this build.

## Hero

The hero is a two-panel split filling the first screen. The left panel is warm near-black (`#1a1714`). Inside it, stacked with generous spacing: a large cream headline, "Photo to video AI — turn any still picture into a living, moving clip.", set at regular weight across roughly three lines; one supporting sentence in cream at reduced opacity, "Movara is an online photo to video AI generator. It animates product shots, portraits and old photographs"; then a pale cream upload card with softly rounded corners. Inside the card: a dashed-outline drop area labelled "Upload a photo" with the line "Click or drop your photo" and, beneath it, the small format note "PNG · JPEG · WebP"; below the drop area, a single-line field holding the placeholder text "Describe the motion — “slow camera push-in, hair moving in the wind…”"; a small note, "The video follows your photo's ratio"; and a full-width deep moss green (`#345a40`) button labelled "Generate". Under the card, one small muted line: "First video free · HD MP4 export · Failed runs auto-refunded". The whole left stack arrives in sequence on load — headline first, then the supporting sentence, then the upload card, then the reassurance line — each rising slightly and fading in with a short stagger (see §8A). The drop area's dashed border and ground warm on hover, and a small round dark icon disc inside it shifts and scales slightly; nothing is actually uploaded and the generate button does nothing.

The right panel is a full-bleed media placeholder box, labelled in words as a short looping clip of a runner crossing a seaside pier at golden hour, hair and jacket moving in the wind. The panel's inner layer is oversized beyond its frame on every side and drifts very slowly back and forth on a long alternating loop, so the still placeholder feels almost alive without ever revealing an edge (see §8A). There is no video element and no playback control; the drift is the entire effect. On narrow screens the two panels stack, text panel first, media panel below it at a shorter height.

## How it works — three steps

A centred section on the off-white ground. Headline: "How Our Photo to Video AI Works — Three Steps." Below it, a three-column row of plain steps, each with a small moss-green step number, a short title, and one muted sentence: "01 — Upload a Photo" with "Drop in a product shot, a portrait, or a scan from the family album."; "02 — Describe the Motion" with "Say what should move, in plain words — a slow zoom, drifting clouds, a turning head."; "03 — Download Your Clip" with "Take the finished HD MP4 and post it wherever the still used to go." The three blocks rise and fade in with a small stagger as the section enters view. The steps are static; there is no step interaction, progress indicator, or clickable state.

## What it does — six feature cards

A centred section. Headline: "What our photo to video AI actually does." Below it, a grid of six white cards, three across and two down, each with a hairline stone border, a short title, and one or two muted sentences: "Any Photo In" — "Product shots, portraits, illustrations, and scans of old prints all work as a first frame."; "Plain-English Motion Prompts" — "Describe the movement the way you would to a friend; no camera jargon required."; "3–30 Second Clips" — "Short loops for a feed, or a longer take for a product page hero."; "HD MP4, Ready to Post" — "Every finished clip exports as a clean high-definition MP4 file."; "Share Links That Last" — "Send a link to the finished clip that keeps working after you close the tab."; "Private by Default" — "Your photos are used to make your clip and nothing else." Cards arrive with the same staggered rise-and-fade as the steps. Cards do not lift, tilt, or change on hover in any recorded behaviour; they rest flat and settled.

## Statement band

A full-width warm near-black band holding one large cream sentence, set at display size across several lines: "Most photos never move. The product shot stays frozen, the portrait stays still, the memory stays paused. Movara takes the first frame and keeps it going." The sentence is split into individual words. As the visitor scrolls the band through the viewport, the words brighten one by one from pale warm stone (`#d8cfc0`) at low presence to full cream, in reading order, tied directly to scroll position: scrolling down lights more words, scrolling back up dims them again. Each word's colour change itself eases smoothly over a short interval so the lighting feels like a wave rather than a switch (see §8A). There is no button, image, or label in this band — the sentence is the entire section.

## Who uses it — use cases

A centred section. Headline: "Who uses our photo to video AI — from catalog shots to family albums." Directly under the headline, two plain statistics set side by side in large type with small muted captions: "1–5 min" captioned "from photo to finished clip", and "0" captioned "editing skills required". Below them, three white cards in a row, each with a small uppercase audience label, a title, and a muted sentence: "E-commerce Sellers" — "Product Photos That Sell Themselves." with "One catalog still becomes a slow turntable clip for the product page."; "Creators & Marketers" — "A Week of Video Content From One Folder of Images." with "Batch a folder of stills into a week of short moving posts."; "Everyone Else" — "Bring Old Photos to Life." with "A grandparent's portrait, a childhood snapshot — moving again, gently." Each card carries a small labelled placeholder box at its top describing its example clip in words: a rotating ceramic mug on a studio backdrop; a flat-lay of skincare bottles with drifting light; a faded family photograph whose subjects begin to smile and wave. The cards arrive staggered like the sections above and are otherwise static.

## Pricing

A centred section. Headline: "Photo to video AI pricing. Start free." One muted paragraph beneath it: "A 5-second photo to video run starts at 12 credits. Yearly plans grant every credit upfront — they never expire, no monthly cap. One-time top-ups never expire either." Below the paragraph, a pill-shaped three-way toggle with the options "One-time", "Monthly", and "Yearly"; "One-time" is shown selected, its segment filled dark with cream text, the other two resting muted. The toggle is inert in this build: hovering or clicking the other segments changes nothing, and the prices below never change.

Three plan cards in a row. First, a white card: "Free", price "$0", the word "forever" beneath it, the line "12 credits on signup", and an outlined button labelled "Sign in free". Second, the emphasised card: warm near-black ground with cream text, a small burnt-terracotta (`#b4552d`) badge reading "Most popular", the name "Pro", price "$17", the line "180 credits · up to 15 videos (5s each) · never expire", and a cream button labelled "Sign in to buy". Third, a white card: "Team", price "$54", the line "720 credits · up to 60 videos (5s each) · never expire", and an outlined button labelled "Sign in to buy". All three buttons are inert. The cards arrive with the staggered rise-and-fade as the section enters view and then rest settled; the dark card is not scaled up or offset — colour and the badge do all the emphasising.

## Model price list

Directly below pricing, a plain list section. Its heading is a small uppercase letter-spaced line: "WHAT A 5-SECOND PHOTO TO VIDEO COSTS — SIX AI MODELS". Beneath it, six full-width rows separated by hairline stone borders. Each row holds a model name on the left, a small muted note beside it where one exists, and a credit price right-aligned: "Aurora-3" — "audio optional" — "from 12 credits"; "Bramble 2.6" — "with audio" — "from 12 credits"; "Cinder H3" — no note — "from 12 credits"; "Aurora 2.6" — "audio optional" — "12 credits"; "Dune 2.5" — "audio optional" — "from 18 credits"; "Dune 2.0" — "audio optional" — "from 30 credits". The rows are static list items: no hover state, no selection, no link.

## FAQ

A centred section. Headline: "Photo to video AI, answered." Below it, a single column of eleven question rows separated by hairlines, each row holding one question in near-black text and a small plus mark at the right edge: "What is Movara's photo to video AI?", "Is there a free photo to video AI generator?", "Which AI model is best for photo to video?", "How long does the photo to video AI take?", "What does photo to video conversion cost?", "Do unused credits roll over?", "What if I run out of credits?", "What is your refund policy?", "Do I own the videos? Can I use them commercially?", "Do you train AI models on my photos?", and "What images work best for photo to video?" The rows are shown collapsed and are inert in this build: no answer text is supplied, none is invented, and clicking a row expands nothing. The plus marks are plain CSS-drawn symbols, not icon artwork.

## Closing call to action

A final centred band on the off-white ground, or set as a pale stone panel with rounded corners inset from the page edges. Headline: "Try photo to video AI free — bring your photo to life." One muted sentence beneath it: "Upload an image and the AI turns it into a video — an HD MP4 clip in minutes. Sign-in required" Two actions side by side: a dark pill button labelled "Make a video now", which anchors back up to the hero, and a quiet text link labelled "See pricing", which anchors to the pricing section. Nothing else lives in this band.

## Footer

A multi-column footer on the off-white ground, separated from the band above by a hairline. The left column holds the wordmark "MOVARA*", one muted sentence — "The photo to video AI for product shots, portraits and old photos. HD MP4, no watermark on paid plans" — and the contact line "hello@movara.example". To its right, four link columns with small uppercase headings. "Product": "Studio", "MCP", "Chrome extension", "Pricing", "Features", "How it works", "FAQ". "Use Cases": "Animate old photos", "Product image to video", "Logo animation", "Holiday AI video", "Selfie to video", "AI muscle video". "Models": "Cinder H3", "Dune 2.5", "Dune 2.0". "Legal": "Privacy Policy", "Terms and Conditions", "Refund Policy". Footer links rest in muted warm grey and darken on hover with the same short colour transition as the header links; every one of them is inert. A final hairline row at the very bottom carries the line "© Movara 2026" in small muted text.

## §8A Motion Table

Motion below is stated only where it was actually observed running in a rendered page or measured in the site's own styles. Anything not observed is written as "not recorded" and must not be invented.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Hero entrance | Load | Headline, supporting sentence, upload card, reassurance line | Each rises slightly and fades in, staggered in reading order, fill both | 700ms | 60ms / 160ms / 260ms / 360ms respectively | cubic-bezier(0.21, 0.47, 0.32, 0.98) | not recorded |
| Section entrance | Scroll into view | Step blocks, feature cards, use-case cards, pricing cards, section blocks | Rise slightly and fade in with a small stagger across each group, fill both | 700ms | 0ms–160ms across each group | cubic-bezier(0.21, 0.47, 0.32, 0.98) | not recorded |
| Hero media drift | Load, continuous | Oversized inner layer of the hero media panel | Slow drift back and forth inside its frame, alternating direction, infinite | 22000ms | 0ms | linear (ease-in-out per keyframe) | drift |
| Statement word brightening | Scroll | Individual words of the statement sentence | Words brighten from pale stone to full cream in reading order, tied to scroll position; each word's colour eases | 350ms per word | 0ms | ease | not recorded |
| Header settle | Scroll | Sticky header | Background colour, border colour, and backdrop blur transition as the page scrolls | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Link hover | Hover | Header links, footer links, sign-in line, pill buttons | Text or background colour darkens | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Upload drop-area hover | Hover | Dashed drop area inside the upload card | Dashed border colour and ground colour warm | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Upload icon nudge | Hover | Small round icon disc in the drop area | Shifts position and scales slightly | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Loading spinner | Load | Small circular loader glyph | Continuous rotation, infinite | 1000ms | 0ms | linear | spin |
| Sign-in overlay fade | Click | Centred overlay panel over a dimmed page | Fades in from transparent, fill both | 500ms | 0ms | linear | fade-in-up |
| Pricing toggle | Hover / click | "Monthly" / "Yearly" segments | No visible change recorded; "One-time" stays selected | not recorded | not recorded | not recorded | not recorded |
| FAQ rows | Click | Question rows | No expansion recorded; rows stay collapsed | not recorded | not recorded | not recorded | not recorded |
| Marquee / filmstrip rolls | — | — | Named in the site's styles but never observed moving; do not build | not recorded | not recorded | not recorded | not recorded |
| Breathing pulses | — | — | Named in the site's styles but never observed; do not build | not recorded | not recorded | not recorded | not recorded |

Notes on the table. The hero and section entrances are the page's main arrival motion: one shared 700ms rise-and-fade, staggered by delay, and once finished every element rests fully visible — nothing is left faded. The statement band's brightening is scroll-linked, not timed: the 350ms figure is each word's own colour ease, while how many words are lit is decided purely by scroll position. The hero drift is the only continuous ambient motion besides the small loading spinner; at 22000ms per pass, alternating, it should be barely perceptible moment to moment. The sign-in overlay fade was observed once, on a narrow viewport, after the sign-in control was activated; the overlay's contents were not recorded, so this build shows at most a plain centred placeholder panel with that fade, or omits the overlay entirely — it must not contain an invented sign-in form. Durations named in the site's styles for marquee, filmstrip, and breathing effects were never seen running on the rendered page, so they are excluded rather than reproduced.

## Responsive

The layout was observed at a wide desktop width and at a narrow phone width. On desktop the hero is the two-panel split, steps and use-case and pricing cards sit three across, and the feature grid is three across by two down; the page runs to roughly seven thousand pixels tall. On the phone width the centre navigation links are replaced by a square menu button, the hero panels stack with the text panel first and the media panel below, every card row collapses to a single column, the pricing cards stack with the dark Pro card between the other two, and the page runs considerably taller — roughly twelve thousand pixels. The headline steps down in size across the range. Exact breakpoint widths, container widths, and intermediate tablet behaviour were not recorded; choose sensible breakpoints that reproduce the two observed states and do not claim more precision than that. The statement band, model list, FAQ column, and footer columns all reflow to the single column without horizontal scrolling at the narrow width.

## What does not exist

- No cookie banner, consent bar, or privacy pop-up of any kind.
- No real video element, playback control, or loaded media file; the hero panel is a labelled placeholder with a slow drift.
- No working upload, file picker, drag-and-drop handling, or generation flow; the upload card and generate button are inert.
- No sign-in form, account system, or checkout; sign-in and pricing buttons are inert, and the one observed overlay has no recorded contents.
- No working billing toggle; prices never change and "One-time" stays selected.
- No FAQ answers and no accordion expansion.
- No marquee strip, filmstrip roll, or breathing pulse, despite those names existing in the site's styles; none was observed moving.
- No testimonials, client logos, press mentions, awards, or social proof strip.
- No newsletter form, chat widget, toast, or notification.
- No second page; every section lives on the one homepage, and footer links lead nowhere.

## Build

Build a single static homepage with semantic sections in the order given: header, hero, how-it-works, features, statement band, use cases, pricing, model list, FAQ, closing band, footer. Use the six measured hex values from §1 and colour words for everything else; add no other hex in any rule, shadow, or gradient. Set type by character only — a plain humanist sans-serif, regular-weight display headlines, small muted body copy, uppercase letter-spaced labels — and name no proprietary font. Every media area is a labelled placeholder box with its written description visible or available as its label. Implement the motion exactly as tabled in §8A: the staggered 700ms entrances on load and on scroll into view, the 22000ms alternating hero drift on an oversized inner layer, the scroll-linked word-by-word brightening with a 350ms colour ease per word, the 300ms header settle, and the 150ms/300ms hover transitions. Respect reduced-motion preferences by resting every element in its final visible state with the drift stopped. Keep all controls inert except the named in-page anchors. The page must hold together from a wide desktop down to a narrow phone with no horizontal scrolling.

## Verify

Check the finished page against this prompt point by point. Confirm the header wordmark, links, sign-in line, and pill button, and that the header frosts over on scroll. Confirm the hero split, the exact headline and supporting sentence, the upload card's labels and placeholder text, the reassurance line, and that the media panel is a labelled placeholder drifting slowly with no video element. Scroll the whole page and confirm each section arrives with the staggered rise-and-fade and rests fully visible, the statement words light in reading order and dim again when scrolling back, and the pricing toggle never changes the prices. Confirm the three plan cards with the dark badged middle card, the six model rows with their exact credit prices, the eleven collapsed questions with no answers, the closing band with its two anchors, and the four footer columns with the `.example` contact line and copyright row. Search the build for any hex value outside the six in §1, any proprietary font name, any real brand or model name, any contact address other than the `.example` one, and any cookie or consent element — all must come back empty. Finally, resize to a narrow phone width and confirm the stacked hero, single-column cards, menu button, and absence of horizontal scrolling.
