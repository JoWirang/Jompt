---
title: Velora Focus Studio
sourceUrl: https://www.timetorefokus.com/
siteType: Agency & Studio
author: tole
tags: agency, ai-chat, dark, immersive, landing-page
---

# Velora Focus Studio

## Role

You are a front-end developer building a single-screen, immersive agency experience. The page is not a scrolling marketing site. It is a staged, full-viewport application with four acts that share one dark stage: a loading sequence with a percentage counter and a glowing progress bar, an intro screen with an oversized uppercase headline and a push-to-start pill, a conversational library assistant with a prompt box and suggested questions, and an article-reading overlay plus a full-screen showreel overlay. A fixed bottom action bar, a circular speaking-avatar medallion, a sound toggle, and a custom difference-blend cursor persist across the acts. Build it as one self-contained page with plain HTML, CSS, and JavaScript. Every brand name, person, article title, and line of copy in this specification is fictional and must be used as written; do not substitute real-world names.

## Goal

Recreate the feeling of stepping into a design studio's thinking machine. The visitor first watches a short loading ritual, then lands on a bold statement screen, presses to start, and is greeted by a friendly assistant who invites a question about the studio's ideas. Suggested prompts and a side rail of article cards make the library browsable without typing. Opening an article blurs the conversation away and brings the reading panel forward. A showreel pill in the bottom bar opens a full-screen video placeholder. The whole experience should feel calm, dark, violet-lit, and deliberate, with motion that is slow, soft, and confident rather than bouncy. Nothing on the page scrolls as a document; panels scroll internally where needed, and scrollbars are hidden.

## Rules

- One viewport, no document scroll. The stage is exactly the height of the window at every size, and overflow is hidden on the stage.
- Use only the measured palette in section 1. Do not introduce additional accent colours, gradients beyond the ones described, or stock-photo imagery.
- All media are labelled placeholder boxes: a loading video placeholder, a speaking-avatar placeholder, a showreel placeholder, and article cover placeholders. Each placeholder shows a short centred label naming what belongs there.
- Sound is opt-in only. Nothing autoplays with audio. The sound toggle starts muted, and the enable-sound pill only appears as an invitation.
- The custom cursor replaces the native cursor on wide screens only. On touch and narrow screens the native behaviour returns and the custom cursor is hidden.
- Copy is fictional. Contact details, if shown, use .example addresses only, for example hello@velora.example.
- Motion timings come from the motion table in section 8A. Where the table says not recorded, choose a restrained default and do not claim a measured value.
- Keyboard access matters: the start pill, suggestion chips, article cards, back controls, and the prompt box must all be reachable and visibly focused, even though the native cursor is hidden on desktop.
- Reduced-motion visitors get the same content with fades shortened to near-instant and looping marquee and orbit motion paused.

# Replica Specification

## §1 Palette and type

The palette is a near-black stage lit by violet. Use at most these seven measured colours:

- Stage black: #161618 — the page background, loading screen, and overlay scrims.
- Primary violet: #7443ff — primary buttons, active states, and the glow family.
- Deep violet: #523aa9 — pressed and secondary violet states.
- Pale lavender: #ebe6ff — soft fills behind violet elements and light text tints.
- Sky accent: #7ed8ff — sparing highlights, focus rings, and small status dots.
- White: #ffffff — headline and primary text on the dark stage.
- Muted grey: #888891 — placeholder text, meta labels, and secondary copy.

Translucent whites are allowed as tints of white for card fills and hairlines, for example a white fill at roughly five percent opacity for article cards, rising on hover. The loading bar fill may glow with a violet-white shadow. Do not add warm colours; the only warmth comes from the placeholder media labels, which stay neutral.

Typography is a clean geometric-humanist sans with variable weight character: even stroke, open apertures, and a slightly condensed feel at display sizes. Use a system sans stack with those qualities; do not load a proprietary font. The display headline is uppercase, weight around 500, line-height 0.9, sized 7.625em on wide screens, stepping to 96px and then 64px at narrower widths. Section titles sit at 1.75em bold with 1.2 line-height and slight negative letter-spacing. Intro body text is 1.5em at 1.3 line-height. Chat and card body text is 0.875em to 1.25em. Meta labels are 0.75em, uppercase where they act as eyebrows, with 1.1 line-height. The loading percentage is huge: 6.625em, weight 400, letter-spacing -0.02em, line-height 1.1. Base font size caps at 1rem from 1440px upward so the em-based layout stops growing.

Radius language: small 4px corners on containers, 8px on primary buttons, 0.75em on article cards, 1em to 1.25em on the main window and loading screen, and fully round 500px pills for the start button, showreel button, and sound pill. Circles are used for the speaking medallion, cursor dot, and orbit dots.

## §2 Stage and persistent chrome

