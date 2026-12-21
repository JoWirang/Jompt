---
title: Crossline Endurance
sourceUrl: https://xotoe.com/
siteType: Games & Sports
author: agot
tags: tic-tac-toe, mobile-game, bot-opponent, bold-colour, match-play
---

# Crossline Endurance

## Role

You are a front-end developer building the marketing home page for a
fictional mobile tic-tac-toe game named Crossline Endurance. The page sells
one idea with total confidence: the opponent never gets tired. It is a long,
bright, editorial landing page with a scripted board demo near the top,
strategy teaching in the middle, player quotes, a dated studio timeline, a
personal challenger card, a download panel, and a full question-and-answer
section at the end. Every section argues the same point from a different
angle, so the page reads like a friendly dare rather than a store listing.

## Goal

A visitor should understand the whole game within the first screen: nine
squares, six games per match, sides swap after every game, play solo against
a tireless bot or pass one phone to a friend. By the end of the page the
visitor should also believe three supporting claims: the game is free with
no advertising and no account, it works fully offline, and perfect play
still ends in a draw so stamina, not cleverness, decides the match. The
single conversion action is a store download button, repeated in the hero
and again in the closing panel. Nothing on the page asks for an email
address, a sign-up, or any personal data, and the copy says so plainly.

## Rules

- Fictional game, studio, players, avatars, dates, and copy only. The
  support address is hello@crossline.example and it must always appear
  mid-sentence, never at the end of a sentence. No real phone numbers, no
  real postal addresses, and no photographs of people anywhere; phone
  screens, avatars, and board diagrams are labelled placeholder panels or
  drawn with CSS and inline SVG.
- No currency symbols and no currency codes anywhere. The game is described
  as free in words only, and any amount that must appear is written out in
  words rather than digits with a symbol.
- Motion values in the table in section 8A carry a source label on every
  row: CDP rendered, CSS measured, or JS literal where the timing was
  captured from the reference, and build target, not recorded where it was
  not. Use the exact millisecond values given so the page feels deliberate
  rather than approximate.
- Honour prefers-reduced-motion throughout: the scripted demo stops
  auto-playing and shows its final drawn board, marks appear instantly,
  reveals collapse to opacity-only or instant changes, and no element
  translates, scales, or rotates.
- The scripted demo board is a demonstration, not a playable game. It must
  always end in a draw, it must be labelled as scripted, and it must never
  accept visitor moves as if it were the real game.
- Accessibility is part of the design: every board cell in diagrams carries
  a text alternative, focus rings are visible at 3px, touch targets are at
  least 44px, and colour is never the only signal for whose turn it is.

# Replica Specification

## §1 Palette and type

- Ground: #ffffff. Ink: #020202 for headings, body text, borders, and hard
  shadows. Secondary ink: #3a3939 for captions, eyebrows, and meta lines,
  with #4b4a4a as the softer grey. Warm wash for open panels and soft
  sections: #fff6ec.
- Primary orange, the hero and header ground and the main button fill:
  #ef6b32. Accent yellow for badges, the button hover fill, and the
  question glyph disc: #ffc700. Sky for one player face and nought-side
  accents: #69d3fa. Mint green for a second face and win states: #5cf1a4.
  Poster red for loss and cross-side accents: #c42f2f, with the brighter
  face red #e14141. Purple for the remaining avatar face: #86318d. The
  eight helmet faces cycle white, yellow, sky, mint, orange, and red
  grounds from this set, each with a 3px ink border.
- Dark section ground for the endless-struggle band and the footer:
  #020202 with white text #ffffff and secondary text #3a3939 reversed to
  a pale grey on dark.
- Display typeface: Clash Display or a heavy grotesque of the same spirit,
  weight 600 to 800, line height near 1.0. Hero headline size clamps from
  40px to 64px. Section headlines clamp from 36px to 64px. Card titles sit
  at 22px to 26px, weight 700 to 800. Navigation, buttons, and summaries
  also use the display face, buttons at weight 800 and 16px.
- Body typeface: Archivo or the system sans stack, weight 400, 16px base,
  line height 1.4, maximum measure 62ch. Eyebrow and caption labels are
  12px, weight 700, uppercase, letter spacing 0.12em. Meta text is 14px.
