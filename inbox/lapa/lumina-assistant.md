---
title: Osier — Remembers Your People, Runs Your Errands
sourceUrl: https://www.merlin.computer/
siteType: Tech & SaaS
author: agot
tags: ai assistant, people memory, browser errands, dark landing, product mockups
---

# Osier — Remembers Your People, Runs Your Errands

## Role

You are a senior front-end engineer and product designer building a single-page marketing site for Osier, a fictional personal assistant that remembers the people in your life and runs the errands you would normally do in a browser. Build the complete page as one self-contained HTML file with embedded CSS and JavaScript, or as a small component project if the host environment prefers it, but keep every behaviour described below identical either way. Use no real company names, no real people, no real product names and no copied copy. Every name, message, shop, price and record in your build must be invented for Osier. All product screens are mocked with markup, CSS and inline SVG; never use photographs of people, real logos or hot-linked images. Avatar circles carry initials only.

## Goal

Recreate the structure, rhythm and motion character of a dark, narrow-column, demo-rich assistant landing page. The whole page lives in a centred column about five hundred sixty pixels wide on a black canvas, so it reads like a long, calm feed of product moments rather than a wide marketing grid. A slim header carries the wordmark, a features menu and a waitlist button. The hero introduces the assistant in a lowercase, friendly voice, shows three sample people records, and states the promise in one line. Then a sequence of feature chapters, each opened by a headline whose final word rotates, pairs short claims with animated mock screens: a people list with birthdays and quiet contacts, a flower order brought to an approval card, errand cards for flights, gifts, dinner and cinema seats, an email address claim flow with an inbox, a subscriptions calendar that cancels a trial, a companion overlay summoned by one keystroke over other apps, meeting recording with notes, routines and a to-do list, and project files made from a sentence. A privacy chapter of six assurance cards, a frequently-asked-questions accordion, a playful closing section and a dense footer finish the page. A small floating ask pill and a cookie bar sit above the page. Motion is springy and physical: cards pop and rise with overshoot, a mock cursor glides around the demos clicking things, badges spring in with stagger, and almost everything waits for an approval tap before it acts.

## Rules

- Fictional brand only: the assistant is Osier, its example people have invented first names, and its example shops, airlines, cinemas and apps are described generically, for example "a flower shop", "the airline site", "your chat app", "your photo editor" and "your mail app". Never name a real service, model provider or operating system.
- Amounts are written in words or as bare numbers with a unit word, for example "forty-eight units" for a bouquet or "five thousand credits a month". Never use a currency symbol or a currency code anywhere.
- Contact addresses use a reserved example domain and never end a sentence, for example write to hello@osier.example for help, with more words after the address. The claimed assistant address in the demo follows the same rule, for example a name at osier.example shown inside the mock.
- No video element exists on the reference page, so build none. Every demo is markup animation: mock windows, cursors, cards and calendars drawn with CSS and inline SVG.
- Motion values below are labelled by source. CDP means the animation was recorded from the rendered page in a headless browser capture. CSS means the value was measured in the served stylesheet but the state was not triggered during capture. JS means the value was read from served script bundles. Where CDP and CSS disagree on easing, implement the CSS easing and note the discrepancy in a code comment.
- Honesty caveat to preserve in your own notes, not on the page: this specification was assembled from served HTML, CSS and JavaScript plus a headless CDP capture with scripted scrolling, with no live interactive browser session. Menu, accordion, cookie and approval states that were not triggered during capture are specified from measured CSS and JS values only. The capture was rich: two thousand seven hundred ninety-seven animation events, dominated by about one thousand eight hundred mock-cursor glide transitions, plus spring badge entrances, rotating-headline swaps, demo card choreography and a shimmering busy state; a single pulsing placeholder dot was excluded as a skeleton artefact.
- Respect reduced motion everywhere: the reference stylesheet carries thirteen reduced-motion blocks, and your build must remove spring entrances, cursor glides and shimmer under that preference, showing final states immediately.
- Keep the layout usable at a three-hundred-ninety-pixel-wide phone viewport with no horizontal overflow; the capture measured a twenty-eight-pixel hero headline, no overflow, and a page roughly twenty thousand six hundred seventy-two pixels tall on mobile.

