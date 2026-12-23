---
title: Wren Day Planner
sourceUrl: https://www.semantical.com
siteType: SaaS
author: tole
tags: productivity, planner, app, minimal, landing
---

# Wren Day Planner

## Role

You are a front-end developer building a single-page marketing homepage for a fictional day-planning app called Wren. Treat this specification as the complete brief: layout, palette, type character, section order, copy, and motion all come from here. Build one self-contained page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the replaying phone mock-ups, the expanding feature cards, and scroll-linked chapter highlighting. Do not fetch stock photography, do not hot-link imagery, and do not reproduce any real brand, product, person, place name, store name, or marketing line. Every visual that would normally be a phone screenshot, an app icon, or a product illustration becomes a clearly labelled placeholder box with a short caption describing what the picture would show, so the composition, proportions, and rhythm can be judged without real assets. The phone frames themselves, however, are built with real markup: rounded rectangles, task rows, timers, and notification cards made of text and simple shapes.

## Goal

Recreate the feeling of a calm, confident, almost paper-like product page for people who feel buried by their task lists. The page opens with a short three-verb promise, two download actions, and a large phone mock-up. It then walks through the daily loop in three chapters — choose the day, work one task at a time, close the day with a wrap-up — each chapter pairing a sticky heading with a replaying phone demonstration. A short philosophy section argues for follow-through over accumulation, followed by a grid of six expandable feature cards with small animated demonstrations inside them. A desktop-beta sign-up band and a quiet footer close the page. The visitor should leave understanding one idea: the list resets every morning, unfinished work returns to an idea pool instead of becoming overdue, and the day has a deliberate end. The single conversion action throughout is downloading the phone app; the secondary action is joining a desktop beta list.

## Rules

- Use only the fictional names, copy, and details given in this specification. Do not invent real-sounding app names, real companies, real prices, real store names, or real contact details.
- Contact details, if shown, must use a `.example` address only, for example `hello@wren.example`, and links must point to `#` or to `.example` destinations.
- Media is labelled placeholder boxes only: a flat tinted rectangle, a thin inner border, and a small caption such as “Placeholder — phone showing the morning shortlist”. No external images, no generated imagery, no video files.
- Do not build any cookie, consent, privacy, or tracking banner, dialog, or settings control of any kind.
- Corners are generously rounded throughout: cards use very large radii, buttons and pills are fully rounded or near-fully rounded, and phone frames use the largest radius on the page. Square corners appear nowhere except inside placeholder captions.
- Hex colours are limited to the seven measured values listed in §1. Do not introduce additional hex values anywhere, including shadows and borders; use opacity of those colours where a softer tone is needed.
- Type is described by character only. Use a neutral humanist sans with tight tracking for display lines and the same family at regular weight for body copy; do not name or load a proprietary typeface.
- Motion must follow the measured timings in §8A. Where a timing is marked “not recorded”, either omit that motion or keep it so subtle that no specific duration is implied; never invent a millisecond value.
- Honour `prefers-reduced-motion: reduce` by stopping the replay loops, the slow rotating motif, and all fades, showing final states immediately.
- The page must remain fully readable with JavaScript disabled: every chapter, feature description, and footer link present, and no content hidden behind an animation start state.

# Replica Specification

## §1 Palette and type

Measured palette, seven distinct values, used exactly as written:

- Signal orange `#ff671f` — the single accent: checkmarks, the rotating motif, key highlights, focus rings, and the primary download pill's hover state.
- White `#fff` — card surfaces, phone screens, notification cards, and text on dark surfaces.
- Black `#000` — sparing use for the darkest text inside notification mock-ups and deep shadow tinting at low opacity.
- Warm stone at 50% `#1c191780` — secondary label text: subheadings, captions, inactive chapter titles, and footer copy.
- Warm stone at 20% `#1c191733` — tertiary label text, hairlines, and the faintest captions.
- Warm stone at 12% `#1c19171f` — secondary fill: hover backgrounds, pill tracks, and ring strokes around weekday circles.
- Pale stone at 60% `#f5f5f499` — secondary text on the dark-mode surfaces described below.

The page background itself is a warm off-white stone tint, a shade darker than the white cards, so cards read as raised paper sheets; describe it in words and derive it from white darkened with a whisper of the stone values above rather than adding a new hex. Primary text is a warm near-black stone tone, effectively black softened toward brown. A dark scheme also exists: background and cards become deep warm charcoal stone, primary text turns pale stone, secondary text uses the pale stone at 60% value, and the orange accent brightens slightly. Implement the dark scheme behind a `prefers-color-scheme: dark` media query using only the seven values above plus opacity. Shadows are soft and wide, tinted with black at roughly 5–10% opacity; notification cards carry the deepest shadow on the page.

