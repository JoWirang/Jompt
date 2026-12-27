---
title: Qorrel Commons — A Cooperative Way to Make Work and Get Paid
sourceUrl: https://superhi.plus
siteType: Education
author: agot
tags: cooperative, creators, funding, accelerator, cobalt
---

# Qorrel Commons — A Cooperative Way to Make Work and Get Paid

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single, very long marketing page for a fictional creator cooperative called
Qorrel Commons. Work from this specification only. Every brand, person,
place, figure, and line of copy below is invented for the rebuild; keep the
invented names exactly as written and introduce no real-world brand, school,
platform, investor, or person anywhere in the page, the code comments, the
metadata, or the asset file names.

## Goal

Ship one self-contained, responsive page that persuades independent creators
to apply to a twelve-week, cohort-based programme that combines up-front
funding, hands-on support, and creator-owned publishing tools. The page must
feel like a confident cobalt-blue manifesto that gradually opens into pale,
airy reading sections: a saturated hero, a problem statement, three numbered
pillars, an eligibility section, a three-way model comparison, a funding
split explained with large percentage numerals, a week-by-week accelerator
timeline, a mentor roster, a community section, a tools section, an email
signup, a founder quotation, an inclusion commitment, a short frequently
asked questions list, and a compact footer. Motion is quiet and editorial:
slow fades, a growing rule, staggered reveals, and one endlessly marching
dashed line. Nothing bounces, nothing spins for decoration, and no carousel,
video, or autoplaying media appears anywhere.

## Rules

- One page only. In-page anchor links may jump to sections; every other link
  is a labelled placeholder pointing at a fragment, never at a real site.
- All imagery is a labelled placeholder box with a dashed outline, a neutral
  fill, and a caption naming what the photograph or illustration would show,
  for example a box labelled portrait placeholder, mentor headshot. Never
  hotlink, embed, or imitate a real photograph, logo, or screenshot.
- Money is always written out in words, for example six thousand to twelve
  thousand dollars, with no currency symbols and no abbreviated currency
  codes anywhere in visible copy, alt text, or code comments.
- The only email address shown is hello@qorrelcommons.example and it must
  never sit at the end of a sentence followed by a full stop; place it
  mid-sentence or on its own line inside the signup block.
- Percentages, week counts, cohort sizes, and split figures are content, not
  decoration: keep eighty, fifteen, and five percent, twelve weeks, ten
  creators per cohort, and fifty thousand community members exactly as
  specified, because the argument of the page depends on them.
- Respect prefers-reduced-motion everywhere: every animation and transition
  in the motion table has a reduced-motion fallback that lands the element in
  its final state immediately.
- Semantic landmarks throughout: one header, one main, labelled sections,
  one footer, a single top-level heading for the wordmark, and the hero
  statement as the second heading so assistive technology reads the brand
  before the pitch.
- Keyboard focus must be visible on every link, button, and the email field,
  using a two-pixel outline offset by three pixels in the cobalt colour on
  pale sections and in the pale colour on cobalt sections.

# Replica Specification

## §1 Palette and type

The palette is a two-colour system with two tints and one warm accent.
Primary cobalt is #2727E6 and carries the hero background, section bands,
buttons on pale ground, and large numerals. Pale ice is #F0F6FF and carries
text on cobalt plus the background of reading sections. Periwinkle mid-tone
is #BDBFFF and is used for secondary rules, dashed strokes, and quiet
dividers on cobalt. Near-black ink is #111118 for body text on pale ground.
A softened cobalt at sixty-three percent lightness, approximately #5C5CEB,
is reserved for hover states of cobalt elements so the shift reads as a lift
rather than a hue change. A pale rose tint, approximately #FFB8C6, appears
sparingly as a highlight behind short emphasised phrases and never as a
background for a whole section. Pure white #FFFFFF is used only inside
placeholder boxes and the email field.

