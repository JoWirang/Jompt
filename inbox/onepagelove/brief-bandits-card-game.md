---
title: Brief Bandits
sourceUrl: https://conceptcapers.com
siteType: Landing Page
author: tole
tags: card game, playful, illustration, one page, agency satire
---

# Brief Bandits

## Role

You are a front-end developer building a single-page promotional site for a fictional comedy card game. Work from this specification only. Every brand, person, studio, price, and line of copy below is invented for the build; use them as written and do not substitute real-world names.

## Goal

Build one long, loud, scrollable landing page that sells the feeling of the game before it sells the box: a satire of creative-agency life where two to four players race to pitch the winning idea. The page must read as a joke told with a straight face — oversized display type, tilted playing cards, a rotating cast of fictional colleagues, a glossary of studio jargon, and two clear purchase calls to action near the end. It is a marketing page, not a shop: no cart, no checkout, no account system.

## Rules

- One page only. In-page anchor navigation is allowed; do not invent extra routes.
- Use only the colours listed in §1. Do not introduce additional hex values.
- Describe and implement type by character (weight, width, personality), never by a proprietary font name. A free, characterful grotesque with heavy weights is the right substitute.
- All imagery is labelled placeholder boxes (for example `[Placeholder: fanned hand of illustrated character cards]`). Do not hotlink or generate real artwork.
- Links and emails use `.example` addresses only, for example `https://shop.briefbandits.example` and `hello@briefbandits.example`.
- No cookie or consent banner anywhere in the build.
- Motion timings come only from the §8A Motion Table. Anything marked "not recorded" must be implemented without a claimed duration — use an instant state change or omit the effect rather than inventing a number.
- Keep the copy fictional and self-contained. No real studio, product, charity, or social-profile names.

# Replica Specification

## §1 Palette and type

Measured palette (six colours, no others):

- Ink navy `#161B32` — primary text, dark section backgrounds, borders, card outlines.
- Deep navy `#1D2951` — secondary dark surface, used sparingly for depth against the ink navy.
- White `#FFFFFF` — light section backgrounds and text on dark.
- Pale butter yellow `#FFED9B` — highlight panels, badges, button fills, glossary cards.
- Amber `#F0A208` — gradient partner to the butter yellow, small accents, active states.
- Sky blue `#A1D9F7` — cool counter-accent for card backs, chips, and decorative shapes.

Sections alternate white, ink navy, and butter yellow so the page feels like stacked sheets of presentation board. Borders are chunky ink-navy rules (around 2px) rather than hairlines, and corners are mostly square with occasional soft rounding: small controls around 6–8px radius, feature cards around 20px, pills and circular badges fully round.

Type character: one expressive variable grotesque family does everything, in many weights and widths. Headlines are extra-bold, tight, uppercase, and huge — a fluid scale running from roughly 1.13rem body text up through display steps of about 2.3rem, 3.4rem, 4.8rem, and beyond 5.8rem at the largest step, each step clamped so it grows smoothly with viewport width. Body copy sits near 1.1–1.5rem with generous line-height. Small labels, kickers, and button text are uppercase, letter-spaced, and bold. The overall impression is a type specimen showing off: mix weights and widths inside single headlines (a word stretched wide, the next word condensed) to get the playful, poster-like rhythm. A plain system sans is acceptable only as a fallback while the display face loads.

Layout character: full-bleed stacked sections, each with very large vertical padding (fluid spacing steps from about 1.7rem up to roughly 9–10.5rem). Content is centred in a wide column; text blocks are narrower than media blocks. Cards and badges are frequently rotated a few degrees (small tilts of roughly 2–9 degrees, with occasional dramatic 15–45 degree decorative rotations) so nothing feels grid-locked.

## §2 Header and navigation

A slim top bar over the hero. Left: the wordmark "Brief Bandits" in heavy display type, small. Centre or right: a short row of uppercase text links — "The Game", "Colleagues", "Studio Speak", "Buy" — anchoring to the sections below. Far right: a small pill button "Buy it now" in butter yellow with an ink border. A tiny rotating circular badge (text on a circular path, reading "PITCH • PLAY • REPEAT •") sits near the wordmark or overlapping the hero corner; it spins continuously (see §8A). The header background is transparent over the hero and may gain a solid fill on scroll; the exact scroll behaviour is not recorded, so keep it simple and instant if implemented. On mobile the links collapse behind a plain "Menu" button; the open/close animation timing is not recorded.

