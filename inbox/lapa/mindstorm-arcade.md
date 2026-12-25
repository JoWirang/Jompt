---
title: Starforge Campus — A Student Metaverse Defence Game
sourceUrl: https://brainstormgame.ru/en
siteType: Games & Sports
author: agot
tags: student game, metaverse quest, leaderboard, registration, playful stickers
---

# Starforge Campus — A Student Metaverse Defence Game

## Role

You are a senior front-end engineer building a single-page promotional site for Starforge Campus, a fictional
student metaverse defence game in which school pupils and recent graduates protect a university city from a
knowledge-stealing intergalactic brain. Build one long, playful page: fixed header and bottom navigation, a
huge hero, chat-style story dialogs, a pinned video slide sequence, a secret eye button, a description with
partner gifts, a scrolling gift-card sequence, a registration form and a footer. Every city, university,
partner, prize brand and platform name in the copy is invented; never use a real game platform, a real city
campaign or a real prize brand.

Work desktop-first at 1920 by 1000, then prove 390 by 844 with no horizontal overflow; the measured mobile
first heading is 51.52 pixels and the phone page is about nine thousand pixels tall. All artwork is labelled
placeholder boxes and simple inline SVG sticker shapes; the three gameplay clips are muted looping placeholder
video boxes with no player chrome. Motion is scroll-driven and sticker-led, so the page must still read
perfectly as a static poster when scripts or motion are unavailable.

A rendered capture with long wait, hover interaction and full scroll recorded 22 animation events: header,
menu button, logo and bottom navigation transitions at 350 and 500 milliseconds with the house curve, plus the
secret eye skew loop. The preloader ring rotation was also recorded and is excluded as a loader artefact,
leaving 21 genuine events. The richer scroll timelines were measured in the script bundle as duration, ease
and stagger literals and are labelled JS-measured where capture did not trigger them, because pinned scrub
sequences need slower, staged scrolling than a capture pass performs.

## Goal

The goal is to recruit players: explain the story in chat bubbles, show the game world in three short clips,
promise partner gifts and leaderboard prizes in words, and convert the reader through one registration form
that asks for name, in-game nickname, contact details, city and school grade. The tone is loud, friendly and
sticker-covered, with acid green and electric blue on white and near-black, huge rounded display type, and
marquees repeating single words such as universe, day, gifts and join us.

Success means the scroll story lands in order, the pinned sequences scrub smoothly without trapping the
reader, the form validates and shows success and error states, and the secret button rewards curiosity with a
small popup. It does not mean connecting to any real game, leaderboard service, messaging bot or prize
fulfilment; those are inert, fictional and described only in copy.

## Rules

Use only fictional copy. The city is the invented student capital of Velora, its universities are invented
institutions such as Velora Polytechnic and the Northgate Medical School, the sender in chat bubbles is
Education World and the replying pupil is a prospective student. Prizes are described in words, for example
university merchandise for the first ten leaderboard places and a smart speaker for the top three, with no
currency symbols, no currency codes and no amounts. Contact details, where needed, use an address such as
crew@starforge.example, followed by more sentence text so it never ends a sentence.

Do not include telephone numbers as displayed contact details, real messaging handles, real platform logos or
links to real sites; the form may ask for a phone field because registration needs it, but no number is ever
printed. Every link is an in-page anchor to leaderboard, universities, registration or download sections.
Placeholder media boxes carry labels such as Gameplay clip placeholder, vertical crop, and sticker
placeholders are simple shapes with a word label.

Keep the build dependency-light: semantic HTML, one stylesheet and small scripts for scroll timelines,
marquees, dialogs and form states. A scroll-animation library is acceptable, and the free alternative for
every timeline is IntersectionObserver plus CSS transitions with the same durations and staggers. Honour
prefers-reduced-motion even though the measured stylesheet declares no reduced-motion blocks; that absence is
a gap the replica must fix, not copy.

## Replica Specification