- Corners are compact and printed-poster sharp: buttons and question cards
  8px radius, board card 16px, verdict banner 14px, board cells 10px,
  badges and the question glyph fully rounded. Borders are 3px solid ink
  on feature cards, buttons, and the header rule, with offset hard shadows
  of 6px 6px 0 in ink (4px 4px 0 on question cards and small buttons),
  never soft blurred shadows on the main cards. Buttons are at least 44px
  tall with padding near 15px by 26px.
- The board grid itself is drawn with 3px ink rules, cells in a card at
  most about 258px wide in the arena demo, marks drawn as SVG strokes with
  round line caps. The hero ground carries a faint 24px square grid
  watermark at 6 percent ink opacity.

## Header

A fixed header, 66px tall, sits over the page with a 3px ink bottom border.
It starts on the primary orange ground, turns white once the visitor has
scrolled past 40px, and turns ink-black with white text over dark sections. Left: the Crossline Endurance wordmark as a labelled logo placeholder
beside a small two-mark glyph, one red cross and one blue nought overlapping
slightly. Centre or right: text links labelled Why, How it works, Strategy,
Players, Story, and Questions, each anchoring to its section with smooth
scrolling offset by the header height. Far right: one orange button with a 3px ink border and hard shadow
reading Get the game. On narrow screens the links collapse behind a menu
button that opens a full-width dropdown panel with the same links stacked at
20px and the download button full width at the bottom. The header background and text colour crossfade over 200ms when the
scrolled state flips past 40px. A skip-to-content
link is first in tab order.

## Hero

The hero is a two-column arrangement on wide screens, copy left and phone
right, over the orange ground with a faint 24px board grid watermark
behind the copy at 6 percent ink opacity, closed by a 3px ink rule. The eyebrow reads Tic-tac-toe,
solo or with a friend. The headline reads The opponent that never gets
tired, set in the display face with the word never underlined by a hand-
drawn-feeling red stroke. Under it, one paragraph explains that the visitor
knows the tricks and so does the bot, that matches run six games against an
opponent who keeps focus long after the visitor loses theirs, and that the
phone can instead be handed to a friend. Two buttons follow: an orange button
reading Get it free and a white outline button reading Watch the demo, which
scrolls to the scripted board. Beneath the buttons a reassurance line lists
Free, No ads, No account, and Works offline, separated by small cross and
nought glyphs.

The right column holds a phone frame placeholder, 320px to 360px wide,
16px radius, 3px ink border, hard offset shadow, showing a muted,
plays-inline hero video placeholder with no controls: a short intro clip
that crossfades into a seamless loop clip of a game in progress, two player rows at the top with helmet avatar placeholders,
nicknames, and scores, a 3 by 3 board mid-game with red crosses and blue
noughts, and a turn indicator pill. Behind the phone, two floating badges
rotate slightly: a red badge reading Six-game matches and a yellow badge
reading Sides swap every game, each with a 3px ink border and hard shadow.
The phone tilts a maximum of 4 degrees toward the pointer on devices with a
fine pointer, easing back to rest when the pointer leaves, and the mascot and badges
drift on a slow vertical float loop rising 12px and returning over five
seconds. Under reduced motion
the phone and badges are static.

## Why section

An eyebrow reading Why Crossline introduces the headline Same nine squares.
A whole new game. Three feature cards follow in a row, each with a numbered
eyebrow, a title, two or three lines of copy, and a small drawn diagram.
Card one, Timeless classic, describes the 3 by 3 game redrawn with bold
colours, animated marks, and a satisfying haptic tap on every move; its
diagram is a mini board with one red cross mid-draw. Card two, Dual
dominance, explains that sides swap every game so the visitor must win as
cross and as nought across six games with one champion; its diagram shows
two player chips exchanging sides with curved arrows. Card three, Play your
way, offers solo play against the bot or pass-and-play with a friend, with
no account, no internet, and no ads; its diagram shows two mode pills.
Cards lift 4px on hover with their hard shadow growing from 6px to 10px
offset, and the diagram marks redraw their stroke on hover.

## Why it exists and the scripted demo

A dark band on #020202 carries the eyebrow Why Crossline exists and the
headline Every tic-tac-toe rivalry ends the same way. Three short
paragraphs in cream tell the story: the game everyone played on the back of
a notebook in class, the tricks everyone learns (take the centre, block the
line, build two threats at once), and the moment both players know them so
nearly every game is a draw and the match becomes about stamina. The band
closes with the line So we built an opponent with unlimited stamina, set
larger, with unlimited in yellow.