## Replica Specification

## §1 Palette and type

Palette, measured from the served stylesheet and expressed as hex with a leading hash:

- Canvas: #000000, pure black page background. Subtle surface #181818, fill #282828, strong fill #404040, bubble surface #181818.
- Ink: #e8e8e8 primary, #c4c4c4 secondary, #969696 muted, #828282 faint. Hairlines are white at low opacity.
- Accent: sky #38bdf8 for links, focus and the companion glow; success #4ade80 and a deeper green #22a559 for approved and available states.
- Button: white #ffffff fill with near-black #0b0b0c text, inverting on dark chips.
- Mock-screen colours, used only inside demos: pale paper #fafafa, soft grey #f1f1f1, mid greys #979ba5, #6e737e, #707070 and #a9a9b2, plum #5c0632 with pink #c679c4 for one shop mock, warm golds #e6c15a and #ffb005, reds #fa3d1d, #eb1700 and #e21836 for destructive or brand-like chips, blues #0358f7, #45bbff and #11a8ff, and a pale blue well gradient from #d9f2ff through #8ccff2 to #3f9bd1.
- Pill and pile gradients inside demos run from #5a5a5c to #3e3e40 at the front and #3f3f41 to #2b2b2d at the back.

Type system:

- Sans: a rounded grotesque with tabular numerals and system fallbacks for everything: headlines, body, mock screens and microcopy. Body text is thirteen to fifteen pixels, mock interface text ten to thirteen pixels, captions eleven to twelve.
- Headlines: twenty-eight pixels on phones, rising to about thirty-four on desktop, weight near six hundred, tight tracking, sentence case, with the rotating final word in a slightly muted tone.
- Numbers: tabular figures everywhere prices, times, counters and calendar days appear, so rolling values do not jitter.
- Labels: eleven-pixel uppercase labels with wide tracking for chapter eyebrows and mock window titles.

Spacing and shape: the content column is five hundred sixty pixels wide, centred, with side padding that keeps text off the edge on phones. Mock windows and cards use sixteen-to-twenty-four-pixel corner radii, one-pixel white-at-low-opacity borders, and soft shadows. Buttons and pills are fully rounded, thirty-six to forty-eight pixels tall. Chapters are separated by large vertical gaps, roughly ninety-six to one hundred forty pixels, because the page is one long feed.

## §2 Header and features menu

A slim header, about forty-eight pixels tall, sticky at the top of the column: the wordmark on the left, set as the assistant name with a small domain-like suffix in muted ink, a Features button that opens a menu, a Pricing link, and a white Join the waitlist pill on the right. The features menu is a dropdown panel listing eight chapters, each with a small drawn mark, a name and a one-line description: People, who you know and what you owe; Browser, errands on the web done for you; Email, an address of its own; Companion, one keystroke over any app; Meetings, recorded, written up, searchable; Routines, work that runs by itself; Projects, slides, docs and sites made for you; Subscriptions, what you pay for and when. Menu items rise and fade in with a short stagger, the panel scales from ninety-eight percent with the out-strong easing, and choosing an item smooth-scrolls to that chapter and closes the panel. A skip-to-content link is the first focusable element.

## §3 Hero

The hero opens in the assistant voice, lowercase: a greeting line, then a short statement that it remembers everyone you know, who you owe a reply and who has gone quiet, and does the errands you would normally do in a browser. Three sample people records appear as small cards with initial avatars and a sample-record caption, invented names only. The formal headline follows in sentence case, invented copy along the lines of "Osier remembers your people and runs your errands", then a white Join the waitlist pill and a quiet note that it is not taking new users right now. Hero elements rise fifty-five-hundredths of a second each with ninety-millisecond stagger between siblings, from fourteen pixels below and zero opacity, using the out-strong easing. A small status island near the top of the demo area can bump wider to show a notice, then settle back.