Type is one neutral humanist sans throughout. The hero headline is about 60px on wide screens with tight letter-spacing and medium weight, stepping down through roughly 36px on small screens. Chapter headings sit near 30–36px, medium weight, tight tracking. Section titles in the philosophy and features bands are in the same 30–36px range, centred. Body copy is 16px with relaxed line-height; supporting copy and card descriptions are 14px; eyebrows, weekday labels, and footer text are 12–14px. Inside the phone and notification mock-ups, type shrinks to a system-like scale: notification titles about 15px semibold, notification body about 13px, task rows 14–16px. Numbers in the focus timer are large, light, and tabular. Nothing is set in a serif, and nothing is uppercase except the two-letter weekday labels and tiny eyebrow words.

Layout constants: a centred container with generous page padding (about 48px on desktop, less on mobile), a fixed header about 64px tall, and very large vertical spacing between bands. Cards use radii in the 16–32px range, the largest feature cards reaching about 32px; buttons and pills use about 12px to fully round. A subtle corner-scaling factor makes radii slightly larger on wide screens than on narrow ones.

## §2 Header

A fixed header bar, about 64px tall, spans the top with a translucent warm-stone background that gains opacity and a hairline bottom rule once the visitor scrolls. Left side holds a small rounded-square app-icon placeholder, captioned “Placeholder — Wren app icon”, beside the wordmark “Wren” in medium-weight sans. Right side holds two quiet text links, “Changelog” and “About”, each with a soft stone hover fill that fades in, followed by a compact download pill. On narrow screens the text links may collapse, but the wordmark and download pill remain. The header never grows, never hides, and its background and hairline transitions are quick and subtle, as listed in §8A.

## §3 Hero

The hero is centred and unhurried. A large, very faint orange circular motif — a ring of small marks suggesting a hand-drawn sun or a dial — sits behind the headline at only a few percent opacity and rotates extremely slowly, one full turn over 90000ms at a constant rate, only when the visitor has not requested reduced motion. The headline reads “Choose. Focus. Close.” across one or two lines. Beneath it, two sentences of secondary-label copy: “Trade the pile-up for a shortlist. Wren is a calmer way to get things done, borrowed from a paper method that is older than the smartphone. Ready to start smaller?” Two actions follow side by side: a dark filled pill labelled “Download for phone” and a quieter pill labelled “Join the desktop beta”, each with a small icon placeholder. Hovering either pill scales it very slightly and deepens its shadow; pressing it scales it down a touch. Below the actions sits a large phone mock-up placeholder, captioned “Placeholder — phone showing today's shortlist with three tasks and a Begin button”, tilted not at all, perfectly upright, with a deep soft shadow. No pricing, no rating stars, no press logos, and no email field appear in the hero.

## §4 The daily loop chapters

Three chapters follow, anchored so the header and in-page links can jump to each. On desktop each chapter is a two-column composition: a sticky left column holding the chapter title with a small icon that grows in when the chapter is active, a one-paragraph explanation, and a small “Replay” button; and a right column holding a tall phone mock-up whose demonstration replays automatically and again whenever Replay is pressed. Inactive chapter titles sit in secondary-label stone; the active chapter's title turns near-black and its icon expands from zero size to about 1.2em while fading in. On mobile the chapters stack, heading above phone, and the replay demonstration still runs.

Chapter one is titled “Choose.” with copy explaining that Wren starts every day empty: each morning the visitor picks a few tasks from an idea pool and slides a Begin control, and anything not finished quietly becomes an idea again, never overdue. The phone demonstration shows an idea pool list, tasks being selected into a shortlist, and the Begin slider filling. Chapter two is titled “Focus.” with copy explaining that Wren shows one task at a time: starting a session fills the screen with a focus timer and the single task at hand, and finishing swipes on to the next one. The phone demonstration shows a large timer counting around one task title, then a swipe to the following task. Chapter three is titled “Close.” with copy explaining that Wren gives the day an end: marking the day done produces a wrap-up of what was completed and how long the visitor focused, kept in a journal. The phone demonstration shows the wrap-up summary with completed tasks checked off one by one. Each demonstration is a short looping sequence built from task rows, checkmarks, and fades; exact per-step timings beyond those in §8A are not recorded, so keep steps gentle and let the measured fade and checkmark timings carry the motion.

## §5 Philosophy

