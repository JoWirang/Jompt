---
title: Quiet Ledger — A Calm Daybook for Notes and Tasks
sourceUrl: https://dropli.st/
siteType: SaaS & Tech
author: tole
tags: planner, notes, productivity, landing page, minimal
---

# Quiet Ledger — A Calm Daybook for Notes and Tasks

## Role

You are a front-end developer building a single-page marketing site for a fictional
productivity web app. Build exactly the page specified below as one self-contained
page: semantic HTML, one embedded stylesheet, and a small amount of vanilla
JavaScript for the two behaviours described (revealing an embedded demo frame on
wide screens, and a right-click menu on the logo). Use no frameworks, no build step,
and no external assets other than a web font of the character described in §1.
Every image is a labelled placeholder box, never a real screenshot, photograph, or
logo file. All names, prices, and copy in this specification are invented for the
build; use them as written.

## Goal

The page sells calm. It is a long, quiet, centre-aligned landing page on a white
ground with very generous vertical whitespace, one loud orange accent, and a
chunky rounded display face for every headline and button. The argument runs in a
fixed order: a short hero promise with hand-drawn orange underlines, a very wide
product demo panel, a one-sentence statement of the product's two contrasting
views, one feature section per view (each a centred heading, a wide rounded
product panel, and a row of three small icon chips), a three-card "what this is
not" section, a peach pricing card with three tiers, an eight-question accordion
FAQ, a closing call to action, and a footer whose giant wordmark artwork is
clipped by the bottom of the page with the footer links sitting on top of it.
Nothing on the page is left-aligned except card body copy, pricing tiers, and FAQ
text. There is no top navigation menu beyond a logo and one sign-in button, no
testimonial, no logo strip, no newsletter form, and no banner of any kind.

## Rules

- Fictional content only: the brand is Quiet Ledger, the two views are called
  Day Sheet and Board, prices are the invented figures in the pricing section,
  and the only email address anywhere is hello@quietledger.example. Any other
  link is a placeholder link to a .example address or an in-page anchor.
- Never reproduce a consent or cookie banner; none exists in this design.
- Media are labelled placeholder boxes: a soft panel with a centred caption such
  as "[Product panel: daily note beside today's task list]". Keep the aspect
  ratios and corner radii given per section so the layout reads correctly.
- Colour discipline: use only the seven measured hex values listed in §1.
  Every other tint (muted text, hairlines, card grounds, shadows) is black or
  white at low opacity, or a tint described in words in §1 — never invent a
  new hex value.
- Type discipline: two type characters only, described in §1. Do not name or
  load a proprietary font; pick a freely available face matching each character.
- Motion discipline: implement only the timings in the §8A Motion Table, at the
  exact millisecond values given. Anything marked "not recorded" must not be
  animated on a guessed timing; leave it static or instantaneous.
- Honour reduced-motion preferences for the hero underline draw-on: with reduced
  motion, the underlines are simply present, fully drawn, from first paint.
- The page must work with JavaScript disabled: the static hero panel is the
  default, and the interactive demo frame is an enhancement layered on top.

# Replica Specification

## §1 Palette and type

Measured palette — these seven hex values and no others:

- Page ground and light text on colour: #FFFFFF (pure white).
- Ink: #000 (pure black). Muted body text is this black at 40% opacity;
  hairlines and dividers are black at 5–12% opacity; the faintest tier labels
  are black at 32% opacity.
- Primary accent, a saturated signal orange: #FF5800. It carries every primary
  button, the hand-drawn hero underlines, the Board tag and its chip icons, the
  "what this is not" icons, FAQ hover/open states, and inline FAQ links.
- Accent hover state, a deeper burnt orange: #E64B00, used only behind a
  hovered primary button.
- Secondary accent, a calm mid blue: #3A6DC8, used only for the Day Sheet tag
  text and that section's chip icons.
- Pale blue tint: #E6EEFF, the ground of the Day Sheet tag pill.
- Pale peach tint: #FDECE3, the ground of the whole pricing card.

Tints described in words only (derive them from the values above, do not add
hex values): the Board tag pill sits on a soft peach wash noticeably stronger
than the pricing card; the three "what this is not" cards sit on a barely-grey
off-white; product panels have a hairline black-at-5% border and a flat 3px
offset shadow in black at 5%; the logo context menu is a near-black charcoal
panel with off-white text and white-at-8% hover rows.

