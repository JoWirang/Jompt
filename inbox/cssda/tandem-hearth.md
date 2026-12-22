---
title: Tandem Hearth — A Shared List for Two
sourceUrl: https://twodo.design
siteType: Portfolio
author: tole
tags: case-study, product-concept, couples-app, dark-first, live-prototype
---

# Tandem Hearth — A Shared List for Two

## Role

You are a senior front-end designer-developer building a single-page product case study with a live, tappable phone prototype pinned beside the story. You care about calm motion, warm editorial typography, and one unmistakable rule for status: movement means the assistant is busy, stillness means a person must decide. Every colour has exactly one job, every label says in words what colour alone would only hint at, and nothing decorative competes with the phone.

## Goal

Build a fictional case-study page for Tandem Hearth, a voice-first shared to-do concept for a couple, Wren and Ellis. A visitor should understand the idea in the hero, then scroll through seven short moments while a realistic phone prototype beside the text plays each moment in turn. Below the story, a design-system chapter explains the two person-colours, the assistant's gold light, the heart mark, the four type voices, the three motion states, and the accessibility commitments. The page is dark-first — a warm evening theme by default, with a warm paper light theme one tap away — and the phone is genuinely interactive, not a screenshot: visitors can tap tasks, approve or pass, mark things done, reset, and switch whose phone it is.

## Rules

- Fictional brand, people, copy, tasks, and prices throughout. The only real-world reference allowed is the source address in the front matter; no real brand names, person names, or domain words anywhere else.
- Dark-first. The evening theme is the default on first load regardless of operating-system preference; a saved visitor choice wins on later visits, and a header toggle switches themes and persists the choice.
- Colour is semantic, never decorative: sage belongs to Wren, peach belongs to Ellis, gold belongs only to the assistant, and the terracotta heart appears only at moments of agreement or completion.
- Status is always written in words as well as shown in colour — "Needs you", "Waiting on Ellis", "Assistant is on it" — and people are named, never represented by a coloured dot alone.
- Motion means busy; stillness means decide. A slowly circling gold light marks work in progress; a still gold card marks a decision waiting on a person. Do not add other looping motion to task cards.
- The heart celebration is the only celebration in the product. Reserve it for mutual agreement and completion so it keeps its meaning.
- No cookie banner, consent bar, newsletter modal, chat widget, or pop-up of any kind. The only overlay is the demo-video dialog the visitor explicitly opens.
- Media are labelled placeholder boxes with descriptive captions (for example "Placeholder: phone prototype, home screen"), never stock photography, never hotlinked images, and never empty grey rectangles without a label.
- Contact details, if shown at all, use .example addresses only, such as hello@tandemhearth.example.
- Honour reduced-motion preferences everywhere: drifting background orbs, the circling light, pulses, and heart beats become still or simply appear, and status changes are announced to assistive technology.
- Every touch target is at least 24px, focus states are visible, and small text in sage, peach, or gold uses darker text variants in light mode so labels pass a 4.5:1 contrast ratio.
- Do not invent animation durations. Use only the measured timings in §8A; anything not listed there is "not recorded" and should be implemented as an instant or clearly-labelled approximation, never presented as measured fact.

# Replica Specification

## §1 Palette and type

Seven measured colours carry the whole page; do not introduce an eighth hex value. Evening background #1b1815 is the default page ground — warm near-black, never pure black. Paper #f6f2e9 is the light-mode ground, a warm notebook page, and doubles as the primary text colour on evening. Ink #211d18 is the primary text colour on paper. Sage #5c6e4e is Wren: their tasks, their dot, their dock. Peach #e8a87c is Ellis, in the same roles from the other side. Assistant gold #b8842a is reserved for the agent's light, busy or waiting. Heart terracotta #c1633c appears only when the two people meet — agreement and completion. Softer supporting tones (muted ink, faint ink, hairline borders, translucent surfaces, and the three blurred background orbs in sage, peach, and gold tints) are derived from these seven with opacity and colour-mixing rather than new hex values; in dark mode the sage, peach, and gold accents lift in lightness for contrast while keeping their identity, and in light mode their text variants darken so small labels stay legible.

