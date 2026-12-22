---
title: Nimbrel Commons — Stop Building Alone, Meet Your People
sourceUrl: https://catlabs.studio/
siteType: Business & Services
author: agot
tags: builder community, email capture hero, chat app mock, pixel globe, signup dialog
---

# Nimbrel Commons — Stop Building Alone, Meet Your People

## Role

You are a senior front-end engineer rebuilding a single-screen community landing page for a fictional builders' commons. The whole experience fits one hero: a sticky nav, a two-line display headline, an email capture pill, a short list of what members get, and a detailed mock of the community chat app with a rotating pixel globe tucked into its corner. A multi-step signup dialog carries the conversion flow. You work from this specification alone, with exact colours, sizes, durations and easings stated throughout, and you build one self-contained page with semantic HTML, one stylesheet and one script block.

## Goal

Recreate the warmth and tactility of a bone-white page with cobalt, ruby and butter accents, chunky pill controls with hard offset shadows, a pixel-textured display headline, and a living product mock: chat messages arriving one by one, a typing indicator blinking, a live-stream panel, floating pixel squares bobbing, and a fine-grained pixel Earth turning slowly with city lights. The page ends at a learn-more link; there are no further sections. Every name, message, channel and detail is fictional, invented in the spirit described here.

## Rules

- Fictional content only. The community is Nimbrel Commons; invent every member name, channel name, message and event title. No real community, company, city programme, person or social handle may appear.
- No video anywhere. The stream panel inside the app mock is a labelled placeholder panel with a gradient scene and a caption chip, never a media file or embed.
- Motion values are exact: use the millisecond durations, delays and easing curves in the motion table as written.
- Reduced motion is a first-class state: a global rule kills animation and transition, chat messages are simply present, and the globe renders one still frame.
- The signup dialog is a front-end demonstration: it validates, steps and confirms locally, sends nothing anywhere, and stores nothing beyond the current page session state needed to show the joined state.
- Accessibility: real form labels, focus-visible rings, dialog semantics with Escape to close, aria-pressed on toggle chips, and decorative pixels and globe marked aria-hidden.

# Replica Specification

## §1 Palette and type

Custom properties define the system. Ruby `#9a1618` and deep garnet `#630002` carry alerts, live markers and one accent card tone. Bone `#f9f5eb` is the page background. Cobalt `#153f93` with deep cobalt `#00317f` carries primary actions, checkmarks, the chat rail highlight and the globe ocean. Ink black `#101010` is text and borders. Butter `#ffefa7` fills primary buttons, badges and highlights; sand `#e5d378` is its hover state. Muted text is `#4a4740`, hairlines are black at 12 percent opacity, placeholder grey is `#8c887d`, and a mid blue `#5b84d6` appears in small decorative pixels and gradient thumbs. Radii are large 32px, medium 22px and small 14px; pills are 999px.

Two type families: a pixel-edged display face for headlines, numerals and the stream timecode, falling back to a free display serif or slab stack; and a clean grotesque sans for body and interface, falling back to Helvetica and Arial. Body text is 18px, line height 1.4, ink on bone. The hero headline is display face, weight 400, clamp(46px, 5.6vw, 88px) in its long two-line form, line height 0.88, letter spacing clamped between -3px and -1px, balanced wrapping, with the first line as its own block. At a 1920px viewport it renders near 77px with a 68px line height. Section-scale display text, used inside the dialog and thanks states, follows clamp(44px, 6vw, 88px) at line height 0.92. Lede paragraphs are clamp(18px, 1.6vw, 22px), line height 1.4, muted, maximum 34 characters per line in the hero. Labels are 12px bold uppercase with 0.06em tracking. Interface text inside the app mock runs 13px to 15px.

The page container is at most 1280px wide with horizontal padding clamp(20px, 4vw, 48px). The hero pads clamp(28px, 5vw, 64px) at the top and clamp(32px, 4vw, 56px) at the bottom in its solo form. The hero grid is two columns in a 1.05 to 1 ratio with a clamp(32px, 5vw, 72px) gap, vertically centred, tightening to a 28px gap in the solo layout.

## §2 Sticky nav

