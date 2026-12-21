---
title: The Polite Frequency
sourceUrl: https://www.podpolite.com/
siteType: Art, Culture & Media
author: agot
tags: podcast-research, ai-voices, transcript-study, trust, audio-cards
---

# The Polite Frequency

## Role

You are a front-end developer building the home page of a fictional podcast
research study named The Polite Frequency. The study listens to a long
archive of interview transcripts and asks what behaviour makes a
conversation trustworthy. Two synthetic voices discuss twelve habits drawn
from the archive, every claim links back to the transcript moment it came
from, and a long feed of public questions about talking to machines sits
below the main discussion. The page is part listening room, part research
notebook, and part curated noticeboard, and it must feel calm, literate,
and slightly uncanny rather than like a product landing page.

## Goal

A visitor should grasp the premise in the first screen: two artificial
voices talk through twelve habits that make conversation trustworthy, quoting
moments from a large transcript archive, with voices and pictures made by
machine and labelled as such. The page then guides the visitor through
three actions: play a discussion and watch each word light up as it is
spoken, pick a guest name to read the quoted moment from that episode, and
press Listen on any question card further down to hear the two voices talk
that question through. Below that, a featured conversation, a dated archive
of forty-three question cards, a feed of public voices, and an offer to run
the same study for other podcast authors complete the page. Trust is the
subject and also the method: sources are linked, synthetic media is
disclosed, and nothing pretends to be human.

## Rules

- Fictional study, hosts, guests, shows, questions, sources, and copy only.
  The contact address is hello@politefrequency.example and it must always
  appear mid-sentence, never at the end of a sentence. No real phone
  numbers, no real postal addresses, and no photographs of people; the
  studio scene and any portrait are labelled placeholder panels, and the
  synthetic nature of voices and pictures is disclosed in copy.
- No currency symbols and no currency codes anywhere. Where a card concerns
  money, amounts are written out in words, for example a loss described as
  hundreds of millions rather than a figure with a symbol.
- Motion values in the table in section 8A carry a source label on every
  row: CDP rendered, CSS measured, or JS literal where the timing was
  captured from the reference, and build target, not recorded where it was
  not. Use the exact millisecond values given, especially the
  word-highlight behaviour, which is the signature interaction of the page.
- Honour prefers-reduced-motion throughout: word highlighting becomes a
  steady underline or weight change without transitions, cards appear
  instantly, no element translates or scales, and audio still plays only
  when the visitor presses play.
- Audio never autoplays with sound. Every discussion starts from an
  explicit press, shows elapsed and total time, and can be paused, and the
  transcript remains fully readable without listening.
- Accessibility is part of the design: the transcript is real text in
  reading order, the current word is announced politely to assistive
  technology at sentence level rather than word level, focus rings are
  visible at 3px, and every Listen control is a real button with a label
  naming its question.

# Replica Specification

## §1 Palette and type

- Ground: #ffffff. Ink: #090907 for headings and body text, with #201e19
  as the softer ink. Secondary ink: #4a5050 for captions, dates, and source
  lines. Hairline rules: #d9e1df. Card and citation ground: #fbfaf6.
  Archival paper wash behind the try-it section: #f5f1e6.
- Brass accent, taken from the studio microphone: #b1812f for rules, small
  caps labels, and the active-word underline wash; on dark grounds the
  accent lightens to #e7ce9d.
- Action teal for play controls, links, pressed topic chips, and focus
  outlines: #0d6268, deepening to #094a50 on hover. The two hosts are told
  apart by name chips and position rather than rival colours; the quoted
  moment highlight is a teal wash that rises from near-transparent to about
  a fifth strength and settles lighter, and the spoken-word marker is an
  inset brass underline wash under full-ink text, never a yellow block.
- Dark section ground for the studio scene, public-voices header, and
  footer: #090907 at near-full strength over the scene image, with cream
  text #fbfaf6 and brass #e7ce9d for counts and labels. Link colour on
  white: #0d6268 with a hairline underline that darkens on hover.
- Display typeface: a literary serif stack, ui-serif with Georgia and
  Times fallbacks, weight 400 to 500, line height 1.0 to 1.12, used for
  the hero headline, section headlines, card questions, and pull quotes.
  Hero size reaches about 40px on a phone and larger on wide screens,
  section headlines clamp from 38px to 66px, card questions from 24px to
  34px, and the lead card question from 32px to 52px.
