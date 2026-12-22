---
title: GatherLoop Party Games
sourceUrl: https://ziago.co/
siteType: Landing Page
author: tole
tags: party games, landing page, game catalogue, playful, group play
---

# GatherLoop Party Games

## Role

You are a front-end developer building a single-page marketing and catalogue site for a fictional browser-based party-games service. Build it as one self-contained page with semantic HTML, modern CSS, and a small amount of vanilla JavaScript for filtering, the join-code field, and the email forms. No framework is required; if you use one, the rendered result must match this specification exactly.

## Goal

Recreate the structure, layout rhythm, colour blocking, typography character, and interaction behaviour of a cheerful one-page site that sells free online party games for friends, families, classrooms, and work teams. A visitor should be able to understand the offer in the hero, browse and filter a catalogue of eighteen games, join a game with a short code, learn how playing together works in three settings, and leave an email address for new-game announcements. All names, copy, numbers, and imagery in this specification are fictional placeholders: use them as written, and render every photograph or illustration as a labelled placeholder box rather than fetching real assets.

## Rules

- One page only. Navigation links may point to in-page anchors or to placeholder routes on a `.example` domain; do not invent extra pages.
- Every email address and external link uses a `.example` domain, for example `hello@gatherloop.example`. Never use a real domain.
- Media is always a labelled placeholder box with a short caption describing the intended scene, a soft tinted background, and rounded corners. No stock photos, no hotlinked images, no generated faces.
- Do not add a cookie banner, consent bar, chat widget, pop-up, countdown, pricing table, testimonial carousel, or app-store badges. None of those exist on this page.
- Keep the tone warm, plain, and playful. Short sentences. No hype superlatives, no exclamation marks except inside game titles and the two call-to-action labels that carry one.
- Buttons must have visible focus rings. Interactive targets are at least 44px tall. Respect `prefers-reduced-motion` by disabling non-essential animation.
- The page must work with JavaScript disabled for reading; filtering and form feedback are progressive enhancements.

## Replica Specification

### Overall layout

A centred content column with a maximum width of about 72rem (1152px), side padding of 24px on mobile growing to 32px at 640px and 40px at 1024px. The page background is white; sections alternate white, a pale warm tint, and one dark charcoal band near the bottom. Vertical section padding is generous: roughly 64px on mobile and 80px on desktop. Corners are generously rounded throughout: cards and panels use a 24px radius, buttons and inputs 12px, pills and chips fully rounded. Shadows are soft and diffuse, never hard-edged. The whole page uses one geometric humanist sans-serif family with heavy weights for headings.

## §1 Palette and type

Measured colours, and the only hex values to use:

- Marigold yellow `#FFC300` — primary brand colour: logo mark, audience toggle active state, small badges, focus accents.
- Charcoal ink `#2B2B2B` — body text on light backgrounds, the dark section background family, text on yellow.
- Bright blue `#006BE0` — secondary colour: primary call-to-action buttons, links on hover, filter accents.
- Plum purple `#79368E` — accent colour used sparingly in illustration placeholders and category tints.
- Mint green `#0ED67F` — success colour: player-count pill borders and small positive markers.
- White `#FFFFFF` — page and card background, text on blue and on the dark band.
- Warm paper `#F8F7F3` — pale tinted section and panel background.

Neutrals beyond these are described in words only: use a scale of cool greys for borders (light grey), secondary text (mid grey), and headings (near-black). Do not introduce additional saturated hues; game-card artwork placeholders may tint the five brand colours above at low opacity.

Type: a geometric humanist sans-serif, similar in character to a rounded grotesque with a tall x-height, used for everything. Headings are bold to extra-bold (700–800), tight letter-spacing around -0.04em on the hero, -0.02em elsewhere, line-height about 1.03 for the hero and 1.15 for section headings. The hero headline is fluid, roughly clamp(3rem, 6vw, 5rem) on small screens settling near clamp(3.25rem, 4.6vw, 4.5rem) on desktop. Section headings sit near 1.875–2.25rem. Card titles are about 1.5rem bold. Body text is 1rem with 1.6 line-height; small print and pill labels are 0.75–0.875rem, semibold. Eyebrow labels are uppercase, 0.75rem, bold, letter-spacing about 0.08em. Buttons are 0.875–1rem, bold.

