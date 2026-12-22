---
title: The Mare of the Lowlands
sourceUrl: https://www.ithynderfanharich.nl/en/
siteType: Landing Page
author: tole
tags: event, theatre, horses, tickets, dark
---

# The Mare of the Lowlands

## Role

You are a front-end developer and interaction designer building a single-page promotional site for a large-scale equestrian theatre production. You care about theatrical typography, scroll-driven reveals, and letter-by-letter headline choreography. You build with semantic HTML, modern CSS, and vanilla JavaScript (a smooth-scroll library and an animation helper are acceptable if they serve the timings below). No framework is required.

## Goal

Recreate the experience of a dark, plum-and-lilac event landing page that sells tickets for a three-night arena show built around black horses, live music, and theatre. The page must, in order: announce the show with an oversized two-line hero and a growing video card, state the premise, tell the story, look back at a sold-out premiere with photo galleries, introduce the people and characters (with a full-screen reading overlay), present ticket tiers and a hospitality package, list backstage news, answer questions through a searchable accordion, collect newsletter sign-ups, thank sponsors, and close with a giant footer wordmark. A persistent header, a full-screen menu, a language switcher, and a sticky ticket call-to-action with a countdown accompany the scroll.

All names, people, places, dates, and prices in this specification are fictional placeholders. Use them as written; do not substitute real-world brands, venues, or performers.

## Rules

- One page, one scroll. Anchor navigation jumps to sections on the same page; ticket buttons may point to a placeholder booking address such as tickets.lowlandmare.example.
- Every photograph or video is a labelled placeholder box (for example "[Photo: black stallion silhouetted in blue arena light]") with the correct aspect ratio and object-fit behaviour. Do not hotlink stock imagery.
- Email addresses and links use the .example suffix only, for example hello@lowlandmare.example.
- Do not build a cookie or consent banner of any kind.
- Do not invent extra sections, pricing tiers, or navigation items beyond those specified.
- Respect prefers-reduced-motion: every animation and transition named below collapses to an instant state change, the ticker stops, and content is fully visible without JavaScript.
- Keyboard focus must remain visible; the FAQ accordion, menu, language list, and cast overlay must be operable and closable with the keyboard, with Escape closing overlays.

# Replica Specification

## §1 Palette and type

The page lives on a deep aubergine ground with lilac and mint as the two signal colours. Measured palette (use only these values):

- Ink aubergine, page ground and dark text on light fills: #25102f
- Raised aubergine, panels and the header brand block text: #30183b
- Plum, secondary surfaces, gradients, and hairline tints: #4b2a58
- Lilac, primary accent, brand block, hover fills, ticker text accents: #df8ef9
- Mint, call-to-action fill, focus colour, small highlights: #adebb2
- Warm cream, rare light surface and text tint: #fffcf2
- Pure black, video letterboxing and deepest shadow only: #000000

Body text is white at full strength for headings and roughly sixty percent white for supporting copy. Hairlines are white at about twenty-eight percent. Glass panels are white at five to nine percent over the aubergine. The overall impression is a night arena: near-black violet, theatrical lilac light, and a single fresh mint reserved for actions.

Typography uses three voices, described by character only:

- A condensed, uppercase grotesque for headings, navigation, buttons, prices, and labels. Tight letter-spacing (around -0.03em on large headings), line-height near 1.0, regular weight doing the work of bold through scale and casing.
- An elegant, high-contrast serif with soft bracketed terminals for display words inside headlines, often italicised in spirit: single words such as "passion" or "arena" switch into this serif at a larger optical size, creating the signature mixed-type headline.
- A friendly humanist sans for body copy, form fields, and FAQ answers, line-height about 1.45.

Type scale is fluid. The main heading runs from about 2.75rem upward with viewport width; section headings start near 2.5rem; sub-headings near 1.75rem; card titles near 1.3rem; labels between 0.95rem and 1.05rem, uppercase in the condensed voice; body copy near 1rem to 1.125rem. Buttons sit near 1.1rem in the condensed voice, uppercase.

Geometry is sharp. Corners are almost square: a 2px radius on cards, chips, and inputs, 4px at most on larger panels, fully round only for small circular icon buttons and radio-style markers. Borders are 1px hairlines. Section padding is generous and fluid, roughly 3.75rem to 7.5rem vertically on desktop, collapsing toward 2rem on small screens. Content sits in a container up to about 90rem wide with side gutters near 1.5rem (1.125rem on mobile). A faint film-grain layer and a slow ambient canvas glow sit behind everything at low opacity; both are decorative and pointer-transparent.