Type has four voices, each with one job, described by character rather than by proprietary name. Display: a soft optical serif with gentle contrast and slightly wonky, written-not-printed letterforms, used light (around weight 380) for greetings, headlines, and section titles, tight letter-spacing near -0.02em, line-height near 1.05. The hero headline is fluid, roughly clamp(3.2rem, 7.4vw, 6.6rem); chapter headlines run roughly clamp(2.2rem, 4vw, 3.6rem); a closing statement reaches roughly clamp(2.4rem, 5vw, 4.6rem). Interface: a clean humanist sans in medium-to-extrabold weights for tasks, buttons, and everything a visitor acts on, body text near 17px with supporting copy between 0.84rem and 1.08rem. Labels: a mono face for status pills, section numbers, and eyebrow labels — the assistant's voice — mostly 0.62rem to 0.86rem, often uppercase with wide tracking. Signature: a handwritten script used exactly once, inside the wordmark, as the human hand in the brand. Italic display serif carries emphasis words inside headlines (for example the word "thinking" or "two colours"), never whole paragraphs.

Geometry is soft and pill-heavy: fully round 999px pills for buttons, tags, and status chips; 22px corners on cards and swatches; 14px on task rows and still-state cards; 50% circles for dots, orbs, and the two mark circles. The phone device is a tall rounded slab, about 410 by 864 CSS pixels before scaling, with a deep 50–60px corner radius, thin side buttons, and a soft shadow, scaled down proportionally to fit the viewport height rather than cropped.

## Header and skip link

A fixed top bar spans the width with generous fluid side padding (about clamp(16px, 4vw, 48px)) and 18px vertical padding. Left: the wordmark — two overlapping circles, sage and peach, beside the brand name with its second word in the handwritten script. Centre or right: three quiet text links, "The idea", "Moments", and "System", anchoring to the three chapters. Far right: a circular theme toggle showing a moon in evening mode and a sun in paper mode, and a pill call-to-action, "Open the app", with a small north-east arrow. The bar starts transparent over the hero; after roughly 24px of scroll it gains a translucent background matching the theme and a hairline bottom border, transitioning background and border colour over 300ms. A "Skip to the story" link is the first focusable element, visually hidden until focused. On narrow screens the chapter links drop away, leaving wordmark, toggle, and call-to-action.

## Hero

The hero fills the first viewport. Behind everything, three large blurred orbs — sage, peach, and gold tints at low opacity, blurred around 80px — drift very slowly on alternate-direction loops (see §8A), over a faint grain texture at about 5% opacity. Content sits in two columns on wide screens: story left, phone right.

Left column, top to bottom: a mono eyebrow, "A product concept · 2026"; the display headline across several short lines, "The to-do list built for two.", with "two" in italic serif and the hyphenated first word breaking playfully across lines; a lede paragraph of about three lines explaining that Tandem Hearth is a shared home for a couple's projects — say what needs doing, an AI assistant does the legwork, brings back options, and waits until both people say yes; then a row with a solid pill button, "Watch the 80-second demo", and a quiet scroll cue with a small pulsing gold dot and the words "The phone on the right is live — tap anything" followed by an arrow on wide screens. The pulsing dot is a live indicator: an expanding gold ring fading out on a 2000ms ease-out loop.

