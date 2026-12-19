---
title: Pawn and Margin
sourceUrl: http://moneyincheck.org/
siteType: Art, Culture & Media
author: agot
tags: novel, chess, book launch, editorial, hand-drawn
---

# Pawn and Margin

## Role

You are a senior front-end engineer and motion designer building a single-page book launch site. You reproduce layout, typography, colour, interaction states, and animation timing with measured values, while every name, sentence, price, place, and image is fictional placeholder content supplied in this specification.

## Goal

Build one self-contained page for a fictional novel about a young scholarship student who learns personal finance through chess. The page opens with a hand-drawn chess-board intro that replays on every load, settles into a large editorial hero, then moves through an introduction, a book-formats carousel, a story summary, a free first-chapter email form, an author section with a career timeline, a closing statement, and a footer. A language selector and a purchase dialog are the only overlays. There is no shop, cart, checkout, search, account area, or cookie banner on the page itself; buying leaves the page through fictional outbound links.

## Rules

- Use exactly one `h1` in the rendered page: the book title in the hero.
- Replay the intro on every load, reload, new tab, and language change. The header stays hidden until the intro finishes.
- Keep the settled hero effectively static. Do not add looping decoration after the intro.
- Use labelled placeholder boxes for every photograph, illustration, book cover, interior spread, chart, portrait, and video frame. Never hotlink a real image and never reproduce a real person's likeness.
- All copy is the fictional copy in this specification. Do not invent testimonials, reviews, awards, sales figures, or press quotes.
- Prices are written in words, for example "15.99 US dollars", never with a currency symbol or code.
- Contact and outbound links use reserved example addresses such as `hello@pawnandmargin.example` inside link text or an `href` value, never as the final token of a sentence.
- Preserve the deliberate inconsistencies listed in the book section: the page claims five languages while the purchase dialog lists seven, the header language menu labels one option with a country name instead of a language name, and the header price differs from the reader-edition price in the formats table because they are different products.
- The carousel previous control stays disabled after moving forward, and the carousel position persists across reload. Reproduce that behaviour rather than repairing it.
- Do not submit the email form to any real service. Simulate the submitting and sent states locally.
- Every animation value comes from the motion table in section 8A. Where a row says "not recorded", do not invent a duration; use an instant state change or the stated fallback.

## Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet:

- Deep green primary: `#00ae8c`
- Darker green for hover and pressed states: `#00846a`
- Darkest green for text accents: `#006b56`
- Secondary green accent: `#0a9a58`
- Pale green wash for panels: `#ecf6f5`
- Paper white: `#ffffff`
- Near-black ink: `#000000`
- Soft black body text: `#2b2b2b`
- Mid grey secondary text: `#4a4a4a`
- Light grey rules and borders: `#e9e9e9`, `#d1d2d2`, `#b9b9b9`, `#999999`

The page is predominantly white and pale green with black editorial type and one saturated green used for the book cover placeholder, primary buttons, links on hover, and small markers. Do not introduce a second accent hue.

Type stack:

- Display serif: "PP Editorial Old", falling back to "Playfair Display", then Georgia, serif. Use it for the hero title, section headings, and large pull lines.
- Handwritten script: "Liu Jian Mao Cao", cursive. Use it only for chess-move labels in the intro and small marginal notes, never for body copy.
- Sans: "Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif. Use it for navigation, buttons, tables, form labels, and footer links.
- A Devanagari serif fallback ("Noto Serif Devanagari", Kohinoor Devanagari, serif) is declared for the Hindi language option; keep that fallback in the stack.

Scale: hero title is fluid display type, measured at 74.1px on a 390px-wide viewport with no horizontal overflow. Section headings sit between 40px and 72px on desktop. Body copy is 17px to 19px with 1.55 line height. Navigation and button labels are 13px to 15px, uppercase where specified, with 0.04em letter spacing. Table and footer text is 14px to 16px.

Layout: a centred column with a maximum content width near 1280px and 24px side padding on mobile, 48px on desktop. Sections are separated by 96px to 160px of vertical space on desktop and 64px on mobile. Corners are mostly square; buttons and the email input use a small radius of 4px to 8px. Shadows are absent except a soft dark overlay behind dialogs.

## §2 Header

The header is fixed to the top of the viewport and hidden during the intro. Left: the fictional wordmark "Pawn and Margin" in the display serif, with "2027 Edition" as a small sans label beside or beneath it. Centre or right: three anchor links, "Intro", "The book", and "About the Author". Right: a language button showing "En" with the accessible label "Language: English", and a buy link reading "Buy it now!" with "3.99 US dollars" beside it. A thin line under the header carries the strapline "The Hidden Rules of Wealth" in small uppercase sans.