- Body typeface: Geist or a humanist sans of the same spirit, 18px, line
  height 1.58, maximum measure 66ch. Labels, buttons, dates, and counts
  use Geist Mono or a mono stack at 11px to 13px, uppercase, letter spacing
  0.06em to 0.08em, in secondary ink or teal. Transcript lines are serif
  with generous line height so the word highlight has room to breathe.
- Corners are quiet and mostly square: citation and question cards rely on
  1px hairlines and a 1px ink top rule rather than radius or shadow, chips
  are rectangular with 1px borders, and the studio scene panel is a wide
  photographic rectangle. Shadows are used sparingly, if at all; the one
  strong colour block is the pressed topic chip, teal with white text and
  a 10px teal extension on each side.

## Header

A slim header over the white ground with a hairline bottom border, 64px
tall in its fixed form with a blurred near-black translucent background
over the studio scene. Left:
the study wordmark as a labelled logo placeholder beside a small brass
microphone glyph. Centre or right: links labelled Discussions, Guests,
Questions, Voices, and For podcast authors, anchoring to their sections.
Far right: a teal button reading Play a discussion, which scrolls
to the player and pulses the play control once to show where to press,
without starting audio. On narrow screens the links collapse behind a menu
button opening a stacked panel. The fixed header background and text colour crossfade over 300ms as
sections pass beneath it. A skip-to-content link is first
in tab order, and a second skip link jumps straight to the transcript.

## Hero

The hero is an editorial opening, not a sales banner. Eyebrow: A podcast
study in conversational trust. Headline: The behaviour behind trust, set
in the display serif with behaviour in italic. One paragraph explains that
two artificial voices, Theo and Wren, talk through twelve habits that make
a conversation trustworthy, that each talk quotes moments from an archive of
nearly three hundred transcripts of a long-running interview podcast, that
every quote links to the transcript it came from, and that the voices and
pictures are made with machine assistance. A disclosure line with a small
brass rule repeats the synthetic-media note so nobody can miss it. Two
actions follow: a brass pill reading Play the first discussion and a quiet
text link reading Browse the questions. A meta row lists Twelve habits,
Nearly three hundred transcripts, and Every quote sourced, separated by
brass dots.

## What to look at

Eyebrow What to look at, headline Three things to try on this site. Three
numbered rows or cards, each with a large serif numeral 01, 02, and 03, a
title, one or two lines, and a text link with an arrow. Card one, Play a
discussion: Theo and Wren talk one question through and each word lights up
as it is spoken; link reading Play it now, scrolling to the player. Card
two, Pick a guest: under the talk, pick a guest name to read the moment
from their episode; link reading Go to the guest names. Card three, Press
Listen on a card: further down are the questions people bring to machines,
and most cards have a short talk; link reading Go to the cards. Cards respond on hover over 220ms across colour, border, background,
opacity, and transform, and the arrow translates 4px right.

## Studio scene and main player

A wide placeholder panel, 16 by 9, representing the studio scene: two
seated figures at a table with a brass microphone between them, warm
lamplight, bookshelves behind, labelled as a synthetic illustration. No
photograph of a real person is used. Beneath or overlaid at the bottom of
the panel sits the player for the first discussion, habit one, titled
Specificity over vague praise, with a line count of sixteen lines. The
player bar holds a round brass play and pause button at 56px, the habit
number and title, elapsed and total time in tabular numerals, a progress
track with a brass fill and a draggable handle, a speed toggle cycling one
times, one point two five times, and one point five times, and a transcript
toggle. A pull line above the player sets the tone: a sentence about praise
that lands being the most specific praise, even when it is not the warmest.

The transcript sits directly under the player as sixteen numbered lines,
alternating speakers. Each line carries a speaker chip in the host colour,
the line text in serif, and, where the line quotes the archive, a source
link reading Read the moment with the fictional guest name and episode
label. As audio plays, the current line gains its host wash background and
each word lights up in sequence from transparent to full opacity with
an inset brass underline wash, the highlight moving word by word in time
with the voice; words already spoken stay at full ink while upcoming
words sit at 55 percent of the secondary ink, so the eye can
follow the voice like a karaoke line in a reading room. Clicking a line
seeks the audio to that line. The current line scrolls gently into view
only if the transcript is already on screen, never hijacking the page
scroll. Pausing freezes the highlight on the current word.

