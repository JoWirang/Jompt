---
title: Petalboard — Cutout Collages for Your Home Screen
sourceUrl: https://www.matwidget.com
siteType: Landing Page
author: tole
tags: mobile app, collage, cutouts, playful, one page
---

# Petalboard — Cutout Collages for Your Home Screen

## Role

You are a front-end developer building a single-page marketing site for a fictional phone app. The app lets people lift subjects out of live camera photos, arrange the cutouts into a small collage board, decorate the board with paper-style extras, and pin the finished board to a phone home screen. A second person can join the same board and add their own moments. The page you build is a warm, playful, editorial landing page: one long scrolling column, oversized rounded type, a cream paper background, deep green ink, and lots of tilted photo cutouts floating around the copy like stickers on a desk.

Everything on the page is fictional. Use the invented brand name Petalboard, the invented maker name given below, and the invented copy supplied in this specification. Do not copy any real product name, person, photograph, price, or store listing. Every photograph is a labelled placeholder box. Every link points to a `.example` address.

## Goal

The page has one job: persuade a visitor to download the app. It does this in five beats, in order. First, a hero that names the idea in one short headline and shows a big tilted collage board. Second, three short feature sections, each with a heading, two or three sentences, and a large visual. Third, a second download call to action. Fourth, a personal maker note that explains why the app exists, signed with a handwritten-style name. Fifth, a quiet footer with a tagline, a maker credit, and two legal links. There is no navigation bar, no pricing table, no testimonial carousel, no FAQ, and no sign-up form. Keep the page that spare.

## Rules

- Build one page only. Anchor links may jump within the page; nothing routes to another page except the two legal links and the download buttons, which use `.example` addresses.
- Use only the colours listed in §1. Do not introduce extra hues, gradients, or shadows tinted with new colours.
- Use a rounded, friendly sans for headlines and body, and a handwritten script only for the maker signature. Do not load a proprietary typeface; pick freely available equivalents with the same character.
- Every image is a labelled placeholder box with a visible caption naming what belongs there, for example "Placeholder: tilted collage board with dog cutout, ticket stub, and paper letters". Never hotlink a real photograph.
- Never add a cookie banner, consent dialog, newsletter popup, chat bubble, or app-install interstitial.
- Motion follows the §8A Motion Table exactly. Where the table says "not recorded", use a plain instant state change rather than inventing a duration.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, entrance effects resolve instantly to their final state.
- Keep all copy in English and keep the fictional names and sentences exactly as written here.

# Replica Specification

## §1 Palette and type

Measured colours from the reference homepage, and the only colours allowed:

- Warm cream paper background: `#f4f1e8`. This fills the whole page from top to bottom; there are no alternating section bands.
- Deep green ink: `#00332a`. Headlines, body copy, button text on light fills, and the signature use this colour.
- The same deep green at reduced opacity for secondary copy: measured as `rgba(0, 51, 42, 0.58)` for supporting paragraphs and `rgba(0, 51, 42, 0.7)` for slightly stronger secondary text. Footer legal links sit at the lighter step.
- A saturated teal-green accent, measured as `rgb(1, 140, 112)`, used sparingly: the download button fill and small highlight marks. Text on this fill is cream.
- A muted tan, measured as `rgb(189, 177, 143)`, used for paper extras such as tape strips, ticket edges, and the soft border of placeholder boxes.
- Black appears only inside soft drop shadows under tilted cards, at low opacity, never as a text or fill colour.

Type character: a rounded geometric sans with soft terminals, bold and tight for display lines, regular for paragraphs. The largest headline is very large relative to the column, roughly five times body size, with tight line height near 1.0 and slight negative letter spacing. Section headings are roughly half the hero size. Body copy is a comfortable reading size with line height around 1.45. Small labels and footer text drop to about three quarters of body size. The maker signature is a casual handwritten script, larger than body copy, in deep green ink, slightly rotated. One short line above the hero headline may use the script at small size as a handwritten annotation; keep it to a few words.

Layout character: a centred column with generous side margins on desktop, content width capped well inside the viewport, and large vertical gaps between beats. Visuals are big, often wider than the text column, and frequently tilted by a degree or two with rounded corners and a soft shadow, like paper pieces laid on a desk. Buttons are full pills with generous horizontal padding.

## Hero

The hero opens with a slowly scrolling ticker line near the top, repeating the phrase "Live camera cutouts, pocket collages." separated by small star or dot marks, drifting sideways in a continuous loop (see §8A). Below it, the main headline in two or three stacked lines, centred: "the green corner where your favourite moments live on your home screen". Set the words large, bold, deep green, with the line breaks falling after "corner", after "favourite", and after "moments", so the headline reads as a little staircase of phrases. A few individual words may carry a hand-drawn underline or a small sticker-like highlight in the teal accent; keep this to one or two words so it still reads as ink on paper.