## §4 People chapter

Chapter headline pattern: a fixed opening phrase with a rotating final word, for example "For everyone you" followed by rotating words such as know, owe, miss and love, swapping every few seconds with a vertical roll. The capture recorded the swap choreography as web animations of six hundred twenty milliseconds in with the out-strong easing and three hundred eighty milliseconds out with an accelerate easing, dozens of times as the page scrolled. Three claim cards follow: knows who needs you today, remembers what you tell it, sits in on the call, each with a small mock. Then the centrepiece demo: a birthday three days out. A mock browser window shows a flower shop, a bouquet at forty-eight units and a card at six units, add buttons flipping to added, a cart summary counting items, then an approval card asking to send the flowers for fifty-four units total, with Approve and Not now choices; approving flips the card to an approved state with a spring pop. A mock cursor glides between targets during the demo, its transform transitioning over about one hundred forty milliseconds ease-out per hop, with longer eight-hundred-millisecond glides between scenes. Below, four text blocks in a two-by-two arrangement on wider screens: who needs you, who has gone quiet, one record per person, and just tell it, with example chat lines in quotes. Two more blocks cover errands with your yes and meetings with follow-through.

## §5 Errands chapter

Headline with rotating final word again, then four errand cards, each a miniature scene: book a parent flights on an airline site, choosing the nonstop they would want and stopping at the fare for approval; send a thank-you gift through a shopping site, checking it arrives this week; send dinner to a friend who has had a hard week, remembering what they like; hold two cinema seats together for Saturday. Each card carries a small drawn mark for the generic service, a status line, and an approval chip. Cards enter with spring transforms of about five hundred milliseconds and opacity over two hundred fifty milliseconds, staggered forty-five milliseconds apart in the badge rows the capture recorded. Nothing in any demo is paid, sent or cancelled without the approval tap, and the copy says so.

## §6 Email chapter

Headline with rotating word, then a claim-an-address demo: a name field with a fixed example-domain suffix, suggestion rows showing available names in green and taken names muted, each row springing in with the soft spring easing over four hundred fifty milliseconds and delays stepping by forty-five milliseconds, exactly as the capture recorded for the suggestion list. Below, an inbox mock with read and new states, a new-mail row, and four text blocks: keep your real email private, hand it out anywhere, urgent mail finds you with sign-in codes and deadlines spelled out in chat, read and search it or ask about it, and forward anything in from your own inbox. The demo must use example-domain addresses only and must never show a real sign-in code; use a placeholder such as six dots.

## §7 Subscriptions chapter

A calendar mock for a month, weekday header, day cells with charge dots, and a list under it: a design tool at sixteen units a month whose free trial starts charging on a stated date, seen in two receipts. The demo opens the billing page, finds where to cancel, asks for confirmation with Cancel plan and Not now, then confirms cancellation with a success line. Calendar cells and rows enter with the same spring stagger as the email suggestions. Copy explains that charges are read from receipts, renewal notices and bank alerts, each shown on the day it bills, and that cancelling happens on the site in the assistant browser, waiting for your yes.

## §8 Companion chapter

One keystroke from anywhere: a headline about opening over every app you already work in, a key-cap graphic showing the option key plus space, and four app scenes described generically: rewrite a draft in your chat app, ask about the page in your browser, get shown how in your photo editor, ask about a file in your file manager. Each scene is a mock window with a floating companion pill that springs in over three hundred milliseconds with a sampled spring easing, the capture recorded these as web animations on the pill and companion elements, plus a seven-hundred-fifty-millisecond ease-out backdrop shift in the photo-editor scene. Copy notes it already knows the app in front, the selected text and the tab being read, and that it looks only when you say so.

