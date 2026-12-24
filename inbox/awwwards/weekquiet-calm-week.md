---
title: Weekquiet — a calm week, on one screen
sourceUrl: https://sevengrid.app/
siteType: Landing Page
author: tole
tags: habit tracker, mobile app, dark theme, interactive demo, pricing
---

# Weekquiet — a calm week, on one screen

## Role

You are a front-end developer rebuilding a single, very long marketing page for a fictional mobile habit-tracking app called Weekquiet. The page is not a generic SaaS template: its whole argument is emotional. Most habit apps punish a missed day; this one refuses to. Every section, demo, comparison, price row, and question on the page exists to make one promise feel true — a missed day is just a gap, not a reset — and then to let the visitor touch the product before installing anything.

Build it as one self-contained page (markup, styles, and script together) that a reviewer can open directly. The fictional brand, people, quotes, study citations, store names, and contact details in this specification are invented for the replica; use them as written and do not substitute real companies, real publications, or real people.

## Goal

Recreate the feeling and structure of a calm, dark, phone-first product page whose centrepiece is a working miniature of the app itself:

- A hero with a large two-line headline beside a live, tappable phone mock-up showing one week of habits as rows of day cells.
- A theme picker that recolours the entire page — phone included — when a visitor chooses one of twenty palettes.
- A sequence of argument sections: how the week view works, why chain counters backfire, a weekly reflection ritual, real-screen gallery, home-screen widgets, privacy, one-payment pricing, testimonials, a long extras list, a paper version, and a twenty-question FAQ.
- Motion that is quiet and mechanical: cells fill, rows fade up on scroll, year views wipe in with a clip, and nothing bounces, spins, or shouts.

Success means a visitor can tap cells in the hero phone, switch between Week and Today views, change the page theme, open FAQ items, and read the whole argument top to bottom without ever meeting a pop-up, a countdown, a fake discount, or a guilt mechanic.

## Rules

- Fictional content only. The brand is Weekquiet; the maker is an invented solo developer, Mara Lindqvist, writing from a small town in the hills. Store buttons are labelled generically ("Get it on the phone stores") and link to `https://weekquiet.example/get`. Contact is `hello@weekquiet.example`. Never name a real store, real social network, real analytics vendor, or real publication; the two research citations are fictionalised below and must stay that way.
- No cookie banner, consent bar, newsletter modal, exit-intent overlay, chat widget, or app-install prompt anywhere on the page. Privacy is argued in copy, not performed with a banner.
- No streak flames, no red failure states, no "you broke it" language. A missed day renders as an empty cell; a deliberately skipped day renders as a quiet diagonal stroke; going over an "at most" limit dims the cell to soft grey. Red is never used as punishment.
- Media are labelled placeholder boxes, not hotlinked images: e.g. `[Placeholder: phone screenshot — week view]`, `[Placeholder: QR code to the app]`, `[Placeholder: 28-second app film poster]`. Draw the phone mock-ups, week rows, widget cards, and year tiles with markup and CSS so the demos actually work; only photographic or screenshot content becomes a placeholder.
- Every interactive demo must be operable by keyboard and announce state changes politely (cells are real buttons with descriptive labels such as "Reading, Tuesday, done").
- Respect `prefers-reduced-motion`: entrance animations and the breathing today-cell border switch off, content simply appears.
- Keep the page honest about scope: it sells a phone app, says plainly there is no web or desktop version, and never invents a price figure — the paid tier is described as a single one-time payment whose amount is shown in the stores.

# Replica Specification

## §1 Palette and type

Measured palette for the default dark theme (the values, use exactly these for the default look):

- Page background, near-black blue-green: `#0A0F12`
- Raised surface (cards, phone body, table rows): `#11181D`
- Elevated surface (hover states, segmented control track, input-like wells): `#1A2228`
- Primary text, soft off-white: `#F5F7F8`
- Muted text (captions, secondary copy, table notes): `#8B9499`
- Deep accent (filled cells in the default habit colour, links on light themes, focus rings): `#0A6E68`
- Bright accent (today marker, active states, small highlights): `#1DC7B7`