## Opening wordmark

On first load a brief brand moment plays over the hero: the show wordmark appears large and low in the viewport, its letters rising one by one, then the whole mark gallops upward and shrinks into the header brand block, landing exactly where the static logo sits before the intro layer fades away. The hero content is present beneath it and the sequence never blocks reading for more than a moment; under reduced motion the wordmark simply starts in the header. Navigating to another page of the site fades the main content out and the new page in, rather than hard-cutting.

## Header and menu

A fixed header bar floats near the top with a small offset. From left to right: a lilac brand block carrying the show wordmark in dark aubergine, a row of anchor links (The story, The horses, Cast, Tickets, News, FAQ) separated by hairlines on a faint lilac-tinted glass, a language switcher showing the current language code with a caret, and a hamburger toggle. Link labels are uppercase condensed type, fluid between 1rem and about 1.31rem. A slimmer sub-bar beneath carries the show dates, the venue name, and a "Book tickets" button. On scroll the bar compresses: the brand block clips and re-pads, the sub-bar slides away, and a compact "here" indicator naming the current section can appear, its letters galloping in and out (see the motion table).

The language switcher opens a dropdown list (five languages, current one marked) hanging directly below the toggle, dark aubergine at high opacity with a hairline border; each label rises into place with a small stagger. Choosing a language is a placeholder action.

The hamburger opens a full-screen menu over the aubergine ground with a circular clip-path reveal expanding from the toggle corner. Inside: oversized uppercase links (clamp roughly 2.5rem to 4.5rem) whose letters rise and settle one by one, then a footer row with legal links (Credits, Terms and conditions, Privacy), the language list, contact details, and a booking button. The toggle's two bars morph into a close cross. The menu traps focus while open and closes on Escape or on choosing a link.

## Hero

The hero fills at least the viewport height and is built as a scroll sequence rather than a static banner. A repeating ticker strip runs along the top edge: short phrases separated by markers, for example "More than a horse show", the dates "14–16 May 2027", "Meadowgate Arena", "Music", "Theatre", "64 black horses", looping seamlessly. Below it, the headline stacks two lines in the mixed-type style: a condensed uppercase line such as "The passion of the" followed by a much larger line where the key words switch to the display serif, for example "black mare". A smaller supporting line reads "Powerful stallions & graceful mares". To one side, a portrait-format video card (roughly 460 by 661 proportions) shows a placeholder labelled "[Video: stallion entering blue-lit arena]"; as the visitor scrolls, the card grows toward full width while the headline lines drift and the call-to-action ("Book tickets", mint fill) and a short aside with dates and venue fade in. On mobile the meta information (dates, venue, horse count, "For all ages") stacks under the headline instead of beside it.

Headline letters animate individually: each character starts lowered, rotated about 7 degrees, and transparent, then springs upright with a slight overshoot, staggered character by character, the second line starting later than the first. The video card is revealed by a clip-path wipe from the bottom while the video inside settles from a 1.25 scale to rest. A thin scroll cue line may pulse at the bottom of inner-page heroes; on this page the growing card itself invites the scroll.

## Statement

Directly after the hero, a statement block pairs a wide arena photograph placeholder with a large mixed-type heading: "A revamped theatre spectacular, coming to Meadowgate Arena". Supporting copy explains, in two or three sentences, that after a sold-out premiere in a northern city the show returns, refined and produced independently for the first time. The image carries a small rotated sticker-like label, for example "Back by demand", which pops in with a spring when the block enters view. A text link with an arrow, "The story", anchors onward.

## Story

The story section opens with an eyebrow ("The story") and a heading mixing voices: "More than a black-mare show". A lead paragraph describes show, live music, theatre, and horses combining into one tale of courage, freedom, and trust, ending with a teasing line such as "You will see the rest in the arena." A "Read the story" arrow link follows. Beside or below the text, a collage of two overlapping photo placeholders, one large landscape frame slightly rotated one way and one smaller square frame rotated the other, both straightening subtly on hover. Scroll reveals lift the text lines and mask-wipe the images upward.

## Premiere gallery

