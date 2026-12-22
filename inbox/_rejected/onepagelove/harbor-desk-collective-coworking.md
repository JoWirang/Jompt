---
title: Harbor Desk Collective Coworking
sourceUrl: https://coworking-limburg.de/
siteType: Business & Services
author: tole
tags: coworking, meeting room, desk rental, workspace, faq
---

# Harbor Desk Collective Coworking

## Role

You are a front-end builder recreating a single-page coworking-space site
for a fictional business called Harbor Desk Collective. Build one complete,
self-contained page that sells two things clearly: a flexible desk by the
half or full day, and a meeting room for up to ten people. Around those two
offers the page carries a phone-assistant note, a drinks price list, an
important-information block, a fifteen-item features grid, a long
frequently-asked-questions accordion, a photo gallery with a floor-plan
image, a newsletter band, and a directions-and-footer close. Every brand
name, headline, paragraph, price, question, and link label in your build
must be the fictional copy supplied in this specification. Do not copy any
real business name, logo, photograph, address, or outbound link from
anywhere else.

## Goal

The page should feel warm, practical, and unpretentious: a friendly shared
office beside a mainline station and a motorway junction, where a visitor
can decide in one scroll whether to book a desk, reserve the meeting room,
or simply ask a question. Prices must be visible without hunting, the
included extras (fast wireless internet, a large monitor, water and
coffee) must read as part of the deal rather than upsells, and the long
question list must answer the everyday worries — dogs, parking, printing,
kitchen use, cancellation — before the visitor has to write an email. The
visual rhythm alternates white and very light grey grounds, deep teal
anchors the header, hero overlay, and footer, and a single amber accent
carries every call to action.

## Rules

- Build exactly one page. No routing, no booking engine, no account
  system, no checkout, and no comment area. Booking buttons are inert
  in-page links to the contact block.
- Use only the fictional copy in this specification. Invent nothing that
  names a real business, person, product, town, station, road, or brand.
- Media are labelled placeholder boxes, never external images. Each box
  states what photograph or illustration belongs there, in small centred
  text.
- Contact-style links use `.example` addresses only, for example
  `hello@harbordesk.example`. Never use a real-looking domain, a real
  telephone number, or a real street address.
- Do not add a cookie banner, consent bar, accessibility toolbar,
  language switcher, map embed, chat widget, age gate, or promotional
  pop-up. None of those belong in this build, and no consent wording in
  any language may appear.
- Motion must follow the motion table in section 8A exactly. Where a
  duration is marked "not recorded", do not invent one; either omit the
  effect or use an instant state change.
- Keep the page readable with motion disabled and with keyboard
  navigation. Expandable questions and read-more toggles must work by
  keyboard and announce their expanded state.
- Navigation links point to in-page anchors for the relevant sections,
  not to external pages.

# Replica Specification

## §1 Palette and type

Use at most these seven measured colours, and no others:

- Deep teal `#003244` — primary brand colour: header ground, hero
  overlay tint, section headings on light grounds, footer ground.
- Amber `#EC960E` — the single accent: booking buttons, price figures,
  small markers, icon strokes, and link hover colour.
- White `#FFFFFF` — page ground, card grounds, and text on teal.
- Pale grey `#F7F7F7` — alternating section ground behind the features
  grid, drinks list, and question band.
- Ink `#303133` — headings and body text on light grounds.
- Mid grey `#777777` — secondary body text, captions, and footer small
  print on light grounds.
- Hairline `#EAEAEA` — card borders, accordion dividers, and table rules.

Amber is an accent only: never set long body copy in amber and never use
it as a large background. Text on the teal grounds is always white, with
amber reserved there for the booking button and small highlights. The
hero photograph placeholder sits under a deep-teal overlay so the white
headline stays legible; do not introduce a second overlay colour.