The nav sticks to the top with a bone background at 82 percent opacity, a 14px backdrop blur with 1.4 saturation, and a transparent bottom border that gains the hairline colour once the page scrolls more than 8px, transitioning border colour over 300ms. Inside, a fictional wordmark placeholder sits left — a small pixel-square mark plus the words Nimbrel Commons — and the right side holds an underlined text link, "About the lab", with 4px underline offset and 1.5px thickness, turning cobalt on hover, plus a dark pill sign-up button. Pills share a base style: inline-flex, centred, 10px gap, bold text, 999px radius, transition of transform 200ms on cubic-bezier(0.2, 0.7, 0.2, 1) with background and shadow at 200ms, and an active press scale of 0.97. The dark pill is ink background, bone text, 12px by 20px padding, 15px text, turning cobalt on hover.

## §3 Hero copy and email capture

The left column opens with the two-line headline in the spirit of "Stop building alone." then "Meet your people.", the second line optionally tinted cobalt. A lede paragraph explains the community in two sentences: people building businesses, art, apps and wild ideas, joinable from anywhere, with an application route for an in-person cohort at a fictional studio. No real place, date or programme name appears; keep dates generic or omit them.

The email capture is a white pill bar, maximum 520px wide, 1.5px ink border, 6px inner padding, 8px gap, and a hard offset shadow of 0 6px 0 in ink. On focus-within the border and shadow turn cobalt over a 200ms box-shadow transition. The input is borderless, 18px text, 14px by 8px padding with 18px left padding, placeholder in `#8c887d` reading like a sample address on a placeholder domain, written so the domain is never sentence-final. The submit button is a butter pill with an inset 1.5px ink ring, 14px by 24px padding, 17px bold text, turning sand on hover. A honeypot field sits off-screen for form realism. Beneath, a 14px muted fine-print line notes that joining is free, and an error line in ruby appears only when validation fails.

On successful submit the capture bar is replaced by a thanks pill: butter background, 999px radius, 16px by 22px padding, maximum 520px, confirming the visitor is on the list and offering a bold continue action with an arrow that slides 4px right on hover over 200ms. A checklist under the form lists four member benefits — community of builders and founders, exclusive programming, an in-person cohort by application, access to partner tools, and free membership; choose four — each row 16px medium text with a 12px gap and an 18px cobalt rounded square holding a butter check drawn as an inline SVG path. Below the checklist, a "more" block stacks two text links: "Learn more about the lab" with a right arrow that translates 4px on hover over 200ms, bold 16px, turning cobalt; and a muted social follow link with a small 18px outline icon. The page ends here.

## §4 The app mock stage

The right column is a stage, maximum 560px wide, 500px tall on desktop, holding a mock community app window offset inside it. The window is white, 1.5px ink border, 32px radius, hidden overflow, with a hard cobalt offset shadow of 10px 10px 0 plus a soft 30px 80px blur shadow, inset 0 0 4 percent 4 percent within the stage. Its title bar is bone, 12px by 16px padding, hairline bottom border: three 10px dots in ruby, sand and 18 percent ink; a 14px muted title naming the fictional community with a bold channel suffix; and a right-aligned live pill, 12px bold uppercase ruby text with an 8px ruby dot pulsing a soft ring.

The body splits into a 172px ink rail and a flexible main column. The rail lists channel groups in 13.5px text, muted bone at reduced opacity, with 12px uppercase group headings in `#8c887d`, channel rows padded 6px by 8px with 8px radius, and the active channel highlighted with a 12 percent bone wash and bold bone text. Invent channel names in the spirit of welcome, live sessions, show your work, ask anything, find a collaborator, plus three fictional chapter channels. The main column pads 12px with 10px gaps: a stream placeholder panel taking 36 percent of the height, 14px radius, dark gradient scene with a centred label, a ruby LIVE chip top-left in 12px bold uppercase, and a caption chip bottom-left on 72 percent ink naming a fictional fireside session. Below it the chat stream, bottom-anchored, masked to fade at the top 34px, holding four messages and a typing row. Each message is 14px text with a 30px rounded-square avatar in a per-person accent colour holding two initials, a bold 13.5px name, and a message line in near-black; one message carries an attachment chip with a 34px by 24px cobalt gradient thumbnail. Messages start at opacity 0 translated 8px down and arrive one by one. The typing row is three 6px dots in a bone pill, blinking in sequence. A composer pill closes the column: 1.5px border at 20 percent ink, muted placeholder text inviting a greeting, and a 30px cobalt circular send button with a white up arrow.