The page order is preloader, fixed header, hero, first chat dialog, video slides, second chat dialog with the
secret button, description, gifts sequence, registration, footer, plus a fixed bottom navigation pill and a
floating menu button. Sections are separated by huge marquees: the word universe repeated in the hero, day
repeated after the play call to action, gifts repeated through the partner section and join us repeated before
the form. Stickers, meaning small rotated badge shapes, are scattered over headings, bubbles and cards and pop
in with a back ease.

The hero headline stacks the city name, the words student metaverse and heroes across three lines at display
size, followed by the story paragraph: aliens have found the accumulation of powerful minds, do not let them
steal student knowledge, protect the city, earn points and exchange them for real prizes. A giant play button
follows, its label at 10rem on desktop, with a clip-path wipe on hover. Chat dialogs alternate green and blue
bubbles with author labels, and the gift sequence pins two full-screen cards that slide over each other while
their pictures scale in with stagger.

Registration is a form of oversized underlined fields with floating labels, an agreement checkbox drawn as a
rounded square, and a send button in the same giant style. Success and error are full-panel states with their
own headings. The footer is a near-black panel with 6rem top corners, a background image placeholder, a QR-
style placeholder box hidden on phones, navigation links and a final sticker cluster.

## §1 Palette and type

Palette, measured from the stylesheet variables: app background #ffffff, text #212121, element background
#212121, contrast text #ffffff, secondary text #979797, acid accent #00ff06, darker accent #09ec0e, electric
blue #2929e2, light blue #808cff, mid blue #5454f6, disabled grey #b0b0b0, error red #ff001f and table
hairline #dfdfdf. Chat bubbles alternate the acid green and the electric blue; the footer and menu cards
invert to near-black with white text; error states use the red only for the message and field underline.

Display type is a wide rounded sans in the Unbounded style, falling back to cursive then sans-serif in the
measured stack; use a free wide display face with similar flavour. Body and lead text use a neutral sans in
the Inter style. The root font size is fluid, calc(0.28125rem plus 0.520833vw), so rem values scale with the
viewport; at desktop widths one rem is roughly ten pixels, which is why the scale reads large: display 12rem,
first heading 7.2rem, second heading 6.1rem, third heading 4.8rem, lead 2.95rem and the giant button label
10rem.

On phones the display size drops to 5.6rem, the first heading to 3.45rem with line-height 125 percent, the
second heading to 2.6rem and lead text to 2.15rem. Marquee words match the display size. Form inputs are set
in the display face at 2.95rem, and the largest single-field input reaches 10rem with a 4rem radius. Keep
headings uppercase where the design does, keep line-height tight at 106 to 116 percent, and never shrink the
giant button label below 2.6rem on phones.

## §2 Header, menu button and bottom navigation

The header is fixed, full width, 1.6rem vertical padding, parked above the viewport at translateY minus one
hundred and one percent and sliding in over 500 milliseconds cubic-bezier(0.32, 0.94, 0.6, 1) once the page is
shown; capture recorded the header, menu button and navigation arrivals at 500 milliseconds and the logo and
button inners at 350 milliseconds with the same curve. Header links read leaderboard, universities,
registration and download, with a what-is-the-platform link kept fictional as what is the metaverse.

The floating menu button sits 4rem from the right, below the header line, and its inner disc transitions
transform and opacity over 350 milliseconds; its three dot spans scale with the same timing. The bottom
navigation is a near-black pill with 1.5rem radius and 0.25rem padding, parked below the viewport and rising
over 500 milliseconds; each item has a white pill highlight fading in over 350 milliseconds while its link
colour transitions over 350 milliseconds. The menu card itself is a dark panel whose links transition colour
over 350 milliseconds.

## §3 Hero and marquees

The hero opens with the three-line display headline, the story paragraph, sticker badges rotated around the
type and the giant play button. Headline words are split into word inners that rise into place with a 30
millisecond stagger per word, while a hand-drawn underline stroke draws itself over 750 milliseconds; both are
JS-measured timeline values. Stickers scale from zero, some rotating from 360 degrees if they carry the
rotation flag, landing with back.out(1.7) ease.