A centred band with the title “Built for Follow-Through” and two short paragraphs. The first contrasts tools that let tasks pile up with Wren's design for staying on track, saying the days of feeling overwhelmed and unsure where to start are over. Two short sub-blocks follow side by side on desktop: “Commit on purpose.” explaining that instead of being overwhelmed by a list, the visitor opts in to a plan every day with intent; and “Keep the plan in sight.” explaining that the plan stays visible at a glance on the phone's lock screen and home screen. No illustration, no statistics, and no testimonial appear in this band; the argument is carried by type and whitespace alone.

## §6 Feature cards

A centred title, “Simple on the Surface, Serious Underneath”, introduces a grid of six expandable cards, two or three across on desktop and one across on mobile. Each card is a white sheet with the largest radius on the page, a small circular plus button in its top-right corner, a demonstration area filling most of the card, and a title at the bottom-left. Clicking a card expands it: the plus rotates into a minus, the demonstration shrinks or slides aside, and a short description paragraph reveals; clicking again collapses it. Expansion animates height, opacity, and transform together, and neighbouring cards shift their margins to make room. The six fictional features are:

- “Repeating Tasks” — a row of seven weekday circles labelled MO TU WE TH FR SA SU, three of them containing orange checkmarks that draw themselves in sequence while the labels fade; the cycle hides and replays every few seconds. Description: repeat tasks at regular intervals, or relative to when they were last completed.
- “Reminders and Alarms” — a stack of four notification cards offset downward, each smaller and more transparent than the one above, cycling so a new card slides in from above while the stack settles. Notification titles include “Start planning your day”, “Water the plants on the balcony”, “All done”, and “2 tasks still open.” Description: morning and evening prompts, with optional alarms that break through quiet modes.
- “Guardrails” — a placeholder box captioned “Placeholder — looping illustration of distracting apps dimming behind a guardrail”. Description: morning and downtime guardrails block distracting apps before the day begins and after it ends, and focus sessions earn redeemable break time.
- “Voice Capture” — a placeholder box captioned “Placeholder — orange knot illustration for voice input”. Description: say what today should hold and Wren turns it into tasks.
- “Keystone Tasks” — a placeholder box captioned “Placeholder — one task row highlighted above the rest”. Description: flag the most important tasks so they stand out, feel more rewarding to finish, and count double toward break time.
- “Calendar and Lists” — a placeholder box captioned “Placeholder — calendar and reminder list icons side by side”. Description: calendar events and scheduled reminders appear inside the plan, with all-day events in the plan header.

## §7 Desktop beta and footer

A centred closing band titled “Wren for desktop is coming”, with one sentence inviting the visitor to sign up to hear when the desktop beta opens, plus occasional product updates. A single pill button labelled “Join the beta list” is the only control; if a form is built, it accepts an email address and confirms inline, and any address shown in copy uses `beta@wren.example`. The footer is quiet: a copyright line “© Wren Studio 2023 – 2026”, a “Find us on social” text link pointing to `#`, and nothing else — no columns of links, no newsletter field, no badges.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Rows marked “not recorded” were not observed with a trustworthy duration and must not be given invented timings.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Ambient | Hero circular motif | One full rotation, infinite, reduced-motion safe | 90000ms | constant rate | CDP rendered + measured CSS |
| Ambient cycle | Notification stack in feature card | New card slides in from translateY(-200%) fading in; stack transform and opacity settle | 400ms | cubic-bezier(0.4, 0, 0.2, 1) for settle; slide-in keyframes | CDP rendered |
| Ambient cycle | Notification stack rotation | Stack advances to next card | every 4000ms | not recorded | Script literal |
| Ambient cycle | Weekday checkmarks and labels | Fade in staggered by index, hold, fade out, replay | 500ms fade, delay 100ms per index step | ease-in in, ease-out out | CDP rendered + measured CSS |
| Ambient cycle | Weekday checkmark strokes | Stroke draws itself, staggered | 800ms, delays 500ms / 800ms / 1100ms | ease | CDP rendered + measured CSS |
| Ambient cycle | Weekday demonstration loop | Hide, then replay | 5000ms cycle, 2000ms hidden pause, 500ms initial delay | not recorded | Script literal |
| Scroll | Chapter title icon | Width, height, and opacity grow to about 1.2em for the active chapter, shrink for others | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered + measured CSS |
| Scroll | Chapter heading scale and opacity | Active heading settles to full size and opacity | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered |
| Scroll | Progress rail fill | Height and background colour track reading progress | 300ms | cubic-bezier(0, 0, 0.2, 1) | CDP rendered |
| Click | Feature card expand/collapse | Grid rows, opacity, and transform reveal description; neighbours shift margins | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered + measured CSS |
| Hover | Header and footer text links | Background fill fades in | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered |
| Hover | Card plus button | Background fill deepens | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered |
| Hover / press | Download and beta pills | Scale and shadow shift | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered |
| Scroll | Fixed header | Background colour, hairline opacity settle | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered |
| Click | Replay button label | Opacity crossfade while demonstration restarts | 300ms | not recorded | Measured CSS |
| Ambient | Notification inner text | Title and body opacity and height settle as stack cycles | 400ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered |
| Load | Pulsing placeholder artifact | Opacity pulse | not recorded | not recorded | Excluded artifact |
| — | Cookie or consent controls | Never animated, never built | not recorded | not recorded | Rule |