## §3 Hero

Full-viewport opening on ink navy (or white with ink type — pick one and keep the contrast poster-like). Kicker line, small and uppercase: "A comical card game for creative folk". Then the giant headline, stacked over three lines with mixed widths: "OUTRAGEOUS IDEAS FOR VISIONARY PEOPLE" — set "OUTRAGEOUS" widest, "IDEAS" condensed, the rest extra-bold. Under it, one short paragraph: "Brief Bandits is a quick-play card game for agency veterans and enthusiastic amateurs alike. Inside a fictional studio called Brightbulb & Co., you and up to three rivals play creatives racing to pitch the greatest idea in the building." Two buttons: a filled butter-yellow "Buy it now" and an outlined "How it plays" that anchors down the page. Buttons carry a small arrow that slides in on hover while the button widens slightly (see §8A).

Media: a large labelled placeholder box for a fanned spread of illustrated character cards, tilted, overlapping the headline's lower edge — `[Placeholder: fanned hand of illustrated character cards, tilted]`. A small prompt chip near the navigation cycles short teaser words (for example "Pitch?", "Moodboard?", "Deadline?") on a slow loop; implement as a gentle crossfade or slide on the recorded cycle, with the exact swap effect not recorded. Decorative sky-blue and amber shapes (circles, stars, scribbles) are scattered and slightly rotated behind the type.

## §4 The studio joke (intro section)

A light section written in the voice of the fictional studio. Oversized statement headline: "We are a team of world-changing creative geniuses." Followed by two or three short, deadpan paragraphs in the same inflated voice, for example: "We transcend the everyday to create supernatural brands and revolutionary social content. We are not too humble to admit we are probably the most incredible creative team on the planet." and "Our process is legendary. Many have tried to imitate it. None have come close. Unlike other teams, we present exactly one idea — the best one wins. It is like a tournament for creatives, except everyone totally loves it." A text link "Find out more" with the sliding-arrow hover treatment. Beside or below the copy, a placeholder box for a studio group illustration: `[Placeholder: illustrated studio team portrait]`. The joke must stay affectionate, never mean about any real workplace.

## §5 The game (how it plays)

A butter-yellow section. Kicker: "The Game". Headline: "It all starts with our legendary creative workshops." Body copy explains the loop in plain terms: each round is a new workshop; win by being the last creative standing or by ending the workshop holding the most influential colleague; use colleagues' abilities to out-ideate rivals; win five workshops to lock a creative direction ready to pitch. Close with the stakes joke: "Challenge your friends for the chance to create that illustrious, award-winning idea — but remember, not everyone can win a trophy. So fire up those fonts, mobilise your moodboards, and get creative!"

Present the loop as three or four chunky numbered steps (1. Draw a brief, 2. Play your colleagues, 3. Sabotage politely, 4. Pitch and win the workshop) in bordered white cards with big numerals. Include a wide placeholder for a tabletop photo or illustration: `[Placeholder: game box and cards spread on a studio table]`, with a slowly drifting/pulsing background layer behind it (see §8A). A circular "play" style badge with concentric pulsing rings may decorate this section; it is decorative only and does not need to open a video.

## §6 Your colleagues (card spread)

The centrepiece interactive section, on ink navy with white type. Kicker: "Your Colleagues". Headline: "A good idea can come from anywhere. A great idea comes from the A-team." Intro line: "There are 16 playable character cards across 8 studio job roles. From intern to creative director, every role has a unique part to play."

Below, an auto-advancing spread of character cards: a row/fan of tall portrait cards, one active in the centre at full size and upright, neighbours smaller, dimmed, and tilted away. Small round position buttons beneath (or at the sides) let visitors jump between cards; the active dot is amber. Cards crossfade and transform into place on change (see §8A) — this is the page's signature motion, so it must feel smooth and physical, never a hard cut. Each card is a labelled placeholder portrait with the character's fictional name and role printed on it. Use invented names across eight roles, two per role, for example: Creative Director — "Margo", "Felix"; Art Director — "Priya", "Tomás"; Copywriter — "June", "Alfie"; Designer — "Rin", "Bea"; Strategist — "Omar", "Lena"; Account Manager — "Sofia", "Dan"; Intern — "Kit", "Noor"; Studio Dog — "Biscuit", "Pickle". Card faces use the sky blue, butter yellow, and white with ink outlines; the studio-dog cards may be sillier than the rest. Under the spread, a wry line: "All this studio language sounding a bit too familiar…?"