A look-back section headed "Looking back at the premiere" with one sentence about the sold-out first run. Below, a gallery index of four categories, each a row or card with a title, a descriptor, and a photo count: "The grand entrance — Arena · 4 photos", "Carriage driving — From pairs to four-in-hand · 5 photos", "Behind the scenes — Backstage · 3 photos", "The cast — Performers · 2 photos", plus an "All moments" entry. Selecting a category filters or opens a lightbox-style grid of labelled photo placeholders; previous/next arrow buttons (square, hairline border, 2.5em) move through the set. The active category label is lilac; counts sit in smaller type. Images scale gently on hover inside their frames.

## Cast and crew

Headed "The people behind the show" with a "Cast & crew" eyebrow. A grid of portrait cards: photo placeholder, name in condensed uppercase, role line in muted text, and an arrow that slides on hover. Two featured profiles carry longer stories; four character cards pair a character name with the performer, for example "Marisol — the queen of light · played by Ana" and "Wren — the princess of the night · played by Clara", each with a short character sketch. Clicking a card opens a full-screen reading overlay: dark aubergine at about ninety percent with an 18px backdrop blur, the portrait, name, role, and several paragraphs of biography, plus a close button with a label. Overlay content children rise in sequence. A "Meet the whole crew" arrow link closes the section. All biographies are invented, warm, and horse-centred; two to four short paragraphs each.

## Tickets

Headed "Choose your performance" with the note "Meadowgate Arena · doors open two hours before the start". Three performance rows (Friday evening, Saturday evening, Sunday afternoon) each show the day in oversized condensed type, date, start time, and a booking arrow; hovering shifts the row's text colour and nudges the arrow. Below, two panels side by side:

- Single tickets: a price list with hairline rows — First tier €64.50, Second tier €54.50, Third tier €34.50, Wheelchair space €64.50 — a note that service charges are included, and a mint "Book tickets" button.
- Hospitality package: a large price, €225 per person, with a checklist (drinks reception, generous buffet, unlimited drinks and snacks at your table during the show, private entrance) and a "Groups & hospitality" link.

A strip of practical highlights follows in columns with small icons: performed in the local language with live translation, an aftershow party on Friday and Saturday, and ample parking at the venue. Hovering a highlight swaps its icon to a filled variant and recolours its title over about 700ms.

## News

Headed "Behind the scenes" with an "All news" arrow link. Four article rows or cards, each with a date, an index number (01–04), a condensed uppercase title, and an arrow. Invented headlines in the same spirit: "Behind the scenes of the new production", "Light and sound: the key to success", "Strong teamwork in the stables", "Small but mighty: precision and plenty of fun". Card images, where present, scale slowly on hover; titles recolour to lilac. Articles are placeholder links.

## FAQ

Headed "Ask away" with an eyebrow "Info". A search field ("Search a question") with a magnifier icon filters the question list as the visitor types; a "no results" message offers an email contact. Questions are accordion rows: index number, question in condensed uppercase, and a plus marker in mint that rotates when open. Answers expand with a fade-and-rise. Include about ten questions covering exchanging tickets, lost tickets, when and where, running time (about three hours with an interval), language and translation, prices, what the hospitality package includes, where to buy, door times, parking, and the aftershow party. Answers are short, practical, and use only fictional details and .example addresses.

## Newsletter

Headed "Don't miss a thing" with one sentence promising first news of ticket sales. A single email field with placeholder "Your email address", a consent checkbox with a short privacy sentence linking to a placeholder privacy page, and a mint "Subscribe" button. Validation states use a soft red for errors and mint for focus. Submitting shows an inline thank-you message; nothing is actually sent.

## Sponsors and footer

A sponsors block headed "Our main sponsors" with the line "With thanks to" above a grid of bordered cells, each holding a greyscale logo placeholder that brightens and regains contrast on hover. A production credit line sits beneath.

The footer opens with a huge mixed-type invitation, "See you in the arena", the dates and venue, and a booking button. Below: columns of links (The story, Cast & crew, Tickets, News, Packages; Credits, Terms and conditions, Privacy), contact details (a fictional street address, phone, and hello@lowlandmare.example), social icons, and a legal bar with production credits and photographer names. The very bottom carries the show wordmark at enormous scale, its letters galloping in one by one when it enters view and replaying a softer trot on hover. A sticky booking bar appears after the hero on smaller screens and whenever the tickets section is off-screen: dates, venue, a live countdown (days, hours, minutes, seconds) to the first performance, and a "Book tickets" button, sliding up into place.