Anchor behaviour: "Intro" scrolls to the introduction text, "The book" scrolls about 3410px down a desktop page to the book section, and "About the Author" scrolls about 5218px down to the author section. Scrolling stays in the same tab and does not change the visible address. Footer equivalents of the book and buy links open the book anchor in a new tab, which replays the intro.

Link motion: header and footer links transition `text-decoration-color` over 250ms with `ease`; the buy link, developer credit, and hello link transition `color` over 250ms with `ease`. The language button transitions `background-color` and `color`, each 250ms `ease`, on hover and focus.

## §3 Hero and hand-drawn intro

On load, a loader covers the viewport. A hand-drawn style placeholder scene shows a child seated at a chess board; the knight piece is the visual anchor. Chess-move labels appear one after another in the handwritten script: e4, e5, Nf3, Nc6, Bc4, Bc5, c3, Nf6, d3, d6, 0-0. Each label fades in and settles with a slight overshoot, then earlier labels fade out as the sequence advances. Rendered capture recorded 58 label fade-in transitions and 16 label fade-out transitions, each 280ms `ease`, plus 12 label transform transitions of 350ms with `cubic-bezier(0.34, 1.4, 0.64, 1)`. The loader video placeholder fades over 300ms `ease`; the whole loader fades over 400ms `ease`; the hero knight video placeholder then fades in over 600ms `ease`, with the still image visibility staged by a 600ms delay. Sampled frames show the loader present from about 11.2s after navigation start in a slow capture environment, the hero layer opacity rising through 0.71 to 1.0, and the loader removed afterwards; treat absolute start times as environment-dependent and reproduce the relative order and durations, not the wall-clock offsets.

After the intro, the hero settles and stops moving. Composition: small line "A novel by Marta Vidal" above the title; the single `h1`, "PAWN AND MARGIN", in large uppercase display serif; below it two stacked lines, "Pawn and Margin." and "The Principles of Wealth."; a green book-cover placeholder labelled "Book cover placeholder — The Hidden Rules of Wealth / Pawn and Margin / Marta Vidal"; the hand-drawn chess illustration placeholder to one side; and a live line showing the visitor's current date, time, and a fictionalised location label in the form "March 4, 2027, 9:47 AM" over "Northbridge". The date and time update on every reload because they are the visit time, not a publication date. A pixel comparison of the settled hero found 0.79 percent of sampled pixels changing over about 3s, so the settled hero is static apart from at most a very small scroll indicator; do not add ambient loops.

## §4 Introduction text

Directly under the hero, with no separate heading, two paragraphs in large serif body type, maximum width near 760px:

"Most people enter adult life as if sitting at a chess board for the first time, without knowing the rules, without recognising which pieces truly matter, and believing hard work alone is enough to stay in the game."

"But wealth has its own logic, its traps, its punishments, and its rewards. Pawn and Margin is a story about a game learned the hard way, and an invitation to discover that freedom is not about having more, but about living with margin and dignity, and being able to choose the life you truly want."

The anchor target for the header "Intro" link is the top of this block.

## §5 The book

Heading: "The Book". Subheading: "5 Languages. 3 Formats. One Story."

A carousel shows book spreads as labelled placeholder boxes: first set is the green cover, the opening chapter spread labelled "Chapter 1", and a chart spread; second set is pages 132 to 133 labelled "Chapter 20. The Price of Fear" with a chart placeholder captioned "Benchmark interest rate, 2005 to 2015" and marginal notes "Bank fails. Rescue approved" and "First I bought an apartment in the old port district.", plus pages 261 to 262 labelled "Chapter 24. The Game Worth Playing" with the line "Earn. Keep. Multiply. Protect." Controls are labelled "Next spread" and "Previous spread". Next works once and moves to the second set; Previous remains disabled afterwards and clicking it changes nothing; the position persists across reload and language change. Clicking a spread opens a dialog titled "Enlarged book page" showing that spread larger; Escape closes it.

Formats table, two columns headed "Formats" and "Price in US dollars":

- Paperback — 15.99 US dollars
- Hardcover — 22.99 US dollars
- Reader Edition — 9.99 US dollars
- Audiobook — Soon

Footnote: "(*) Free with a subscription reading membership."