Right column: the phone. A labelled placeholder device frame holds the live prototype: a home screen greeting the holder by name, project cards, a task list with one gold-lit card in motion and one still gold card, and a bottom dock whose centre is a large microphone button tinted with the holder's colour. Above or below the device, a small caption reads "Live prototype · tap anything" and updates to "Now playing ·" plus the current moment number and title as the visitor scrolls; a quiet "Reset" text button returns the prototype to its starting state. A footnote under the phone explains that the microphone really listens in supporting browsers and that assistant results are simulated in the prototype. The device scales to fit: on wide screens its available height is the viewport minus about 150px; on narrow screens it moves to sit directly under the hero headline, the scroll cue rewords to "The phone above is live — tap anything", and the story flows beneath it.

## Chapter 01 — The idea

A numbered chapter opener: mono "01" and label "The idea", then the display headline "Half of running a home is the thinking about it." with "thinking" in italic. One paragraph makes the argument with concrete errands — finding a dentist, comparing three movers, remembering the renter's insurance — noting that shared list apps split the list but not the load, because someone still researches and someone still has to ask; Tandem Hearth hands the research to the assistant and keeps decisions with the couple. Below, three numbered principles in a row (stacking on narrow screens), each with a roman numeral in mono, a serif sub-headline, and two or three lines of copy: "Say it, don't type it." — the centre of the navigation is a microphone, half-formed sentences are fine, the assistant sorts them into the right project; "Nothing happens without both of you." — the assistant may research alone but cannot book, buy, or send until each person has said yes; "Motion means busy. Stillness means it's your call." — one rule runs the whole interface, readable at a glance. Each block reveals on scroll (see §8A).

## Chapter 02 — Seven moments

Opener: mono "02", label "Seven moments", headline "Scroll, and the phone plays along.", and a short paragraph: each moment drives the live prototype, can be replayed any time, or the visitor can put the story down and use the app directly. The chapter is a two-column layout on wide screens — a scrolling column of seven moment cards on the left, the phone sticky on the right — collapsing to a single column with the phone after the hero on narrow screens.

Each moment card carries a mono number (01–07), a serif title, two to four lines of copy, two or three small pill tags, and a "Play on the phone" button. As a card crosses the middle band of the viewport on wide screens, after a short 380ms settle delay it becomes active — visually lifted with its number and border emphasised — and the phone plays that moment; pressing its play button does the same immediately on wide screens, or smooth-scrolls the phone into view first and plays after about 450ms on narrow screens. The seven moments, with fictional copy in the same spirit:

1. "Say it out loud." A spoken sentence — "Book the baby's six-month checkup before we move." — is heard by the dock, filed into the right project, given a deadline worked out from the move date, and research begins. Tags: Voice-first, Auto-sorted, Type instead.
2. "Busy, or your call." A slow gold light circles a task while the assistant works; when it stops and settles gold, it is waiting on a person, and the words say so too: "Needs you", "Waiting on Ellis". Tags: Motion = busy, Stillness = decide.
3. "Nothing's booked until you both say yes." The assistant returns three dentists; Ellis already liked one; when Wren agrees, two dots meet, the heart beats once, and only then does a "Book the first visit" action appear. Tags: Shared approval, Like / Pass.
4. "One of you marks it done." The check fills, the line strikes through, the heart blooms, and the row folds into the day's done list with undo — the one celebration, so it keeps its meaning. Tags: Swipe or tap, Undo, Haptics.
5. "Projects, not piles." Everything lives in a project — the house, the baby, money, the two of you — each showing what needs a person, what the assistant is on, and what is done; private lists stay private, even from the assistant. Tags: Shared, Private, No rush.
6. "Same list, from the other side." The dock takes the colour of whoever holds the phone, sage for Wren and peach for Ellis, and statuses flip perspective: on Ellis's phone the dentist is not "Needs you" but "Waiting on Wren". Tags: Sage · Wren, Peach · Ellis.
7. "The first morning." A new couple starts with nothing, so the empty screen asks for one thing — say the first task — with three loose example suggestions showing how casually it can be said. Tags: Onboarding, Empty state.