## §9 Meetings, routines, to-dos and projects

Meetings: a recording mock with elapsed time, participant initial avatars, a summary paragraph, key decisions list and action items with owners and due days, one of three done, checkboxes ticking with a stroke-draw animation of about three hundred twenty milliseconds. Routines: a list of ten running routines with schedules, morning digest, meeting brief, inbox watcher, invoice chase, weekly report, price watch, birthday reminders, flight check-in, standup notes and rent receipt, each row entering with a five-hundred-millisecond transform and two-hundred-millisecond opacity fade. To-dos: five for today, gathered from task apps and meetings, one overdue, each with a do-it-with-the-assistant action that drafts in the mail app. Projects: file-type chips for slides, documents, spreadsheets, web pages and portable documents, a designing-your-slides progress state with shimmer, and a publish button. Four text blocks close the chapter: it offers to record when a call starts, describe a routine once, every task in one list, real files yours to keep.

## §10 Privacy chapter

Headline with a rotating final word, then six assurance cards in a grid: memory encrypted in your account; nothing happens without your tap, shown with a dinner order approval card totalling sixty-three units and a masked card ending in four digits; it looks only when you say, with a screen-look permission prompt; a browser of its own that never sees your tabs or history, shown as two browser windows side by side; recordings and files kept on your computer, with counts of recordings, attachments and saved pages; it never asks for your password, handing the page back to you when a site wants one; and delete it all at any time from settings. Cards rise with the standard spring entrance and their inner mocks idle with subtle blink and breathe animations that stop under reduced motion.

## §11 Questions, closing and footer

A frequently-asked-questions accordion with six questions: what it can do for you, what you need to get started, whether it is really free with five thousand credits a month and two saved routines, whether it will buy or send anything without asking, whether it needs passwords, and where data is kept. Opening an answer animates height and fades the text in over about three hundred milliseconds, with a shimmer sweep on the question row. The closing section is playful: a line acknowledging you scrolled all the way down, a promise that your next free moment starts in three minutes, getting started takes three minutes, and a final Join the waitlist pill with the not-taking-new-users note. The footer carries the wordmark, links labelled Pricing, Blog, Privacy, Terms, Cookies and Contact, a copyright line with an invented company name and year, and social glyphs as inline SVG. Above the page float two elements: a cookie bar with Not now and Okay choices, and an ask pill inviting a question, which expands into a small chat panel with suggestion chips such as a trial-charge warning and a scroll-to-play hint. The ask pill shimmers gently while idle and its panel rises over two hundred sixty milliseconds with the out-strong easing.

## §8A Motion Table