Primary button: "Buy the book". Hovering it produces no visible change; its `background-color` transition is still 250ms `ease`. Clicking opens the purchase dialog.

Purchase dialog: heading "SELECT YOUR LANGUAGE"; seven language tabs labelled ENGLISH, ESPAÑOL, DEUTSCH, FRANÇAIS, ITALIANO, PORTUGUÊS, and the Hindi label in Devanagari script. Three offers: "Physical Edition — 15.99 US dollars — Available from a bookseller. Worldwide shipping."; "Ebook (PDF + EPUB) — 3.99 US dollars — INSTANT DOWNLOAD."; "Audiobook + Ebook (PDF + EPUB) — 15 US dollars — COMING SOON." A help line reads "Get in touch with us here." and links to the fictional contact address. Selecting the Spanish tab translates the dialog title lines to the fictional Spanish edition title and subtitle while prices stay identical. A Close button and Escape both close the dialog. Language options in the dialog transition `background-color` over 200ms `ease`; ghost language items transition `color` over 350ms `ease`.

The header price of 3.99 US dollars is the ebook price, not the 9.99 US dollars reader edition in the table. Keep both numbers exactly as specified.

## §6 Story

Heading, as one `h2`: "Not a finance textbook. Not just a novel. A story that teaches you how wealth really works."

Three paragraphs, maximum width near 760px:

"Tomás Ferrer arrives at a famous university on a scholarship, with an oversized suitcase and the feeling of entering a world not designed for him. He comes from a family where cash was always tight, financial mistakes were expensive, and expectations weighed as much as the bills."

"After learning to see the world through the logic of the chess board, Tomás soon discovers that wealth, like chess, has invisible rules: the winner is not who looks richest or moves fastest, but who understands the position before stepping forward."

"Pawn and Margin is a story about wealth, ambition, family, and freedom; not a manual, but a game played across a lifetime — the story of a young man learning, move by move, to stop merely surviving and start building his own life."

## §7 Free first chapter

Heading, as an `h3`: "Read and listen to Chapter 1 for free". Supporting line: "Read Chapter 1 now — free. No sign-up. No commitment. Just the first moves of the game."

An email form with one field labelled "Your email" and a "Send" button. Footnote: "(*) By subscribing, you agree to receive occasional updates about the book." The form never posts to a real endpoint. Simulate three states locally: idle, submitting, and sent.

Measured form motion: the input transitions `background-color` and `border-color`, each 180ms `ease`, on focus. The send button transitions `background-color` 250ms `ease`, `font-size` 200ms `ease`, and `opacity` 200ms `ease`. Supporting copy fades with `opacity` 280ms `ease`. A status line fades with `opacity` 360ms `ease` after a 100ms delay. A spinner fades with `opacity` 200ms `ease`. In the sent state the send button transitions `background-color` 250ms `ease`, `opacity` 200ms `ease`, and `visibility` switching after a 200ms delay. The submitting state itself was never triggered during observation, so its sweep, copy-fill, and spinner keyframes are listed as not recorded in the motion table; if you implement them, keep them subtle and label the state clearly in text for assistive technology.

## §8 The author

Heading: "The Author". Eyebrow line: "VALDERA, SPAIN. 1974". Name in large display serif: "Marta Vidal".

Two paragraphs:

"Marta Vidal has spent years moving between boardrooms, stages, and airports around the world as an entrepreneur and technology chief executive. She has organised international conferences in cities across North America, Europe, and East Asia, and has worked with large technology companies."

"Along the way she gained something far more valuable than prestige or connections: a first-hand understanding of how people who truly understand the rules of wealth, success, and personal freedom think — and what separates lasting wealth from its mere appearance."

A polaroid-style portrait placeholder sits beside the text, labelled "Author portrait placeholder". Its image filter transitions over 700ms `ease`; rendered capture recorded six such 700ms filter transitions during scrolling. Below the biography: "MARTA VIDAL" and "Founder and Former Chief Executive of a design-awards platform", followed by a timeline list:

- Design Awards Platform Founder — 2007–2026
- Digital Thinkers Conference — 2007–2026
- Case Studies / Digital Design — 2014
- Brain Food Book — 2016
- Hot Right Now, Coauthor — 2018–2021
- Design Awards Conference — 2007–2026

## §9 Closing statement and footer

Closing section heading: "Chess, life, and finance share one truth:" followed by the line "everything changes when you understand the rules." Set both in large display serif, centred, with generous space above and below.