Inside the phone, each moment is a small scripted scene: listening state with waveform placeholder, gold light circling or settling, option cards with Like and Pass, two dots meeting with a heart beat, completion bloom and fold-away, project grid, perspective flip, and the empty first-morning screen. Exact internal timings of these phone scenes are not recorded from the case-study page itself; implement them calmly and label any chosen duration as an approximation in code comments, not as measured fact.

## Chapter 03 — Design system

Opener: mono "03", label "Design system", headline "Two people, two colours, one gold light between them." with "two colours" in italic, then a paragraph: every colour has one job, sage and peach are the two people and never decoration, gold belongs to the assistant, the terracotta heart appears only when the two meet, and the product is designed dark-first because evening is the default, with warm light mode one tap away.

Colour swatches: six cards in a row on wide screens (wrapping to two or three columns as width shrinks), each a 22px-radius block of its colour with the hex in mono, a name, and one line of role copy: Sage — Wren, their tasks, dot, and dock; Peach — Ellis, the same roles from the other side; Assistant gold — only the assistant glows, busy or waiting; Heart — reserved for agreement and completion; Evening — the default warm dark, never pure black, accents lift for contrast; Paper — the light mode, a warm notebook page one tap away. Swatch hex labels use the seven measured values from §1 (peach shown as its swatch value); no additional hex values appear.

Type specimen: a sub-headline "Four voices, each with a job" and four rows or cards — Display, Interface, Labels, Signature — each showing a large "Aa" (or the script word for Signature) in that voice, its role name, and one line: greetings and titles in a soft optical serif that feels written, not printed; tasks and buttons in the sans, everything you act on; status and section labels in mono, the assistant's voice; the script used once in the wordmark, the human hand in the brand. Describe the faces by character; do not name proprietary typefaces in the build.

The mark: a stage where two circles, sage from the left and peach from the right, slide together and overlap while a terracotta heart beats in where they meet, with a "Play again" button to replay it; it also plays once automatically when scrolled into view. Three short annotations beside or below: "One circle each" — the two people, in the colours they carry through the app; "An overlap, not a merge" — they share a space without becoming one shape, like the shared projects; "A heart where they meet" — its entrance beat, up-down-up-settle, is the same rhythm the app plays on agreement or shared completion. Timings are in §8A.

Motion states: sub-headline "Three states, three behaviours" and three demonstration cards. Moving: a task card ("Book Saturday sitter") with a single gold light slowly circling its border — slow on purpose, calm not urgent. Still: a settled gold card ("Find a dentist") with a mono "NEEDS YOU" pill; the light has stopped, nothing to watch, something to decide. The bloom: two dots meeting and the heart beating, captioned as the only celebration, playing on mutual agreement and shared completion, looping in the demonstration on a 2600ms cycle (see §8A).

Accessibility: sub-headline "Built in, not bolted on" and three cards. Contrast: a large "AA" and copy that accent colours have darker text versions so small sage, peach, and gold labels pass 4.5:1, with three sample labels and ratios in the spirit of Wren 6.1:1, Ellis 5.1:1, "NEEDS YOU" 5.6:1. Words before colour: status is always written and people are named, never only a coloured dot. Calm by request: with reduced motion on, the circling light becomes a still border and the heart simply appears; changes are announced to screen readers; every touch target meets the 24px minimum.

## Closing and footer

A quiet closing statement in large display serif, two short lines: "Less to remember." then "More of each other." Below, a credit line in small text naming a fictional designer, for example "Designed by Mara Ellison. Prototype built with AI coding assistance.", a brand line "Tandem Hearth · 2026", and a "Back to top ↑" link returning to the hero. No newsletter form, no social icon row, no sitemap footer.

## Demo dialog

Pressing "Watch the 80-second demo" opens a modal dialog over a dimmed backdrop: a labelled placeholder video area with native-style controls (play/pause, progress, fullscreen affordance), a round close button with a × in the corner, focus moved into the dialog on open and returned to the demo button on close, Escape and backdrop click both close it, and playback pauses on close. The video itself is a placeholder box captioned "Placeholder: 80-second product demo video"; do not hotlink any real video file.

