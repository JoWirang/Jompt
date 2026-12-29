---
title: Keepshelf — A Private Shelf for Everything Worth Keeping
sourceUrl: https://mymind.com
siteType: SaaS
author: tole
tags: private archive, visual search, note taking, bookmarking, landing page
---

# Keepshelf — A Private Shelf for Everything Worth Keeping

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single, long, editorial product homepage for a fictional private archiving
service. The page sells one idea with unusual confidence: a person should be
able to save notes, links, pictures, quotes and articles into one calm,
private place, and never have to file, label or sort any of it. The service
understands each saved item, enriches it quietly, and brings it back the
moment a colour, a word, a date or a half-remembered detail is typed.

Treat the result as a faithful structural and visual replica of a reference
homepage, with every brand, person, product name, price and sentence replaced
by invented equivalents. Nothing on the finished page may point at a real
company. Links go to placeholder destinations on the `.example` domain, such
as `https://keepshelf.example/pricing`, and any contact address uses the same
reserved ending, for example `hello@keepshelf.example`.

## Goal

Build one self-contained homepage that reads like a printed manifesto crossed
with a software product tour. It opens with a huge two-line promise, argues
for privacy in a long essay-like passage, shows the product as a collage of
saved cards, walks through a sequence of capabilities (saving, searching,
note-taking, bookmarking, reading, collections, syncing, summarising,
linking, rediscovering and pinning priorities), offers social proof, splits
the audience into professions, and closes with a quiet statement of intent
plus a sign-up call to action and a plain footer. The page is very tall: on
desktop the reference runs to roughly nineteen thousand pixels of scroll, so
patience and rhythm matter more than density. Every section earns a full
screen or more, with generous white space, oversized serif headlines, small
uppercase labels, and cards that drift, tilt and settle as the reader moves.

## Rules

- One page only. Navigation items scroll to anchors on the same page or point
  at `.example` placeholders; do not build sign-in, pricing or app screens.
- Every name, quotation, statistic, profession example and price is invented.
  No real brand, publication, person or platform name appears anywhere.
- Media is represented by clearly labelled placeholder boxes that state what
  belongs there, for example `[Placeholder: phone frame holding a grid of
  saved article, photo and note cards]`. Never hot-link real imagery.
- No consent banner, cookie notice, newsletter pop-up, chat widget, exit
  modal or promotional overlay is reproduced, even as decoration.
- Colour is restrained: near-black ink on white and pale grey, one hot orange
  accent used sparingly for emphasis, links and small markers.
- Motion is measured, not guessed. Use only the durations and easings listed
  in §8A; anything not listed there stays still or is marked not recorded.
- Type is described by character only. Pick freely licensed faces that match
  the description; do not embed or name proprietary typefaces.
- The layout must survive 1440×900 desktop and 390×844 phone viewports with
  no horizontal scrolling, no overlapping text and tappable targets.

# Replica Specification

## §1 Palette and type

Measured palette, seven values at most, taken from the homepage styles:

- Ink black `#000000` — headlines, body text, rules, footer text.
- Signal orange `#ff5924` — the single accent: highlighted words, active
  markers, hover states, small badges and the primary call to action edge.
- Mid grey `#777777` — secondary copy, captions, inactive labels.
- Paper white `#ffffff` — the dominant background and card faces.
- Pale blue-grey `#f5f7f9` — alternating section wash and card wells.
- Slate `#748297` — tertiary labels, metadata, quiet icon strokes.
- Blush wash `#fff1f1` — a faint warm tint behind one or two feature wells.

Everything else is a tint, shade or transparency of these. Shadows are soft,
large and low-contrast, suggesting paper cards resting a few millimetres
above a desk. Corners are gently rounded on cards and pill-shaped on buttons.

Typography has three voices. First, an elegant high-contrast serif with
delicate thin strokes and old-style proportions carries the giant headlines;
italic words inside a headline are common and should feel like a raised
eyebrow, not decoration. Second, a clean humanist sans in regular and medium
weights carries body copy, navigation and buttons, set with relaxed line
height and modest letter spacing. Third, a rounded, friendly sans appears in
small interface labels inside product mock-ups, giving the saved-card collage
a hand-held, app-like softness. Eyebrow labels are uppercase, small, widely
tracked, and often paired with a short rule or a numbered marker. Headline
sizes are fluid and viewport-driven: the hero promise should nearly fill the
width of the screen, while section headlines sit around two to three times
body size on desktop and wrap to three or four lines on a phone.