Type is a single grotesque sans family with a display cut for headlines and
a text cut for body copy; substitute any free grotesque with tight apertures
and tabular figures. The scale is tokenised: fourteen, sixteen, eighteen,
twenty, twenty-four, thirty-two, forty-two, fifty-six, and eighty-five
pixels, with matching line heights of sixteen, twenty-two, twenty-four,
twenty-eight, thirty-two, forty, forty-eight, fifty-six, sixty-four, and
ninety-six pixels. Body copy sits at eighteen pixels on a twenty-eight
pixel line height. Section headings sit at fifty-six pixels on sixty-four.
The hero statement uses the eighty-five pixel step on desktop with a
ninety-six pixel line height and tight negative letter spacing. Spacing
follows a four-pixel base ramp: four, eight, sixteen, twenty-four,
thirty-two, forty, forty-eight, fifty-six, sixty-four, eighty, ninety-six,
one hundred twelve, and one hundred twenty pixels. Section padding is
ninety-six pixels vertically on desktop and fifty-six on small screens.
Content measure is capped near seventy-two characters for prose columns,
while comparison and mentor grids run full width inside a one thousand
two hundred eighty pixel container with forty-eight pixel gutters.

## §2 Header and hero

The header is a slim cobalt bar holding the Qorrel Commons wordmark at the
left at roughly twenty-three pixels, set in the display cut, and a single
quiet apply link at the right. It does not stick, shrink, or change colour
on scroll. Below it, the hero fills the first viewport on cobalt #2727E6
with pale ice #F0F6FF text. A small eyebrow line names the programme, then
the statement A new cooperative way to make work and get paid set across
three lines at the largest type step, followed by one paragraph explaining
that Qorrel Commons is a model of co-ownership with funding, support, and
creator-led tools to help a creator start content and get paid. Under the
paragraph, three stat blocks sit in a row separated by periwinkle rules:
funding up to twelve thousand dollars written in words, a twelve-week
programme, and creator-led tools, each with a short caption. A dashed
periwinkle line runs beneath the stats and marches continuously, the one
piece of ambient motion on the page. Hero text fades in as a group shortly
after load rather than word by word.

## §3 The problem and the three pillars

The first pale section states the dilemma in two short paragraphs: creators
currently face an all-or-nothing decision between doing everything alone
with all the risk and no guarantee, or joining a platform and playing by its
rules; the cooperative combines the best of both while reducing the
downsides. A heading, For creators, by creators, introduces three numbered
pillars in a row on desktop and stacked on mobile. Pillar one, Funding and
revenue, promises between six thousand and twelve thousand dollars of
funding with no repayment, keeping eighty to ninety percent ownership.
Pillar two, Creator-focused support, describes the twelve-week programme,
ten creators per cohort, tailored guidance, resources, and collaborative
sessions. Pillar three, Creator-led tools, describes flexible open tools
that do not lock work into a single platform. Each numeral is set large in
cobalt, each heading at twenty-four pixels, each paragraph at eighteen.

## §4 Who we are looking for

A pale section headed Who we are looking for opens with an invitation: do
you have ideas for content, we want to hear about it. Copy clarifies that
the content need not be educational or course-based and that experimental
formats are encouraged. Three criteria follow as headed columns.
Creative-focused: the audience works or wants to work in creative fields and
is united by a love of making things. Web-based: video, audio, text,
interactive sites, or anything a browser can deliver. Asynchronously
delivered: no live sessions for now, so the team can help iterate and widen
accessibility. The section closes with a line welcoming the weird and the
wonderful and stating that no topic or format is too experimental. Keep the
tone permissive; this is an invitation, not a filter.

## §5 Beyond current models

A cobalt band headed Beyond current models explains that the cooperative
knocks down the walls of the old platform so creators keep ownership and
agency over content, brand, community, and earnings. Three comparison
columns follow. The do-it-yourself model lists risking your own time and
money, no support system, and no built-in audience. The join-a-platform
model lists no initial funding or an advance to pay back, being locked into
one platform, and a harder path to building your own brand. The Qorrel
Commons column, visually lifted with a pale ice card on the cobalt ground,
lists funding, support, and tools, clear up-front funding with nothing to
pay back, direct support from people who have made successful content, and
owning and controlling content, branding, and distribution. Each list item
carries a small marker; the cooperative column uses a check-like tick drawn
in cobalt, the other two use a muted dash. An explore row beneath links to
the funding, support, and tools sections by anchor.