Every row lists trigger, element and property, from-to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library plus a free alternative, reduced-motion fallback, and the source label. Durations are milliseconds unless a row says otherwise.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero elements rise, opacity and transform | 14 pixels below, opacity 0 → resting | 550 / stagger 90 per sibling | cubic-bezier(.23, 1, .32, 1) | None | CSS keyframes; free alternative is a plain fade | Visible immediately | CSS |
| 2 | Rotating headline timer | Final word swap, transform and opacity | word rolls up out, next rolls in | 620 in, 380 out / interval a few seconds | cubic-bezier(.23, 1, .32, 1) in, cubic-bezier(.4, 0, 1, 1) out | Pauses off-screen | Web Animations API; free alternative is CSS classes | Static first word | CDP |
| 3 | Demo playback | Mock cursor glide, transform | target to target | 140 per hop, 800 between scenes / none | ease-out hops, cubic-bezier(.6, 0, .2, 1) scene glides | Plays when demo enters viewport | CSS transitions; free alternative is instant cursor placement | Cursor hidden, final states shown | CDP |
| 4 | Scroll into chapter | Badge and chip rows spring in | scale 0.8, opacity 0 → resting with overshoot | 500 transform, 300 opacity / stagger 45 | Sampled spring linear easing, overshoot near 1.017 | IntersectionObserver, once | CSS linear easing; free alternative is cubic-bezier(.34, 1.45, .64, 1) | Visible immediately | CDP |
| 5 | Scroll into demo | Demo cards rise and fade | 18 pixels below, opacity 0 → resting | 700 transform, 250 opacity / stagger by row | Spring linear easing for transform, ease for opacity | IntersectionObserver, once | CSS transitions | Visible immediately | CDP |
| 6 | Email demo | Address suggestion rows | offset and transparent → resting, available rows green | 450 transform, 300 opacity / delays 45 to 450 stepping 45 | Soft spring linear easing | Plays in view | CSS transitions | Rows shown statically | CDP |
| 7 | Companion scene | Floating pill and panel spring in | scale 0.92, opacity 0 → resting | 300 / 0 / none | Sampled spring linear easing | Scene enters viewport | Web Animations API; free alternative is CSS keyframes | Panel shown statically | CDP |
| 8 | Photo-editor scene | Backdrop shift | resting → shifted | 750 / 0 / none | ease-out | Scene enters viewport | Web Animations API | No shift | CDP |
| 9 | Approval tap | Approval card to approved state | waiting → approved with pop | 420 pop, delay 120 in demo timing | cubic-bezier(.23, 1, .32, 1) | None | CSS keyframes | Instant state swap | CSS |
| 10 | Busy state in demos | Shimmer sweep and busy pill | highlight travels across | 1500 shimmer loop, 360 pill in, 180 out | linear shimmer, cubic-bezier(.23, 1, .32, 1) in, cubic-bezier(.4, 0, 1, 1) out | None | CSS keyframes | Static busy label, no shimmer | CDP |
| 11 | Status island notice | Island width bump and content fade | narrow → wide → narrow | 280 width, 200 opacity delayed 200 | cubic-bezier(.23, 1, .32, 1), ease | None | CSS transitions | Instant text swap | CDP |
| 12 | Ask pill open | Chat panel rise; pill shimmer idle | below and transparent → resting | 260 rise / shimmer 2400 loop | cubic-bezier(.23, 1, .32, 1); linear shimmer | Fixed above page | CSS keyframes | Panel instant, no shimmer | CSS for rise, CDP for shimmer |
| 13 | Menu open | Features panel scale and item rise | scale 0.98, opacity 0 → resting | 220 panel, items stagger 35 after 50 | cubic-bezier(.23, 1, .32, 1) | None | CSS transitions | Instant panel | CSS |
| 14 | Question open | Answer height and fade, row shimmer | collapsed → expanded | 300 / 0 / none | cubic-bezier(.23, 1, .32, 1) | None | CSS grid-rows transition; free alternative is instant disclosure | Instant disclosure | CSS |
| 15 | Checkbox tick | Action item check stroke draw | dash offset full → zero | 320 / 0 / none | cubic-bezier(.4, 0, .2, 1) | None | CSS stroke-dashoffset | Instant tick | CDP |
| 16 | Routine and to-do rows | Row entrance transform and opacity; row highlight | offset → resting; background flash | 500 transform, 200 opacity, 900 highlight fade | cubic-bezier(.23, 1, .32, 1), ease | IntersectionObserver, once | CSS transitions | Visible immediately | CDP |
| 17 | Button and link hover | Colour, background and shadow | resting → hover | 150 to 300 / none | ease | None | CSS transitions | Instant state change | CSS |
| 18 | Press feedback | Buttons and pills scale | scale 1 → 0.97 → 1 | 160 / 0 / none | cubic-bezier(.23, 1, .32, 1) | None | CSS transitions | No scale | CSS |
| 19 | Companion overlay physics | Panel drag and settle, spring parameters | dragged → resting | Spring stiffness 440, damping 34 in the companion bundle | Physics spring | None | Spring library; free alternative is the sampled linear easing in row 7 | Instant placement | JS |
| 20 | Demo sequencing | Scene step timers | step to step | Steps at 180, 260, 300, 360, 380, 520, 620, 780 and 1050 | Per-step easings above | Starts in view, pauses off-screen | Plain timers; free alternative is a single static final state | Final state immediately | JS |