Type is a geometric humanist sans for headings and a clean neutral sans
for body text; do not name or load a specific typeface. Headings are bold,
tightly leaded, and sentence-case. Body copy is regular weight,
left-aligned except where a section explicitly centres it, with
comfortable line-height around 1.6. Measured size steps to follow: small
labels, captions, and footer legal text about 12–13px; secondary body and
accordion answers about 14–15px; standard body about 16–18px; card and
feature titles about 18–20px; section headings about 29–40px; the hero
headline is the largest text on the page, fluid up to roughly 60px on
wide screens. Price figures are large and bold, clearly bigger than the
labels beside them. Do not use a serif anywhere.

Corners are mostly square to gently rounded. Cards, price panels, and
gallery placeholders use a small radius of about 2–4px. Booking buttons
are fully pill-shaped. Small circular icon badges use a full circle.
Shadows are soft and rare: price cards may carry a very light diffuse
shadow that deepens slightly on hover, and the sticky header may carry a
hairline shadow once the page has scrolled.

## §2 Header

The header is a full-width deep-teal bar that stays pinned to the top of
the viewport while scrolling. Inside a centred content column, a row
holds the identity on the left and the navigation on the right,
vertically centred, with space between them.

The identity is a white logo placeholder box, roughly three times as wide
as it is tall, labelled "Harbor Desk Collective logo", followed by
nothing else; the wordmark lives inside the placeholder. The whole
identity is one link back to the top of the page.

The navigation has exactly five text links, in this order: "Home",
"Prices", "Features", "Floor plan & photos", and "Directions". They are
white, medium size, with comfortable gaps between them, and each points
to its in-page section anchor. After the links sits one amber pill-shaped
button labelled "Book now", with white bold text; it points to the
contact block near the foot of the page. On hover or keyboard focus, a
nav link turns amber; the booking button darkens slightly and lifts by a
hair. There is no search icon, no sign-in button, and no language
switcher in the header.

On narrow screens the five links and the booking button move behind a
hamburger button at the right of the bar. Tapping it opens a full-width
teal panel under the header containing the same five links stacked, then
the amber "Book now" button full width. The panel closes when a link is
chosen or the button is tapped again.

## §3 Hero

The hero is a full-width photographic band, at least most of the first
viewport tall on wide screens. Its background is a labelled placeholder
box reading "Photograph: bright shared office with rows of desks, large
windows, and people working", covered by a deep-teal overlay that is
darker at the left where the text sits. Content is left-aligned inside
the centred column, vertically centred.

The headline, in large bold white sentence-case, reads: "Your flexible
coworking space beside the mainline station, minutes from the motorway."
Beneath it, one short supporting line in white: "Desks and a meeting room
for freelancers, teams, and startups — book by the half day, no long
contract, coffee included." Beneath that sits one amber pill-shaped
button labelled "Book now", pointing to the contact block. There is no
secondary button, no search field, and no statistic strip in the hero.

On narrow screens the hero shortens, the headline steps down fluidly, and
the button stretches to a comfortable tap width while staying
left-aligned. The overlay darkens overall so the text never sits on a
bright part of the placeholder.

## §4 Prices — desk and meeting room

Directly under the hero, on a white ground, a section headed "Prices"
holds two large offer cards side by side on wide screens and stacked on
narrow ones. Each card has a hairline border, a small corner radius, a
decorative line-illustration placeholder tucked into its lower-right
corner at low opacity, and the same internal order: title, subtitle,
paragraph, expandable detail, price rows, and actions.

The first card is titled "Book a desk" with the subtitle "Including
wireless internet, a large monitor, and drinks". Its paragraph reads:
"Our modern desks give you a proper place to work — flexible, focused,
and fully equipped. Fast wireless internet, a high-quality large monitor,
mineral water, and coffee are already included in the price. Whether you
need a quiet day away from home or a base between trains, you get a
professional setup in a central spot, right by the station and close to
the motorway." A "Read more" toggle expands a detail block listing:
"Workspace provided (160 by 80 centimetres)", "Monday to Thursday,
including mineral water and coffee", and "Duration: five hours for a
half day, nine hours for a full day". The toggle label switches to "Read
less" while open. Two price rows follow, each with a duration label on
the left and a large bold amber figure on the right: "Half day, five
hours — 12.99" and "Full day, nine hours — 19.99", each figure followed
by a small asterisk and the currency word "euros" in small text. The card
closes with an amber pill button labelled "Book directly".

