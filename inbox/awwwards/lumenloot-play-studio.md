---
title: Lumenloot Play Rewards Studio
sourceUrl: http://inkgames.com
siteType: Music Film & Entertainment
author: tole
tags: play, rewards, studio, entertainment, landing
---

# Lumenloot Play Rewards Studio

## Role

You are a senior front-end designer and creative developer building a single-page marketing site for a fictional play-and-rewards studio. You care about poster-scale typography, dark cinematic surfaces, electric accent colour, and motion that feels springy without becoming chaotic. You build semantic, accessible, responsive pages with no external dependencies beyond system-available type fallbacks, and you treat every media area as a clearly labelled placeholder box rather than fetching real artwork.

## Goal

Recreate the structure, rhythm, and visual character of a bold entertainment-studio homepage: a fixed top navigation, an oversized hero statement, a studio manifesto band, a featured fictional world, a three-step play / win / earn sequence, an account-creation call to action, a latest-updates list, a headquarters invitation, and a dense footer. All brand names, people, headlines, dates, places, and copy in the build must be the fictional ones specified here. The finished page should feel like a launch poster that scrolls: near-black ground, off-white type, one acid-lime accent, one violet accent, huge condensed headlines, pill buttons, and generous empty space between chapters.

## Rules

- Use only the fictional brand "Lumenloot" and the fictional copy supplied in this specification. Do not introduce any real company, product, person, address, or publication name.
- Use at most the seven measured hex colours listed in §1. Do not add further hex values anywhere in the build.
- Describe and select type by character only: a condensed poster display face for headlines, a clean neo-grotesque sans for body and navigation, and a mono face for small labels and dates. Do not name or load proprietary typefaces.
- Every photograph, character illustration, poster, and moving-image area is a labelled placeholder box with a visible caption such as "Placeholder: hero character artwork". Do not hotlink, embed, or imitate real artwork.
- All email addresses and outbound links must use the `.example` suffix, for example hello@lumenloot.example and https://lumenloot.example/play. Never use a real domain.
- Do not build a cookie banner, consent bar, age gate, login form, checkout, or account dashboard. Navigation items such as "Log in" and "Sign up" are inert links to `.example` destinations.
- Motion timings must come only from the §8A Motion Table. Anything marked "not recorded" must be implemented as an instant state change or omitted, never given an invented duration.
- Honour `prefers-reduced-motion`: disable reveal translations, marquee-like movement, and hover scaling for visitors who request reduced motion, while keeping all content visible.
- Keep the page fully usable with keyboard alone: visible focus rings in the acid-lime accent, a skip-to-content link as the first focusable element, and logical heading order.
- One self-contained page. Inline styles and scripts are acceptable; no build step, no external requests, no analytics, no tracking pixels.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Near-black blue-green ground: #0A0E11 — page background, footer ground, and the dominant field behind the hero and manifesto chapters.
- Off-white: #FAFBFD — primary headline and body text on dark grounds, and the light surface of inverted cards and the updates chapter.
- Acid lime: #A1FF4F — primary call-to-action fill, focus rings, small square markers, hover fills, and the "earn" step accent.
- Electric violet: #C74FFF — secondary accent for the featured-world chapter, link hovers on light surfaces, and decorative rules.
- Deep violet: #4C0070 — gradient-free solid panel behind the featured world and the account call to action; always pair with off-white text.
- Graphite: #373737 — hairline borders, muted text on light surfaces, and placeholder-box outlines on light grounds.
- Charcoal panel: #272727 — raised cards, navigation pill background on scroll, and placeholder-box fill on dark grounds.

No other hex colours. Tints and shades, where needed, come from opacity of these seven values over the ground, not from new colour values.

Typography by character:

- Display: a tall, condensed, poster-like sans with tight letter-spacing and uppercase setting for the hero and chapter headlines. Headlines are set very large — clamp from roughly 3rem on small phones to 9rem or more on wide desktop — with line-height near 0.95 so lines stack like a printed billboard.
- Body and navigation: a clean neo-grotesque sans, regular weight for paragraphs at 1rem–1.125rem with 1.5 line-height, medium weight for navigation and buttons.
- Labels: a mono face, uppercase, letter-spaced, at 0.75rem–0.875rem for dates, chapter numbers, eyebrow labels, and placeholder captions.
- Headline words may be split into line or word spans for the reveal motion in §8A, but the accessible text must remain a single readable phrase; use aria-label on the heading and aria-hidden on decorative split spans if splitting.