Habit rows each carry their own saturated colour — coral, amber, lime, mint, teal, sky, indigo, violet, pink, rose, slate, tan — described in words here and chosen by the builder as a harmonious set of roughly eighteen hues; a habit keeps its colour in every theme. Borders are hairlines derived from the surface colours, never pure white. The twenty selectable themes span dark, light, warm-paper, and true-black variants; each theme is a stepped set of background / surface / elevated / text / muted / accent values rather than a flat block, and switching theme recolours page, phone, widgets, and wallpaper previews together.

Type character, three voices:

- Display/headline voice: a warm humanist sans with slightly softened terminals, tight letter-spacing at large sizes, sentence case, full stops kept as part of the headline rhythm ("A missed day is just a gap. Not a reset.").
- Interface/body voice: a neutral grotesque sans, 16–19px body text, generous line-height around 1.55, muted colour for supporting paragraphs.
- Mono voice: a tabular monospace for week numbers, dates, counts like `4/5`, table figures, eyebrow labels, and footer meta. Numbers in cells and counts never proportional.

Headline scale is fluid: hero headline clamps roughly between 34px and 60px; section headlines between 28px and 44px; lead paragraphs between 16px and 19px. Corners are modest: 8–14px on cards and phone, fully round (999px) on pills, segmented controls, and theme chips; day cells are small rounded squares. Shadows are soft and dark, used mainly to lift the phone and screenshot cards off the background.

## §2 Header and hero

A slim top area carries the Weekquiet wordmark with a small row of dots as its mark, and a language toggle reading `EN / DE` at the right (decorative in the replica; both options may link to `https://weekquiet.example/`). There is no conventional nav menu; the page is one long scroll and the footer holds the link directory.

Hero layout: two columns on wide screens (copy left, phone right), stacked on narrow screens with the phone below the copy. Copy column:

- Eyebrow in mono: "A calm habit tracker"
- Headline, two lines: "Your whole week," then "on one screen."
- Lead: "Mark what you did and move on. No chains to break. No guilt."
- A quiet reassurance line in muted text: "No account · Privacy first · Free with three habits, no subscription"
- Two store-badge placeholder boxes side by side, plus a small QR placeholder with the caption "Or scan with your phone".
- A ratings line with five filled stars: "5.0 stars from 113 ratings" (fictional figure, keep as written).
- A subtle text button, "Skip the demo", that smooth-scrolls past the phone to the first argument section.

Phone column: a realistic phone frame (rounded corners, thin bezel, status bar reading `09:41`) containing the working demo. Inside: a segmented control with `Week` and `Today`; a caption line "This week · May 18 – 24" and "Week 21" in mono; weekday initials Mon–Sun across the top; five habit rows — Reading `4/5`, Meditate `3/5`, Coffee `4/5`, Walk `4/7`, Drink water `3/7` — each row a label, a count, and a row of day cells in that habit's colour. Filled cells are solid colour, empty cells are outlined wells, a skipped cell shows a diagonal stroke, and today's column is marked with a breathing border (see Motion Table). Under the rows, a reflection prompt card: "How was your week?" with the hint "Go ahead, tap a cell. That's the whole interaction."

Tapping any cell toggles it filled/empty and updates that row's count immediately. Switching to `Today` replaces the week rows with a short checklist of only today's still-open habits; checking one tucks it away with a fade. The segmented control remembers the visitor's choice for the session. A caption under the phone explains: "Week and Today are both live here. Nothing you tap leaves this page."

## §3 Theme strip

Directly under the hero, a full-width strip: "Twenty themes. Pick one and the whole page follows, the phone above included." Below it, twenty theme chips in a wrapping row, each a small rounded swatch card showing the theme's background, surface, and accent with its name and tier: Aurora (Free), Daylight (Free), then Cream, Daybreak, Sage, Glacier, Blossom, Paper, Pine, Atlas, Ember, Forge, Plum, Mocha, Midnight, Eclipse, Onyx, Obsidian, Nocturne, and Cinder (all Pro). Aurora is the default dark theme from §1; Daylight is its light counterpart. Clicking any chip — Free or Pro — applies that palette to the entire page instantly (the page is the demo; nothing is locked here), marks the chip active, and updates a small line offering "Copy a link to share this palette", which copies a fictional URL such as `https://weekquiet.example/?theme=aurora`. Colour changes cross-fade rather than snap (see Motion Table).