The second card is titled "Book the meeting room" with the subtitle "For
up to ten people, with flexible catering options". Its paragraph reads:
"Our modern meeting room seats up to ten people and suits discussions,
workshops, and team meetings. A flipchart for working together and
wireless screen sharing for presentations are included. Add a drinks
flat rate, or let us organise everything from a fruit basket to full
catering — bringing your own food is fine too, so you stay flexible."
Its expandable detail lists: "Meeting room provided for up to ten
people", "Flipchart and wireless presentation included", and "Drinks
flat rate available per person". Its price rows read "Half day, five
hours — 175.00 euros" and "Full day, nine hours — 275.00 euros", the
second row carrying a small note "(morning or afternoon)". This card
closes with two actions side by side: an amber pill button "Book
directly" and a quiet outlined button "Enquire".

Under both cards, one small grey footnote line reads: "* All prices plus
value-added tax. Free cancellation up to twenty-four hours before your
booking starts." A small badge placeholder near the section heading,
labelled "Badge: card payment accepted on site", may sit at the top
right of the section; it is decorative and not a link.

## §5 Phone assistant note

A white section with a two-column row: a portrait placeholder box on the
left labelled "Photograph: friendly team member smiling at the front
desk", and text on the right. The heading reads "Hi, I am Maya" with the
subtitle "Our phone assistant helps you when you call". The paragraph
reads: "When you ring us, our phone assistant Maya may answer first. She
takes enquiries, shares basic information, or passes your request
straight to the right person, so you get a faster answer even when the
office is busy. Calls are processed in line with our privacy notice —
ask Maya, or write to us, if you would like the details." One quiet text
link under the paragraph reads "Privacy note for the phone assistant"
and points to the footer. On narrow screens the portrait stacks above
the text at a modest width.

## §6 Drinks

On the pale grey ground, a section headed "Drinks" opens with one centred
paragraph: "Stay refreshed while you work or meet. Alongside the included
drinks and the flat rate, you can buy individual drinks at any time, so
your favourite is always within reach and you can stay focused." Below,
two panels side by side on wide screens: the left panel, headed
"Individual drinks", lists three ruled rows with the item on the left
and an amber price on the right — "Coffee and coffee specialities —
2.95 euros", "A refreshing beer — 3.00 euros", and "Cult lemonade —
2.50 euros". The right panel, headed "Drinks flat rate", lists one row,
"Water, coffee and coffee specialities — 14.99 euros", and a short line
under it: "Per person and day, for the whole booking." A small footnote
under both panels repeats: "* All prices plus value-added tax." Panels
stack on narrow screens.

## §7 Important information and contact strip

A white section headed "Important information" with one paragraph: "The
house rules, the forms we need before your first visit, and notes for
your stay are collected here. Please complete the forms before you
arrive so your first morning starts without paperwork." One outlined
button labelled "Important information" sits under the paragraph and
points to the footer. Beside or beneath it, a compact contact strip on
the pale grey ground shows two labelled facts: "Opening hours: Monday to
Thursday, 08:00 to 18:00" and "Contact: hello@harbordesk.example". No
telephone number and no street address appear here; the email is the
only contact route shown in this strip. This strip is the target of the
"Book now" buttons.

## §8 Features grid

On the pale grey ground, a section headed "What Harbor Desk Collective
offers you" holds a grid of fifteen feature items: three columns on wide
screens, two on medium, one on narrow. Each item is a small circular
amber-outlined icon placeholder (labelled with its subject, for example
"Icon: wireless signal"), a bold title, and one or two sentences of
secondary text. Items marked with an asterisk in their title carry the
shared footnote under the grid: "* On request, for a small extra charge."