Type character:

- Display face: a chunky, rounded, extra-bold grotesque with tight letter
  spacing (about −0.01em on the hero, −0.005em on section headings), used at
  weight 700 for the hero headline, every section heading, tag pills, tier
  names and amounts, card headings, the rotated demo nudge label, and every
  primary button label. It should feel friendly and slightly hand-cut, never
  corporate.
- Text face: a clean humanist sans in weights 400–700, used for subheadings,
  body copy, chips, FAQ questions and answers, the sign-in button, and the
  footer. Body copy is never bold except small emphasis.
- Scale (desktop): hero headline 48px / 1.2 line height; statement, pricing,
  FAQ, closing, and "not" headings 32px / 1.25–1.3; feature headings 28px;
  hero subheading 20px; FAQ questions 20px; buttons and pricing subheading
  18px; chips and FAQ answers 16px; tag pills 15px; card body 15px; sign-in
  14px; footer 13px. Tier amounts are 48px display; tier names 30px display
  in black at 32%.

Layout constants: the centred text column is at most 640px wide with 24px side
padding; hero, statement, pricing, FAQ, and closing blocks widen to 820px;
the nav, product panels, "not" grid, and footer art cap at 900px; the hero
demo alone may widen to a 1400px content width inside 24px side padding.
Corner radii: product panels and the pricing card 28px; demo poster 24px;
"not" cards 20px; primary call-to-action buttons 14px; standard buttons,
sign-in, and the context menu 12px; tag pills 10px; menu rows 8px. Section
rhythm is airy: roughly 109px of top padding per major section on desktop,
more (about 140–180px) before pricing, FAQ, and the "not" section.

## §2 Nav

A simple bar, at most 900px wide, 24px padding on all sides, flex row with
space between, vertically centred. Left: the wordmark as a labelled placeholder
box 26px tall reading "[Quiet Ledger wordmark]". Right: one ghost button
labelled "sign in" in lowercase, 14px semibold text face, 8px by 14px padding,
1px border of black at 12%, 12px radius, transparent ground that fills with
black at 4% on hover. There are no other nav links, no menu button, and the
bar is not sticky. Right-clicking the wordmark opens a small custom context
menu (see §10); a normal click does nothing.

## §3 Hero

Centred, 96px top padding and 88px bottom padding, block capped at 820px.
The headline, in the display face, is set over three hand-broken lines:
"Quiet Ledger is the daybook for" / "people who think on" / "paper" — with
the words "think" and "paper" each underlined by a hand-drawn orange stroke.
Each underline is an inline SVG scribble positioned absolutely under its word,
about 106% of the word's width, 0.32em tall, stroke 6px (3px on small
screens), round caps and joins, slightly wavy rather than straight. The
strokes draw themselves in from the left on page load, first under "think",
then under "paper" (timings in §8A); before drawing, each stroke is clipped
away entirely. Below the headline, a muted 20px subheading over two lines,
at most 420px wide: "a gentle daily planner to keep your notes, lists, and
half-finished ideas in one place". Then one primary button, "Start free",
18px display face, white text on the orange accent, 16px by 22px padding,
14px radius, with a barely-there shadow. On hover the button deepens to the
burnt orange and lifts by 1px.

## §4 Hero demo panel

Directly under the hero, a full-width illustration zone with 8px top and
109px bottom padding. The default content — and the only content below 768px
viewport width or without JavaScript — is a static product panel: a labelled
placeholder box at most 900px wide, aspect ratio roughly 1800:1252, 28px
radius, hairline border, captioned "[Product panel: a daily note and today's
tasks beside columns for a podcast, client work, and a garden project]".
At 768px and wider, JavaScript swaps in an interactive demo: a frame with
aspect ratio 1000:730 inside a wrapper up to 1400px wide, initially fully
transparent, fading in once loaded (timing in §8A), with a poster placeholder
of the same rounded shape (24px radius, height reduced by a 49px strip at the
bottom) covering it until the fade completes, after which the poster is
removed. The demo frame itself is a labelled placeholder box captioned
"[Interactive demo: try the daybook]" — do not build a working app inside it.
Above the panel's top-left corner, overlapping the whitespace, sits a
decorative hand-written-style nudge: the words "try it out!" in 24px display
face, orange, letter-spacing tightened hard, rotated −7 degrees, with a small
curved arrow glyph beside it pointing down toward the panel. The label has a
thick white outline painted behind the fill so it stays legible where it
crosses the panel edge. It ignores pointer events entirely.