## §6 Funding, ownership, and the revenue split

The funding section is headed Your ownership plus our funding and explains
the aim of sustainable incomes, the offer of six thousand to twelve thousand
dollars with no risk or repayment in return for ten to twenty percent
ownership, and the two revenue channels: direct sales and shared access
cards where revenue follows engagement. A view calculator link sits as a
placeholder. Three split blocks follow, each led by a huge cobalt numeral.
Eighty percent, the ownership split, is shared between the owners of the
content in proportion to what they own, with ownership recorded in an
auditable, tamper-proof ledger. Fifteen percent, the platform split, funds
staff, payment processing, hosting, and improving the ecosystem. Five
percent is a finder fee rewarding whoever helped promote or support the
content. A closing subsection, A more aligned revenue stream, argues that
the model de-risks creating for makers, gives members more diverse and
better work, and aligns everyone: when you do well, we do well.

## §7 Support system and the twelve-week accelerator

Headed Your support system, this section acknowledges that creating content
is intense, from finding tools to keeping an audience happy, and promises
that nobody walks alone. The accelerator subsection lays out three phases
as a vertical timeline with week ranges. Weeks one through four, research,
planning, and training: outline the content, finish a first testable piece,
and complete a peer-reviewed outline. Weeks five through eight, content
production round one: scripts, assets, a rolling release, and marketing
materials for the first launch. Weeks nine through twelve, content
production round two: refine the process, adjust from feedback, keep
producing, and prepare to launch and celebrate. A view detailed syllabus
placeholder link follows. A horizontal rule above the timeline grows in
height as the section arrives, and the phase blocks reveal with the
staggered fade-and-rise described in the motion table.

## §8 Mentors and community

A tailored guidance subsection introduces seven mentor cards in a grid, each
with a labelled portrait placeholder box, an invented name, a role, and two
sentences of biography. Use these invented people: Mara Ellison, learning
design lead, who works across creative technology and accessible education
and is the first point of contact; June Okafor, learning design lead, who
has taught thousands of people to code in person and online; Tomas Rey,
chief executive, who founded the cooperative and helps frame ideas for a
wide audience; Priya Nair, head of strategy, who works on people operations
and equitable access; Ellis Ward, head of technical research, a programmer
of twenty years who supports technical course and article production; Ana
Kovac, art director, who drives concept-led design across marketing; and
Ruth Calloway, strategist, who works on content, learning design, and
marketing to align vision with learning experiences. A project manager card
may be added as an eighth, for Sam Whitaker, who coordinates strategy and
delivery so launches land on time. Below, a community section headed Access
the Qorrel community asks what a show is without an audience and states
that launching reaches up to fifty thousand community members from the
start, across eighty-five countries, with content delivered to teams at
many kinds of companies. Do not name any real backer, investor, or company.

## §9 Tools, signup, quotation, inclusion, questions, footer