## Guest picker

Under the discussion, a guest section invites the visitor to pick a guest
name to read the moment from their episode. A wrap of name chips, each a
fictional guest first and last name with a small role label such as founder,
researcher, or author, sits above a reading panel. Selecting a chip marks
it active in teal with white text, and the panel below shows the quoted moment: two to
four sentences of transcript excerpt in serif, the episode label, the habit
the moment supports, and a source link written mid-sentence in the form of
a fictional archive address at archive.politefrequency.example followed by
more words, never ending a sentence. Chips are keyboard navigable with
arrow keys, and the panel updates without a page reload, crossfading its
content. A note explains that guests are quoted from public transcripts and
can ask for removal by writing to hello@politefrequency.example with the
episode name in the subject line.

## What people are saying and the featured conversation

Eyebrow What people are saying, headline Public voices around human and
machine trust, with copy describing a curated feed of public conversation,
concerns, and replies that shape the questions the study is tracking. The
featured conversation card follows on the paper wash ground: eyebrow
Featured conversation, headline Can you teach a machine to be good, a
fictional philosopher guest described as the person who shaped a fictional
assistant character, pictured above a fictional bay in a labelled
placeholder panel. Copy summarises the interview: the guest takes seriously
the question of what it does to us to practise rudeness on something that
cannot be hurt, whether a toy, a chatbot, or a voice, and the answer is
less about the machine than about the person speaking to it. A button
reading Watch the interview links out to a fictional video address written
mid-sentence, and a secondary link reading Read the study notes anchors to
the questions.

## Question cards archive

Eyebrow Forty-three questions, newest first, headline The questions people
keep carrying into machine conversations, with the instruction to press
Listen on a card and hear Theo and Wren talk it through. A topic picker row
of chips labelled All, Money, Identity, Faith, Work, Children, Access, and
Truth filters the cards with a layout animation. Cards are grouped by month
with sticky month headings that include a card count, for example December
with two cards and November with eight cards, newest first.

Each card carries an added date line, a question headline in display serif
written in the first person, a two-to-three line summary of the finding, a
source line naming a fictional survey, study, or report with its sample and
dates in words, and a Listen button with a small play glyph and duration.
Pressing Listen expands the card to reveal a compact player with the same
word-highlight transcript behaviour at smaller size, and only one card
plays at a time; starting a second card pauses the first and restores its
button. Cards without a talk show a quiet note reading Talk in preparation
instead of a button.

The card themes, fictionalised, include: asking a machine what to do with
money and acting on the advice, with a survey finding about a quarter of
adults asking personal finance questions; being read differently for the
same meaning in four kinds of English, from a dialect study; the books that
trained a model being paid for after a court put a price on what was taken,
with any amount written in words; a cloned voice on the phone sounding like
a loved one and asking for money at once, with fraud losses written in
words; asking a machine to help pray, with a poll on how people use
chatbots; a job interview conducted by a voice system across a large split
sample of applicants; a talking toy studied with young children; a reading
tool for blind readers that others also use for writing and research; and
legal citations that do not exist, tracked in a public database of invented
references. Each card keeps the shape of the original reporting (question,
finding, named source) while every name, institution, and figure is
fictionalised or written in words.

## Public voices feed

Eyebrow Public posts, headline The newest voices in the feed. A vertical
feed of eight excerpt cards, each with a fictional author name and handle, a
date, a topic label such as trust, companionship, privacy, reliability, or
learning, a two-to-four line excerpt, and engagement counts written plainly
as likes and reposts. One card carries a short exclamation about a model
being loved and mourned when it was switched off; another warns about
privacy toggles; another jokes about deleting a production database; another
carries a bolded line about writing no longer performing better with machine
help. A closing link invites reading all voices at a fictional address
written mid-sentence, and a rights note states that all featured posts are
public, quoted verbatim, credited with a link to their authors, that an
author can ask for removal at any time, that the feed exists for display on
this site, and that it should not be republished without permission. The
feed cards reveal in a gentle stagger on scroll and do not auto-scroll.

## For podcast authors

Eyebrow For podcast authors, headline Want this for your own show. Copy
explains that the study is a free project by a fictional studio, that the
studio runs the same transcript analysis on a visitor podcast, and that it
records a Theo and Wren discussion for their episodes. A teal button
reading Request your show links to a fictional studio address written
mid-sentence, and a supporting line invites authors to write to
hello@politefrequency.example with their feed address and episode count.
Three small proof points sit beneath: transcript analysis, quoted moments
with sources, and a recorded discussion per episode.