Footer: wordmark "Pawn and Margin."; navigation links "The Book", "About the Author", "Buy Now", and "Say Hello" (the hello link is a mail link to the fictional contact address and produces no visible navigation); copyright line "© 2027 Marta Vidal. All rights reserved."; credit line "Site developed by Northlight Studio" linking to a fictional studio address; and a "Follow the author" group with three text links labelled "Professional network", "Photo profile", and "Microblog", each pointing to a reserved example profile address. Footer links share the 250ms `ease` underline-colour and colour transitions from the header. There is no telephone number, postal address, privacy page, terms page, search, or cookie dialog.

Language selector behaviour: the header language button opens a dialog listing English, Spanish, France, Deutsch, and the Hindi label. The third item really is the country name "France", not a language name; keep it. Choosing Spanish loads a fully translated fictional Spanish edition with its own title lines and euro prices written in words, for example paperback "15.29 euros", hardcover "22.36 euros", reader edition "8.54 euros", audiobook "Próximamente", and the footnote translated. Choosing English returns to this edition. Other language options are present in the menu but their editions are out of scope; selecting them may show the English page with the menu label updated, and that limitation should be noted in code comments, not in visible copy.

## §8A Motion Table

Source labels: CDP rendered means recorded from the running page; CSS measured means read from the stylesheet; live means observed visually; not recorded means no trustworthy timing exists.

| # | Movement | Trigger | Element and property | From → to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|---|
| 1 | Chess-move label fade in | Intro sequence step | Loader move label, opacity | 0 → 1 | 280ms, no delay | ease | CDP rendered, 58 events |
| 2 | Chess-move label fade out | Next intro step | Loader move label, opacity | 1 → 0 | 280ms, no delay | ease | CDP rendered, 16 events |
| 3 | Chess-move label settle | Intro sequence step | Loader move label, transform | offset and rotated → resting position | 350ms, no delay | cubic-bezier(0.34, 1.4, 0.64, 1) | CDP rendered, 12 events |
| 4 | Loader scene fade | Intro start | Loader video placeholder, opacity | 0 → 1 | 300ms | ease | CDP rendered |
| 5 | Loader exit | Intro complete | Loader overlay, opacity | 1 → 0 | 400ms | ease | CSS measured |
| 6 | Hero knight fade in | Loader exit | Hero knight video placeholder, opacity | 0 → 1 | 600ms | ease | CDP rendered |
| 7 | Hero still-image staging | Intro complete | Hero knight still image, visibility | hidden → visible | 0ms switch after 600ms delay | ease | CSS measured |
| 8 | Author portrait filter | Scroll into view / hover | Polaroid image, filter | muted → full colour | 700ms | ease | CDP rendered, 6 events |
| 9 | Header and footer link underline | Hover / focus | Link, text-decoration-color | transparent → ink | 250ms | ease | CSS measured |
| 10 | Buy, credit, hello link colour | Hover / focus | Link, color | ink → green `#00ae8c` | 250ms | ease | CSS measured |
| 11 | Language button state | Hover / focus | Button, background-color and color | white/ink → pale green `#ecf6f5`/green | 250ms each | ease | CSS measured |
| 12 | Purchase dialog language option | Hover / selected | Option, background-color | white → pale green `#ecf6f5` | 200ms | ease | CSS measured |
| 13 | Ghost language item | Hover | Item, color | grey `#999999` → ink | 350ms | ease | CSS measured |
| 14 | Book buy button | Hover | Button, background-color | green `#00ae8c` → darker green `#00846a` | 250ms | ease | CSS measured; no visible change observed live |
| 15 | Email input focus | Focus | Input, background-color and border-color | white/grey → pale green/green | 180ms each | ease | CSS measured |
| 16 | Send button state | Hover / state change | Button, background-color, font-size, opacity | green → darker green; size and opacity shift | 250ms / 200ms / 200ms | ease | CSS measured |
| 17 | Form supporting copy fade | Form state change | Copy block, opacity | 1 → 0.4 | 280ms | ease | CSS measured |
| 18 | Form status line | Submission result | Status, opacity | 0 → 1 | 360ms after 100ms delay | ease | CSS measured |
| 19 | Form spinner fade | Submitting state | Spinner, opacity | 0 → 1 | 200ms | ease | CSS measured |
| 20 | Sent-state send button | Sent state | Button, background-color, opacity, visibility | green → pale; 1 → 0; visible → hidden | 250ms / 200ms / switch after 200ms delay | ease | CSS measured; sent state not observed live |
| 21 | Submitting progress sweep | Form submission | Progress bar fill | empty → full | not recorded | not recorded | Not recorded; never triggered live |
| 22 | Submitting copy fill and spinner rotation | Form submission | Copy clip and spinner | unfilled → filled; rotating | not recorded | not recorded | Not recorded; never triggered live |
| 23 | Carousel spread change | Next spread click | Spread track | first set → second set | not recorded | not recorded | Live movement, timing not recorded |
| 24 | Dialog open and close | Buy, language, spread click; Escape | Dialog overlay | hidden → visible and back | not recorded | not recorded | Live movement, timing not recorded |
| 25 | Anchor scrolling | Nav link click | Page scroll position | current → section offset | not recorded | not recorded | Live movement, timing not recorded |