The fifteen items, in order, are:

1. "Human and fair" — "No dress code and no difficult colleagues. We keep
   a warm atmosphere where everyone is welcome and can feel at ease."
2. "Free wireless internet" — "Our internet is wireless and free, and
   fast enough for video calls all day."
3. "Right by the motorway" — "The office sits close to the motorway
   junction, so arriving by car is simple."
4. "Office supplies *" — "Forgotten something? We stock everyday office
   materials at a fair price."
5. "Copying, printing, and scanning *" — "Print and scan up to large
   format; multi-page scans are no problem."
6. "Direct train connection" — "Fast trains reach the two nearest big
   cities in well under an hour, which makes us an easy meeting point."
7. "Meetings and conferences *" — "Working with several people, or
   holding a conference? Just ask us."
8. "Digital equipment *" — "Need a tablet, a keyboard, or a large
   touchscreen monitor? Borrow our devices inside the building."
9. "Climate and ventilation" — "Air conditioning and fresh-air
   ventilation keep the rooms comfortable through summer."
10. "Coffee and other drinks *" — "Freshly roasted coffee, cappuccino,
    espresso, water, tea, and soft drinks."
11. "Dog friendly" — "Have a dog that gets along with ours? Bring them
    along."
12. "Parking and bicycles *" — "Up to ten parking spaces right outside
    the door; ask ahead about availability, and park your bicycle on
    the terrace."
13. "Location and connections" — "Walk to the station or take the bus
    into town; both are easy from here."
14. "One-level office" — "Everything is on a single floor, and the
    outdoor area is there for soaking up the sun."
15. "Additional services *" — "Need a graphic for your project or an
    invitation service at short notice? Talk to us; we are glad to
    help."

## §9 Frequently asked questions

On a white ground, a section headed "Frequently asked questions" holds a
single-column accordion of seventeen questions, each row separated by a
hairline rule, the question in bold ink text on the left and a small
amber plus marker on the right that turns into a minus while open. Only
one answer needs to be open at a time; opening another may close the
previous. Answers are secondary-size text under their question. The
questions and answers, in order, are:

1. "Are you open on Fridays?" — "No. We are open Monday to Thursday, and
   on Fridays by arrangement; send us an enquiry and we will see what is
   possible."
2. "Which industries use your coworking space?" — "We are a small
   digital team ourselves, but our open, communicative atmosphere
   welcomes coworkers from every industry. Across more than four
   hundred square metres there is room for new ideas and new people."
3. "Can I rent a fixed workspace?" — "Yes. Alongside flexible desks you
   can book a fixed place, either with a ten-visit card or a simple
   subscription. Come by and we will find the best option together."
4. "Can I make undisturbed phone calls?" — "We work on an open floor
   with movable partitions. For confidential conversations, the meeting
   room can be booked additionally."
5. "May I receive guests?" — "Yes. Receive clients, partners, or
   applicants in the meeting room for a professional first impression."
6. "Can I rent a business address?" — "Talk to us directly and we will
   find a suitable arrangement for a virtual business address."
7. "Are dogs allowed in the coworking space?" — "Yes, sociable dogs are
   very welcome here."
8. "Can I rent an office for a period of time?" — "Yes. If your home
   office is being renovated, or you need an office for a set period,
   rent one here and bring your own monitor, drawing board, or favourite
   chair. We agree the price for longer periods individually."
9. "Can I cook at lunchtime?" — "Yes. Our kitchen with hob, oven,
   microwave, fridge, and freezer is yours to use."
10. "Is there parking?" — "Yes, spaces are available directly in front
    of the building, with more parking in the surrounding streets."
11. "Can I park my bicycle safely?" — "Yes, you can leave your bicycle
    on our terrace."
12. "Can I charge an electric car?" — "Yes, by arrangement you can
    charge your electric car with us."