## §2 Header

A slim header inside the content column, 20px vertical padding, logo left and navigation right, no background fill and no bottom border; it scrolls away with the page (not sticky). The logo is a small rounded-square marigold mark containing a simple white speech-bubble glyph, followed by the wordmark "GatherLoop" in extra-bold charcoal, about 1.25rem. Navigation, right-aligned, small semibold grey links that darken and underline on hover: "Team building", "Schools", "Pricing", then a language selector button reading "EN" with a small chevron. On narrow screens the middle links collapse away first, leaving the logo, one link, and the language button; there is no hamburger menu on this page.

## §3 Hero

Two-column grid on desktop (text slightly narrower than media, roughly 1fr to 1.1fr, 64px gap, vertically centred), stacking to one column on mobile with media after the text. Top padding about 48px mobile, 64px at 640px, 80px at 1024px; bottom padding 64–80px.

Left column, top to bottom:

1. A small uppercase eyebrow pill or label reading "PICK A GAME" in bold charcoal on marigold, fully rounded, compact padding.
2. The headline, three short stacked phrases with tight leading: "Create moments," / "break the ice," / "re-connect." Near-black, balanced wrapping, maximum width about 42rem.
3. A one-line proof strip: "Hosted 412,908 people in 87,340 events!" in semibold charcoal, with the numbers emphasised. These figures are fictional; keep them as written.
4. An audience toggle: three segmented pill buttons labelled "Social", "Work", and "Learning". The active segment is filled marigold with charcoal text; inactive segments are white with grey text and a light border. Selecting a segment updates the supporting line and the recommended games below.
5. A short supporting sentence that changes with the toggle, for example for Social: "Word games, drawing games and quizzes for friends and family. Play on your phones in the same room or on a video call."
6. A join panel: a white rounded-3xl card with a light border and soft shadow containing a label "Have a code?", a centred uppercase text input with placeholder "Enter code", letter-spacing about 0.16em, maximum five characters, and a blue "Join" button. Beneath, small grey text: "No accounts. Join with a first name."

Right column: one large rounded-3xl placeholder box, roughly 4:3, pale warm background, captioned "Placeholder: a family laughing on a sofa, phones in hand, one screen showing whose turn it is". A smaller overlapping placeholder card may sit at its lower corner captioned "Placeholder: four friends on a video call, each holding a phone". Keep the overlap subtle and hide the small card below 640px.

Under the hero grid, a row of five small pill badges with a tiny check glyph, wrapping on mobile: "Instant, no sign-ups", "No app downloads", "Works in the same room", "Works on a video call", "Works in a hybrid setting". White fill, light ring border, semibold 0.875rem text.

## §4 Game catalogue

A section on a very pale marigold-tinted background (the primary colour at roughly 12% opacity over white), full-bleed, with the content column inside. It opens with a heading "Playful quizzes and challenges for teams, social and learning" and a filter bar.

Filter bar: a row of category chips — "All", "Fast-paced", "Trivia", "Co-operative", "Social", "Bluff & guess", "Drawing" — pill-shaped, white with light border, the active chip filled charcoal with white text. Beside or below the chips, a "Group size" control: a range slider with stops labelled from "Any" up to the largest group, showing the current value as text such as "Any" or "Up to 12". Filtering hides non-matching cards and updates a small result count; with JavaScript off, all cards simply show.

Card grid: three columns at 1024px and above, two columns from 768px, one column below, 24px gaps. Eighteen cards, each a white rounded-3xl panel with a light border and a soft wide shadow, structured as:

- An artwork placeholder area at the top, about 16:10, tinted with one of the brand colours at low opacity, captioned with the game name, for example "Placeholder artwork: Chain of Words".
- A title row: the game name in 1.5rem bold, and where relevant a small marigold badge such as "New" or "Work version".
- A player-count pill: white, mint-green border, bold 0.75rem text such as "3–8 players" or "4–10 players, up to 30 with Plus".
- One or two sentences of description in mid-grey.
- A footer row with two equal buttons: an outlined "How to play" button (white, grey border, blue border and text on hover) and a filled blue "Host now" button (white text, slight brighten on hover). Both 12px radius, bold 0.875rem, with a blue focus ring.

The eighteen fictional games, in order, with player counts and one-line descriptions:

1. Chain of Words — 3–8 players — "Write a one-word clue for each pair of words. Can the others rebuild your chain? You cannot say a word."
2. Capes and Crooks — 4–10 players — "Swap roles in the night, then capture the villain."
3. Buzz Round — 4–10 players, up to 30 with Plus — "Buzz in and describe the word in twelve seconds. Miss it and the other team gets a go."
4. Pencil Panic! — 3–10 players, up to 20 with Plus — "Everyone draws their secret word at once. Is that a bench or a sofa?"
5. Fake Painter — 3–8 players — "One picture, one line each, and one of you is faking it."
6. Pick and Talk — 4–10 players — "You describe and your team picks from a list."
7. Flip and Talk — 4–12 players — "Describe the words, give one-word clues, then act them out. Can your team remember them?"
8. Close Enough — 2–10 players, up to 100 with Plus — "You do not have to know the answer. The closest guess wins."
9. Sounds Legit? — 3–10 players, up to 24 with Plus — "Can you fool the others and spot the truth?"
10. Common Ground — 4–10 players, up to 40 with Plus — "Type a clue and see how close your team gets."
11. Jinx Pair — 3–10 players, up to 40 with Plus — "Help the guesser with a one-word clue. Match someone else and you are both jinxed."
12. Group Chat Guess — 3–10 players, up to 30 with Plus — "Guess how the others answer. How well do you know each other?"
13. Pop Quiz Party! — 2–20 players — "Everyone gets the same question. Be fast and be right."
14. Low-Key Trivia — 2–10 players, up to 40 with Plus — "Trivia for people who do not like trivia."
15. Tune Year — 2–40 players — "Hear a song clip, guess the year. Name it for bonus points."
16. Award Night — 3–10 players, up to 100 with Plus — "Who is the coffee devotee? Who would pull a door that says push? Everyone leaves with an award."
17. Who Am I, Really — 2–10 players, up to 30 with Plus — "Everyone knows who or what you are, except you."
18. Type the Taboo — 4–12 players — "You describe and your team types the guesses."

Below the grid, an "Old games" sub-section separated by a top border: heading "Old games", a line "These still run on the classic version.", and three smaller horizontal cards with a grey "Old" pill: "Two Truths and a Lie" ("Share two truths and a lie about yourself. Can the others spot the lie?"), "Partner Wars!" ("Pair up with someone you know well. Which pair knows each other best?"), and "Bad Blends" ("Fill in the blanks to make ridiculous blends. Explicit, so 16+ only."). Each has a single outlined button.

## §5 Email capture panel

A wide rounded-3xl panel with a pale blue-tinted warm background, two columns on desktop (text left, form right, form column about 26rem), stacking on mobile, padding 28px mobile and 40px desktop. Heading: "Want to know when there is a new game?" Supporting line: "Leave your email and we will tell you when the next one is out, plus anything else new." The form has an email input with placeholder "Your email", a row of four small checkboxes labelled "Social", "Work", "School", and "Educational" under the caption "Send me updates and new features for", and a blue submit button "Let me know!". Small print under the form: "We do not spam, and you can unsubscribe any time." with a "Privacy Policy" link to `https://gatherloop.example/privacy`. Submitting shows an inline thank-you message; it never navigates away.