The dominant easing is cubic-bezier(0.4, 0, 0.2, 1), the standard ease-in-out curve, used for nearly every transition; a gentler cubic-bezier(0, 0, 0.2, 1) ease-out appears on the progress rail. The most common durations are 500ms for chapter and card motion, 400ms for the notification stack, 300ms for hover and pill feedback, and 150ms for the smallest background fades. Keyframe vocabulary is tiny: the notification slide-in, the 90000ms motif rotation, and the excluded pulse. Everything else is transition-driven, triggered by scroll position, hover, clicks, or the ambient demonstration cycles.

## Responsive

Breakpoints measured in the stylesheet are expressed in rem: 38rem (about 608px), 56rem (about 896px), and 72rem (about 1152px), with the 56rem step carrying most of the structural change. Below 56rem the daily-loop chapters stack heading above phone, the feature grid drops to one or two columns, feature descriptions reveal below the demonstration instead of beside it, and card titles shrink from about 16px to 12px. The hero headline steps down from about 60px toward 36px, the two hero actions remain side by side until very narrow widths, and page padding tightens. Corner radii shrink slightly on narrow screens through the corner-scaling factor. A dark colour scheme follows the visitor's system preference at every width. Honest limits: this specification is based on the homepage at desktop (1440×900) and mobile (390×844) widths; intermediate tablet behaviour between 608px and 1152px is inferred from the breakpoint rules rather than separately observed, the sticky chapter column on touch devices may behave as a simple stacked heading, and exact demonstration step timings at untested widths are not recorded. Nothing may overflow horizontally at 390px width, and tap targets for header links, pills, Replay, and card plus buttons must remain at least 44px tall.

## What does not exist

There is no pricing table, no feature comparison chart, no testimonial carousel, no review score, no press logo strip, no video background, no chat widget, no pop-up offer, no exit-intent modal, and no cookie or consent banner anywhere in this design. There are no sharp-cornered cards, no bright colours beyond the single orange accent, no icon font, and no sticky download bar beyond the fixed header. Social proof, awards, and user counts do not appear. The only form-like element is the desktop beta sign-up in the closing band. If a builder feels a section needs one of these elements, the correct response is more warm stone whitespace, not another component.

## Build

Build one HTML file with embedded CSS and a small script, or a small static project with the same structure. Use semantic landmarks: header, main with one section per band in the order hero, the three daily-loop chapters, philosophy, feature cards, desktop beta, then footer. Placeholder boxes are `figure` elements with a white or stone-tinted background, a 1px stone inner border, centred caption text in secondary-label stone at 12–14px, and the aspect ratios implied by each band. Build the phone mock-ups, notification stack, and weekday circles from real markup so their animations run without assets. Implement chapter highlighting with IntersectionObserver, feature expansion with a button toggling a class and `aria-expanded`, and the ambient cycles with timers matching §8A (4000ms notification advance, 5000ms weekday loop), pausing cycles when their card is off-screen. Elements must be visible by default when JavaScript is absent, so add hidden start states from script only. Respect reduced-motion preferences in both CSS and script, stopping rotation, cycles, and fades. Keep the seven palette values in custom properties, support the dark scheme, and do not load external fonts, images, or libraries.

## Verify

Check the finished page at 1440×900 and 390×844. Confirm the hero headline is centred, both pills sit side by side, the faint motif rotates imperceptibly slowly, and no horizontal scrollbar appears. Scroll the full page slowly and confirm each chapter title activates in turn with its icon growing in, each phone demonstration replays, and the progress rail fills. Expand and collapse every feature card by click and keyboard only; confirm the plus becomes a minus, descriptions reveal, and focus stays visible. Watch the notification stack advance and the weekday checkmarks draw, fade, and replay on their cycles. Search the built files to confirm no real brand or product names appear, no hex values beyond the seven in §1 exist, no `.example` rule is broken, and no consent or cookie component exists. Disable JavaScript and reload: all chapters, feature descriptions, and footer links must still be present. Enable reduced motion and confirm rotation and cycles stop. Finally, resize through 1152, 896, 608, and 390px widths and confirm chapters stack, cards reflow, and type steps down without overlap.