Under the headline sits one pill download button, teal fill, cream text: "Download for iOS". Directly beneath it, one quiet line in secondary ink: "Free to download on the App Store". Use the fictional store address `https://store.example/petalboard` for the button.

The hero visual is a large tilted collage board placeholder, wider than the text column, rotated about two degrees clockwise, with rounded corners and a soft shadow. Its caption reads: "Placeholder: one big collage board — a dog cutout, a coffee cup cutout, a friend waving, paper letters spelling a name, a small clock, and two postage-stamp stickers on cream paper". Scatter three or four smaller cutout placeholders around the board's edges, each tilted at a different small angle: a houseplant, a birthday cake slice, a pair of sunglasses, and a paper plane. These small pieces overlap the board slightly and cast the same soft shadow. Apart from the ticker and a gentle looping effect on the headline text itself, the pieces simply arrive with the entrance effect described in §8A and then rest.

## Feature one — lift anything out of a photo

Heading: "Lift anything out, instantly". Body copy, centred or left-aligned to match the column rhythm: "Point your camera at a friend, your dog, your lunch — Petalboard lifts it off the background in one tap. No editing, no fuss." The visual below the copy is a wide placeholder showing the idea in one frame, caption: "Placeholder: phone camera view of a picnic table, one sandwich outlined with a dashed line and lifting away from the scene as a cutout". Keep the placeholder's corners rounded and tilt it very slightly, about one degree counter-clockwise, opposite to the hero board so the page feels hand-arranged rather than gridded.

## Feature two — decorate the board

Heading: "Make it yours". Body copy: "Arrange your cutouts however you like, then add instant-photo prints, stamps, clocks, and paper letters until it feels like you." The visual is a second wide collage placeholder, caption: "Placeholder: a finished board crowded with cutouts, instant-photo prints, postage stamps, a round clock face, and cut-paper letters on cream". Tilt this one about one degree clockwise. A couple of small sticker placeholders — a star, a heart, a tiny envelope — may overlap its corners.

## Feature three — build it with a friend

Heading: "Better together". Body copy: "Start a board with a friend and build it side by side. Their moments, your moments — one little collage on both your home screens." The visual shows two phone-shaped placeholders side by side, each holding a version of the same board, caption: "Placeholder: two phones side by side, the same collage board on both home screens, one new cutout appearing on the left phone". Keep the pair centred, with a small gap between them, and tilt each phone a fraction of a degree toward the other.

## Second download call

After the third feature, repeat the download block exactly as in the hero: the same teal pill button labelled "Download for iOS" pointing to `https://store.example/petalboard`, and the same quiet line underneath, "Free to download on the App Store". No new copy, no pricing, no rating stars. The repetition is the point: the page asks once at the top and once after the features, then stops asking.

## Maker note

A narrower text column, left-aligned, in regular body size with comfortable line height. Four short paragraphs, in this order:

"I have been a designer for a decade — brands, products, interfaces that behave. Somewhere along the way, every app started looking the same: clean, gridded, forgettable."

"Petalboard is my rebellion against that. It is less like software, more like a desk you are allowed to make a mess on."

"Because taste is personal, and your home screen should be too."

Below the paragraphs, the signature in the handwritten script, deep green, slightly rotated counter-clockwise: "jules marlowe". Beside or beneath the signature, one small round portrait placeholder, caption: "Placeholder: round portrait of the maker smiling at a desk". Keep this whole section quiet: no buttons, no cards, no background change.

## Footer

A centred, quiet footer on the same cream background. First line, in body size deep green: "Petalboard — your little corner for the moments you do not want to forget." Second line, smaller: "Made by Jules Marlowe", linking to `https://julesmarlowe.example`. Third line, smallest, secondary ink, two links separated by a middle dot: "Privacy Policy" pointing to `https://petalboard.example/privacy` and "Terms of Service" pointing to `https://petalboard.example/terms`. Generous space above the footer, modest space below it. No social icons row, no newsletter field, no copyright year line beyond what is written here.

## §8A Motion Table