## §6 Together, wherever you are

A white section. Eyebrow "Together, wherever you are", heading "One place to play, however you meet." Then three alternating rows, each a two-column grid (roughly 1.08fr to 0.92fr, flipping direction each row, 64px gap) with a rounded placeholder image on one side and text on the other:

1. Eyebrow "On a call", heading "Everyone stays in sync.", body "Talk on the call and play on your phones. GatherLoop keeps everyone on the same turn." Placeholder caption: "Placeholder: friends on a sofa on a video call with two more friends at home, every phone showing the same game".
2. Eyebrow "In the same room", heading "Bring the phones. Leave the cards and dice at home.", body "You do not need a table full of pieces. Everyone joins from the browser they already have." Placeholder caption: "Placeholder: four hands holding phones over a coffee table, one screen showing whose turn it is".
3. Eyebrow "Nothing to set up", heading "Open a browser and you are in.", body "GatherLoop works on modern phones, tablets and computers. There is no app to download and no account to create." Placeholder caption: "Placeholder: a laptop, a tablet and a phone side by side, each showing the same game".

## §7 Three steps and closing band

A bordered white band containing the heading "Ready in seconds — three steps and you are playing." and three numbered columns (stacking on mobile): "1. Pick a game — Choose a game and start it from any modern browser."; "2. Share — Send the link, code or QR code to everyone. Playing remotely? Get everyone onto your favourite video-calling tool."; "3. Join and play — Everyone joins with a first name, and you are ready to go."

Then a dark charcoal full-bleed band with white text: heading "Everyone here? Let's play.", a line "Pick a game or join one with the code your host shared.", a marigold button "Join with a code" (charcoal text) beside an outlined white button "Pick a game", and the proof line repeated in smaller text: "Hosted 412,908 people in 87,340 events!" A thin white-at-low-opacity divider sits above a row of three small reassurance items: "No downloads — use the browser you already have", "No accounts — join with a first name", "Any screen — phone, tablet or computer".

## §8 Footer

A white footer with a top border. Top area: the logo and wordmark again, a short line "There is more on the way — want an email when something new is out?" with a compact email input and "Let me know!" button, and link columns: "Games", "About", "How it works", "Feedback". A language row lists "English", "Français", "Español", "Português (Brasil)", and "日本語", the active language bold. Bottom row, small grey text: links "Privacy, safety and security commitment", "Terms", "Privacy", "Refunds", "Contact", all pointing to `.example` routes; a disclaimer line "This site is not affiliated with or endorsed by any artist, record label or brand mentioned in our games. Song titles, artist names, logos and trademarks belong to their respective owners."; and "© 2026 GatherLoop Studio. All rights reserved." Contact email, if shown, is `hello@gatherloop.example`.

## §8A Motion Table

Motion is restrained and functional: quick hover feedback and one slower hero crossfade, with no scroll-jacking and no parallax. Evidence: a rendered capture on 22 Dec 2026 at 1440x900 (desktop) and 390x844 (mobile) completed both passes with no capture errors and stayed on the source page. After excluding consent, loader, preloader, spinner, skeleton, and progress artifacts (none were present) plus zero-duration no-op chip transform events (9 desktop, 5 mobile), the genuine CDP `animationStarted` count was 159 on desktop and 201 on mobile. Every genuine started event was a CSS transition with one iteration and no delay; no keyframe loop, marquee, or auto-playing carousel motion was recorded. Timings below are from that rendered capture (CDP/WAAPI) unless a row is explicitly labelled as a measured-CSS fallback. Anything not measured is marked "not recorded" and must not be invented. A few started events reported shortened remaining durations when a transition was interrupted or reversed mid-flight; the table gives the full nominal duration recorded for each effect.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover / focus | Nav and text links | Colour darkens, underline appears | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Outlined buttons and links | Border colour and text colour shift | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Filled blue buttons | Brightness filter increases slightly | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Game filter chips | Small transform shift | 150ms | ease |
| Hover | Email checkbox chip labels | Border colour shifts | 150ms | ease |
| Click | Audience toggle segments ("Social", "Work", "Learning") | Background and text colour swap to the active fill | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click | Hero panel for the selected audience | Opacity crossfade between panels | 500ms | cubic-bezier(0, 0, 0.2, 1) |
| Click | Hero backdrop panel | Background colour crossfades with the audience change | 500ms | cubic-bezier(0, 0, 0.2, 1) |
| Filter change | Game cards entering or leaving | Fade and slight rise | not recorded | not recorded |
| Page load | Hero text and media entrance | Not separately recorded in the capture | not recorded | not recorded |
| Scroll into view | Section headings and rows | No scroll-reveal transition was recorded during the stepwise scroll pass | not recorded | not recorded |
| Form submit | Email panels | Inline thank-you replaces the form | not recorded | not recorded |
| Any | Loading spinner (only inside buttons while joining) | Rotation loop (measured-CSS fallback, not rendered in the capture) | 800ms linear infinite | linear |