Directly beneath, still on dark or transitioning back to white, sits the
scripted demo under the caption Locked in an endless struggle, with the
sub-caption A scripted demo. The real game is in the app. The demo board is
large, centred, at most 420px square, with player chips on either side
showing a helmet avatar placeholder and a fictional nickname each, plus a
running score across games. The script plays a full six-game match on a
loop: marks draw themselves stroke by stroke, the winning line or the draw
state is announced, sides swap with the chips exchanging places, scores
update, and the next game begins. The script is choreographed so the match
ends level, reinforcing the stalemate joke. Controls under the board offer
Pause and Replay buttons and a speed toggle between normal and fast. The
demo starts when it scrolls into view, pauses when it leaves the viewport,
and under reduced motion shows the final drawn board with a caption
explaining the result instead of animating.

## How it works

Eyebrow How it works, headline Three taps to your first match. Three
numbered steps in a row, each with a large display numeral in red, blue, and
yellow respectively. Step one, Pick a mode: go against the bot for a solo
challenge or against a friend on the same phone. Step two, Pick your game
face: choose one of eight helmet avatars and a nickname of up to eight
characters, with the joke that one particular nickname is already taken by
the bot. Step three, Win the six-game match: players swap cross and nought
every game, cross always opens, and whoever takes the most of six games
wins the match. Beside or beneath the steps sits a wide placeholder panel
representing the setup screen: a card titled Game face alley with eight
helmet avatar placeholders in a grid, a nickname field with a character
counter, mode pills, and a Start Game button. Selecting an avatar in this
panel is interactive in the replica: the chosen helmet gains a red ring,
the nickname field accepts up to eight characters, and the Start button
stays disabled until both a helmet and a nickname exist, then enables with
a colour change. This small working form is the only data entry on the page
and nothing is sent anywhere.

## Strategy section

Eyebrow Strategy, headline How to win at tic-tac-toe. Four numbered tips in
a two-by-two grid, each with a board diagram placeholder drawn in SVG, a
tip label, a title, and two lines of advice. Tip one, Open in the centre or
a corner: the centre square sits on four winning lines, more than any
other, and a corner is the next-best first move; the diagram shows a cross
in the centre with the four corners highlighted. Tip two, Always block two
in a row: check the opponent line before planning your own, because two in
a row must be blocked now; the diagram shows two crosses in the top row
with the third cell pulsing as the required block. Tip three, Build a fork:
set up two winning threats in one move because the opponent can only block
one; the diagram shows a cross in the bottom-left corner threatening both
the left column and the bottom row, with both threat lines drawn. Tip four,
Play for the draw, win the swap: when a game cannot be won, do not lose it,
because matches swap sides every round so a draw now sets up the win next
game; the diagram shows a full board with no three in a row. A closing
line under the grid reads Crossline knows all of these too. That is the
point, set in display type. Hovering a tip card highlights its threat lines
in the diagram and lifts the card like the feature cards.

## Inside the app and the three verdicts

Eyebrow Inside the app, headline The same nine squares, in your pocket.
Copy promises bold marks, a haptic tap on every move, and a scoreboard that
runs across all six games, then notes that every match ends in one of three
verdicts. A wide placeholder panel shows two phone screens side by side:
an orange onboarding card carrying the timeless-classic message, and a game in
progress with a fictional player as cross against the bot as nought.
Beneath, three verdict rows or cards: Win, with the line Victory dance
time, in mint green #5cf1a4; Draw, with the line Unbeatable stalemate, in
yellow #ffc700; Loss, with the line Hard luck. A setback, not a defeat,
in poster red #c42f2f. Each
verdict card carries a small animated glyph: a bouncing cross for the win,
two marks circling each other for the draw, and a cross gently tipping over
for the loss. The verdict glyphs animate only while the section is in view.

## Players section

Eyebrow Players, headline What players say. Six short quote cards in a
masonry-style grid, each with a large quotation mark in the side colour, the
quote at 19px, and a fictional first name beneath. The quotes praise the
clean interface and smooth animations, admit that one defensive slip is
enough to lose because the bot never gets tired, confess that a player who
thought the game was solved keeps being proven wrong, celebrate the absence
of ads and sign-up, and call the game awesome, fun, and super fun in the
plain language of store reviews. Cards alternate orange and sky quotation
marks and slight rotations of minus 1 to plus 1 degree that straighten on
hover. No star ratings, no store badges, and no photographs; names are
fictional first names only.