Evidence priority used for this table: rendered capture first, then measured style rules, then script literals, then visual impression. Anything not observed is marked "not recorded" and must be built as an instant change.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load / section enters view | Hero board, scattered cutouts, feature visuals | Fade in while scaling up from half size to full size; one hero piece also settles into a two-degree tilt | 400 ms | Spring with a small bounce (bounce factor 0.2) | Measured entrance configuration in the homepage markup |
| Page load / section enters view | Headline lines, feature headings, body blocks, maker note | Fade in while rising from below into place | 400 ms | Spring with a small bounce (bounce factor 0.2) | Measured entrance configuration in the homepage markup |
| Hover | Text links (footer legal links, maker credit) | Colour, underline colour, underline thickness, and underline offset shift together | 200 ms | cubic-bezier(0.44, 0, 0.56, 1) | Measured style rule on the homepage |
| Hover | Download pill button | Horizontal scale swell of the pill while hovered, settling back on leave | 600 ms | Spring-style settle, exact curve not recorded | Rendered capture, both viewports |
| Hover | Tilted boards and cutout placeholders | not recorded | not recorded | not recorded | No measured hover rule found |
| Click / tap | Download pill button | Navigates to the store address; any press effect is not recorded | not recorded | not recorded | Link behaviour only |
| Scroll | Whole page | Ordinary document scroll; no parallax, pinning, or scroll-jacking observed | not recorded | not recorded | No measured scroll effect found |
| Idle / loop | Ticker line above the headline | Continuous sideways drift of the repeated phrase, looping seamlessly | 37310 ms per loop | Linear | Rendered capture, both viewports |
| Idle / loop | Hero headline and ticker text | Gentle looping text effect; the animated property itself was not isolated, so keep it subtle and do not change layout | 5000 ms per loop | Linear | Rendered capture, both viewports |

Entrance effects run once per element. Elements start near-invisible, at roughly half scale for visual pieces or offset below their resting place for text, and settle at full opacity in their final tilted or upright position. Do not stagger by inventing delays: the measured configuration uses no delay, so elements entering together start together. If the visitor prefers reduced motion, skip the scale and rise entirely and show final states immediately.

## Responsive

Two layout regimes were verified from the homepage's own breakpoint rules: a wide regime at 1440 px and above, a middle regime from 810 px to just under 1440 px, and a narrow regime below 810 px. Build to those three bands.

- Wide and middle: centred column, large headline, visuals wider than the text column, scattered cutouts overlapping the hero board, the two phones side by side in feature three.
- Narrow (below 810 px, including a 390 px phone): the column fills the width with modest side margins, the headline steps down so each phrase still fits on its own line, visuals shrink to the column width, scattered cutouts tuck closer to the hero board's corners so nothing overflows horizontally, and the two phones stay side by side at reduced size rather than stacking. Buttons remain full pills and stay centred. The maker note and footer keep their alignment and simply narrow.
- Type scales down in steps at the breakpoints rather than fluidly; keep the same relative hierarchy in every band.

Honest limits: the exact pixel sizes at each band were read from the homepage's style rules, but intermediate widths between the bands, landscape phones, and very large monitors were not separately verified. Treat those as interpolations of the three bands above, not as measured behaviour. Horizontal overflow must never occur at any width; if a tilted piece would cross the viewport edge on a narrow screen, pull it inward rather than clipping it.

## What does not exist

- No navigation bar, menu, or hamburger control.
- No pricing, plans, or in-app purchase table.
- No testimonials, ratings, press logos, or download counts.
- No FAQ, feature comparison, or changelog.
- No sign-up, login, waitlist, or newsletter form.
- No cookie banner, consent dialog, popup, or chat bubble.
- No video, audio, or canvas scene. The only loops are the ticker drift and the subtle headline text effect in §8A.
- No dark mode variant; the cream and deep green scheme is the only scheme.
- No second page beyond the two legal links, which are placeholders.

## Build

Build a single static page with semantic landmarks: a header region for the hero, a main region containing the three features, the second download block, and the maker note, and a footer. Use one top-level heading for the hero headline, second-level headings for the three features, and paragraphs for body copy. Placeholder boxes are figures with visible captions; give each an accessible name matching its caption. Buttons are real links styled as pills. Entrance effects use a view-entry observer with the spring timing from §8A; the link hover shift uses the measured 200 ms easing. No external fonts from a proprietary library, no tracking scripts, no analytics. All links use `.example` addresses exactly as given. The page must work with scripting disabled: content visible in final positions, entrance effects simply absent.

## Verify

- Open the page at a wide desktop width, a tablet width near 1000 px, and a phone width near 390 px. Confirm the three bands, no horizontal scrollbar, and the headline phrases each on their own line.
- Confirm only the §1 colours appear; sample the background, ink, button fill, and secondary text.
- Reload and scroll slowly: visual pieces fade and scale in once over about 400 ms with a slight spring settle, text rises and fades, only the ticker and headline loops keep running, and entrances do not replay when scrolling back up.
- Hover the footer links and confirm the 200 ms colour and underline shift; hover the download button and confirm the roughly 600 ms horizontal swell.
- Enable reduced motion in the operating system and reload: everything appears in final position instantly.
- Disable scripting and reload: all copy and placeholder captions remain readable.
- Check every link points to a `.example` address and every image is a labelled placeholder with no real photograph loaded.
- Confirm there is no cookie banner, popup, navigation bar, pricing, or form anywhere on the page.