Marquees are infinite linear loops: a flex row of chunks, each chunk a word plus a 10rem square icon
placeholder, translated by script with a per-marquee duration attribute measured between 20 and 32 seconds in
the markup. The hero marquee repeats universe, the play section repeats day, the gifts marquee repeats gifts
and the registration marquee repeats join us. Marquee text is display size, chunks never shrink, and the loop
must be seamless with duplicated chunks and no visible jump.

## §4 Chat dialogs and video slides

Story beats are told as chat dialogs pinned while scrolling: bubbles start at opacity zero and 50 pixels down,
then rise to place as the section scrubs, with a sticker playing at the end of each bubble timeline. Odd
bubbles are acid green with a 2rem radius squared at the bottom-left, even bubbles are electric blue squared
at the bottom-right; bubble minimum width is 49rem on desktop and 15.7rem on phones, and stickers hide below
991 pixels. Author labels sit above each bubble in small text.

Between dialogs, three gameplay clips sit in a pinned slide sequence: the outgoing slide translates to minus
one hundred percent on x while rotating 10 degrees on the y axis and scaling to 0.75 over 750 milliseconds
linear scrub, the incoming slide follows at the same duration, then settles scale over 350 milliseconds. Clips
are muted, looping, inline placeholder boxes with no controls. A later dialog adds the secret: a pupil asks
about a hidden fact, the reply whispers to blink twice, and the secret eye button skews its pupil on a 4000
millisecond ease-out infinite loop, recorded in capture.

## §5 Description, gifts and leaderboard

The description section lists three reasons to play with large headings: gifts from the partners, introduction
to top-tier universities and have fun with friends, each with a short paragraph and sticker accents. Words
reveal with the same 30 millisecond stagger and underline draw as the hero. A secret popup, opened from the
eye button, scales its card from zero with back.out(1.1) over 300 milliseconds while the overlay fades to a
seventy-five percent dark wash over 300 milliseconds, and closes by reversing to scale 0.3 and transparent.

The gifts sequence is 400 viewport heights tall on desktop with a pinned inner stage: the first card rises,
its pictures scale out with back.in(1.7) and a 150 millisecond stagger, the second card rises and its pictures
scale in with back.out(1.7) at 750 milliseconds and the same stagger. Cards name the prizes in words only,
merchandise for the first ten places and a smart speaker for the top three, each with a leave-a-fire prompt.
Below 991 pixels the sequence unpins and cards stack at fixed rem sizes.

## §6 Registration form and states

Registration opens with the join-us marquee and a warning in copy: enter the same email, name and phone used
in the game or prizes cannot be delivered. Fields are name, in-game nickname, phone, email, city and school
grade, presented as oversized underlined inputs at 2.95rem in the display face with floating labels that
shrink and rise; the border colour transitions over 350 milliseconds with the house curve and error text
slides up over 350 milliseconds. The agreement control is a 5.2rem rounded square whose fill scales in over
350 milliseconds when checked.

Submitting validates every field, then swaps the form for a success panel, you are now registered, with a note
that verification takes time and the nickname must not be lost, or an error panel, something went wrong, with
a go-back action. Panel swaps use the script timeline: the form scales to 0.9 and fades while dropping away,
the result scales from small to full and rises. A bot-follow card promises one hundred points in words and
news of quests, kept entirely fictional with an inert button.

## §7 Footer

The footer is a near-black panel with 6rem top corners, a cover background placeholder offset to the right and
scaled to 1.35, a QR-style placeholder box of 21.4rem square hidden on phones, a split-word title, a lead
paragraph, navigation links and a legal foot row. Footer links and logo transition colour over 350
milliseconds with the house curve. Stickers sit over the title and corners, popping in with the same back ease
as elsewhere.

Footer copy explains the three invented universities in one playful line each, a protective helmet here, a
robot assistant there, a little extra health elsewhere, and invites the reader to follow the game bot for
points. Keep it short, keep every name fictional, and end with the what-is-the-metaverse link repeated as an
anchor. The footer reveal is a JS-measured split-word timeline; in capture only the footer link colour
transitions were in scope.

## §8A Motion Table