Do not add entrance, scroll-reveal, or looping decorative animations beyond the table above. Respect `prefers-reduced-motion` by disabling the hero crossfade and non-essential hover transforms. Never animate layout properties such as width or top. No marquees, no auto-playing carousels, no looping decorative motion on the page itself.

## Responsive

Breakpoints measured in the stylesheet cluster at 640px, 768px, 960px, and 1024px, with a small adjustment near 400px for the header. Behaviour: below 640px everything is a single column, the hero headline is at its smallest fluid size, the join panel stacks its input above its button, filter chips scroll horizontally in one row, and the game grid is one column. From 640px the badge row and steps spread out and padding grows. From 768px the game grid is two columns. From 1024px the hero, email panel, and alternating rows become two columns and the game grid is three columns. The header sheds middle links below roughly 544px rather than collapsing into a menu. Rendered captures on 22 Dec 2026 verified the page at 1440x900 and 390x844; tablet behaviour between 768px and 1024px is inferred from breakpoints rather than directly observed, so treat the two-column grid there as the intended reading. No horizontal scrolling at any width; the catalogue section clips horizontal overflow.

## What does not exist

No cookie or consent banner. No sticky header. No hamburger menu. No search box. No pricing table on this page (only a nav link). No testimonials, logos strip, or press quotes. No video player or auto-playing media. No chat widget. No account sign-up form — joining needs only a first name and a code. No dark-mode toggle. No countdown, sale banner, or pop-up. No real photographs: every image is a labelled placeholder. No footer social icons row beyond the language list.

## Build

Build one page with the sections in order: header, hero, catalogue, email panel, together rows, three steps, dark closing band, footer. Use CSS custom properties for the seven palette colours and reuse them everywhere; do not hard-code extra hex values. Implement the audience toggle, category chips, and group-size slider as real buttons and inputs with `aria-pressed` or native semantics, filtering the eighteen cards by data attributes for category and maximum players. The join-code input accepts five uppercase alphanumeric characters and enables the Join button only when complete. Email forms validate format inline and swap to a thank-you message on success. All placeholder boxes carry their caption as visible text and an appropriate `role="img"` label. Keep total JavaScript small and dependency-free.

## Verify

Check at 1440×900, 768×1024, and 390×844: the hero is two columns on desktop and stacked on mobile; the game grid shows three, two, and one columns respectively; filter chips and the slider hide and restore cards correctly; the audience toggle swaps its supporting line; the join button stays disabled until five characters are entered; both email forms show inline errors for bad addresses and a thank-you for good ones; focus rings are visible on every interactive element; no horizontal scrollbar appears; with reduced motion enabled, entrances and hover transforms are suppressed; and the only hex values in the stylesheet are the seven listed in §1. Confirm every link and email uses a `.example` domain and every image area is a labelled placeholder.