## §4 One screen for the day — how it works

Section headline: "One screen for the day." Lead: "For everyone who has installed a habit tracker, then deleted it a week later." Then: "No tabs, no dashboards, no daily summaries. Glance at the week on Monday morning, then get on with your day."

Three explanatory blocks, each with a small live sample row the visitor can tap:

1. "How it works" — "One screen, two views. The week view, or a Today list with just what is still open. Done habits tuck themselves away. The app remembers which one you pick."
2. "Pick a colour for a habit. It stays that colour in every theme." — sample: Walk `5/7`, "Once a day. Tap and the cell fills. Miss one and the cell simply stays empty."
3. Two goal shapes side by side: Drink water `3/7`, "A daily target. Three glasses a day: each tap fills the cell a step further. A good day can run past the target if you let it: a quiet 4, never a demand." And Less social media `5/7`, "At most. Cutting back is a goal too: at most one a day. Days inside the limit fill; one day over turns a soft grey."

Closing microcopy: "Name and colour are enough. Goals, amounts and reminders come when you need them." / "A tap a day is the whole job. Missed yesterday? Fill it in over coffee; the week stays open to edits." / "One row per habit, a column per day. One look and you know where the week stands; the app leaves the rest of your day alone." A note under the samples: "The three sample weeks are live — tap a day or two."

## §5 A missed day is just a gap

Headline: "A missed day is just a gap. Not a reset." Intro: "Chain counters turn habit tracking into a game you can lose. A perfect run, until one day gets in the way, and suddenly stopping feels smarter than carrying on." Invitation: "Try it: tap a day and see what each side makes of the gap."

Two comparison panels with identical tappable weeks. Left, "With a chain counter": a counter reading e.g. "12-day chain"; tapping a missed day collapses it to "0" with a greyed, emptied week. Right, "With Weekquiet": the same tap leaves one empty cell, everything around it untouched, captioned "Wednesday just stays empty. No reset, no red, no counter falling to zero. Habits form over weeks, not in a perfect chain, and one day does not erase the others." A legend under the panels: "Empty: missed · Stroke: deliberately skipped".

Two supporting blocks: rest days — "Sick, travelling, just resting? Mark the day as skipped: a quiet stroke shows it was a rest day, not a missed one, and the reminder pauses. A standing rest day works too: no gym on Fridays, set it once, and every Friday rests on its own." And direction — subhead "The other direction": "Some habits are about less, not more. Flip the goal direction to At most: 1 coffee a day, takeout on 2 days a week at most. At or under the limit counts as a win. A day over just dims a little, never red, never a punishment."

Evidence card, styled as a quiet citation block: "People who see their broken chain carry on measurably less often afterwards. It hits hardest when they blame themselves for the lapse." — attributed to the fictional "J. Alvarez and R. Osei, *On or Off Track*, Journal of Consumer Behaviour, 2023" with a placeholder link box. Under it, a testimonial: "I've tried a lot of habit trackers, but Weekquiet is the first one that actually feels calm instead of stressful." Then the section's punchline, large: "The problem is the mechanic, never you."

A playful side-door card: "The Chain Graveyard — Bury your broken chain. It gets a proper eulogy." linking to `https://weekquiet.example/graveyard`, followed by a year-view preview: three habits (Reading, Walk, Drink water), "a year each, one column per week. Every gap is still on the page, and so is every day around it." The year tiles wipe in with a staggered clip when scrolled into view.

## §6 Reflection

Headline: "Tracking is easy. Reflection is the hard part." Copy: "Habit trackers count what you did. Weekquiet asks what it meant." / "When the week ends, one unhurried screen waits before the next one starts. The questions never change." / "Less 'I tracked my habits,' more 'here's what my week was actually like.'" / "A weekly ritual, written by you, for you. No grade at the end, just an honest look back, nothing to catch up on, and never a blank page."