## Header and navigation

A slim fixed header sits over the page. Left: a small lowercase wordmark for
the fictional service, set in the sans with tight tracking. Centre or right:
three short text links — Overview, Philosophy, Method — followed by a quiet
"Log in" text link and a filled pill button reading "Sign up". The header
background starts transparent over the hero and settles to near-opaque white
with a hairline bottom border once scrolling begins. On a phone the three
links and log-in collapse behind a menu icon at the top right; tapping it
opens a full-screen white overlay menu with large stacked links, the sign-up
button, and a close control. Menu items fade and rise in one after another.
The header hides while scrolling down through long passages and returns when
scrolling up or near the top; the exact timings for that behaviour are in
§8A. Keep the header height modest, around sixty pixels on desktop, so the
hero typography remains the loudest element on screen.

## Hero — the two-line promise

The first screen is mostly typography. A centred or left-set serif headline
in two stacked lines makes the whole pitch, in the spirit of "Save it all.
File none of it." Beneath it, one sans sentence explains that notes,
bookmarks, inspiration, articles and images live together in a single
private place. Two actions follow: a dark pill button inviting the reader to
get the app, and a quieter text link with a small play marker offering an
introductory film. Around and below the type, a collage of saved-item cards
floats at slight angles — a recipe card, a photograph, a highlighted quote,
a product card, a book cover, a colour swatch — each a labelled placeholder
with a small caption chip. A phone frame placeholder rises from the bottom
edge showing a tidy grid of saved cards. Behind the collage a soft video
placeholder area fades and scales in on load; represent it with a labelled
box, never an autoplaying real video with sound. Platform badges for phone,
tablet and browser sit in a small row under the actions, drawn as neutral
labelled chips rather than real store artwork.

## Manifesto — the privacy argument

The second movement is an essay. An uppercase eyebrow announces the
manifesto, then several short serif paragraphs argue that attention and
personal data are traded too cheaply, that feeds and approval systems scatter
what a person cares about across platforms, and that a private place to keep
things is a form of self-respect. Key phrases are underlined or set in the
orange accent. The passage ends with a promise list: a short stack of things
the service refuses to include — social features, vanity metrics, social
pressure, forced collaboration, advertising — each item struck through or
crossed with a small marker, presented like a pledge. The layout is a narrow
measure, roughly sixty characters per line, centred in a field of white, so
the reader slows down. No cards, no screenshots: type alone carries it.

## Install strip — try it everywhere

After the manifesto, a compact strip offers the product on every surface: a
row of five tiles for two phone platforms and three browsers, each tile a
neutral glyph placeholder, a platform label in generic words such as "Phone
app" or "Browser add-on", and a small "Get" or "Install" action. Tiles lift
slightly and gain shadow on hover. A repeated serif line above the strip
frames the product as an extension of the reader's own memory — paraphrased,
invented wording, never a copied slogan. Keep the strip visually quiet: pale
grey wash background, hairline dividers between tiles, generous padding.

## One place for everything

A large serif headline states that everything worth keeping fits in one
place, followed by a short paragraph promising that nothing needs filing,
labelling or tagging because the service arranges and visualises it
automatically. The visual centrepiece is a wide product-window placeholder:
a browser-like frame containing a masonry wall of saved cards in varied
sizes — articles with headline and source chip, images, notes in serif,
colour palettes, quotes — with a search field at the top. Cards at the edges
are cropped by the frame, implying the wall continues. Small floating labels
point at card types. As the section scrolls into view, cards settle from a
slight offset and reduced opacity into place; use the measured timings in
§8A and keep the effect gentle enough to read through.

## Saving — one click, then it is understood

An eyebrow in the spirit of "It just works" introduces a section about
capture. The headline says, in invented words, that saving is a single click
and automated understanding handles the rest. Copy explains that the service
recognises whether an item is an article, a product, a book or a recipe, and
remembers the important details so the saver does not have to. A stepped
visual shows three moments: a cursor over a save button on a generic web
page placeholder, the item flying into the collection, and the finished card
with extracted title, image and metadata. A horizontal progress bar under
the steps fills over five seconds and advances the highlighted step; that
five-second linear fill is measured and belongs in §8A. Step labels change
colour and underline as they become active.

## Search — no folders, just recall