## Story timeline

Eyebrow The story so far, headline Built in 2023. Still not tired. A
vertical timeline with nine entries, each with a date label in mono or
small caps, a title, and one or two lines. The beats: designed from scratch
in late summer 2023; out to internal testers that autumn; live in the
Android store that winter at version one point zero; a data-safety entry
declaring no data collected and no data shared; a later update before the
listing went offline; the listing going offline when the developer account
was suspended for inactivity; the account reinstated the following autumn;
back in the store at version one point one; and a Next entry promising the
iOS store soon. The line of the timeline is a 3px ink rule with alternating
orange and sky node dots, and entries reveal as they scroll into view. Dates
are written as month and year in words and digits, for example August 2023,
and version numbers are written in words to keep the page free of store
metadata styling.

## Challenger card

Eyebrow Your card, headline Think you have got what it takes. Copy explains
that every challenger gets a card, invites the visitor to try the demo
above, and promises a card carrying their helmet, their colours, and the
archetype their opening earned. The visual is a collectible-style card
placeholder, portrait orientation, yellow foil border, helmet avatar
placeholder, a fictional nickname in display type, an archetype label such
as Centre Opener or Fork Hunter, and small stat rows for matches, wins, and
draws written as words and digits without any currency. The card tilts in
three dimensions toward the pointer with a moving foil sheen, and three
small archetype chips beside it let the visitor preview different archetype
labels on the card. Under reduced motion the card is flat and the sheen is
static.

## Download panel

A full-width orange panel with ink text. Headline Get your game face on.
Copy invites the visitor to get the game, pick an avatar, and start a first
match in under a minute, followed by the reassurance line Free. No ads. No
account. Works offline. A specification grid of four cells lists Modes as
versus the bot and versus a friend, Match as six games with sides swapping,
Avatars as eight to choose from, and Stores as the Android store now with
the iOS store soon. Two store buttons appear as labelled placeholders, the
Android one active in white on orange and the iOS one disabled with a Soon
badge and the note that the iOS app is coming soon. The panel background
carries a giant outlined cross and nought watermark at low opacity.

## Questions section

Eyebrow FAQ, headline Questions, answered. Eleven accordion items, each a
button row with the question in 20px semibold and a plus glyph that rotates
to a cross when open, expanding to a two-to-four line answer. The questions
cover what the game is, whether it is free, whether it works offline, how a
match works, whether the bot can be beaten, whether tic-tac-toe is always
a draw, whether a friend can play on one phone, where to get it, whether it
can be played in a browser, whether it is on iPhone yet, and whether it
collects data. Answers repeat the core promises in plain language: six-game
matches, sides swap, cross always opens, early games leave room for
mistakes while the second half is played carefully, the browser board is a
scripted demo that always draws, nicknames never leave the phone, and the
privacy note can be requested by writing to hello@crossline.example for a
copy in plain language. Only one item needs to be open at a time, the first
item starts open, and the accordion is fully keyboard operable with arrow
keys moving between questions.

## Footer

Dark ink footer with the wordmark, a one-line summary of the game, link
columns for sections, store placeholders, and a privacy link, plus the line
that the game collects no data and shares no data. Contact copy mentions
hello@crossline.example mid-sentence for support questions. A small print
line carries the fictional studio name and year. The footer marks glyph
repeats the header cross-and-nought motif at larger size.

## §8A Motion Table