Show a placeholder phone screen of the reflection view beside three sample prompt cards (fictional wording): "What gave this week its shape?", "What do you want more of next week?", "What can stay exactly as it is?" A second fictional evidence card: "Trainees who closed each day with fifteen minutes of written reflection scored 23 percent better on the final test than the group that spent the time on more practice." — "D. Romano, F. Costa and L. Meyer, *Learning by Thinking*, Working Paper, 2014." A text link, "The longer story — Why I built a habit tracker without chains, sources included", points to `https://weekquiet.example/story`.

## §7 Screens gallery

Headline: "A look inside." Lead: "Real screens, not renderings. Any of them opens full size. The reflection screen itself is up top." A horizontal row (wrapping grid on narrow screens) of screenshot placeholder cards, each labelled: Week view, Today list, Reflection, Year view, Habit editor, Themes. Clicking a card opens a lightbox-style overlay with the larger placeholder and a close control; the overlay fades/scales in quickly (see Motion Table) and closes on backdrop click or Escape. Below the row, a film card: "The app in 28 seconds — A short film with sound. It only loads once you start it." with a play-button placeholder; activating it swaps in a labelled placeholder player area (no real video, no autoplay, no sound without the click).

## §8 Widgets

Headline: "Check off without opening the app." Copy: "Five widgets put Weekquiet on your home screen: the week view, a single habit row, the Today checklist, a clock that carries the habits you pick, and a history heatmap. Three of them sit here, rebuilt like the phone above. Go ahead and tap: the week view and the clock check off today's cell. Theme, background, clock design and wallpaper are all set right here in the little control rail."

Build three live widget cards on a wallpaper-like backdrop: (1) week-view widget with tappable today cells; (2) clock widget showing real current time, date, week number, and two chosen habits with tappable cells; (3) history heatmap widget, a calm tile field. A small control rail beside them offers: background choice (Standard / Plain / Mono / Minimal / Hands / Classic / Stack), a transparency slider captioned "Straight from the app: 0% is the solid card, 100% removes it entirely. Applies to all widgets.", and clock-face choices captioned "One clock widget, six clocks. The choice also changes its shape: a band or a square, both in the widget's top left." Below, wallpaper downloads as placeholder links: "Wallpaper with the logo" / "Wallpaper without the logo" / "See all 20 wallpapers", captioned "The wallpaper from the mock-ups, in all twenty themes, with or without the dot-row mark at the bottom."

## §9 Privacy

Headline: "Your week is yours, and it stays yours." Three short declarations, large: "Open it and it runs, instantly and offline." / "No account. No server. No sync." / "There is simply nothing to sync, nowhere of mine for it to go." Supporting points: an independent-scan card — "An independent scan finds exactly one tracker: an anonymous crash reporter. And you can switch it off." with a placeholder report link; "Built under strict European privacy rules, with the app's privacy policy and imprint published."; export reassurance — "Full CSV export from day one, Free or Pro, plus a single-file JSON export. Your data is not a paid feature." Links: "privacy policy" and "imprint", both to `https://weekquiet.example/privacy` style fictional addresses. A gentle bridge line closes the section: "Like the sound of this? Get it on the phone stores."

## §10 Pricing and themes

Headline: "Pay once. It's yours." Lead: "No subscription. No ads. No profiling." Two tier cards:

- Free: "No account, no signup, and no trial period that runs out. Enough to build the habit." Includes 3 habits, 4 weeks of history, 2 themes.
- Pro: "One payment. After that no account, no expiry and nobody who locks you out. Pro is not going anywhere: upgrade once you know the app stays with you." Includes unlimited habits, all history, all 20 themes. Note: "Updates promised for at least 24 months from purchase, planned for considerably longer." The price amount itself is not printed on the page; the card says the amount is shown in the stores.

A comparison table, "What Free and Pro include", rows: Habits (3 / unlimited); Week history (4 weeks / all of it); Themes (2 / all 20); The full week view (included / included); Full CSV export (included / included); Home-screen widgets — week view, habit row, Today, clock and heatmap (all five / all five); The shape of your week (a peek / in colour); Your weekly stats (— / included); Per-habit reminders (— / included). Caption under the table: "Three rows are deliberately identical: the full week view, the full CSV export and all five widgets belong to Free. Your data is not a Pro feature. And whatever joins Pro later, features as well as themes, is included with no repurchase."