The stage fills the window with stage black. Inside it, a main window layer holds the current act and can gain rounded corners of 1.25em when overlays open, then return to square or top-rounded states. A bottom action bar, 6.25em tall on desktop, 100px on tablet, and 80px on small phones, sits absolute at the bottom with left and right clusters each capped at half the width minus 5em. The left cluster carries the wordmark; the right cluster carries the showreel pill. The bar starts translated down out of view during loading and rises into place. A circular speaking medallion, 5em across, sits above the bottom edge near the centre-right, holding a labelled avatar placeholder, with a soft pale-lavender shadow. It starts translated down 250 percent, or 500 percent on small screens, and rises when the assistant speaks. A sound toggle sits at the top right, inset 3.125em, at half opacity, becoming fully opaque on hover. The custom cursor is a 1.5em difference-blend ring with a centred dot that expands and fades its fill on interactive targets. A mobile top bar with a black-to-transparent gradient, 120px tall, appears only at tablet width and below so the wordmark stays legible over media.

## §3 Loading act

The loading act is a centred column on stage black with a 1em radius, a 3em row gap, and hidden overflow. At its heart is a 16:9 labelled video placeholder with a dark overlay. Beneath or over it, a thin progress track 15.4375em wide and 0.25em tall holds a glowing fill that grows from zero width; the fill carries a layered violet-white glow shadow. A giant percentage number sits low, around 29vh from the bottom on desktop and 27vh at tablet size, counting from 0 to 100. The wordmark and the start pill remain invisible during this act. When loading completes, the number, bar, and video fade and scale away, the intro act fades in, the bottom bar rises, and the enable-sound pill may slide down from above the stage inviting the visitor to turn sound on. The exact counter pacing is not recorded; keep the whole ritual under roughly three seconds and never block entry on media loading. If media fails, the counter still completes and the intro appears.

## §4 Intro act

The intro act is fixed over the whole stage in white text. Its wrapper is a flex row, space-between, vertically centred, holding the headline block on the left. The headline block is at most 34.5em wide, offset 2.125em from the top and 1.25em from the left on desktop, 56px at tablet size, and flush left with a 24px bottom margin on phones. The headline reads in two stacked lines, the second line carrying the studio name as a highlighted word: for example, "TIME TO" over "VELORA", set in the display size from section 1. Beneath it, a 1.5em supporting sentence explains the studio in one breath, for example: "Redefining the creative world with design, technology, and deep innovation." A push-to-start pill sits in the bottom bar area: a fully round outlined pill whose label repeats in a slow marquee, with the words spaced by 0.375rem padding on each side. Pressing it dismisses the intro and reveals the conversation act. A small back control and the sound toggle remain available. On phones the marquee text inside pills is hidden and the pill collapses to a compact round button of about 49px height, so the label must also exist as an accessible name.

## §5 Conversation act

The conversation act is the heart of the page. It begins invisible, non-interactive, and behind the intro, then fades forward. Its layout is a flex row with 2.5em side padding on desktop, 40px at tablet size, and none on phones. The main column is at most 32.9375em wide. At the top, a greeting block speaks first, for example: "Hello, human. I am the Velora assistant, here to help you wander our library of ideas." Below it, the prompt area asks "What do you want to explore?" and offers suggestion chips with fictional prompts such as "Tell me about value in this new digital world", "How do teams adopt new tools without the buzzwords?", and "Show me the case for slower, better design." The input is a roomy textarea, minimum height 6.25rem, maximum width 32.9375rem, 1rem padding, 0.5em radius, translucent white fill, muted grey text at 1.25em, and a violet caret. A round submit button sits with it; while an answer loads, an orbit loader of two violet dots, 2.5rem across, appears and the input text fades. Answers arrive as message blocks that rise from below with words staggering in line by line. Under an answer, a read-article link with an underlined label and a small arrow appears; the arrow nudges diagonally on hover. Form success and error states use friendly fictional copy, for example "Thank you. Your question is on its way." and "Something went wrong. Please try again."

## §6 Article rail and reading overlay

On desktop, a side rail occupies the right portion of the conversation act, at most 43vw wide, presenting article cards in a slider with a back arrow control centred vertically at the left edge, 24px in. Each card is a translucent white panel, 0.75em radius, 1.5em padding, at most 14.1875em wide in its compact form and full width in its large form, with a cover placeholder box, a date and reading-time meta line such as "October 26, 2022 · 5 min read", a bold title at 1.75em, and a short excerpt. Fictional article titles include "Onboarding your team to harness new tools", "Beyond the buzzword", "A new age of discovery beyond search", "Fighting the flood of generic content", and "Perfect meeting memory". An explore-all card closes the rail, inviting the visitor to browse the full library. The rail is hidden entirely at 991px and below; on smaller screens the articles are reached through the conversation instead. Opening an article blurs and fades the conversation top and input away, darkens the backdrop to near-opaque stage black, and brings the reading panel forward with its own internal scroll, a back control, title, meta line, and body paragraphs. Closing reverses the sequence and restores the conversation exactly as it was.