## §7 Studio Speak (glossary)

A white section. Kicker: "Studio Speak". Headline: "Learn to talk the talk." Intro: "The creative world is full of crazy terms and wacky wording. Brush up before you play and you will be fully immersed as a real-life creative." A button "Download a card" (linking to a `.example` address) with the sliding-arrow hover.

Then a grid of dictionary-style entries, each on a pale-yellow or white bordered card: the term in heavy display type, a playful phonetic spelling in brackets, and a one-or-two-sentence satirical definition. Write eight to twelve entries in this spirit, all original: "Exposure [ ik-spoh-zher ] — a fictional currency used to entice free work; typically exchanged for high expectations and an excessive amount of amends."; "Moodboard [ mood-bord ] — an aggregation of other people's work, collated to establish tone and direction; not to be confused with your own ideas."; "Sign-off [ sahyn-awf ] — a fictional point beyond which amends will not be made; largely unenforced."; "Pitch [ pich ] — a high-stakes theatrical performance where teams compete for a client's heart, soul, and budget."; plus entries for "Amends", "Scamp", "Mockup", "Route", "Brand Guidelines", "Minimalism", "Creative Block", and "Client Brief", each defined in the same dry voice. Cards tilt very slightly and straighten/scale a touch on hover (see §8A).

## §8 Buy section and footer

A closing section returning to ink navy or butter yellow. Headline: "Need a gift for your creative friends?" Copy: "Looking for a fun activity for your studio team? Pick up a copy of Brief Bandits today." Two large buttons side by side: "Buy the Game" and "Buy the Font" — the second nodding to the page itself being a type specimen: add a line such as "Brief Bandits is perhaps the world's most extravagant type specimen. The whole game is set in one variable typeface packed with personality. Why not pick it up today?" Both buttons link to `.example` shop addresses and use the sliding-arrow hover. A small print line: "10% of game sales are donated to a fictional creativity charity." — keep the beneficiary fictional and unnamed or clearly invented.

Footer: the wordmark again, a short line "A fictional but frightfully familiar design studio", three plain text links labelled LinkedIn, Website, and Twitter pointing to `.example` addresses, a "Let's Play" button, and a small "Privacy" link. A final oversized sign-off headline may repeat the hero line at poster size: "Over-achieving ideas for visionary people." No newsletter form, no social embeds, no tracking copy.

## §8A Motion Table

Timings below are the only sanctioned numbers. "Rendered" rows were observed running in a real browser at desktop (1440×900) and mobile (390×844) sizes; both viewports showed the same core motion. Anything not listed here is not recorded.

| Element / trigger | Effect | Duration | Easing | Notes |
| --- | --- | --- | --- | --- |
| Colleague card spread, auto-advance and position-button click | Cards transform (position, scale, tilt) and crossfade opacity into the new arrangement | 1200 ms | cubic-bezier(0.4, 0, 0.2, 1) | Signature motion; rendered repeatedly in both viewports |
| Card / chip hover pop | Transform scale-up with a slight overshoot settle | 150 ms | cubic-bezier(0.175, 0.885, 0.32, 1.275) | Back-out feel; rendered on hoverable cards and controls |
| Buttons with sliding arrow, hover/focus | Padding widens, arrow slides in, colour/background swap | 400 ms | cubic-bezier(0.19, 1, 0.22, 1) | Long, smooth ease-out; rendered |
| Button colour/background, simple hover | Colour and background-colour transition | 150 ms | cubic-bezier(0.19, 1, 0.22, 1) | Rendered |
| Section content entering on scroll | Transform rise plus opacity fade | 700 ms | cubic-bezier(0.33, 0, 0, 1) | Rendered during scroll |
| Page launch / first paint | Opacity fade-in of the whole page | 800 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Rendered once on load |
| Rotating circular badge | Continuous rotation, linear, infinite | 20000 ms per revolution | linear | Rendered running after load in both viewports |
| Hero prompt chip cycle | Teaser word cycles on a loop | 2500 ms cycle | linear | Exact swap effect not recorded; keep subtle |
| Game-section media background | Slow ambient background drift/pulse, infinite | 3000 ms cycle | linear | Rendered running after load |
| Circular play badge rings | Concentric glow/pulse rings, infinite, staggered | 3000 ms cycle, delays 0 / 150 / 300 / 450 ms | linear | Decorative only |
| Glossary card hover | Slight straighten and scale | 150 ms | cubic-bezier(0.175, 0.885, 0.32, 1.275) | Same pop family as card hover |
| Mobile menu open/close | Panel show/hide | not recorded | not recorded | Use an instant toggle |
| Header background on scroll | Fill change | not recorded | not recorded | Instant swap if implemented |
| Anchor scrolling | Jump to section | not recorded | not recorded | Native behaviour; do not claim smooth-scroll timing |