## §5 Statement

A centred block, 109px top and 69px bottom padding, capped at 820px, holding
one 32px display heading over two hand-broken lines: "Quiet Ledger is built
around two contrasting views — your day, and everything around it". No body
copy, no button, no image. The whitespace is the design.

## §6 Feature section: Day Sheet

Centred section, 109px top and 69px bottom padding. First a tag pill: the
words "Day Sheet" in 15px display face, blue text on the pale blue tint,
6px by 10px padding, 10px radius, 18px below it. Then a 28px display heading
on one line: "A quiet page for journaling and tasks". Then the product panel:
labelled placeholder, at most 900px wide, aspect ratio roughly 2724:1800,
28px radius, captioned "[Product panel: the daily note and today's task list
side by side]". Under the panel, a centred wrapping row of three chips, 16px
text, each led by a bold 20px icon in the blue accent: a pencil-on-note icon
with "A minimal daily planner", a checklist icon with "Checklists that carry
over", and a hash icon with "Tag a line to file it away". Chip row gaps are
14px vertical and 40px horizontal; icon-to-label gap is 10px.

## §7 Feature section: Board

Identical structure to §6 with the orange accent. Tag pill "Board" in orange
on the soft peach wash. Heading: "One board for everything else in your
life". Panel placeholder, aspect ratio roughly 2700:1788, captioned
"[Product panel: columns for client work, home projects, health goals, and a
renovation, each holding tagged note cards]". Three chips with orange icons:
a kanban-columns icon with "Group notes and lists into stacks", a grabbing-hand
icon with "Drag cards to reorder", and a smiley icon with "See the whole
picture at a glance".

## §8 What Quiet Ledger is not

A centred block capped at 900px with very large top padding (about 181px).
Heading, 32px display: "what Quiet Ledger isn't…". Below, a three-column
grid, 20px gaps, left-aligned cards on the barely-grey off-white, 20px radius,
28px by 24px padding, minimum height 300px. Each card is a flex column: a
26px orange icon at the top, then heading and body pushed to the bottom by
auto margin. Card one: a circular-arrows icon, heading "The do-everything
app", body explaining in muted 15px text that this is deliberately not an
all-in-one planner with calendar sync, and that the product holds an opinion
about what belongs in it. Card two: a chat-bubbles icon, heading "Your AI
confidant", body stating there are no built-in AI features and suggesting
exporting notes to a tool of the reader's choice. Card three: a rocket icon,
heading "A 10x productivity promise", body saying most tools promise
multiplication, while this one is simply a thoughtful place to put things
down and stay on top of what matters. Write the three bodies in that spirit,
two to four short sentences each, lowercase-leaning and plain-spoken.

## §8A Motion Table

Every timing below was measured from the rendered page or its own stylesheet
and scripts. Nothing else on the page moves: there are no scroll reveals, no
loops, and no ambient animation. Hover transitions reverse over the same
duration when the pointer leaves.

| Trigger | Element | Effect | Duration | Delay | Easing |
| --- | --- | --- | --- | --- | --- |
| Page load | First hero underline stroke | Clip-path reveal, left to right, ending fully drawn and held | 500ms | 300ms | ease-out |
| Page load | Second hero underline stroke | Clip-path reveal, left to right, ending fully drawn and held | 500ms | 800ms | ease-out |
| Demo frame finishes loading (wide screens only) | Demo frame | Opacity 0 to 1 over its poster | 200ms | 0ms | ease |
| Demo reveal | Demo poster | Removed from display 400ms after the reveal begins | not recorded (instant removal) | 400ms | not recorded |
| Demo load never fires | Demo frame | Forced reveal as a safety net | 200ms | 8000ms | ease |
| Hover | Primary button | Background deepens to the burnt orange and the button lifts 1px | 150ms | 0ms | ease |
| Hover | Sign-in ghost button | Background fills with black at 4% | 150ms | 0ms | ease |
| Hover / open | FAQ question row | Text colour from muted black to orange | 150ms | 0ms | ease |
| FAQ item opens or closes | Plus sign beside the question | Rotates 45 degrees into an ×, and back | 200ms | 0ms | ease |
| Hover | Footer link | Text colour from muted black to ink | 150ms | 0ms | ease |
| Hover | Inline link inside an FAQ answer | Underline border solidifies to full orange; no transition is declared, so the change is instant | not recorded | 0ms | not recorded |
| Logo menu row chosen | Row label | Shows "Copied!", then the menu closes | not recorded (instant close) | 700ms | not recorded |
| Logo copy fails | Row label | Shows "Copy failed", then the original label returns | not recorded (instant swap) | 1200ms | not recorded |
| In-page anchor jump | Whole page | Smooth scrolling is enabled; its duration is browser-controlled | not recorded | 0ms | not recorded |
| Scroll | Every section | No entrance, reveal, parallax, or pinned sequence exists | not recorded | not recorded | not recorded |