Library note: the reference is hand-built with CSS transitions, sampled spring linear easings and the Web Animations API, plus a companion bundle using spring physics with stiffness around four hundred forty and damping around thirty-four. Your build may use any free equivalents, for example CSS linear easings for the springs and plain timers for demo sequencing, provided the measured durations above are preserved.

## Responsive

Breakpoints measured in the stylesheet sit at one thousand eighty, nine hundred, eight hundred sixty, eight hundred twenty, seven hundred twenty, seven hundred, six hundred, five hundred sixty, five hundred twenty and four hundred eighty pixels, with hover-capable and hover-none variants. The five-hundred-sixty-pixel column simply gains side padding as the viewport narrows; two-by-two text blocks stack to one column below about seven hundred twenty, mock windows shrink their internal type rather than reflowing, the features menu becomes a full-width sheet, and the ask pill docks to the bottom edge. Headlines step from about thirty-four pixels to twenty-eight on phones. The capture at three hundred ninety by eight hundred forty-four measured a twenty-eight-pixel hero headline, no horizontal overflow, and a page about twenty thousand six hundred seventy-two pixels tall. Hover states apply only where hover exists; on touch, demos play on scroll into view and approval cards respond to tap.

## What does not exist

- No video element, real photography, real logos or portraits of people; every screen is a markup mock with initial avatars.
- No real sign-in, waitlist form submission, payment, card fields or account creation; the waitlist buttons are inert and the note says new users are not being taken.
- No currency symbols or codes anywhere; amounts are words or bare numerals with a unit word, and card numbers are masked dots with four digits.
- No real email addresses, sign-in codes or passwords; addresses use an example domain and codes are placeholders.
- No wide multi-column marketing grid, pricing table with tiers, testimonial carousel, logo wall or press quotes.
- No light theme; the page is black-canvas throughout, with pale surfaces only inside mock screens.
- No sound on load; any sound design in the reference stays off until a visitor interacts, and your build may omit sound entirely.

## Build

Build one self-contained page with semantic landmarks: header with features menu, main with hero and the people, errands, email, subscriptions, companion, meetings, privacy, questions and closing chapters, footer, plus the cookie bar and ask pill as fixed elements. Define tokens as CSS custom properties exactly as measured: black canvas, ink scale, sky accent, success green, the out-strong easing cubic-bezier(.23, 1, .32, 1), a morph easing cubic-bezier(.32, .72, 0, 1), and two sampled spring linear easings, soft and standard, with slight overshoot. Implement chapter reveals and demo playback with IntersectionObserver, rotating headline words with the Web Animations API or CSS classes, the mock cursor as an absolutely positioned element gliding between demo targets, and approval cards as real buttons that flip state. Keep every name, shop and amount invented, every address on an example domain, and the approval-before-acting promise visible in each demo.

## Verify

Check the finished page against this list. The column is about five hundred sixty pixels wide on black, with no horizontal overflow at three hundred ninety pixels and a twenty-eight-pixel hero headline there. Rotating headline words swap with a six-hundred-twenty-millisecond entrance and three-hundred-eighty-millisecond exit. The mock cursor glides in one-hundred-forty-millisecond hops during demos. Badge rows spring in over five hundred milliseconds with forty-five-millisecond stagger, and email suggestions step their delays by forty-five milliseconds. Companion pills spring in over three hundred milliseconds. Approval cards never act before the tap and flip to an approved state after it. The questions accordion opens smoothly, the cookie bar dismisses, and the ask pill expands into its panel. With reduced motion enabled, no spring, glide or shimmer runs and every demo shows its final state. Search the file for currency symbols, real service or people names, and non-example email domains; there must be none.