## §8A Motion Table

Timings below are measured from the reference implementation's styles; easing names describe character. "Spring overshoot" is a cubic-bezier that passes its target slightly before settling; "long ease-out" is a fast-start, gentle-landing curve. Anything not listed here is not recorded and must not be invented.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Page load | Opening wordmark | Letters rise, then the mark gallops up and shrinks into the header brand block | 1000ms letter rise; 1800ms gallop-and-land | Long ease-out rise, 35ms per letter plus 200ms; gallop hops decay as it lands |
| Page load | Header links, language toggle, hamburger | Fade in while rising into the bar | 500ms opacity, 800ms transform | Long ease-out; delay 150ms plus 70ms per item |
| Page load | Header bar and brand logo | Slide/settle into place | 900ms | Long ease-out |
| Page load | Hero headline characters, line one | Rise from 0.55em below, rotate 7deg to 0, fade in | 850ms transform, 300ms opacity | Spring overshoot; delay 100ms plus 28ms per character |
| Page load | Hero headline characters, line two | Same rise-and-settle, later start | 850ms transform, 300ms opacity | Spring overshoot; delay 400ms plus 28ms per character |
| Page load | Hero video card | Clip-path wipe revealing from the bottom | 1300ms | Ease-in-out |
| Page load | Video inside hero card | Scale 1.25 down to 1 | 2000ms | Long ease-out |
| Page load | Hero aside, call-to-action, mobile meta | Fade in rising 2rem | 1000ms | Long ease-out; 500ms delay |
| Scroll | Hero video card | Grows toward full width across a pinned scroll span, headline drifts | Scroll-linked, not recorded as a fixed duration | Linear with scroll position |
| Continuous | Ticker strip | Seamless horizontal marquee, duplicated track translating -50% | 38000ms per loop | Linear, infinite |
| Scroll into view | Reveal blocks (text, cards) | Fade in rising 2rem | 900ms opacity, 1100ms transform | Long ease-out; delay 80ms per index |
| Scroll into view | Reveal images | Mask wipe upward; inner image scale settles | 1300ms mask, 2000ms image | Ease-in-out mask; long ease-out image; 80ms index delay |
| Scroll into view | Section heading letters | Rise and settle character by character | 750ms transform, 250ms opacity | Spring overshoot; 26ms per character, capped at 900ms |
| Scroll into view | Emphasised heading words | A gallop hop: lift, squash, second smaller hop | 900ms | Segmented ease curves; delay 220ms per word plus 20ms per letter |
| Scroll into view | Sticker labels | Fade in while rotating to rest angle | 600ms opacity, 800ms transform | Long ease-out; 300ms delay |
| Scroll into view | Footer wordmark letters | Gallop in: rise 45%, hop to -22%, squash, settle | 1150ms | Segmented ease curves; 35ms per letter |
| Hover | Footer wordmark | Softer trot replay across letters | 900ms | Segmented ease curves; 220ms per word part |
| Hover | Heading and link letters | A quick trot hop ripples across the letters | 560ms | Segmented ease curves; delay 130ms per word part plus 18ms per letter |
| Continuous | Film-grain overlay | Grain layer drifts in small stepped offsets | 1200ms per loop | Linear, infinite; disabled under reduced motion |
| Hover | Primary button | Lilac fill wipes up over mint | 500ms | Long ease-out |
| Hover | Arrow links and card arrows | Arrow slides sideways; title recolours | 400ms | Long ease-out |
| Hover | News and gallery images | Image scales inside frame | 1200ms | Long ease-out |
| Hover | Sponsor logos | Greyscale lifts, opacity rises | 400ms | Ease |
| Hover | Practical-highlight items | Icon crossfades, title recolours | 700ms | Standard ease curve |
| Click | Hamburger menu | Circular clip-path expands from toggle; links' letters rise | 1000ms clip; 900ms letters, 350ms opacity | Ease-out clip; spring overshoot letters; delay 180ms plus 60ms per link plus 22ms per letter |
| Click | Menu footer | Fade in rising 1.5rem | 500ms opacity, 900ms transform | Spring overshoot; 550ms delay |
| Click | Language dropdown | Clip reveal; labels rise with stagger | 450ms list; 600ms labels, 300ms opacity | Spring overshoot; delay 80ms plus 50ms per language |
| Click | Cast card | Reading overlay fades in; children rise 1.25rem in sequence | 500ms overlay; 500ms opacity, 700ms transform per child | Long ease-out; 60ms and 120ms child delays |
| Click | FAQ row | Answer fades in dropping from -0.5rem; plus marker rotates | 500ms answer; 400ms marker | Long ease-out; second child delayed 50ms |
| Scroll | Sticky booking bar | Slides up and fades in when shown; reverses when hidden | 900ms transform, 500ms opacity | Long ease-out |
| Scroll | Ambient background canvas | Fades in behind content | 1600ms | Long ease-out |
| Section change | Header "here" indicator letters | Outgoing letters leap up and fade; incoming gallop in | 450ms out; 750ms in | Segmented ease curves; 12ms and 18ms per-letter stagger |
| Hover / focus | FAQ search and form fields | Border and background tint shift | 300ms | Ease |