Each row names its source. CDP means the timing was recorded as a rendered animation event during capture; CSS
means it was measured in the stylesheet but not triggered in capture; JS means a duration, ease or stagger
literal measured in the script bundle for a scroll timeline that capture scrolling did not stage slowly enough
to trigger. The preloader row is listed only to show it was excluded from the genuine count. Rendered easing
is recorded beside declared easing where capture reported linear for a declared ease-out loop.

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|
| Page shown | header, transform translateY | minus 101 percent to 0 | 500ms duration, 0ms delay | cubic-bezier(0.32, 0.94, 0.6, 1) | none; fixed chrome | CSS transition; free alternative is the same transition with a shown class | header visible immediately | CDP |
| Page shown | bottom navigation pill, transform translateY | below viewport to in place | 500ms duration | cubic-bezier(0.32, 0.94, 0.6, 1) | none; fixed chrome | CSS transition; no library needed | pill visible immediately | CDP |
| Page shown or hover | menu button inner and logo, transform | rest to shifted or scaled state | 350ms duration | cubic-bezier(0.32, 0.94, 0.6, 1) | none | CSS transition; no library needed | instant state change | CDP |
| Idle loop | secret eye pupil, transform skew and translate | none to translate minus 1 percent, 15 percent, scale 0.95, back, then 15 percent, minus 15 percent, scaleX 0.95 | 4000ms duration, infinite | declared ease-out; rendered linear in capture | none | CSS keyframes; no library needed | pupil still and centred | CDP |
| Scroll into view | split headline words, transform translateY | below mask to 0, word by word | timeline default with 30ms stagger per word | script default ease; underline stroke 750ms | once, when the heading enters | scroll timeline library; free alternative is IntersectionObserver plus CSS transitions with 30ms stagger | words shown in place, underline complete | JS |
| Scroll into view | sticker badges, transform scale and rotate | scale 0, rotate 360deg if flagged, to scale 1 rotate 0 | timeline default duration, no stagger unless grouped | back.out(1.7) | once per section | scroll timeline library; free alternative is CSS keyframes with a cubic-bezier overshoot | stickers shown at final size | JS |
| Always | marquee rows, transform translateX | 0 to minus one chunk set, seamless loop | 20000ms to 32000ms per marquee from markup duration values, infinite | linear, script-driven | none; runs regardless of scroll | script loop; free alternative is CSS keyframes translating minus fifty percent | marquee static with first words visible | JS |
| Scroll scrub | chat bubbles, opacity and transform translateY | opacity 0 and 50px down to opacity 1 and 0 | scrubbed to scroll, pinned stage | script default ease | pinned while bubbles arrive, then releases | scroll timeline library; free alternative is IntersectionObserver reveals at 350ms | bubbles shown in order without pinning | JS |
| Scroll scrub | video slides, transform translateX, rotateY and scale | outgoing 0 to minus 100 percent, rotateY 10deg, scale 0.75; incoming follows, settle scale | 750ms scrub segments, 350ms settle | linear scrub, script default settle | pinned sequence scrubbed by scroll | scroll timeline library; free alternative is a simple stacked list of clips | clips stacked statically | JS |
| Hover giant button | button wipe layer, clip-path inset | inset 0 100 percent 0 0 to inset 0 0 0 0 | 750ms duration | ease-out | none | CSS transition; no library needed | button colour changes instantly | CSS |
| Scroll scrub | gift cards and pictures, transform translateY and scale | card rises from 100vh, pictures scale 0 to 1, first set scales out | 750ms pictures, 150ms stagger | back.out(1.7) in, back.in(1.7) out | 400vh pinned stage scrubbed by scroll | scroll timeline library; free alternative is stacked cards with observer reveals | cards stacked, pictures shown | JS |
| Open secret popup | popup card and overlay, transform scale, opacity and background | card scale 0 to 1, overlay transparent to seventy-five percent dark | 300ms duration | back.out(1.1) card | none; page scroll locked | script timeline; free alternative is a dialog element with CSS transition | popup appears instantly | JS |
| Close secret popup | popup card and overlay, transform scale and opacity | card scale 1 to 0.3 transparent, overlay to transparent | 300ms duration | back.out(1.1) family | none | script timeline; free alternative is native dialog close | popup disappears instantly | JS |
| Focus or error in form | field border colour and error label transform | rest border to accent or error, label below to in place | 350ms duration | cubic-bezier(0.32, 0.94, 0.6, 1) | none | CSS transition; no library needed | instant colour and label change | CSS |
| Check agreement | agreement square fill, background, transform and opacity | empty to filled | 350ms duration | cubic-bezier(0.32, 0.94, 0.6, 1) | none | CSS transition; no library needed | fill appears instantly | CSS |
| Hover link or nav item | link colour and nav highlight opacity | rest to accent or white highlight | 350ms duration | cubic-bezier(0.32, 0.94, 0.6, 1) | none | CSS transition; no library needed | instant change | CSS |
| Submit form | form panel and result panel, transform scale, translateY and opacity | form scale 0.9 fade drop, result scale small to 1 rise | script timeline segments at 250ms to 350ms | script default ease | scrolls to the form on error | script timeline; free alternative is instant panel swap with focus move | instant swap with focus move | JS |
| Preloader | loader ring stroke dash offset | offset 1000px to 0 rotating | 5000ms linear infinite | linear | none | CSS keyframes; excluded from the genuine design count as a loader artefact | loader removed immediately | CDP excluded |