Subhead: "Twenty hand-tuned themes." Copy: "Eighteen of them are what Pro unlocks, and you can try every one right here. Light, dark and true black, each palette layered in stepped surfaces instead of flat blocks." Reuse the §3 theme chips here (same behaviour), with the "Copy a link to share this palette" affordance. Closing line, large: "Subscriptions never stop. One payment does."

## §11 Closing call to action and maker note

Headline: "A calmer way to keep at it." Subline: "Maybe this is the one you don't delete." Two short testimonials: "This gives you a single clean and straight-up view of your week. It is simple and to the point." and "Simple interface, very well thought, and yet feature rich." Ratings line repeated ("5.0 stars from 113 ratings") with store-badge placeholders and a QR placeholder captioned "Scan with your phone".

Maker note, signed by the fictional developer: "Glad you found your way down here. Weekquiet is the work of one indie developer, Mara Lindqvist, in a small town in the hills. It started with a simple annoyance: every habit tracker I tried added stress instead of taking any away. My own habits live in Weekquiet, day after day, and the app is never finished. Everything new lands in the community forum first: release notes, the stories behind them, and whatever else is taking shape. Come say hi — `hello@weekquiet.example`."

## §12 Everything else, included

Headline: "Everything else, included." Lead: "Nothing here asks for attention: these are the small touches that wait until you reach for them. And every single one is free." A grid of fourteen extra cards, initially showing a subset with a "Show all 14 extras" expander:

1. Five home-screen widgets — the week view, a single-habit row, a Today checklist, a clock that carries the habits you pick, and a history heatmap.
2. A year, at a glance — a whole year of consistency as a calm tile view, with no chain pressure.
3. Share a week — turn a week into a quiet image and share it wherever you like.
4. A daily local backup — pick a folder once; a CSV lands there every day. No cloud.
5. An icon and a colour — each habit gets one of over 100 icons and one of 18 colours, easy to tell apart.
6. Goals your size — once a day, three times, or 8 glasses of water; a habit can count past its goal.
7. A standing rest day — every Friday off? Set it once and that weekday rests on its own.
8. Identity and if-then — anchor a habit to an identity or an if-then sentence. Both optional.
9. Notes, amounts and duration — long-press a day: a short note, an amount or a duration, purely descriptive.
10. Mood and active days — an observation, never a grade: one line about how mood and active days move together.
11. An archive, not a delete — retired habits stay readable, history and all, and come back whenever needed.
12. Monday, Sunday or Saturday — your week starts where you expect it to; everything follows along.
13. Close at hand — a quick-settings tile and an app-icon shortcut start a new habit right away.
14. Quiet hours — set a quiet window and no reminder makes a sound inside it.

Each card carries a tiny illustrative motif built from cells/dots (no icon font, no emoji). Then a paper sub-block, subhead "Rather do it on paper?": "The weekly view comes as a printable template too: one blank week on A4, US Letter, A5 or Half Letter, with a column per day and a row for every habit. Choose where the week starts, how many rows you need and whether the weekly review comes along. Then print straight from the browser." Buttons: "Set up the weekly sheet", "Weekly sheet as a PDF", "Weekly sheet as a PNG" (fictional links under `https://weekquiet.example/paper`). Two side notes: a printable year sheet ("Want the whole year on one sheet? One habit, one row per week.") and two playful extras — a small daily picture puzzle, one column per day, "no chain here either", and a free downloadable font that types a week anywhere, "one box per character".

## §13 FAQ

Headline: "Common questions." Twenty numbered accordion items grouped under four subheads. Each item is a native disclosure element: number in mono, question, chevron; opening reveals the answer with a short fade/slide. Only the questions and the gist of answers are specified; keep answers in the same calm voice, two to four sentences each.