Three decorative pixel squares float around the stage: a 26px cobalt square top-left, a 16px ruby square top-right, and a 20px sand square bottom-centre, each 6px radius, bobbing on different cycles. The pixel globe overlaps the stage's lower-left corner: a circular canvas 38 percent of stage width, offset -7 percent left and -10 percent bottom, with a soft drop shadow, drawn pixelated with hard edges.

## §5 Pixel globe

The globe is a canvas rendering a fine-grained pixel Earth: cobalt ocean, bone land, butter city lights and one ruby home city, ink edge shading, tilted 18 degrees. It rotates at 4 degrees per second, one full turn every 90 seconds, starting centred on the home region. Each map pixel renders near 1.7 CSS pixels so the grain stays fine without shimmer; device pixel ratio is capped at 2. Roughly thirty fictionalised city lights glow, the home city in ruby and the rest in butter. The animation runs on requestAnimationFrame, pauses when the canvas leaves the viewport or the tab hides, and resumes on return. Under reduced motion it draws a single still frame and never rotates. The canvas is decorative and aria-hidden, with the stage carrying a text alternative describing the mock.

## §6 Signup dialog

Clicking sign up, or continuing from the thanks pill, opens a native dialog, maximum 640px wide, transparent background, backdrop ink at 55 percent with a 4px blur. The form card is bone, 1.5px ink border, 32px radius, padding clamp(24px, 3vw, 40px), hard butter offset shadow 10px 10px 0, scrolling internally past the viewport height. On open the card pops: from translateY 20px scale 0.96 opacity 0 to rest over 350ms on cubic-bezier(0.2, 0.9, 0.3, 1.2), a slight overshoot. Each step has a header row with a display-face heading near 54px and a circular close button, a muted sub-line, and fields.

Step flow: first an email step with a continue button; then a path choice between the in-person cohort and the online community as two selectable option cards, with a note that cohort applicants join the online community too and a closed-applications note kept generic; then profile step one of two collecting full name, a chip group for what best describes the visitor, and location with conditional region or country selects; then step two of two with interest chips, a build-link input, social handle chips with prefixed inputs, and a free-text area. Progress text reads "1 of 2" and "2 of 2"; back links return to the previous step; a done step confirms the waitlist place with share and follow actions. Revealed conditional fields animate in from opacity 0 translateY -6px over 280ms on cubic-bezier(0.2, 0.7, 0.2, 1).

Fields: labels are bold questions; inputs are white, 1.5px border at 25 percent ink, 14px radius, 14px by 16px padding, 17px text, transitioning border colour and shadow over 200ms, focusing to a cobalt border with a 4px cobalt ring at 15 percent. Chips are white pills, 1.5px border, 10px by 16px padding, 15px text, transitioning all properties over 180ms, inverting to ink background with bone text when pressed. Invalid fields gain ruby borders and a 14px ruby error message; submitting with errors scrolls the first invalid field to centre smoothly and focuses it. While a step saves, the submit button disables, shows a spinning ring, and the card is marked busy; the spinner rotates 700ms linear infinite, slowing to 1400ms under reduced motion where it is the one animation allowed to continue. Escape and backdrop click close the dialog unless a save is in flight; focus lands in the first field 30ms after opening.

## §7 States and small print

A joined state persists for the session: returning to the page shows the thanks pill instead of the capture bar and tightens the more block margin. A signed-up state swaps cohort calls to action. The share action copies a fictional invite link and flashes a copied confirmation for 2500ms. Form submissions simulate latency with short timers near 800ms to 900ms before advancing, so busy states are visible but never blocking for long. Nothing leaves the browser.

## §8A Motion Table