13. "How well connected is the coworking space?" — "The station is a
    five-minute walk away, with fast trains to the two nearest big
    cities, and the motorway junction is only a few hundred metres from
    the door."
14. "Can I print and scan here?" — "Yes. Print, copy, and scan up to
    large format; multi-page scans are straightforward."
15. "Is the coworking space step-free?" — "Eight steps lead up to the
    entrance door; after that, everything is on one level."
16. "Can I buy office materials?" — "Yes. Small items such as notepads
    and pens are available at a fair price."
17. "Cancellation" — "Free cancellation is possible up to twenty-four
    hours before your booking begins."

## §10 Floor plan, photos, and newsletter

A pale grey section headed "Floor plan and impressions" shows first one
wide placeholder box labelled "Floor plan: single-level layout with desk
rows, meeting room, kitchen, and terrace", then a gallery grid of ten
photograph placeholders, three or four across on wide screens and two on
narrow, each labelled in turn: "Photograph: desk row by the window",
"Photograph: meeting room with flipchart", "Photograph: lounge corner
with armchairs", "Photograph: kitchen and coffee counter", "Photograph:
terrace with bicycle parking", "Photograph: focus booths and partitions",
"Photograph: large monitor at a fixed desk", "Photograph: entrance and
reception", "Photograph: team table during a workshop", and "Photograph:
evening light across the open floor". Gallery boxes keep a consistent
landscape ratio and square-to-slightly-rounded corners. There is no
lightbox requirement; if one is added it must be keyboard accessible and
closable with the escape key.

Under the gallery, a deep-teal newsletter band headed "Stay in the loop"
carries one centred white paragraph: "Stay in the loop and receive
timely information about prices, rooms, and new ways to use the space
with our newsletter." A single email field with the placeholder "Your
email address" and an amber pill button labelled "Subscribe" sit in one
row on wide screens and stack on narrow ones. The form is decorative:
submitting it shows a short inline thank-you line and sends nothing
anywhere.

## §11 Directions and footer

A white section headed "Your way to us" holds two columns. The left
column lists, in plain text: "Harbor Desk Collective", "Station Quarter,
beside the mainline station", "Opening hours: Monday to Thursday, 08:00
to 18:00; Fridays on request", and "hello@harbordesk.example". Under the
list, an outlined button labelled "Open route planner" points to the top
of the page. The right column is one tall placeholder box labelled "Map
placeholder: station, motorway junction, and the office between them".
No real map, address, or external directions link is embedded.

The footer is a deep-teal band. Its top row holds two partner placeholder
boxes labelled "Partner logo: web and print studio" and "Partner logo:
communications platform", each with one short white line under it: "For
over ten years, your studio for web and print." and "The system for
communication and branch management." Under a hairline divider, a row of
small white text links reads: "Imprint", "Privacy", "Privacy for social
media", "Privacy for the phone assistant", "Important information", and
"Cookie settings" — all pointing to the top of the page, with no consent
dialogue behind any of them. The final line, small and centred, reads:
"© Harbor Desk Collective. All rights reserved." A circular amber
back-to-top button with a white upward arrow appears at the lower right
once the page has scrolled, and returns the visitor to the hero.

## §8A Motion Table