Getting started: 01 How do I get it? (phone stores, free to start) · 02 How much does it cost? (free tier; Pro is one payment, amount in stores) · 03 Is there a version for both phone platforms? (yes, same calm core; widgets arrive on one platform first) · 04 What about web or desktop? (no — "A habit tracker you check at your desk gets ignored. Weekquiet is mobile-first on purpose.") · 05 Is there a paper version? (yes, printable sheet, no signup).

How it's meant: 06 Why no chains? (the chain is the part that makes people quit) · 07 What happens when I miss a day? (nothing; empty cell, fill it in later, or mark skipped) · 08 Will the app remind me? (only if you set it; none set out of the box; weekly nudge switches itself off after three unopened weeks) · 09 Can it track bad habits too? (yes, "at most" direction, over-limit dims, never red) · 10 What if once a day isn't enough? (daily targets fill step by step; counting past the goal is opt-in) · 11 Does it work with screen readers? (every cell names habit, day and state; large text wraps instead of clipping).

Data and trust: 12 Do I need an account? (no account, no email collection, no cloud sync; only purchase validation and optional anonymous crash reports touch the network) · 13 Can I export my data? (full CSV and JSON, Free or Pro, open schema) · 14 Can I bring my old data along? (imports its own CSV and backup files, history and reflections included).