The tools section, headed The tools you need to succeed, asks what if there
were a radically different way to host digital content without lock-in, and
notes the tools host millions of files for many thousands of sites and are
built on open, standardised building blocks. Six feature columns follow:
no lock-in, because content is not dependent on the cooperative to live;
collaboration not competition, through access cards that share revenue
transparently between friends; your brand not ours, with complete control
from logos to layout; wider distribution, because access cards can move
between platforms; code or no-code, supporting front-end tooling for coders
and guided publishing for everyone else; and a closing invitation to sign
up for updates. The signup block holds one email field labelled Email, a
submit button, and the address hello@qorrelcommons.example shown on its own
line for questions, never sentence-final. A founder quotation follows in
large type: imagine where content creators could be with proper funding,
access to high-quality support, a ready-made audience, and a team that
wins when you do; we want to be the support team that was missing when this
started, attributed to the invented chief executive with a read the full
interview placeholder link. An inclusion commitment section states the
dedication to diversity, equity, and inclusion, equal opportunities, and a
code of conduct, with a read more placeholder link. The questions section
lists four expandable items: why did the cooperative start this programme,
is the programme full time, who is eligible to apply, and what are the
terms of content ownership, plus a show more control. The footer closes
with the line Qorrel plus you makes Qorrel Commons, a copyright line with
an invented year, and placeholder links labelled questions, interview,
syllabus, calculator, diversity and inclusion, accessibility, terms and
conditions, and privacy policy, plus three social placeholder links named
by network type only, such as photo network, short-post network, and
professional network.

## §8A Motion Table

Trust order for every value below: CDP rendered first, then CSS measured,
then JS literal. Where the rendered easing differs from the declared
easing, both are given and the rendered value governs the rebuild. Library
column names the original approach and a free alternative; in practice
every row is plain CSS, so the free alternative is the same CSS with no
dependency, or a small intersection observer for scroll triggers.

| # | Trigger | Element and property | From to | Duration ms | Delay ms | Stagger ms | Easing rendered / declared | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero text group, opacity | 0 to 1 | 1000 | 1000 | 0 | linear / not stated, defaults linear | Runs once on load, fill both | CSS keyframes; free alternative identical CSS | Appear instantly at opacity 1 | CDP rendered |
| 2 | Page load, ambient | Dashed rule under hero stats, stroke dash offset | 0 to 12 units | 2000 | 0 | 0 | linear / linear | Loops forever regardless of scroll | CSS keyframes; free alternative identical CSS | Static dashed line, no marching | CDP rendered |
| 3 | Section arrival | Timeline rule, height | 0 to full height | 750 | 1000 | 0 | cubic-bezier(0.17, 0.84, 0.44, 1) / same | Fires once when the support section enters | CSS transition; free alternative intersection observer toggling a class | Full height immediately | CDP rendered |
| 4 | Section arrival | Phase label, opacity | 0 to 1 | 500 | 2000 | 0 | cubic-bezier(0.17, 0.84, 0.44, 1) / same | Once on entry | CSS transition; free alternative class toggle | Visible immediately | CDP rendered |
| 5 | Section arrival | Phase detail, opacity | 0 to 1 | 500 | 2250 | 0 | cubic-bezier(0.17, 0.84, 0.44, 1) / same | Once on entry, after row 4 | CSS transition; free alternative class toggle | Visible immediately | CDP rendered |
| 6 | Scroll into view | Reveal blocks, transform | risen offset to 0 | 400 | 250 base | 50 per block, delays observed 250 to 1000 | cubic-bezier(0.22, 1, 0.36, 1) / same | Each block once when it enters the viewport | CSS transition; free alternative intersection observer | No offset, visible immediately | CDP rendered |
| 7 | Scroll into view | Reveal blocks, opacity | 0 to 1 | 600 | 250 base | 50 per block, paired with row 6 | cubic-bezier(0.22, 1, 0.36, 1) / same | Paired with row 6 | CSS transition; free alternative class toggle | Visible immediately | CDP rendered |
| 8 | Hover or focus | Inline icon, transform | resting to nudged | 200 | 0 | 0 | ease / not stated, defaults ease | Pointer only | CSS transition; free alternative identical CSS | No nudge | CSS measured |
| 9 | Toggle open or close | Disclosure chevron, transform rotate | 0 degrees to 180 degrees | 200 | 0 | 0 | cubic-bezier(0.75, 0, 0.25, 1) / same | On activation | CSS transition; free alternative identical CSS | Instant rotation | CSS measured |
| 10 | State change | Progress or meter bar, width | previous width to new width | 400 | 0 | 0 | ease / not stated, defaults ease | On value change | CSS transition; free alternative identical CSS | Instant width | CSS measured |
| 11 | State change | Fading panel variants, opacity | 0 to 1 or 1 to 0 | 500 | 0 | 0 | ease / not stated, defaults ease | On toggle | CSS transition; free alternative identical CSS | Instant swap | CDP rendered |
| 12 | Scroll | Custom scrollbar thumb, all properties | resting to highlighted | 1000 | 0 | 0 | ease-out / ease-out | While scrolling | CSS transition; free alternative native scrollbar | No transition | CSS measured |