## Responsive

Breakpoints cluster around 1000px, 900px, 700px, 640px, and 540px, with small adjustments near 400px and 375px. Above roughly 1000px the header shows all anchor links, the hero aside sits beside the headline, tickets split into two panels, and cast and news use multi-column grids. Between 700px and 1000px grids drop a column, the hero card narrows, and type scales down fluidly rather than jumping. Below about 700px the header collapses to brand, language, and hamburger; the menu becomes the primary navigation; hero meta stacks under the headline and the video card takes most of the width; ticket panels, highlights, cast cards, and sponsor cells stack into one or two columns; the FAQ search stays full width; and the sticky booking bar anchors to the bottom with safe-area padding. The ticker keeps looping at every size. Touch targets stay at least about 2.75rem. Verify the layout at a desktop viewport near 1440 by 900 and a phone viewport near 390 by 844; intermediate widths between the named breakpoints were not separately verified, so rely on the fluid type and grid rules rather than fixed pixel layouts.

## What does not exist

- No cookie or consent banner, and no consent-gated content.
- No blocking preloader or intro gate beyond the brief opening wordmark; the hero is readable immediately and nothing waits on a click to enter.
- No shopping cart or checkout on this page; booking hands off to a placeholder external address.
- No account, login, or member area.
- No blog index beyond the four news cards, and no article pages in this build.
- No map embed; venue directions are text only.
- No autoplay sound; the hero video placeholder is silent and decorative.
- No light mode; the aubergine ground is constant.

## Build

Build a single static page: semantic landmarks (header, main, sections with labelled headings, footer), one stylesheet, and one script. Split headline text into character spans in script, preserving accessible names with aria-labels on the headings. Use IntersectionObserver for reveal, heading-letter, sticker, and footer-wordmark triggers, adding a class once per element. Drive the hero card growth and headline drift from scroll position with requestAnimationFrame, mapping a defined scroll span to card width and headline offset; keep it smooth with a light lerp if a smooth-scroll helper is used. Implement the ticker as a duplicated track translating -50% on a 38-second linear loop, pausing under reduced motion. The FAQ search filters rows by text content and announces the result count politely. The cast overlay and menu are dialog-like: focus moves in on open, Escape closes, focus returns to the opener, and background scroll locks. The countdown computes to a fixed fictional first-performance date and updates once per second. All imagery is labelled placeholder boxes with aspect ratios matching the descriptions; the hero video area is a placeholder panel, not a real video file. Placeholder links use .example addresses.

## Verify

- Header, menu, language list, hero, statement, story, premiere gallery, cast with overlay, tickets, news, FAQ with working search, newsletter, sponsors, footer wordmark, and sticky booking bar all render in order.
- Headline characters rise with the specified stagger; the hero card wipes in, its inner image settles, and scrolling grows the card without layout jumps.
- The ticker loops seamlessly with no visible seam and stops under reduced motion.
- Reveal blocks, heading letters, stickers, and the footer wordmark animate once when scrolled into view, at the durations in the motion table.
- Menu, language dropdown, cast overlay, and FAQ rows open and close by mouse, touch, and keyboard, with Escape closing overlays.
- Ticket tiers, hospitality price, dates, and countdown agree with each other everywhere they appear.
- At phone width nothing overflows horizontally, the sticky bar does not cover the footer legal bar, and all tap targets remain comfortable.
- With JavaScript disabled or reduced motion preferred, all copy is visible and the page remains fully readable.