The next headline declares folders obsolete and presents the service as a
personal search engine. Copy invites searching by colour, keyword, brand,
date — whatever surfaces first — and explains associative search with visual
cues. The visual is a large search field placeholder with a typed query and
a results wall filtering beneath it: cards that match stay bright, others
dim. A row of example query chips sits under the field, such as a colour
name, a month, or "that chair with the curved back". A quiet text link
offers a film about the search experience. Keep the interaction honest: the
chips may filter the placeholder cards in the replica, but no real index is
required.

## Feature tour — a cabinet of kept things

A section headline frames the collection as a cabinet of kept ideas,
images and references, then a sequence of feature blocks alternates
text and visual, each with a small badge-like icon placeholder, a short
serif or sans headline, two or three sentences of invented copy, and a
product detail placeholder. Cover, in order:

- Frictionless note-taking: quick notes captured on the move, expanded later
  in a focused writing mode; visual of a note card opening into a calm
  full-screen editor placeholder.
- Smart bookmarking: no two links treated alike; article, product, book and
  recipe cards each rendered in a form that suits the content.
- Reading without distractions: saved articles stripped of clutter and
  pop-ups into a clean reading column with adjustable type size.
- Instant collections: self-sorting spaces that gather saved items by rules
  the owner sets, shown as labelled shelves filling automatically.
- Synced across devices: the same private place on phone, tablet, desktop
  and browser, updated immediately; visual of three device placeholders
  sharing one card wall.
- Automatic summaries: saved content summarised and enriched with context so
  it is easier to find later; visual of a long article collapsing into a
  three-line summary card.
- Bidirectional linking: notes linked to one another while researching,
  forming a growing knowledge web; visual of two note cards joined by a
  drawn thread with a small link chip.
- Rediscovery: a slow, peaceful resurfacing of forgotten saved things, to
  keep or release; visual of a single card centred on a calm background with
  two quiet choices beneath it.
- Pinned priorities: a focused space for shifting priorities and inspiration,
  seen every time the service opens; visual of a small pinned board above
  the card wall.

Each block should feel like a page from a printed brochure: one idea, one
image placeholder, plenty of air. Alternate the pale grey wash between
blocks so the long scroll has a pulse.

## Social proof — praised by busy, thoughtful people

A centred serif headline claims the trust of thoughtful, busy people, above
a row or slow marquee of five review-card placeholders. Each card holds a
short invented quotation, a fictional name and role — a novelist, a product
designer, a doctoral researcher, a chef, an architect — and a small portrait
placeholder box. Cards are white with soft shadow and slightly varied
rotation. No star ratings, no logos of real publications, no follower
counts; the tone stays literary rather than salesy. On a phone the row
becomes a swipeable strip or a simple vertical stack.

## Use cases — for people who think in pictures

An eyebrow admits the reader may not be convinced yet and offers more use
cases. A serif headline addresses picture-first thinkers of every kind. A tab row
lists six audiences — Designers, Writers, Marketers, Researchers,
Developers, Everyone — and selecting one swaps a panel with a small
uppercase label ("Made for designers"), one sentence of invented copy, and a
relevant card-wall placeholder: moodboards for designers, distraction-free
drafts for writers, saved quotations for marketers, reference piles for
researchers, a private resource hub for developers, and a place for
everything worth remembering for everyone else. The active tab is marked in
orange with an animated underline; inactive tabs are grey. Panels cross-fade
rather than slide.

## Closing statement and sign-up

The final argument returns to essay form: a few serif sentences saying the
team is trying something different, that privacy comes first, that beautiful
simple design should respect how people naturally think, and that time saved
on managing a life is time returned to living it. Beneath, a prominent
sign-up button for a free account, then the install strip repeated in
miniature — phone and browser tiles with get/install actions — and a small
line for people using another browser, linking to a placeholder. A short
column of text links follows: how it works, walkthroughs, why people stay,
pricing, accessibility notes — all pointing at `.example` placeholders.

## Footer

A plain footer in small sans: columns for the apps (phone, tablet, browser
add-on, desktop), about (manifesto, promise, interviews), and help (guides,
contact form, video tutorials, sign in, create account), each link a
placeholder. The base line carries an invented copyright notice with a year,
a "made with care" line naming two fictional places, and links to terms,
privacy and frequently asked questions. Keep the footer quiet, grey on
white, with a hairline top border. No social icons of real platforms; if
icons are needed, use neutral labelled squares.

## §8A Motion Table