Layout character: full-bleed chapters, a maximum content width near 1440px with fluid side padding (about 5vw), square-cornered panels contrasted with fully rounded pill buttons, and small square bullet markers echoing a pixel or tile motif. Borders are 1px hairlines in graphite or off-white at low opacity.

## §2 Top navigation

A fixed header sits over the hero. Left: the wordmark "LUMENLOOT" in condensed display capitals, with a small acid-lime square before it. Centre or right, in order: "Play", "Studio", "Support". Far right: a text link "Log in", a pill button "Sign up" filled acid lime with near-black text, and a secondary outlined pill "Player ID". On scroll, the header gains a charcoal panel background at high opacity and a hairline bottom border; the change of background itself is instant unless covered by a §8A row. On narrow screens the centre links collapse behind a "Menu" button that opens a full-width dark panel listing Play, Studio, Support, Log in, Sign up, and Player ID in large display type; the panel opening motion is not recorded, so it appears instantly and traps no focus beyond normal tab order, with an obvious "Close menu" button. A skip-to-content link precedes the header in the tab order and becomes visible on focus.

## §3 Hero chapter

Full-viewport-height dark chapter on the near-black ground. Eyebrow label in mono: "LUMENLOOT STUDIO — EST. 2026". Headline in three stacked lines: "STEP INTO" / "THE NEXT AGE" / "OF PLAY". Supporting paragraph, maximum width about 34rem: "Lumenloot connects playful worlds with rewards people can actually feel. Explore a realm, finish a quest, and turn small wins into real-world treats." Primary pill button "Explore" in acid lime; secondary outlined pill "Watch the trailer" linking to a `.example` destination, with a note that no moving image actually plays. To the right on desktop, or below the copy on mobile, a tall placeholder box captioned "Placeholder: hero character artwork — a cheerful explorer holding a glowing prize chest". Small square markers in lime and violet decorate the corners of the placeholder. A mono scroll hint at the bottom edge reads "SCROLL TO EXPLORE". The headline lines reveal with the split-line motion described in §8A; the paragraph and buttons fade in after the headline.

## §4 Manifesto chapter

A light chapter on the off-white surface with near-black text, creating a hard inversion after the hero. Eyebrow: "THE STUDIO". Headline: "Defining the next generation of playful rewards". Two-column body copy on desktop: left column, "We build worlds first and reward systems second, so every prize feels earned inside a story rather than bolted onto a spreadsheet." Right column, "Our fictional team of designers, engineers, and live-operations specialists ships seasonal events, fair-play tooling, and community challenges for players everywhere." Below, a row of three statistic blocks in display type: "12 fictional worlds", "40 seasonal events", "1 shared player ID" — each number large, each label in mono. A text link "Explore the studio" with an arrow glyph, violet on hover. Placeholder strip beneath, wide and short, captioned "Placeholder: studio team at work around a table with a tablet".

## §5 Featured world chapter

Deep-violet panel chapter, full bleed, off-white text. Eyebrow: "FEATURED WORLD". Headline: "Explore the world of the Treasure Realms". Paragraph: "Sail between floating isles, rebuild a harbour town, and defend your vault in friendly weekly tournaments. Every completed voyage fills your reward meter." Pill button "Explore the realms" in off-white with deep-violet text; secondary link "Read the field guide" to a `.example` address. A large placeholder box dominates the lower half, captioned "Placeholder: treasure-realm key art — an octopus-like mascot digging beside a chest of glowing coins", framed by a hairline border and corner squares in acid lime. A small mono caption under the box reads "SEASON 04 — THE SUNKEN LEDGER". The placeholder scales very slightly on hover if, and only if, the corresponding §8A row is implemented; otherwise it is static.

## §6 Play, win, earn sequence

Dark chapter returning to the near-black ground. Eyebrow: "HOW IT WORKS". Headline: "Play. Win. Earn." Three large numbered rows or cards, each with a display numeral, a verb headline, and one sentence:

1. "Play — Build your harbour" — "Start a town, recruit a crew, and choose which voyages to attempt each day."
2. "Win — Outsmart your rivals" — "Friendly tournaments reward planning and timing, never pure spending."
3. "Earn — Collect real rewards" — "Convert voyage medals into gift credit, event tickets, and studio merchandise."