Scroll behaviour: no scroll-linked parallax, no pinned sections, and no reveal-on-scroll system were measured. Sections simply occupy normal document flow after the intro. The only scroll-triggered motion recorded is the author portrait filter.

Likely implementation: plain CSS transitions driven by class changes from a small script; no animation library is required. A free alternative for the intro sequencing is the Web Animations API with `element.animate`, keeping the same durations and the overshoot curve `cubic-bezier(0.34, 1.4, 0.64, 1)` for label settling. Do not add a physics spring library; the overshoot is a fixed bezier.

Reduced motion: under `prefers-reduced-motion: reduce`, hide the hero knight video placeholder entirely, remove transitions on the author portrait, header and footer links, buy link, credit, and hello link, and disable the submitting progress and copy-fill animations with the progress shown complete and copy fully revealed. The intro should resolve immediately to the settled hero with the header visible.

## Responsive

Desktop reference viewport is 1920×959. At 390×844 the hero title measures 74.1px, the page has no horizontal overflow, and total page height is about 6572px. Header links collapse to the wordmark, language button, and buy link on narrow screens; keep all three anchor targets reachable from the footer. The carousel shows one spread at a time on mobile with the same Next and disabled Previous behaviour. The formats table stays two columns and never scrolls sideways. The author portrait stacks above the biography. Dialogs become full-width sheets with 16px margins, language tabs wrap to two rows, and tap targets are at least 44px tall. Body text stays at least 16px on mobile.

## What does not exist

No shop, cart, checkout, account, sign-in, search, blog, press page, reviews, testimonials, star ratings, newsletter archive, cookie banner, chat widget, telephone number, postal address, privacy page, terms page, audio player controls beyond the free-chapter promise, video controls, comments, or social feed. The previous-spread control never becomes enabled. The settled hero has no looping animation. The purchase dialog is not a checkout and collects no payment details.

## Build

Build a single static page with semantic landmarks: header, main with labelled sections, and footer. Use one `h1`, section `h2` headings in order, and the free-chapter `h3`. Implement the intro as a timed class sequence: show loader, step through the eleven move labels, fade the loader out over 400ms, fade the hero knight layer in over 600ms, then reveal the header. Persist carousel position in local storage so reload keeps the second set and Previous stays disabled. Implement dialogs with native dialog semantics, focus trapping, Escape to close, and focus return to the invoking control. The email form validates an address locally, shows the submitting state briefly, then the sent state, without any network request. The live date and time line reads the visitor clock at load. All media are labelled placeholder boxes with fixed aspect ratios so layout never shifts: cover 2:3, spreads 3:2, portrait 4:5, hero illustration 4:3.

## Verify

- Load the page: intro plays, move labels appear in order, header appears only after the intro, settled hero is static.
- Reload and open a new tab: intro replays both times; live date and time refresh.
- Confirm exactly one `h1` and that it reads "PAWN AND MARGIN".
- Click each header anchor: same-tab scroll to intro, book, and author sections.
- Open the language menu: five options including the country-name label; Spanish edition loads with euro prices in words; English returns.
- Open the purchase dialog: seven language tabs, three offers with prices in words, Close and Escape both work.
- Carousel: Next moves once to pages 132–133 and 261–262, Previous stays disabled, position survives reload, spread click opens the enlarged dialog.
- Submit the email form with a valid and an invalid address: local states only, no network request, status announced politely.
- Hover every link and button: colour and underline transitions match the 180ms to 350ms values in the motion table.
- Emulate 390×844: hero title near 74px, no horizontal overflow, dialogs fit, tap targets at least 44px.
- Emulate reduced motion: knight video placeholder hidden, listed transitions removed, intro resolves immediately.
- Search the built files for currency symbols, real brand names, real personal names, and real image addresses: zero hits.