## §8A Motion Table

Evidence order: rendered animation capture first, then measured page CSS, then script literals, then visual impression. Durations below are measured from the page's own styles and scripts unless marked not recorded. Easing curves are quoted exactly as measured.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load / ambient | Three blurred background orbs | Slow drift: translate up to about -8vmax/6vmax (first), -10vmax/-4vmax (second), scale 1.08 / 0.94, alternate direction, infinite | 28000ms, 34000ms, 40000ms | ease-in-out |
| Scroll into view | Reveal blocks (headlines, cards, principles) | Fade in while rising 28px, once | 900ms | cubic-bezier(.2,.7,.2,1) |
| Scroll past 24px | Fixed header bar | Background and border colour settle in | 300ms | default ease (not further specified) |
| Theme toggle | Whole page | Background and text colour cross-fade | 350ms | ease |
| Hover | Buttons and pills | Background shift | 200ms | default ease (not further specified) |
| Hover / press | Play buttons | Slight scale with overshoot plus shadow change | 200ms | cubic-bezier(.3,.7,.3,1.4) for transform |
| Hero, always | Live-indicator dot by scroll cue | Gold ring expands to 12px and fades, infinite | 2000ms | ease-out |
| Assistant busy (demo card and phone) | Gold light around task card | A single gold highlight circles the card border via rotating conic angle, infinite; slow and calm | 3400ms per revolution | linear |
| Still state | Settled gold task card | No movement; gold-tinted fill and border, "NEEDS YOU" pill | not recorded (static by design) | not recorded |
| Bloom demonstration, looping | Two dots and heart | Dots slide in 14px from each side and meet in the first quarter of the cycle; heart scales 0 → 1.18 → 0.92 → 1.14 → 0.97 → 1 between 22% and 64%, then rests; cycle repeats | 2600ms | cubic-bezier(.3,.6,.3,1) for dots; ease-out for heart |
| Mark stage scrolled into view (half visible) or "Play again" | Two mark circles | Slide in 40px from each side with a 3px overshoot at 65%, fading in | 900ms | cubic-bezier(.3,.6,.3,1) |
| Same trigger, delayed | Heart in the mark | Scale 0 → 1.18 → 0.92 → 1.14 → 0.97 → 1 with fade, after an 850ms delay | 1100ms | ease-out |
| Chapter card crosses viewport centre (wide screens) | Phone prototype scene | After a 380ms settle delay the moment plays in the phone; card becomes active | 380ms delay; scene-internal timings not recorded | not recorded |
| "Play on the phone" pressed (narrow screens) | Page scroll, then phone scene | Smooth-scroll phone to centre, play after about 450ms | 450ms delay; scroll duration not recorded | not recorded |
| Moment card active state | Card number / border / title colour | Colour emphasis transition | 600ms | default ease (not further specified) |
| Device rescale on resize / orientation | Phone frame | Transform scale recalculated to fit viewport; transition on transform where applied | 1200ms where transitioned | cubic-bezier(.2,.7,.2,1) |
| Demo dialog open/close | Backdrop and video placeholder | Appears/disappears; no measured fade | not recorded | not recorded |
| Inside-phone scenes (listening, approval, completion fold, perspective flip) | Prototype internals | Scripted per moment; rendered observation confirms frequent short transitions in the 200–900ms range and a circling gold light at 3400ms, but scene-by-scene attribution was not isolated | 200–900ms range observed; per-scene values not recorded | not recorded |
| Reduced motion preferred | Orbs, circling light, pulse, bloom, mark | Animations removed; heart and content simply appear; circling light becomes a still border | 0ms (none) | none |

Stagger values of 80ms, 160ms, and 240ms appear in the page styles as small step delays; where they apply to a specific element was not isolated, so treat any stagger assignment as not recorded rather than guessing which element owns which step.