Each card is a charcoal panel with a hairline border; the numeral and a small square marker carry the accent colour, cycling lime, violet, lime. Cards lift by a few pixels and their border brightens on hover using the button/card transition in §8A. Beneath the cards, a centred call to action: headline "Create your Player ID", sentence "One fictional account for every Lumenloot world, event, and reward balance.", and an acid-lime pill button "Create your Player ID" linking to https://lumenloot.example/join. No form fields are rendered.

## §7 Latest updates chapter

Light chapter on off-white. Eyebrow: "UPDATES". Headline: "Latest from Lumenloot". A list of two update rows, each row a link to a `.example` article, separated by hairline graphite rules. Row structure: mono date, mono category, display headline, arrow glyph at the right edge.

- Date "05.14.26", category "Partnerships", headline "Lumenloot joins forces with Northbeam Pay".
- Date "07.31.25", category "Updates", headline "Lumenloot launches a new seasonal reward calendar".

Rows shift their arrow and deepen their headline colour on hover; if no §8A row covers the row hover, the change is instant. A final text link reads "Browse all updates". Dates and partner names are fictional and must stay exactly as written here.

## §8 Headquarters invitation

Dark chapter with a wide placeholder box captioned "Placeholder: headquarters lounge with arcade cabinets and a harbour mural". Eyebrow: "LUMENLOOT HQ". Headline: "Step inside the Lumenloot headquarters". Paragraph: "Tour the playtest lab, meet the harbour-town design team, and see how a seasonal event goes from sketch to launch." Pill button "Explore the HQ" outlined in off-white, filling acid lime on hover with near-black text. The placeholder sits above the copy on mobile and beside it on desktop, in a two-column arrangement with the copy column narrower than the image column.

## §8A Motion Table

Evidence priority used for this table: rendered capture first, then measured stylesheet values, then script literals, then live impression. Rows marked "measured" come from the homepage stylesheet values recorded during inspection; rows marked "not recorded" were not observed with a trustworthy duration and must not be given invented timings.

| # | Trigger | Element | Motion | Duration / easing | Evidence |
|---|---|---|---|---|---|
| 1 | Page load | Hero headline lines | Split lines rise from behind a clipped mask, staggered by a per-line delay variable | 800ms, cubic-bezier(0.200, 0.715, 0.205, 0.990); stagger delays of 100ms and 200ms were rendered; stylesheet also records 600ms and 700ms base delays for later chapters | CDP rendered + measured stylesheet |
| 2 | Page load / scroll into view | Chapter copy blocks | Fade in, opacity only | 300ms, cubic-bezier(0.200, 0.715, 0.205, 0.990) | CDP rendered |
| 3 | Hover | Pill buttons | Background, text, and border colours cross-fade with a springy overshoot curve | 500ms, cubic-bezier(0.175, 0.885, 0.320, 1.275) | CDP rendered |
| 4 | Hover | Button inner content / card panels | Small transform shift (lift or nudge); inner main and hover layers swap by translation | 500ms, cubic-bezier(0.175, 0.885, 0.320, 1.275) | CDP rendered |
| 5 | Hover | Navigation links and small controls | Transform and colour settle quickly | 200ms, cubic-bezier(0.835, 0.120, 0.225, 0.770) | Measured stylesheet |
| 6 | Scroll / state change | Decorative panel or mask | Clip-path wipe revealing the panel | 700ms, cubic-bezier(0.835, 0.120, 0.225, 0.770) | Measured stylesheet |
| 7 | Scroll into view | Headline and card groups | Transform plus opacity entrance, combining rows 1 and 2 | 800ms transform / 300ms opacity, cubic-bezier(0.200, 0.715, 0.205, 0.990) | CDP rendered |
| 8 | Hover | Update rows and footer links | Arrow shift and colour change | not recorded | Not recorded |
| 9 | Click | Mobile menu open / close | Panel appears or disappears | not recorded | Not recorded |
| 10 | Load | Hero moving-image area | Looping muted background motion in the original character of the page; in this build it is a static labelled placeholder | not recorded | Not recorded |

Implementation notes: the 800ms split-line reveal uses overflow-hidden line wrappers with the inner span translating from below; per-line stagger comes from a delay variable added to the base delays in row 1. The springy 500ms curve in rows 3–4 must not be applied to large layout movement, only to colour and small transforms, so the page never appears to bounce structurally. All entrances must end in the fully visible state even if scripting fails: content is visible by default and only enhanced when the script runs. Reduced-motion visitors receive final states immediately.