| # | Trigger | Element / property | From → to | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | Hero kicker, title, lede, buttons reveal opacity, translateY | 0, 24px → 1, 0 | 600 / 0, 80, 160 by position / 80 | cubic-bezier(0.2, 0.8, 0.2, 1) | CDP rendered |
| 2 | Page load | Hero mascot opacity, translateY; intro video opacity | 0, 40px → 1, 0; video fades in | 700 / 220; video 250 / 0 | easeOutCubic, 1 minus (1 minus t) cubed; video cubic-bezier(0.2, 0.8, 0.2, 1) | JS literal; CSS measured |
| 3 | Idle loop | Mascot and download figure float translateY | 0 → -12px → 0, infinite | 5000 / 0, infinite | ease-in-out | CSS measured, CDP rendered duration |
| 4 | Pointer move | Hero phone rotateX, rotateY | Rest → max 4deg toward pointer | 300 / 0 | ease-out | Build target, not recorded |
| 5 | Scroll past 40px | Header background, colour | Orange #ef6b32 → white, ink text; black over dark sections | 200 / 0 | ease | CDP rendered, JS literal threshold |
| 6 | Link hover | Nav link underline scaleX, origin left | 0 → 1 | 200 / 0 | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| 7 | Button hover | Button fill scaleX; transform, shadow, colour | Fill 0 → 1; shadow 6px held | 300 fill; 120 transform and shadow; 300 colour | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| 8 | Button press | Primary button translate, shadow offset | 0, 6px 6px → 6px 6px, 0 0 | 120 / 0 | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| 9 | Scroll into view | Section eyebrow, headline, copy reveal opacity, translateY | 0, 24px → 1, 0 | 600 / position in group times 80, cycling every three / 80 | cubic-bezier(0.2, 0.8, 0.2, 1) | CDP rendered, JS literal stagger |
| 10 | Card hover | Feature and tip cards translateY, shadow | 0, 6px → -4px, 10px | 220 / 0 | ease-out | Build target, not recorded |
| 11 | Card hover | Diagram mark stroke-dashoffset | Full length → 0 redraw | 600 / 0 | ease-in-out | Build target, not recorded |
| 12 | Demo in view | Demo mark stroke draw per move | Hidden → drawn | 450 / 120 between moves | ease-in-out | Build target, not recorded |
| 13 | Demo game end | Verdict banner opacity, rotate, scale | 0, -10deg, 0.55 → 1, -3deg, 1 | Opacity 200, transform 450 / 0 | cubic-bezier(0.34, 1.56, 0.64, 1) | CSS measured |
| 14 | Demo side swap | Player chips translateX exchange | Left and right → swapped | 600 / 300 | cubic-bezier(0.65, 0, 0.35, 1) | Build target, not recorded |
| 15 | Demo score change | Score digit translateY, opacity | Old digit up and out → new digit in | 300 / 0 | ease-out | Build target, not recorded |
| 16 | Carousel or avatar select | Active dot width; dot face width | 26px, 13px → 48px, 37px | 250 / 0 | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| 17 | Form complete | Start button colour, fill | Disabled grey → orange, full | 300 / 0 | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| 18 | Tip hover | Threat lines opacity, stroke width | Faint → full, thicker | 250 / 0 | ease | Build target, not recorded |
| 19 | Block diagram idle | Required-block cell outline pulse | Opacity 0.3 → 1, alternate | 1200 / 0, infinite | ease-in-out | Build target, not recorded |
| 20 | Verdicts in view | Win, draw, loss cards opacity, scale | Hidden, smaller → shown, full | Opacity 250, scale 500 / 350, 500, 650 | cubic-bezier(0.2, 0.8, 0.2, 1) opacity; cubic-bezier(0.34, 1.56, 0.64, 1) scale | CDP rendered |
| 21 | Verdict shown | Crossed-sword glyphs rotate | Plus and minus 24deg → 0deg | 420 / 100 | cubic-bezier(0.3, 1.5, 0.6, 1) | CSS measured |
| 22 | Quote hover | Quote card rotate | Minus or plus 1deg → 0 | 250 / 0 | ease-out | Build target, not recorded |
| 23 | Timeline scroll | Milestone mark, helmet, copy opacity, transform, shadow | Dimmed, offset → full, in place | 450 / 0 | cubic-bezier(0.2, 0.8, 0.2, 1) | CDP rendered |
| 24 | Pointer move | Challenger card rotateX, rotateY, sheen position | Rest → max 10deg, sheen follows | 250 / 0 | ease-out | Build target, not recorded |
| 25 | Card deck shown | Deck opacity, translateY, scale | 0, 12px, 0.8 → 1, 0, 1 | Opacity 250, transform 400 / 0 | cubic-bezier(0.34, 1.56, 0.64, 1) transform | CSS measured |
| 26 | Accordion toggle | Answer panel height, opacity | 0, 0 → auto, 1 | 350 / 0 | cubic-bezier(0.65, 0, 0.35, 1) | Build target, not recorded |
| 27 | Accordion toggle | Plus glyph rotate | 0deg → 45deg | 200 / 0 | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| 28 | Menu toggle | Mobile menu panel translateY, opacity, visibility | -8px, 0, hidden → 0, 1, visible | 200 / 0 | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| 29 | Page load | Preloader opacity out | 1 → 0 | 350 / 0 | cubic-bezier(0.2, 0.8, 0.2, 1) | CDP rendered |
| 30 | Sticker intro | Sticker scale, opacity | 0, hidden → 1, shown | 520 / per-element intro delay | easeOutBack | JS literal |
| 31 | Mascot pop | Mascot scale squash and stretch | 1 → about 1.08 by 0.92 → 1 | 420 / 0 | easeOutCubic | JS literal |