Notes on capture: the load variant timed out waiting for the full load
event, so capture used the document-content-loaded variant plus a hover and
click interaction pass, which produced seventy-eight animation events, of
which one was a live-chat loader placeholder and is excluded as an
artefact, leaving seventy-seven genuine events. A rotate keyframe from zero
to three hundred sixty degrees exists in the stylesheet but no animation
declaration references it on this page, so it is not a row and must not be
built. JS chunks contained no meaningful duration, easing-array, or stagger
literals for page motion; all timing lives in CSS. No video element, media
source, or moving-image file exists in the served markup or scripts, and no
source maps were referenced.

## Responsive

At fifty em and above, pillars, criteria, comparison columns, split blocks,
and tool features sit in three-column rows; below that they stack in source
order with forty-eight pixel gaps. The hero statement steps down from
eighty-five pixels to fifty-six, then forty-two on narrow phones, keeping
the ninety-six pixel line height proportionally near one point one. Stat
blocks wrap from three across to one per line under forty em. Mentor cards
run four across on wide screens, two across on tablets, and one across on
phones, with portrait placeholder boxes keeping a four-to-five ratio. At
twelve hundred eighty pixels and again at sixteen hundred sixty pixels the
container widens and section padding grows, but the prose measure does not.
On a three hundred ninety by eight hundred forty-four viewport the page
shows no horizontal overflow, the wordmark sits near eighteen pixels, and
the document remains a single long scroll of roughly fourteen thousand
pixels. The email field and button stack full width on phones with a
minimum forty-eight pixel touch height.

## What does not exist

There is no video, no audio player, no carousel, no modal, no cookie banner
to replicate, no live chat widget in the rebuild, no pricing table with
currency symbols, no real logo, no photograph, no map, no search box, no
account or login flow, no checkout, and no working calculator; the
calculator, syllabus, interview, and policy links are placeholders. There
is no sticky navigation, no scroll progress bar, no parallax, and no
cursor follower. The unused rotate keyframe described in the motion notes
must not be turned into a spinner. Nothing on the page autoplays sound.

## Build

Build as a single static page with semantic HTML, one stylesheet using the
custom properties named in section one, and a small script only for the
intersection observer reveals, the disclosure questions, and the signup
form's inline confirmation message. Use placeholder boxes with dashed
outlines for every portrait and illustration. Keep all copy invented as
specified, money in words, and the single example email address away from
sentence ends. Ship no framework requirement; a component framework is
acceptable only if the rendered output, timings, and reduced-motion
behaviour match this specification exactly.

## Verify

Check the header fields, then read the page top to bottom confirming the
eighty, fifteen, five split, twelve weeks, ten creators, and fifty
thousand members. Confirm no currency symbol or abbreviated currency code
appears anywhere, the example email is never sentence-final, and no real
brand, person, investor, platform, or place is named. Trigger every motion
row: hero fade at one thousand milliseconds after a one thousand
millisecond delay, marching dashed line at two thousand milliseconds
linear, timeline rule growing over seven hundred fifty milliseconds after
one thousand, labels fading at two thousand and two thousand two hundred
fifty, and reveal blocks rising over four hundred milliseconds while fading
over six hundred with fifty millisecond stagger steps. Toggle reduced
motion and confirm every element rests in its final state. Resize to three
hundred ninety pixels wide and confirm no horizontal scroll, stacked
columns, and a full-width signup form. Tab through the page and confirm
visible focus on every interactive element in source order.