With reduced-motion preferences, both hero underlines render fully drawn with
no animation at all. The FAQ answer body itself has no height animation: it
appears and disappears with the native disclosure behaviour, and only the
question colour and plus-sign rotation are timed.

## §9 Pricing

Centred block, about 178px top and 109px bottom padding, capped at 820px.
Heading 32px display: "join a calmer way to get things done". Muted 18px
subheading, at most 560px: "free for the first two weeks — no card needed!
after that, a small fee keeps the lights on :)". Then the pricing card: pale
peach ground, 28px radius, 40px padding (32px at the bottom), at most 700px
wide. Inside, three equal tiers in a row, left-aligned, separated by 1px
black-at-10% vertical dividers with 32px of padding after each divider.
Tier names in 30px display, black at 32%: "monthly", "yearly", "lifetime".
Amounts in 48px display ink with a muted 16px semibold suffix beside the
baseline: "$4" with "/mo", "$32" with "/yr", "$55" with "/once". Under the
tiers, one full-width primary button, "Start free", 18px, 16px padding,
28px above it. No feature checklist, no toggle, no fine print inside the card.

## §10 FAQ

Centred block, about 141px top and 109px bottom padding, capped at 820px.
Heading 32px display: "questions you might ask". The list is at most 700px,
left-aligned, with a hairline top border and a hairline under every item.
Each item is a native disclosure element. The question row is 20px text face
in muted black, 22px vertical padding, with a 12px plus sign at the right
drawn from two bars; hovering a question turns it orange, and opening an item
turns the question orange and rotates the plus 45 degrees into an × (timings
in §8A). Answers are muted 16px text at 1.6 line height, at most 620px wide,
26px bottom padding. Inline links inside answers are orange with a soft
orange underline that solidifies on hover. Eight questions, in order, with
answers written in the same plain voice (two to five sentences each):
1. "Who is Quiet Ledger for?" — people with scattered thoughts and sticky
   notes everywhere who keep returning to a paper notebook.
2. "What can I use it for?" — daily planning, a weekly overview, morning
   pages; link the words "weekly overview" and "morning pages" to
   .example placeholder addresses.
3. "How is it different from a regular to-do app?" — it starts from a daily
   note; any line becomes a task in place; a hash tag files a line into a
   collection automatically.
4. "Is it a note app or a task manager?" — both on purpose; use one half
   alone and it still works.
5. "Can I use it on my phone?" — a mobile-friendly web app today, native
   apps later.
6. "How do tags work?" — type a hash and a word; the rest of the line is
   captured into that tag's collection.
7. "What happens to unfinished tasks?" — they roll to the next day; finished
   tasks clear themselves after a day.
8. "Is there a dark mode?" — yes, a darker mono theme with a monospaced
   typeface, toggled in settings.

## §11 Closing call to action

Centred block, 109px top and 136px bottom padding, capped at 820px. Heading
32px display over two lines: "it's like the sticky notes on your desk, except
these actually stay put". Muted 16px subheading, at most 440px: "Quiet Ledger
is in public beta — try it free for 14 days. A phone app is on the way."
Then the same primary "Start free" button as the hero.

## §12 Footer and logo menu