## §7 Showreel overlay and footer contact

The showreel pill in the bottom bar is 16.5rem wide and 3rem tall on desktop, outlined in stage black on light or white on dark depending on state, with bold 1.125em text and a repeating marquee label such as "PLAY" separated by small gaps; at tablet size it caps at 238px, and on phones it shrinks to a compact round button. It starts scaled to zero and transparent, then springs to full size once the intro settles. Pressing it opens a full-screen overlay containing a labelled showreel placeholder that fills the stage, with a back control and a sound control. Closing returns to the previous act without resetting the conversation. A contact block is reachable from the bottom bar and from the end of the article rail: a short invitation such as "Got hyped? Reach out." with one sentence about collaborating with ambitious brands, a primary violet button labelled "Let us work together", and the fictional address hello@velora.example. The contact block never appears as a separate page; it overlays or replaces the rail content.

## §7A Micro-interactions and states

Hover states are quiet. Article cards lighten their translucent fill over 500ms. The read-article arrow translates 5px right and 5px up. The sound toggle rises from half to full opacity over 500ms. The back arrow in the rail fades in only when the rail can move backwards. The cursor dot grows from its resting size toward a larger disc over interactive elements, its fill fading as it grows, over 500ms with a strong ease-out curve, and shrinks back when leaving. Primary violet buttons shift background colour over 300ms with an ease-in curve. The speaking medallion gains a deeper pale-lavender shadow over 500ms while the assistant is talking, and its inner avatar placeholder scales slightly larger than its circular mask so no edge gap shows. The enable-sound pill uses a blurred translucent stage-black fill with a white hairline border and a fully round radius; it never covers the headline. Suggestion chips rest as hairline-outlined pills and fill with pale lavender text on violet when chosen. The submit button disables while an answer loads, and the orbit loader replaces it visually so the visitor always sees progress. Empty submission shakes nothing and shows no error; it simply does nothing, matching the calm tone. Focus-visible rings use the sky accent at 2px with an offset, and they must remain visible against both the stage black and the violet fills. Disabled controls drop to muted grey and lose their hover response. Long article titles wrap to at most three lines before truncating with an ellipsis, and meta lines never wrap.

## §7B Content inventory

The fictional content set is small and fixed. One headline pair, one supporting sentence, one greeting, one prompt question, three suggestion chips, five article cards plus one explore-all card, one contact invitation, and scripted answers for each chip plus one fallback. Article excerpts are two sentences each, written in a plain, confident voice about design, technology, and working methods, with no real company, product, or person named. Dates and reading times are decorative meta, for example a five-minute read. The wordmark is the studio name in uppercase with generous letter-spacing. The showreel pill label repeats a single short word. The start pill label repeats a short invitation. Keep every label short enough that the marquee loop reads as texture rather than text to be read twice. Alt text for placeholder boxes names the intended media, for example "Showreel placeholder" and "Assistant avatar placeholder", so assistive technology describes the same layout sighted visitors see.

## §8A Motion Table

Motion was reconciled from rendered capture first, then measured stylesheet values, then script literals. Live visual observation was limited to fetched page text, so anything only a human eye could confirm is marked not recorded rather than guessed. Loader and spinner artifacts are excluded from the genuine motion described here: the two-dot orbit loader and a generic circular spinner family ran during loading and answer-waiting, and they are specified only as quiet waiting indicators in section 5, not as brand motion. No consent or cookie control exists on the page, and none was interacted with.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---:|---|---|
| Page load, looping | Pill label groups (start and showreel) | Marquee translateX 0 to -100 percent, reverse direction, infinite | 3500ms | linear | Rendered on desktop; hidden on mobile |
| Act changes, hovers, reveals | Panels, pills, toggles, cards | Opacity fades | 500ms | ease | Rendered on desktop and mobile |
| Cursor target enter/leave | Custom cursor disc | Width and height grow and shrink | 500ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered on desktop |
| Hover | Article card fill | Background colour lightens | 500ms | ease (stylesheet default) | Measured stylesheet |
| Hover | Sound toggle | Opacity half to full | 500ms | ease (stylesheet default) | Measured stylesheet |
| Hover | Speaking medallion | Shadow deepens | 500ms | ease (stylesheet default) | Measured stylesheet |
| Hover | Back-arrow icon | Transform nudge | 300ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Measured stylesheet |
| Hover | Primary violet button | Background colour shift | 300ms | ease-in | Measured stylesheet |
| Hover | Round icon button | Background and text colour shift | 400ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Measured stylesheet |
| Article open/close | Bottom bar slide and main-window corner radius | TranslateY and border-radius to 1.25em | 1000ms | Strong ease-out, custom curve | Script literal |
| Article open | Conversation top and input | Fade out with 10px blur; backdrop darkens | 750ms | ease | Script literal |
| Article open | Reading panel | Fade in from blur, delayed | 750ms after 1500ms delay | ease | Script literal |
| Answer submit | Waiting loader in, input text out | Opacity crossfade | 800ms | Strong ease-out | Script literal |
| Answer arrival | Message block | Rise from 100 percent below, fade in, 200ms delay | 500ms | Ease-in | Script literal |
| Answer arrival | Answer words | Rise and fade, staggered 100ms per word | 200ms each | Ease-out | Script literal |
| Answer complete | Read-article link | Rise and fade in | 200ms | Ease-out | Script literal |
| Loading counter | Percentage number and progress fill | Count 0 to 100, fill grows | not recorded | not recorded | Unobserved pacing |
| Intro entrance | Headline and supporting sentence | Reveal choreography | not recorded | not recorded | Unobserved |
| Showreel open/close | Full-screen overlay | Reveal and dismiss | not recorded | not recorded | Unobserved |
| Speaking state | Avatar medallion rise | Translate from below stage | not recorded | not recorded | Unobserved |
| Slider move | Article rail cards | Horizontal travel | not recorded | not recorded | Unobserved |