Evidence labels: CDP means measured in a rendered browser capture of the reference page; CSS means taken from a stylesheet declaration; JS means taken from a script literal or timer. CDP outranks CSS, which outranks JS. Note that the capture reports keyframe animations with a linear source easing; where the stylesheet declares a cubic-bezier for the same animation, the stylesheet easing is the one to implement and both facts are recorded.

| # | Element and trigger | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Evidence |
|---|---|---|---|---|---|---|---|---|
| 1 | Chat messages, page load, four messages | opacity 0 translateY 8px → opacity 1 translateY 0, forwards | 500ms each, delays 400ms, 1300ms, 2200ms, 3100ms | cubic-bezier(0.2, 0.7, 0.2, 1) per CSS; CDP source easing linear | None, inside app mock | CSS keyframes; free alternative is the same CSS | Messages present at full opacity, no transform | CDP msgin 500ms at four delays; CSS easing |
| 2 | Typing dots, continuous | opacity 0.25 → 1 → 0.25 | 1200ms cycle, dot delays 0ms, 200ms, 400ms | ease per keyframe stops 0/40/80/100 percent | None | CSS keyframes; free alternative is the same CSS | Dots static at full opacity | CDP blink 1200ms at three delays |
| 3 | Floating pixel squares, continuous | translateY 0 rotate 0 → translateY -12px rotate 8deg at midpoint | 5000ms cobalt, 6000ms ruby reversed, 7000ms sand, infinite | ease-in-out | None | CSS keyframes; free alternative is the same CSS | Squares static | CDP bob 5000/6000/7000ms; CSS ease-in-out |
| 4 | Live dot ring, continuous | box-shadow ring 0 → 10px fading out | 1600ms cycle, infinite | ease per keyframe stops | None | CSS keyframes; free alternative is the same CSS | Static dot, no ring | CSS rec 1600ms |
| 5 | Dialog card pop, dialog open | translateY 20px scale 0.96 opacity 0 → rest | 350ms, 0ms delay | cubic-bezier(0.2, 0.9, 0.3, 1.2) per CSS; CDP source easing linear | Fixed dialog, page scroll locked by modal | Native dialog plus CSS keyframes; free alternative is the same CSS | Card appears instantly | CDP pop 350ms; CSS easing |
| 6 | Conditional field reveal, step interaction | opacity 0 translateY -6px → rest | 280ms, 0ms delay | cubic-bezier(0.2, 0.7, 0.2, 1) | Inside dialog card scroll | CSS keyframes; free alternative is the same CSS | Instant reveal | CSS reveal 280ms |
| 7 | Pill buttons, hover and press | background ink → cobalt or butter → sand; press scale 1 → 0.97 | 200ms, 0ms delay | cubic-bezier(0.2, 0.7, 0.2, 1) for transform | None | CSS transitions; free alternative is the same CSS | Instant colour, no scale | CDP pill background 200ms; CSS transform curve |
| 8 | Capture bar focus-within | shadow 0 6px 0 ink → 0 6px 0 cobalt, border ink → cobalt | 200ms, 0ms delay | ease (default) | None | CSS transition; free alternative is the same CSS | Instant shadow change | CDP capture box-shadow 200ms |
| 9 | Nav border, scroll past 8px | transparent → hairline ink 12 percent | 300ms, 0ms delay | ease (default) | Triggered by scroll position, sticky nav | JS scroll listener plus CSS transition; free alternative is the same pair | Instant border | CSS 300ms; JS threshold 8px |
| 10 | Text link arrows, hover | translateX 0 → 4px | 200ms, 0ms delay | ease (default) | None | CSS transition; free alternative is the same CSS | Arrow static | CSS 200ms |
| 11 | Chips, hover and press | border 25 percent ink → ink; pressed inverts to ink fill bone text | 180ms, 0ms delay | ease (default) | Inside dialog | CSS transition; free alternative is the same CSS | Instant inversion | CSS 180ms |
| 12 | Inputs, focus | border 25 percent ink → cobalt with 4px ring | 200ms, 0ms delay | ease (default) | Inside dialog | CSS transition; free alternative is the same CSS | Instant ring | CSS 200ms |
| 13 | Pixel globe rotation, continuous while visible | longitude advances 4 degrees per second, 90s per turn | Continuous, pauses off-screen or hidden tab | linear | Pauses via intersection observer | Canvas plus requestAnimationFrame; free alternative is the same canvas code | One still frame, no rotation | JS speed 4 degrees per second |
| 14 | Save spinner, step submit | rotate 0 → 360deg | 700ms cycle infinite; 1400ms under reduced motion | linear | Inside dialog button | CSS keyframes; free alternative is the same CSS | Slowed spinner continues | CSS spin 700ms, reduced 1400ms |
| 15 | Simulated save latency, step submit | busy state → next step | 800ms to 900ms timers | n/a | Inside dialog | JS timers; free alternative is the same timers | Same timing, no other motion | JS timers 800/900ms |
| 16 | Share confirmation flash | label → copied message → label | 2500ms hold | n/a | Inside dialog done step | JS timer; free alternative is the same timer | Same timing | JS timer 2500ms |