The page ends with a wide artwork zone, at most 900px, aspect ratio roughly
1816:840, overflow hidden, holding a labelled placeholder box captioned
"[Footer artwork: the Quiet Ledger wordmark, oversized, peeking up from the
bottom edge]" — the artwork is clipped by the bottom of its zone so the
wordmark appears cut off. The footer itself is positioned over the bottom of
that zone: a flex row, space between, 13px muted text, 24px side padding,
16px bottom padding. Left: "© Quiet Ledger 2026". Right: three links with
28px gaps — "use cases", "request a feature", "contact" — the contact link
pointing to hello@quietledger.example, the others to .example placeholders.
Footer links darken from muted to ink on hover. Separately, right-clicking
the nav wordmark suppresses the browser menu and opens a small charcoal menu
(minimum 200px wide, 12px radius, 6px padding, deep soft shadow) at the
cursor, clamped inside the viewport, with two 14px off-white rows: "Copy logo
as SVG" and "Copy logo as PNG". Choosing a row copies a placeholder logo
asset, briefly relabels the row "Copied!", then closes the menu; failure
relabels it "Copy failed" briefly. Clicking elsewhere, pressing Escape, or
scrolling closes it. This menu is the only dark surface on the page.

## Responsive

Breakpoints measured in the stylesheet are 948px, 901px, 900px, 768px, and
600px; there is no separate tablet design beyond what those rules produce,
and behaviour between them is the desktop layout simply narrowing.

- At 948px and below, product panels gain 24px side padding.
- At 900px and below, hand-set line breaks in headings and subheadings are
  removed and the text balances itself instead; the statement heading drops
  to 24px, feature headings to 20px, and statement/closing padding tightens.
  The hero headline is 36px in this range (48px only at 901px and above,
  where sections also gain extra top margins of 32px, or 72px around the
  feature and pricing sections).
- Below 768px the interactive demo never loads: the static hero panel is the
  hero, and no demo frame is requested at all. Crossing the breakpoint upward
  (for example rotating a tablet) boots the demo then.
- At 600px and below: hero padding 72px/56px and headline 20px with thinner
  3px underline strokes; subheadings 14px; statement heading 18px; feature
  headings 16px and allowed to wrap; tag pills 13px; buttons 16px; sign-in
  13px; product panels cap at 360px wide with 12px radius and no side
  padding; the text column's side padding drops to 20px. Chip rows become a
  left-aligned vertical stack at most 360px wide with 14px labels. The "not"
  grid collapses to one column, cards lose their minimum height, radius
  drops to 16px, heading 22px. Pricing padding tightens, heading 22px,
  subheading 15px, card padding 28px/22px/24px with 22px radius, tiers stack
  vertically separated by horizontal hairlines, tier names 24px, amounts
  40px. FAQ heading 22px, questions 16px, answers 14px. Closing heading 18px.
  Footer text 11px with 20px side padding and 3px bottom padding.

The layout was verified rendered at 1440×900 and at 390×844; both widths show
the same section order with no horizontal overflow. Widths between those
points follow the breakpoint rules above — in particular the demo swap at
768px and the heading-balance change at 900px — rather than any separate
tablet composition.

## What does not exist

No cookie or consent banner. No sticky header, hamburger menu, or nav links
beyond sign-in. No testimonials, customer logos, press quotes, ratings, or
statistics. No feature checklist or comparison table in pricing, and no
monthly/yearly toggle. No newsletter signup, email capture, or form of any
kind. No dark-mode toggle on the marketing page itself. No scroll-triggered
reveal animations, parallax, carousels, marquees, counters, or video. No
social icons. No second page is specified: every link is a placeholder.

## Build

Build one static page: semantic landmarks (header, main sections, footer),
the disclosure FAQ using native details/summary elements so it works without
script, placeholder boxes with visible captions for the wordmark, hero panel,
demo poster and frame, both feature panels, and footer artwork. The only
JavaScript is the wide-screen demo reveal (with its load fallback so the demo
is never left hidden) and the logo context menu. Keep the orange scarce:
buttons, underlines, Board accents, card icons, and FAQ states only. Preserve
the whitespace — if a section feels empty, it is correct.

## Verify

Check at a wide desktop width, at about 900px, at 768px, and at a small phone
width: hero underlines draw in sequence on load and are static under reduced
motion; the demo appears only at 768px and above and fades in over its
poster; below that the static panel shows and no frame loads. Hover states:
primary buttons deepen and lift 1px, sign-in fills faintly, FAQ questions and
footer links change colour, the FAQ plus rotates into an × when open. Open
and close every FAQ item by keyboard. Right-click the wordmark for the dark
menu and dismiss it three ways. Confirm no horizontal scrollbar at any width,
the footer artwork is clipped at the bottom with links legible over it, and
every timing on the page matches §8A exactly with nothing else moving.