Keep the hierarchy honest in the build: rendered values are exact, stylesheet values are exact, script-literal values are exact, and not-recorded rows get a restrained fade or slide chosen by the builder without claiming it was measured. The dominant rhythm is 500ms fades under slow 3500ms marquees, punctuated by 750ms to 1000ms act transitions. Nothing bounces, nothing spins except waiting indicators, and no motion runs on scroll because the stage itself never scrolls.

## Responsive

Breakpoints measured in the stylesheet are 479px, 767px, 991px, 992px, 1440px, and 1600px. Above 1440px the base font size caps at 1rem. At 991px and below, the article rail and slider disappear, the mobile top bar gradient appears at 120px tall, the intro wrapper aligns to the start, and the headline steps down through 96px to 64px. At 767px and below, the speaking medallion starts further down, the bottom bar is 80px tall and nudged 8px below the edge, section padding tightens to 32px, and the conversation side padding drops to zero. At 479px and below, titles sit at 20px with 36px line-height for the 1.75em title, pill marquee text is hidden, and pills become compact round buttons. The custom cursor and hidden native cursor apply only at 992px and above. Touch targets stay at least 44px in the compact states. The stage never scrolls; the reading panel and message column scroll internally with hidden scrollbars at every size. Test at 1440 by 900 and 390 by 844 at minimum, plus one tablet width near 834px where the rail has just disappeared.

## What does not exist

There is no scrolling marketing page, no hero image grid, no pricing table, no team roster, no client logo wall, no testimonial carousel, no newsletter footer, and no cookie or consent banner of any kind; do not add one. There is no account system, no checkout, and no real chat backend: answers are scripted fictional responses matched to the suggestion chips, with a graceful fallback line for free-typed questions. There are no social feeds and no embedded third-party widgets. The showreel and avatar are placeholders, not real video. Sound never autoplays. Nothing links off the page except the fictional .example contact address.

## Build

Build one page with semantic landmarks: a main stage, a header wordmark, a nav-like bottom bar, a section per act, and dialogs for the reading and showreel overlays. Drive act changes with a small state machine in vanilla JavaScript: loading, intro, conversation, reading, showreel, contact. Use CSS custom properties for the seven palette colours and the radius scale. Implement the marquee with duplicated label groups translating on the X axis, the orbit loader with two dots on offset keyframe phases, and the cursor with pointermove positioning and difference blend. Split answer text into word spans for the stagger. Keep all animation on transform, opacity, and filter so the stage stays smooth. Provide visible focus rings in the sky accent. Respect prefers-reduced-motion by pausing loops and shortening fades. The page must work with JavaScript-driven media absent: placeholders are plain boxes with labels, so the layout is complete before any asset loads.

## Verify

Verify the loading act completes and hands over to the intro without input. Verify the start pill reveals the conversation, the greeting, chips, and input, and that the bottom bar and showreel pill are present. Verify each suggestion chip produces a scripted answer with the word stagger and a read-article link, and that free-typed text gets the fallback answer. Verify opening an article blurs the conversation and closing restores it, and that the showreel overlay opens and closes without losing conversation state. Verify the sound toggle never autoplays audio and flips its label and icon state. Verify at 390 by 844 that the rail is gone, the mobile top bar shows, pills are compact, and nothing overlaps the input. Verify keyboard-only completion of the whole journey with visible focus. Verify no consent banner exists anywhere, no real brand or person is named, the only contact address uses .example, and every colour on the page comes from the seven-colour palette.