## Responsive

- Wide desktop (above roughly 1024px): fixed header with inline links; hero copy and placeholder side by side; manifesto body in two columns; three play/win/earn cards in a row; headquarters copy beside its placeholder; footer in four columns.
- Tablet (roughly 640px–1024px): hero stacks copy above placeholder; cards become a single column of horizontal rows; manifesto columns stack; footer becomes two columns; headline sizes step down via the clamp scale.
- Phone (below roughly 640px, including 390px wide): header shows wordmark, Sign up pill, and Menu button only; hero headline remains three lines at the small end of the clamp; buttons become full-width pills stacked vertically; update rows stack date and category above the headline with the arrow at the top right; statistics stack; footer becomes one column. No horizontal scrolling at any width; placeholder boxes keep a 4:3 or 16:10 aspect ratio and never overflow.
- Touch targets are at least 44px tall. Hover-only effects must have focus equivalents, and nothing essential may be revealed only on hover.

## §9 Footer

Near-black ground, hairline top border. Top row: large display wordmark "LUMENLOOT" and a short line, "Playful worlds, honest rewards." Link columns: "Play" with links Play, Featured world, Seasonal events; "Studio" with Studio, Headquarters, Careers; "Support" with Support, Player ID, Invest; "Follow" with Instagram, X, TikTok, LinkedIn as text links to `.example` destinations. Contact column: "Contact" with the fictional address "1200 Lantern Way, Suite 40, Harbor City" and email hello@lumenloot.example. Legal row at the bottom: "Privacy", "Terms and Conditions", and the line "© 2026 Lumenloot Studio. A fictional brand." Footer links brighten to acid lime on hover and focus; timing not recorded, so the change is instant unless a §8A row is deliberately reused and documented in code comments.

## What does not exist

- No cookie banner, consent bar, or preference centre of any kind.
- No real login, sign-up form, password field, account dashboard, wallet, checkout, or payment flow.
- No playable title, download button, app-store badge, age rating, or platform logos.
- No real photography, character art, trailer, or background video; every media area is a labelled placeholder box.
- No pricing table, subscription tiers, investor deck, stock information, or press kit.
- No search box, language switcher, newsletter form, chat widget, or social feed embed.
- No additional pages: every link is inert or points to a `.example` destination, and no routing is required.

## Build

Build one self-contained page with semantic landmarks: header, main with one section per chapter in the order §3 to §8, and footer. Use the seven §1 hex values as CSS custom properties and reference them everywhere; do not introduce new hex values in inline styles or scripts. Set display headlines in a condensed poster-style stack, body in a neo-grotesque stack, and labels in a mono stack, all from locally available system faces. Implement the §8A motions with CSS transitions triggered by load and by an intersection observer for scroll entrances, keeping content visible if scripting is unavailable. Placeholder boxes are figure elements with a visible figcaption, a charcoal or graphite fill, a hairline border, and centred mono caption text. Buttons are anchor elements styled as pills; the mobile menu is a button toggling a nav panel with aria-expanded kept in sync. All links use `.example` destinations and the single email address is hello@lumenloot.example. Add visible focus styles, a skip link, sufficient contrast (off-white on near-black and deep violet; near-black on acid lime), and a reduced-motion media query that removes translations and hover scaling.

## Verify

- Search the finished file for hex values: only the seven §1 values appear, and no others.
- Search for the fictional brand: only "Lumenloot" and its fictional products appear; no real company, person, address, or domain is present, and every link or email ends in `.example`.
- Check the heading order: one h1 in the hero, chapter headlines as h2, card verbs as h3, with no skipped levels.
- At 1440×900 and 390×844, confirm no horizontal scrolling, the header never covers chapter headlines, buttons are fully tappable, and placeholder captions remain readable.
- Tab through the page: skip link first, then header links, then chapter calls to action in reading order, with a visible lime focus ring throughout.
- With scripting disabled, all copy and placeholder boxes are visible and the mobile menu links remain reachable.
- With reduced motion enabled, headline lines, cards, and panels appear in final states without translation or scaling.
- Confirm each §8A row marked "measured" uses exactly its stated duration and easing, and each "not recorded" row has no invented timing.
- Confirm there is no cookie banner, form, video element, external request, or analytics call anywhere in the build.