## Responsive

Breakpoints are 1440, 991 and 767 pixels, with hover-only rules gated behind a hover-capable media query.
Below 991 pixels the gift sequence unpins, cards become fixed-size stacked panels, chat stickers hide and the
header simplifies. Below 767 pixels display type drops to 5.6rem, the first heading to 3.45rem, marquee icons
to 6.4rem, the giant button radius to 2rem and its label to 2.6rem, bubbles narrow to 15.7rem minimum, and the
footer QR placeholder disappears.

At 390 by 844 the first heading measures 51.52 pixels, document width equals viewport width with no horizontal
overflow, and the page is about nine thousand pixels tall. Keep the bottom navigation clear of the form send
button, keep sticker placeholders from covering text at phone widths, and make sure pinned stages never trap
touch scrolling: on phones the sequences should feel like ordinary stacked sections with reveals, not a scroll
prison.

## What does not exist

There is no real game client, no downloadable build, no live leaderboard table with real players, no working
bot, no prize fulfilment and no account system in this replica; leaderboard and download are anchor sections
with fictional copy. There is no chat input, no multiplayer lobby, no settings screen and no language switcher
beyond the single page. Real platform branding, real university logos and real prize brands do not exist here.

Do not invent a shop, a currency balance, a level map or player profiles. If a section is not described above,
it is not part of the page. The preloader exists only as a brief loading state and must never gate content;
with scripts disabled the page must render fully without it.

## Build

Build in this order: landmarks and copy, palette variables and fluid type, header and navigation chrome, hero
with split words and stickers, marquees, chat dialogs, video slide stage, secret button and popup,
description, gift sequence, registration with states, footer. Add scroll timelines last, each guarded so
content is visible before any script runs, and keep every duration, stagger and ease as a named constant
matching the table.

Sticker placeholders are inline SVG shapes with word labels, gameplay clips are labelled boxes with the
correct aspect ratios, university and partner marks are type-only badges, and the QR placeholder is a labelled
square. Nothing may request an external font, image, script or stylesheet at runtime in the finished replica,
and the form must never transmit data anywhere.

## Verify

Verify at 1920 by 1000 and 390 by 844: no horizontal overflow, phone first heading near 51.52 pixels, header
and bottom pill arrive at 500 milliseconds with the house curve, menu inner and logo at 350 milliseconds,
secret pupil loops at four seconds, marquees loop seamlessly at their markup durations, chat bubbles arrive in
order, video slides scrub without trapping scroll, gift pictures stagger at 150 milliseconds, and the form
validates into both success and error panels.

Then verify with reduced motion emulated: marquees static, stickers shown, bubbles and cards stacked without
pinning, popup and form swaps instant, pupil still, and all copy reachable by keyboard. Check that no currency
symbol, printed telephone number, real platform name, real city campaign or external link appears anywhere,
and that the page reads completely with scripts disabled.