## Responsive

Measured breakpoints: 1180px, 960px, 900px, 720px (with a matching min-width 721px wide layout), 560px, and 359px, plus colour-scheme and reduced-motion queries. Above 720px the story and sticky phone sit side by side, moment cards drive the phone as they cross the viewport centre, and the scroll cue points right. At and below 720px the phone relocates to directly under the hero headline, chapters stack in one column, chapter links leave the header, moment play buttons scroll the phone into view before playing, and the device width is capped near 410px with height between about 520px and 740px before scaling. Swatch and principle grids step down through the 1180/960/900px range from six and three columns toward two, then one; type clamps fluidly throughout rather than jumping. At 359px and below, padding and headline sizes tighten further so nothing overflows. Verify the 390px-wide layout specifically: wordmark, toggle, and call-to-action fit one row; the phone never exceeds the viewport width; moment cards, tags, and play buttons wrap without horizontal scrolling. Where a viewport could not be captured in rendered evidence, its behaviour above is specified from the measured styles and labelled as such, not claimed as observed.

## What does not exist

No pricing page, plan comparison, or checkout. No sign-up form, login screen, or account area — "Open the app" is a single call-to-action, not a funnel. No blog, press kit, careers page, or help centre. No testimonial wall, logo strip, ratings, or download badges. No cookie banner or consent controls of any kind. No chat widget, newsletter capture, exit-intent modal, or autoplay sound. No second page: the idea, moments, system, and closing all live on one scrolling page with anchor navigation. No photographic imagery; the phone, demo video, and any illustration are labelled placeholder boxes or drawn shapes (circles, heart, orbs, grain). No light-first default: evening is the default even for visitors whose system prefers light, until they toggle.

## Build

Build one self-contained page: semantic header, main with hero and three numbered chapters, footer, and the demo dialog. Implement the phone prototype as an interactive component in the same page (or an embedded frame with message passing for theme, moment playback, and reset, mirroring the observed architecture): home screen, seven moment scenes, holder perspective switch, approval flow that only reveals the booking action after both people agree, completion with undo, empty first-morning state, and reset. Theme state persists in local storage; the phone receives theme changes immediately. Scroll behaviour uses intersection observation: reveal blocks animate once when entering with a small bottom offset, the mark plays once when half visible, and on wide screens moment cards activate when crossing the central band of the viewport. Keep the palette to the seven measured hex values, deriving tints with opacity and colour-mixing. Use placeholder boxes with captions for the demo video and any media. Announce status changes politely to assistive technology, keep focus visible, trap focus in the demo dialog while open, and return focus on close.

## Verify

Check, in order: first load is evening-dark even with a light system preference, and the toggle switches to paper and persists across reload, phone included. Scroll: header gains its background after a short scroll; reveal blocks rise and fade once at 900ms; each moment card activates the phone as it crosses centre on a wide viewport, and the caption updates with number and title; play buttons replay moments, scrolling the phone into view first on a narrow viewport. Phone: tasks can be tapped, approval requires both people before the booking action appears, completion blooms the heart once and offers undo, perspective switch flips sage/peach and "Needs you" wording, reset restores the start. Motion: orbs drift on their long loops, the live dot pulses at 2000ms, busy gold circles at 3400ms per revolution, still gold does not move, bloom loops at 2600ms in its demo card, the mark slides and beats with the 850ms heart delay and replays on demand. Reduced motion: everything above becomes still and content is fully visible without animation. Responsive: no horizontal scroll at 1440px, 900px, 720px, 390px, and 359px widths; phone relocates under the headline at and below 720px. Accessibility: skip link works, dialog traps and returns focus, Escape closes it, targets are at least 24px, and small accent labels meet 4.5:1 in both themes. Finally, confirm no real brand or person names appear anywhere except the source address in the front matter, no eighth hex colour was introduced, and no consent banner exists.