Respect `prefers-reduced-motion`: stop the badge rotation, prompt cycle, ambient drift, and card auto-advance, and make card changes instant.

## Responsive

The design is fluid first: type and spacing use clamped scales, so headlines shrink gracefully rather than jumping. Layout breakpoints sit near 640px, 768px, 1024px, and 1280px, with an extra-wide step near 1537px. Desktop (1440×900) and mobile (390×844) behaviour were both observed directly; tablet widths between roughly 768px and 1024px are breakpoint-inferred, not directly observed, so treat the tablet layout as a sensible interpolation: two-column glossary grid, card spread with fewer visible neighbours, headline scale mid-step.

At mobile width: the header links collapse behind a "Menu" button; hero headline stacks to the full column width and stays uppercase and huge; buttons go full-width or wrap; the colleague spread shows the active card centred with neighbours peeking at the edges (position buttons remain tappable, at least 40px targets); glossary becomes a single column; buy buttons stack vertically. Nothing may overflow horizontally — tilted cards and decorative shapes must be clipped by their sections. Page length is long (roughly ten viewport heights on desktop, similar on mobile), so keep section rhythm and anchor navigation working at every size.

## What does not exist

- No shop, cart, checkout, pricing table, or stock indicator — purchase buttons are outbound links only.
- No account, login, newsletter form, or comment system.
- No blog, news section, or additional pages; the glossary lives on this page.
- No video player; the circular badge is decorative.
- No cookie or consent banner, and no privacy pop-up.
- No real social feeds or embedded posts; footer social links are plain text links.
- No search, filtering, or sorting anywhere, including the glossary.
- No prices in any currency on the page itself.

## Build

Build a single static page (semantic HTML, one stylesheet, a small script for the card spread, prompt cycle, and menu toggle). Structure it as header, hero, studio intro, game, colleagues, glossary, buy, footer — in that order. Implement the card spread with a transform/opacity transition at the §8A timing, auto-advancing on a comfortable interval and pausing on hover, focus, or reduced-motion; position buttons must be real buttons with visible focus states and aria labels naming the character. Use CSS custom properties for the six palette colours and the fluid type/spacing steps. Placeholder media boxes should have dashed or solid ink borders, a centred label naming the intended artwork, and aspect ratios matching their slots (portrait for character cards, landscape for tabletop and studio shots). Keep decorative rotations in CSS transforms so layout never depends on them. All interactive elements need keyboard focus visibility at least as clear as their hover state.

## Verify

- Palette audit: only the six §1 hex values appear in the stylesheet; no extra hex sneaks in via shadows or gradients (use opacity variants of the listed colours).
- Type audit: no proprietary font name anywhere; headlines mix weights/widths and stay uppercase; body text remains readable at 390px width.
- Motion audit: every duration in the code matches a §8A row; nothing marked "not recorded" has an invented timing; reduced-motion stops all loops and auto-advance.
- Card spread: auto-advance, position buttons, keyboard operation, and pause-on-hover all work; the active card is centred and upright at desktop and mobile widths.
- Content audit: every name, studio, and claim is fictional; all links and emails end in `.example`; no cookie banner; no prices; placeholder boxes are labelled.
- Responsive audit: no horizontal scroll at 390px, 768px, 1024px, or 1440px; header collapses cleanly; glossary reflows 1 → 2 → 3 columns.
- Accessibility audit: colour contrast passes on navy/yellow pairings, focus states are visible, the rotating badge and decorative shapes are hidden from assistive tech, and heading order is sequential.