Only measured motion is specified. Evidence order: rendered capture first,
then measured styles, then script literals. Anything else is not recorded.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Hover / state change | Links, labels, tab text | Colour change | 200ms | linear (desktop), ease (mobile) |
| Hover | Cards and tiles | Box-shadow deepens | 250ms | ease-in-out |
| Hover / active | Underlined labels | Border-bottom colour | 200ms | linear |
| Step advance | Feature step columns | Flex-grow redistribution | 500ms | ease-in-out |
| Auto-advance | Step progress bar | Width fills | 5000ms | linear |
| Scroll into view | Content wrapper backdrop | Background-image cross-fade | 150ms | ease-in-out |
| Hover | Play button | Pop-out scale keyframe | 200ms | linear, ease-in-out keyframe segments |
| Load | Hero video placeholder | Transform and opacity settle | 2000ms | cubic-bezier(0.25, 0.89, 0.58, 1) |
| Scroll | Phone frame / caption | Transform shift | 360ms | ease-out |
| Scroll | Caption block | Opacity and top shift | 300ms | ease-out |
| Menu open (mobile) | Overlay | Opacity fade in | 350ms | not recorded |
| Menu open (mobile) | Menu items | Opacity and rise, staggered | 350ms | not recorded |
| Menu close (mobile) | Overlay | Opacity fade out | 350ms | not recorded |
| Scroll up / top | Header bar | Slides back into place | 800ms | expo.out |
| Scroll down | Header bar | Slides away upward | 700ms | expo.inOut |
| Page transition | Content region | Opacity fade in | 600ms | sine.out |
| Page transition | Outgoing holder | Opacity fade out | 600ms | sine.out |
| State change (mobile) | Headline / label colour | Colour change, long settle | 700ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Accordion-like shift (mobile) | Indented row | Padding-left change | 500ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Generic UI | Buttons and chips | All-property transition | 150ms–200ms | linear |
| Generic UI | Larger panels | All-property transition | 700ms | ease-out-expo curve |
| Ambient loops | Spinners, cover zoom, lightbox zoom | Keyframes exist in styles | not recorded | not recorded |

Reduced-motion preference must disable the collage drift, the auto-advancing
progress bar and all non-essential transforms, leaving instant state changes.

## Responsive

Measured breakpoints cluster at 544px, 768px, 992px and 1170px. Above
1170px the page uses its widest measure with multi-column feature blocks and
the full navigation. Between 992px and 1170px columns narrow and headline
sizes step down. Between 768px and 992px feature blocks begin stacking and
the card wall drops a column. Between 544px and 768px the layout is
essentially single-column with larger touch targets. Below 544px — including
the verified 390×844 phone viewport — navigation collapses to the overlay
menu, the hero headline wraps to three or four lines, install tiles wrap two
per row, feature blocks stack text above visual, and the review row becomes
a vertical stack or swipe strip. Both the 1440×900 desktop and 390×844
mobile viewports were rendered successfully during inspection; page height
was roughly nineteen thousand pixels on desktop and sixteen thousand on
mobile. No viewport failed, so no responsive claim here is unverified beyond
the intermediate widths, which follow the measured breakpoint ladder.

## What does not exist

- No pricing table, checkout, or account dashboard on this page.
- No blog index, article body, or comment section.
- No social feed, follower counts, likes, or public profiles.
- No consent banner, cookie notice, newsletter pop-up, or chat widget.
- No real store badges, platform logos, or third-party review scores.
- No search results page; search is shown only as an in-page demonstration.
- No video player chrome beyond a labelled placeholder and a play marker.

## Build

Deliver a single self-contained page with semantic landmarks: header, main
with one section per movement above, and footer. Use CSS custom properties
for the seven palette values and fluid type via clamp(). Placeholder boxes
carry visible labels and a subtle dashed or tinted treatment so the page
reads as a specification, not a broken site. Interactive pieces — overlay
menu, audience tabs, step progress, query chips — work with plain script and
remain usable with keyboard focus visible in the orange accent. Respect
prefers-reduced-motion. Keep total script small; no framework is required,
though a component approach is acceptable if the output stays one page.

## Verify

Check the finished page at 1440×900 and 390×844: header collapses correctly,
hero type fills the width without overflow, every section appears in order,
tabs and menu operate by keyboard, the five-second progress bar advances
steps, and no horizontal scrollbar appears. Confirm only the seven palette
values are used, every link ends in `.example`, every image area is a
labelled placeholder, no invented duration appears outside §8A, and no real
brand, person, publication or platform name is present anywhere on the page.