Motion evidence was ranked CDP capture first, then homepage CSS, then
JavaScript literals, then live observation. Consent, accessibility-toolbar,
and loading-spinner artifacts were excluded from the evidence and must not
be recreated. Apply exactly these rows:

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | ---: | --- |
| Page load | Hero background placeholder | Slow zoom drift, alternating direction, filling forwards | 15000ms | linear |
| Section scrolls into view | Newsletter heading, split into characters | Characters reveal one after another in a typewriter sequence | 600ms per character | ease |
| Section scrolls into view | Centred media block | Rises from below while fading in | 600ms | ease |
| Section scrolls into view | Section heading text | Zooms in from slightly smaller while fading in | 600ms | ease |
| Section scrolls into view | Feature icon boxes | Slide in from the left while fading in | 600ms | ease |
| Page scrolls | Back-to-top button | Fades in once the page has scrolled | 500ms | ease |
| Page scrolls | Header bar | Background colour settles as the pinned header takes its scrolled state | 400ms | ease-in-out |
| Hover or focus | Navigation links and buttons | Colour, background, and border colour change together | 200ms | cubic-bezier(0.785, 0.135, 0.15, 0.86) |
| Hover | Header scroll indicator and small controls | Opacity change | 200ms | linear |
| Tap | Mobile menu button lines | Lines transform into and out of the close shape | 300ms | cubic-bezier(0.57, 0.21, 0.69, 1) |
| Click | Accordion answers and read-more detail | Height slides open and closed | 250ms | not recorded |
| Click | Gallery placeholder | Lightbox transition | not recorded | not recorded |
| Submit | Newsletter form | Inline thank-you appears | not recorded | not recorded |

Scroll-reveal effects run once when their section first enters the
viewport and must leave content fully visible afterwards. The hero zoom
is slow and subtle; it must never move the headline or button. With
reduced motion requested, every effect above becomes an instant state
change and the hero background stays still.

## Responsive

- Wide screens (above roughly 960px): five nav links plus the booking
  button in the header row; two price cards side by side; three-column
  features grid; gallery three to four across; directions in two
  columns; the newsletter field and button in one row.
- Medium screens (roughly 570–960px): the header collapses to the
  hamburger panel; price cards stack; the features grid drops to two
  columns; the gallery drops to two across; the phone-assistant portrait
  stacks above its text.
- Narrow screens (below roughly 570px): one column throughout; hero
  headline and section headings step down fluidly; price rows keep label
  and figure on one line by shrinking the figure; accordion questions
  wrap without pushing the plus marker off the row; the drinks panels
  and directions columns stack; tap targets stay at least about 44px
  tall.
- Nothing may overflow horizontally at any width, and no section may
  rely on hover to reveal essential content.

## What does not exist

- No cookie banner, consent bar, consent dialogue, or consent wording in
  any language, and no button that accepts or refuses anything.
- No accessibility toolbar, language switcher, or translation menu.
- No embedded map, external booking calendar, payment form, or account
  system; booking buttons only scroll to the contact strip.
- No real business name, person, town, station, road, telephone number,
  street address, or outbound link; the only email domain is `.example`.
- No blog, news list, member directory, event calendar, or comment area.
- No search field, shopping basket, sign-in button, or chat widget.

## Build

Build one self-contained page with semantic landmarks: a header, a main
element containing the hero, prices, phone-assistant, drinks, important
information, features, questions, gallery, newsletter, and directions
sections in that order, and a footer. Use real buttons for the hamburger,
read-more toggles, and accordion questions, with expanded-state
attributes kept in sync. Anchor targets need scroll margin so the pinned
header never covers a section heading. Placeholder boxes are plain
labelled blocks with a pale fill and hairline border, sized by aspect
ratio so the layout does not shift. Keep all styling in one style block
and all behaviour in one script block; load no external fonts, images,
libraries, or trackers.

## Verify

- Count the sections in order and confirm both price cards, fifteen
  features, seventeen questions, ten gallery placeholders, and the
  newsletter band are present with the exact fictional copy above.
- Confirm only the seven palette colours are used, amber never carries
  body copy, and every booking button reaches the contact strip.
- Open and close every read-more toggle and accordion answer by mouse
  and by keyboard; confirm the markers and expanded states agree.
- Resize through wide, medium, and narrow widths; confirm the header
  panel, stacking order, and absence of horizontal scrolling.
- Search the finished page for real names, real domains, telephone
  numbers, and consent wording in any language; there must be none, and
  the only email domain present is `.example`.
- Disable motion at the operating-system level and confirm the page is
  fully readable and every control still works instantly.