Choosing an app: 15 Who is behind Weekquiet? (one indie developer, Mara Lindqvist) · 16 Which habit tracker works without chains? · 17 Is there a habit tracker without a subscription? · 18 Which habit tracker works offline and without an account? · 19 Is there a habit tracker with weekly goals instead of daily ones? · 20 Do chains actually help with habits? (answers 16–20 restate the page's argument plainly, without naming competitors).

## §14 Footer

Footer top: wordmark with dot-row mark and the line "Your week, quietly." Link columns (all fictional, under `https://weekquiet.example/`): Daily puzzle · Weekly sheet PDF · Month sheet · Year sheet · Font · Chain graveyard · Community forum · Press · For researchers · Contact · Privacy · Imprint · Withdrawal · Terms · Data deletion · Accessibility. Bottom meta line in mono: "© 2026 Weekquiet · version 1.7.0 · Made in the hills" and a language link "Diese Seite auf Deutsch". A row of small dots in habit colours sits above the meta line; the dots gently respond to hover (colour/opacity shift) but are decorative.

## §8A Motion Table

Evidence priority used: rendered animation events observed in a real browser capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be invented. Two easing curves govern almost everything: standard `cubic-bezier(0.32, 0.72, 0, 1)` and emphasized `cubic-bezier(0.2, 0, 0, 1)`; a spring curve `cubic-bezier(0.34, 1.56, 0.64, 1)` exists in the stylesheet for small pop moments.

| Trigger | Element | Effect | Duration / easing |
|---|---|---|---|
| Page load | Hero phone stage | Fades in while rising 14px | 640ms, emphasized, backwards fill |
| Page load | Hero day cells | Each cell scales from 0.78 and fades in, staggered by column then row | Base 520ms plus 62ms per column and 36ms per row (scaled), emphasized, backwards fill |
| Scroll into view | Section blocks, cards, table rows | Fade in with a small upward settle | Opacity 300ms standard, transform 340ms emphasized, small per-item delay |
| Scroll into view | Year-view tile fields | Clip-path wipe revealing columns left to right, three fields staggered | 1100ms standard with 100ms / 240ms / 380ms delays; a fourth field 900ms with 120ms delay |
| Scroll into view | Pricing tier amount | Fades and rises 8px | 600ms, 80ms delay |
| Always (subtle) | Today's column cells | Border colour breathes between accent and border tone, twice, then rests | 2400ms ease-in-out, 2 iterations |
| Tap | Day cell fill/unfill | Colour floods in with a slight scale settle | Transform 240ms emphasized, background 140ms standard |
| Tap | Week/Today segmented control | Active pill slides; list cross-fades | 220–260ms standard |
| Tap | Theme chip | Whole page palette cross-fades (background, surface, text, borders) | 320ms standard per property |
| Hover (fine pointers) | Links, chips, cards, footer dots | Border/background/colour shift; cards lift slightly with shadow | 160–240ms standard; shadow 320ms |
| Click | FAQ disclosure | Answer fades in sliding down 6px; container height animates | 300ms standard |
| Click | Screenshot lightbox | Overlay fades, image scales from 0.97 | 220ms standard |
| Click | "Show all 14 extras" | Extra cards reveal with fade/rise | 300ms / 340ms (same reveal pair) |
| State change | Today checklist item checked | Item fades and tucks away | 460ms standard |
| Press | Buttons and cells | Quick compress on active press | 80ms standard |
| Reduced motion | All of the above | Entrance/breathing animations removed; state changes instant | not recorded (instant by design) |
| Film card play | Placeholder player swap | not recorded | not recorded |

No infinite loops except the two-iteration today breathing; no parallax, no scroll-jacking, no marquee, no cursor follower. Hover effects exist only under `(hover: hover) and (pointer: fine)`.

## Responsive

The page is phone-first in spirit and verified at two widths: a wide desktop viewport (1440×900, page roughly sixteen thousand pixels tall) and a narrow phone viewport (390×844, page roughly twenty-two thousand pixels tall). Breakpoints observed in the stylesheet cluster around 1000px (two-column hero and gallery become single column), 800/760/680px (widget rail and comparison panels stack), and 560/480/420/380px (type steps down, theme chips and extras grid compress, phone mock-up scales to fit with margins). The hero phone never exceeds the viewport width; habit rows keep all day columns visible at 390px by shrinking cells, not by horizontal scrolling. The comparison table remains a table on narrow screens with smaller type rather than becoming cards. Screenshot row wraps into a grid. Touch targets for cells and chips stay at least roughly 40px. Intermediate widths between the two verified viewports follow the same breakpoint rules but were not separately captured; treat exact mid-width spacing as builder's judgement within the system above.

## What does not exist

- No cookie/consent banner, newsletter modal, exit pop-up, chat bubble, or install prompt.
- No top navigation menu, mega-menu, search box, or account/login area.
- No pricing amount printed on the page, no discount, no countdown, no "limited offer".
- No competitor names, no comparison against named rival apps, no real store badges or real review platform names.
- No blog index, changelog page, or press kit on this page — only footer links to fictional destinations.
- No web-app or desktop version being sold; the page explicitly refuses one.
- No red failure colour, flame icon, leaderboard, social feed, or share-to-unlock mechanic.
- No autoplaying video or sound; the film card waits for a click.
- No infinite animation loops, parallax, marquee, or custom cursor.

## Build

Build one self-contained page implementing §§2–14 in order, with the §1 palette as CSS custom properties so the twenty themes are variable swaps (each theme defines background, surface, elevated, text, muted, faint, accent-deep, accent-bright, and border tones). The hero phone, sample rows, comparison panels, widgets, and year tiles are real markup with button cells and small script state (counts, Week/Today toggle, theme application with a share-link copy action, FAQ disclosures, extras expander, screenshot lightbox, widget transparency/clock controls, clock showing real time). Placeholder boxes stand in for screenshots, badges, QR codes, and the film. Keep copy exactly in the calm register specified; fictional names, figures, and citations stay as written. All links point to `https://weekquiet.example/...` paths and the only email is `hello@weekquiet.example`.

## Verify

- Open the page at desktop and phone widths: hero headline, phone demo, and theme strip are visible without overlap; the full scroll reaches FAQ and footer.
- Tap hero cells: fill/unfill toggles, counts update, today column is marked, Week/Today switch works and is remembered for the session.
- Apply several themes including a light one and a true-black one: page, phone, widgets, and chips recolour together with a cross-fade; copy-link action reports success.
- In the comparison panels, miss a day on both sides: chain counter collapses to zero, Weekquiet side shows one empty cell and no red anywhere.
- Open FAQ items by mouse and keyboard; answers reveal smoothly; focus is visible throughout.
- Enable reduced motion: no entrance rise, no breathing border, content fully present.
- Search the finished page for forbidden artefacts: no consent banner, no real brand/store/publication names, no printed price amount, no non-`.example` external links, no autoplay media.