Scroll behaviour: reveals run once through IntersectionObserver at a
threshold of eight percent with a root margin of minus eight percent at the
bottom, the delay cycling 0, 80, 160ms by position in each group of three;
nothing is scroll-jacked, anchor scrolling is smooth, and a damped custom
scroll easing factor of 0.07 per frame is used where smooth scrolling is
scripted. Library guidance: no animation library is required; the reference
behaviour is vanilla IntersectionObserver, CSS transitions, a small custom
tween helper with easeOutCubic and easeOutBack, and the muted hero intro
video handing over to its loop; a free alternative for the demo
choreography is a small vanilla state machine with timed steps.
Reduced-motion fallback: every animation and transition duration collapses
to effectively instant, reveals are shown in place, the float loop and
tilts stop, the demo shows the final drawn board, and the accordion opens
without height animation.

## Responsive

Breakpoints at 1000px, 860px, 720px, and 520px. Above 1000px the hero is
two columns, feature cards and steps are three across, tips are two by two,
and quotes are three columns. Between 860px and 1000px the hero stacks with
the phone centred at 320px, cards become one column of wide rows or two
across where space allows, and the download specification grid is two by
two. Below 860px the navigation collapses behind the menu toggle, and below
520px everything is one column, the header collapses to wordmark,
menu button, and download pill, the demo board is at most the viewport
width minus 32px with player chips above and below instead of beside, the
timeline rail moves to the left edge, and verdict cards stack. Headline
sizes follow the clamps in section 1, body text never drops below 16px,
buttons become full width in the hero and download panel, and no element
causes horizontal scrolling at 360px wide. The setup panel avatar grid is
four across on wide screens and four across with smaller helmets on phones,
keeping each helmet target at least 56px.

## What does not exist

No playable browser game, no account system, no sign-up form, no email
capture, no advertising slots, no in-app purchase table, no leaderboard, no
blog, no press kit download, no video player, no chat widget, and no cookie
banner, because the page collects nothing. There is no dark-mode toggle;
the dark bands are fixed sections. There are no real store badges, no star
ratings, and no photographs of people. The only form-like element is the
setup panel preview, and it sends nothing anywhere.

## Build

One page assembled from a sticky header, hero, why section, dark story band
with scripted demo, how-it-works steps with setup panel, strategy grid,
inside-the-app verdicts, player quotes, timeline, challenger card, download
panel, questions accordion, and footer. Board diagrams are inline SVG with
text alternatives. The demo is a vanilla timed state machine with pause,
replay, and speed controls, started and paused by IntersectionObserver.
Fonts load as Clash Display plus Archivo with system fallbacks and
font-display swap. Imagery is labelled placeholder panels for phone screens
and avatars. Contact copy mentions hello@crossline.example mid-sentence
only, and every claim about data collection is matched by the build actually
collecting nothing.

## Verify

Load the page and confirm the hero promise, both buttons, and the four
reassurances are visible without scrolling on a desktop viewport. Watch the
scripted demo through a full match and confirm marks draw stroke by stroke,
sides swap, scores update, the match ends level, and pause and replay work.
Use the setup panel and confirm eight helmets, an eight-character nickname
limit, and a Start button that enables only when both are set. Open each
question in the accordion with mouse and keyboard. Emulate a 390px wide
viewport and confirm one-column stacking, the menu panel, and no horizontal
scrolling. Enable reduced motion and confirm the demo shows its final drawn
board with no loops or tilts. Search the document and confirm no currency
symbol or code exists, the support address appears only mid-sentence, and
no photograph of a person is present.