Global reduced-motion rule: one media query sets animation none, transition none and scroll behaviour auto on every element, with the two documented exceptions that chat messages are forced visible and the save spinner continues at the slower 1400ms cycle. The globe checks the same preference in script and renders still.

## Responsive

Breakpoints: 1060px, 960px, 760px, 640px and 560px. At 960px and below the hero grid becomes one column with the app stage ordered after the headline block, stage height 500px, window inset 14px 10px 0 0, and the globe shrinking to 28 percent width offset -14px left and -44px bottom. At 560px the stage is 380px tall, the rail disappears entirely so the main column takes the full window width, the app title drops to 13px, nav gaps tighten to 14px, and the capture bar stacks vertically with a 14px radius, full-width input and a 16px radius button. At 640px the long part of the nav text link hides, leaving the short label. The globe at phone width is a fixed 96px circle at the stage's top-right instead of the lower-left. The dialog keeps 24px viewport margins and internal scrolling at every size; two-column field rows collapse to one column at 560px. At 390px width there is no horizontal scrolling, the headline sits near its 46px floor, and the thanks pill wraps within the container.

## What does not exist

No sections below the hero: no feature grid, no gallery, no pricing, no footer sitemap, no blog, no testimonials wall, no logo strip, no ticker or marquee on this page, no sticky bottom bar, no lightbox, no video, no real chat connection, no account system, no password field, no payment, and no external requests of any kind. The app mock is not interactive beyond its ambient animation; its composer, channels and stream panel are scenery. The dialog never sends data. There is no dark mode; bone is the only background.

## Build

Build one HTML file: sticky nav, main hero section with copy column and stage, and the signup dialog. Draw the globe on a canvas with a compact land-mask approach or a procedural dotted-sphere approximation that preserves the pixel grain, cobalt ocean, bone land, butter lights and ruby home city; exact geography is less important than grain, palette and rotation speed. Implement chat arrival, typing, bobbing and live ring as CSS keyframes with the stated delays. Implement the dialog as a native dialog element with step panels toggled by hidden attributes, chip groups as toggle buttons, conditional selects revealed by the location choice, local validation with ruby errors, busy states with the spinner, and a done step with share feedback. Keep every name and message fictional, keep the page to one screen of content, and match the hard offset shadows exactly: 6px under capture and pills where specified, 10px cobalt under the app window, 10px butter under the dialog card.

## Verify

Load at 1920px and confirm the headline near 77px, the two-column hero, the app window shadow and the globe overlapping its lower-left. Time the four chat messages against their 400ms to 3100ms delays, the typing blink cycle, and the three bob cycles. Scroll 20px and confirm the nav border appears. Submit the capture empty, malformed and valid, checking the ruby error, the thanks pill and the continue arrow. Open the dialog and walk every step: path choice, profile fields, conditional location selects, chip toggling, invalid submit scrolling to the first error, busy spinner timing, back navigation, done step and share flash; close by Escape, backdrop and close button. Resize through 960px, 640px, 560px and 390px checking stage order, rail disappearance, stacked capture, globe repositioning and zero horizontal scroll. Enable reduced motion and confirm messages are simply present, pixels and globe are still, transitions vanish and only the slowed spinner moves. Finally grep the file for any real brand, place, person, handle or currency symbol and remove anything found.