## Footer

Dark ink footer with the wordmark, a one-line description of the study, the
synthetic-media disclosure repeated, link columns for discussions, guests,
questions, and voices, and a removal-request line mentioning
hello@politefrequency.example mid-sentence. Small print carries the
fictional studio name, the year, and the note that quoted guests and post
authors can ask for removal at any time.

## §8A Motion Table

| # | Trigger | Element / property | From → to | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | Hero lines reveal opacity, translateY, scale | 0, 22px, 0.992 → 1, 0, 1 | 880 / 120 plus index times 110 / 110 | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered |
| 2 | Play discussion link | Player play button pulse ring scale, opacity | 1, 0.6 → 1.35, 0, twice | 900 / 0 | ease-out | Build target, not recorded |
| 3 | Header state change | Fixed header background, colour | Translucent near-black → denser, text crossfade | 300 / 0 | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 4 | Card hover | Try-it cards colour, border, background, opacity, transform | Rest → hover state | 220 / 0 | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 5 | Link hover | Link colour; arrow glyph translateX | Ink → teal; arrow 0 → 4px | 180 colour, 200 underline / 0 | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 6 | Audio playing | Current word opacity | 0 → 1 as its spoken time arrives | 160 / 0 per word | linear | CSS measured |
| 7 | Audio playing | Spoken words colour, underline wash | Secondary ink at 55 percent → full ink, inset brass wash | 160 / 0 | linear | CSS measured |
| 8 | Line change | Quoted-moment highlight wash background | Near-transparent teal → stronger teal at midpoint → settled light teal | 900 / 0 | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered |
| 9 | Line change | Transcript auto-scroll to current line | Previous line → current line at thirty percent of container height | Browser smooth scroll / 0 | Browser smooth behaviour | JS literal; duration build target, not recorded |
| 10 | Play or pause | Player button background, colour | Rest → pressed teal state | 200 / 0 | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 11 | Audio playing | Progress segments height, background size | 6px track → active segment emphasised | 200 / 0, progress updated per animation frame | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured, JS literal frame loop |
| 12 | Seek by line click | Highlight jump to clicked line | Current word → first word of line | 160 / 0 | linear | CSS measured |
| 13 | Guest or topic chip select | Chip border, background, colour | Hairline, transparent, ink → teal, teal, white | 200 / 0 | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 14 | Quoted moment shown | Citation panel opacity, translateY | 0, 12px → 1, 0 | Opacity 500, transform 700 / 0 | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 15 | Scroll into view | Section headlines and copy reveal opacity, blur, translateY | 0.78, 1.5px blur, 14px → 1, sharp, 0 | 780 / index times 55, capped at 275 / 55 | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered, JS literal stagger |
| 16 | Topic filter | Question cards opacity, translateY | 0, 10px → 1, 0 | 600 / 0; topic labels 520 / 160 plus index times 45 | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured, CDP rendered |
| 17 | Card hover | Question card play control background, colour, padding | Rest → hover state | 200 / 0 | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 18 | Listen press | Card talk reveal opacity, translateY | 0, 10px → 1, 0 | 600 / 0 | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 19 | Listen press | Listen button label to Pause label, colours | Listen → Pause with duration held | 200 / 0 | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 20 | Second card plays | First card player collapse | Expanded → collapsed, audio paused | 350 / 0 | ease-in-out | Build target, not recorded |
| 21 | Month heading scroll | Sticky month heading background | Transparent → white with hairline | 200 / 0 | ease | Build target, not recorded |
| 22 | Feed scroll | Public voice cards reveal opacity, blur, translateY | 0.78, 1.5px blur, 14px → 1, sharp, 0 | 780 / index times 55, capped at 275 / 55 | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered |
| 23 | Page load | Navigation reveal opacity, translateY | Near 0, -10px → 1, 0 | 680 / 80 | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered |
| 24 | Speed toggle | Speed label crossfade | Old rate → new rate | 150 / 0 | ease | Build target, not recorded |
| 25 | Transcript toggle | Quote region max-height; shade opacity; speaker opacity | Collapsed → expanded; shade and speaker crossfade | 500 max-height, 600 shade, 300 speaker / 0 | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 26 | Speaker change | Studio camera transform, image position | Both speakers scale 1.03 → one speaker scale 1.22, shifted 9 percent | 1600 / 0 | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured |
| 27 | Room opens | Cover and room opacity, visibility | Cover shown → room shown | 500 / 0; outgoing picture 0 duration after 520 delay | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered |
| 28 | Discussion marker hover | Marker rule width, background; label opacity | 14px → 26px brass; label 0 → 1 | 300 rule, 200 label / 0 | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered |
| 29 | Hero idle | Hero image drift translateY | 0 → -0.35 percent → -0.55 percent | 24000 / 0 | ease-in-out | CSS measured |
| 30 | Section rule draw | Try-it list rule scaleX | 0 → 1 | 900 / follows section stagger | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered |

Scroll behaviour: reveals run once through IntersectionObserver at a two
percent visibility threshold with a root margin of minus four percent at
the bottom, delays stepping 55ms by position and capped at 275ms; month
headings stick under the header, and the transcript auto-scroll in row 9
uses the browser smooth behaviour to place the current line at thirty
percent of the transcript container height, only while the transcript
itself is on screen. Library guidance: no animation library is required;
the word highlight is driven by timed word timings from the audio metadata
with a requestAnimationFrame loop reading the audio clock, reveals use
IntersectionObserver, and a free alternative for card filtering layout
animation is the View Transitions API with the same 600ms card timing.
Reduced-motion fallback: word highlighting becomes an instant opacity and
colour swap with no transition, reveals and expansions are instant, the
camera move and hero drift are removed, the play-button pulse is removed,
and transcript auto-scroll jumps without smooth behaviour.

## Responsive

Breakpoints at 1100px, 1024px, 900px, 768px, 640px, and 600px, with
small-height and 359px-wide guards that also calm the motion. Above 1024px the try-it cards are
three across, question cards are two columns under their month headings,
and the guest reading panel sits beside the chip wrap. Between 768px and
1024px question cards remain two columns with tighter gutters, the player
bar wraps its controls onto two lines, and the featured conversation stacks
its placeholder panel above the copy. Below 640px everything is one column,
the header collapses to wordmark, menu button, and play pill, the player
bar becomes a stacked card with the play button and title on the first row
and progress beneath, transcript type stays at least 17px, guest chips wrap
freely with 44px targets, topic chips scroll horizontally in one row, and
month headings stick with a smaller offset. No element causes horizontal
scrolling at 360px wide, and long fictional handles in the voices feed wrap
rather than overflow.

## What does not exist

No account system, no comment section, no newsletter capture, no paywall,
no advertising, no autoplay audio, no video player embedded on the page, no
chat widget, and no cookie banner beyond a plain disclosure line, because
the study page tracks nothing. There is no episode download store, no
merchandise, and no real social feed embed; the public voices are static
excerpt cards. There are no photographs of real people, and no voice is
presented as human.

## Build

One page assembled from a header, hero, try-it cards, studio scene with main
player and transcript, guest picker, featured conversation, question card
archive with topic filter and month groups, public voices feed, podcast
author offer, and footer. Audio elements carry word-timing metadata so the
highlight in rows 6 to 9 can be driven without a library; transcripts are
real text with speaker chips and source links. Fonts load as a literary
serif stack plus Geist sans and Geist Mono with system fallbacks and
font-display swap.
Imagery is labelled placeholder panels for the studio scene and featured
portrait, disclosed as synthetic. Contact and archive addresses appear only
mid-sentence, amounts are written in words, and every quoted moment carries
its source link.

## Verify

Load the page and confirm the premise, disclosure, and three try-it actions
are clear in the first two screens. Press play on the main discussion and
confirm each word lights up in time with the voice, spoken words stay at
full ink, the current line washes in its host colour, pause freezes the
highlight, and clicking a line seeks. Pick several guest chips with mouse
and keyboard and confirm the quoted moment panel updates. Filter the
question cards by topic, press Listen on two cards in turn, and confirm
only one plays at a time. Emulate a 390px wide viewport and confirm
one-column stacking, the stacked player, and no horizontal scrolling.
Enable reduced motion and confirm instant highlights and expansions with no
pulse or translation. Search the document and confirm no currency symbol or
code exists, amounts are in words, addresses appear only mid-sentence, and
the synthetic-media disclosure is present in the hero and footer.
