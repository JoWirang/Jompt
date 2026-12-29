---
title: Vast Studio — Design and Technology Company
sourceUrl: https://www.hugeinc.com
siteType: Agency & Studio
author: tole
tags: agency, portfolio, editorial, oversized-type, magenta
---

# Vast Studio — Design and Technology Company

## Role

You are a front-end builder recreating, from this specification alone, the homepage of a fictional design and technology company called Vast Studio. Build a single self-contained page that captures the reference homepage's structure, proportions, colour discipline, typographic scale and motion character. Every brand, person, client, product, place, date and sentence in your build must be invented for Vast Studio; nothing may be copied from any real company, and no real client names, logos, photography or copy may appear. Where the reference uses photography, video or client marks, substitute clearly labelled placeholder boxes with fictional captions.

## Goal

Produce a confident, editorial agency homepage on a warm cream ground: a slim top navigation, an oversized seasonal hero word with a sculptural icy ribbon visual and a showreel play control, a manifesto statement with a client-name strip, a five-item selected-work grid, a long-term-partnership section with a list of engagement outcomes, six numbered solution rows, a single ideas/news feature, a closing contact call to action, and a footer with a newsletter field and two link columns. The page should feel calm, spacious and typographically led, with one electric magenta accent used sparingly, very tight display letter-spacing, and smooth long-ease reveals rather than bouncy effects.

## Rules

- Fictionalise everything: the studio name, client names, project titles, people, places, dates and all body copy in the build must be invented. The example names in this specification are placeholders to be replaced or kept as invented names, never swapped for real ones.
- Use only the measured colours listed in §1, at most seven distinct hex values in the whole build. Do not introduce additional hex colours for shadows, borders or states; derive tints with opacity of the listed colours instead.
- Set type by character, not by proprietary name: a clean neo-grotesque sans with tight tracking for display, and a plain system sans fallback stack. Do not load or name any proprietary typeface.
- Media must be labelled placeholder boxes (for example "Placeholder — showreel still, icy ribbon sculpture") with the aspect ratios described, never hotlinked imagery.
- Any link or email address shown must use a `.example` domain, for example `hello@vast-studio.example` or `https://vast-studio.example/work`.
- Never build a cookie or consent banner, a consent-settings panel, or a newsletter popup/modal. A plain inline newsletter field in the footer is part of the layout; a pop-up is not.
- Motion durations may only come from the measured values in §8A. Where §8A says "not recorded", either omit that animation or keep it instantaneous; do not invent a duration.
- Respect `prefers-reduced-motion`: reveals must not hide content when reduced motion is requested, and looping ambient motion must stop.
- Keep the page usable with keyboard only: visible focus states, real buttons for the menu and play controls, and alt-equivalent labels on every placeholder.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum:

- Warm cream ground: `#f7f4ee` — the dominant page background.
- Paler cream panel: `#faf8f4` — raised cards and alternating panels.
- Near-black warm ink: `#0d0b0a` — primary text and dark panels.
- Electric magenta accent: `#ff0090` — links on hover, small markers, play affordance, selection highlights; use sparingly.
- Deep magenta: `#ba116f` — pressed/active accent states and small labels on cream.
- Mid warm grey: `#76726e` — secondary text, captions, meta lines.
- Dark warm grey-brown: `#433f3c` — tertiary text on cream and hairline-adjacent labels.

Pure white and pure black also occur in the reference for inverse text and media frames; in this build express those as white/black keywords or opacity of the ink above so the seven-hex budget is not exceeded.

Type character: one neo-grotesque sans family throughout, weights roughly regular to semibold, no serif anywhere. Display lines are set extremely tight: letter-spacing about -0.05em and line-height about 0.88–0.9, so oversized words read as solid blocks. Headings step down through roughly 6.875rem / 5.5rem / 3.875rem / 2.875rem at wide desktop, tightening to about 3.125rem / 2.5rem / 2.25rem / 2rem on small screens, always with the same -0.05em tracking. Body copy is about 1.125rem rising to about 1.25rem on wide screens, line-height near 1.5 for paragraphs and about 1.1–1.3 for large statement text. Navigation links are about 1rem with -0.03em tracking and line-height 1. Small meta labels are 0.6875–0.875rem. The layout grid is 4 columns on mobile, 8 on tablet and 12 on desktop, with page margins of 1.25rem on mobile, 2.5rem on tablet and a fluid 2.5–3.75rem on wide desktop, and gutters of 0.5rem rising to 1–1.5rem. Corner radii, where used on cards and pills, sit between 6px and 24px, with fully rounded pill shapes for call-to-action buttons.

## Header and navigation

A slim fixed or sticky header on the cream ground: the fictional wordmark "Vast." at the left (note the full stop as part of the mark), then primary links labelled Work, Solutions, Approach, Company, Ideas and Careers, and a pill-shaped "Let's talk" contact button at the right. On narrow screens the links collapse behind a "Menu" button that opens a full-screen cream overlay listing the same links at display size, plus the contact button. Header text is near-black on cream; link hover shifts colour toward magenta. The header must remain legible over the hero and must not gain a drop shadow or a coloured bar.

## Hero — seasonal oversized word and showreel

The first viewport is dominated by one oversized word, for example "Breathe." set at display scale (the largest step, fluid up to roughly 18.75–20.625rem on very wide screens) in near-black, tight-tracked, occupying most of the width. Behind or interwoven with the word sits a sculptural placeholder visual: a pale icy ribbon form, centred, sized to roughly the smaller of 96% of the container width and 94% of its height, labelled as a placeholder for an icy ribbon sculpture. A short seasonal greeting line in smaller type sits near the word, for example "Warm wishes from Vast Studio." A "Play showreel" control — a circular button with a play triangle and a text label — sits low in the hero; activating it would open a video lightbox, but in this build it may simply toggle a labelled placeholder panel, since no real video exists. The hero ground stays cream; the ice visual provides the only cool tone, described in words as pale blue-grey rather than given an extra hex. Ambient motion: the ice still gently breathes in opacity (see §8A), and hero copy reveals upward on load.

## Manifesto statement and client strip

Below the hero, a large statement heading, for example "We make things that matter to people." followed by a short paragraph in large body type: an invented two-to-three-sentence position statement about making versus making things that resonate, mentioning design, technology and human judgement in fictional wording. Under it, a row of four text links with arrow or underline affordances, for example "See the work.", "Discover our solutions.", "Check our approach." and "Latest ideas and news." Then a quiet strip of fictional client names as text wordmarks in mid grey — invent about fourteen plausible fictional names across sectors such as food, sport, media, finance, health and retail — presented as plain text at modest size, evenly spaced, wrapping onto two or three lines on desktop. A secondary pair of links, "This is Vast Studio." and "Want to join us?" may close the section.

## Selected work grid

A section heading "Our work." at display size, followed by five case-study cards. Each card is a labelled media placeholder (landscape, roughly 16:9 or 4:3) above a fictional client name in semibold and a one-line invented outcome description, for example a broadcaster making event schedules easier to browse with AI, a finance tool making tax reporting effortless, a cooking brand blending commerce and recipes, an ingredients company rebranding for investors, and a long-running platform partnership. Vary the grid rhythm: on desktop, cards span differing column widths in an asymmetric editorial arrangement rather than five identical tiles, with generous vertical gaps. On hover, a card's media placeholder scales very slightly and its title colour shifts toward magenta, using the long measured ease. Cards are links to `.example` destinations.

## Long-term partnership section

A heading such as "Never one and done." with a supporting sentence about co-creating, measuring impact and repeating, in invented wording. Below, a stacked list of about five outcome rows separated by hairlines in a pale neutral tone: each row pairs a short bold lead-in (for example a duration claim like "Fourteen years. Several businesses. Constant reinvention.") with a one-line description of an invented engagement result, such as a new digital brand expression, a suite of intelligent products, composable commerce for a luxury cooking brand, a brand able to carry clinical weight, or engaging game audiences for major releases. Rows are text-led, large type, with the lead-in in near-black and the description in dark grey-brown. No logos, no photography in this section.

## Solutions — six numbered rows

A heading "Solutions." with a strapline of three short hyphenated qualities, for example "AI-native. Systems-driven. Expert-led." and one sentence about turning ideas into impact. Then six numbered rows, 01 to 06, each a full-width link row with the number in mid grey, a large title, and a short descriptor: brand strategy and design ("Brands that move with culture."), marketing and content ("Insight and creative that cut through."), products and platforms ("From idea to adoption, fast."), composable commerce ("Commerce built around your business."), customer experience ("Experiences that meet every moment.") and AI activation ("Transforming how teams work, today."). Invent equivalent fictional descriptors if preferred, keeping the six capabilities and the numbering. Rows separate with hairlines; on hover the title shifts colour to magenta and nudges or reveals an arrow, using the measured colour transition. On mobile the number, title and descriptor stack.

## Ideas and news feature

A heading "Ideas and news." followed by a single wide feature card: a labelled placeholder image, a small meta line giving a category, a one-minute read time and an invented date, and a title such as "Things that matter. Download the white paper." The card is one link to a `.example` address. Keep this section deliberately sparse — one feature, lots of cream space around it — rather than a dense article grid.

## Closing call to action

Two large link blocks side by side on desktop, stacked on mobile: "Work. Check our latest work." and "Contact. Ready to talk?" each set at heading size with the second phrase in grey, the whole block acting as a link. A short farewell line such as "Bye." may appear as a playful oversized sign-off near the footer, echoing the hero's single-word confidence.

## Footer

A dark or cream footer — keep it cream with near-black text to match the reference's light close — containing: an inline newsletter prompt such as "Get Vast Studio in your inbox." with an email input and submit button, a one-line reassurance about respecting the inbox with a privacy link to a `.example` address, and two link columns. Column one: Work., Solutions., Approach., Company., Ideas., Newsletter. Column two: Join us., Contact us., and three social labels (for example LinkedIn., Instagram., X.) plus Legal notices. Note the full stops after each label. A bottom row carries an invented copyright line with a fictional year and a Privacy. link. Do not add a consent-settings control, banner or popup anywhere in the footer or page.

## §8A Motion Table

Only measured durations are listed; anything else is "not recorded" and must not be invented. Evidence priority used: rendered capture first, then measured stylesheet values, then script literals.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Hero ice still, ambient loop while loading | Opacity breathes down to about 0.55 at midpoint and back | 2600ms, infinite | ease-in-out | Measured stylesheet keyframes |
| Cursor-following marquee label, while hovering a card | Text span translates -100% horizontally, looping; label fades in | 10000ms loop; 150ms fade-in with 250ms delay on entry, 150ms on exit | linear for loop; ease-in-out for fade | Measured stylesheet |
| Card / media hover | Transform (slight scale or shift) with background-colour change | 700ms transform; 400ms background-colour | cubic-bezier(0.625, 0.05, 0, 1) | Measured stylesheet |
| Link and row-title hover | Colour shift toward magenta | 700ms | cubic-bezier(0.625, 0.05, 0, 1) | Measured stylesheet |
| Secondary transform hovers | Transform only | 600ms | cubic-bezier(0.625, 0.05, 0, 1) | Measured stylesheet |
| Fades (opacity-only elements) | Opacity | 300ms (common) and 400ms (slower variant) | default ease | Measured stylesheet |
| Press feedback token | Small press state change | 160ms | not recorded | Measured stylesheet token |
| General UI transitions token | Colour/opacity UI states | 200ms; slow variant 300ms | cubic-bezier(0.23, 1, 0.32, 1) | Measured stylesheet token |
| Overlay entry / exit tokens | Menu or lightbox overlay | 400ms in; 200ms out | not recorded | Measured stylesheet token |
| Default transition fallback | Colour, background, border, fill, stroke | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet |
| Scroll reveal (headings, cards, hero copy) | Starts opacity 0, hidden, translated down 2em (sticky cards 150% on desktop), then rises into place; individual letter/word spans transition transform | 600ms for the span transform transitions | cubic-bezier(0.625, 0.05, 0, 1) | Rendered capture, corroborated by stylesheet start state |
| Pill button circle, hover/press | Circle element transitions transform and colour | 700ms | cubic-bezier(0.625, 0.05, 0, 1) | Rendered capture |
| Hero media image fade-in | Opacity | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Showreel lightbox open/close | Video panel appears over page | not recorded | not recorded | Not measured |
| Mobile menu open/close | Full-screen overlay | not recorded | not recorded | Not measured |
| Page-load hero entrance sequencing | Staggered copy reveal | not recorded | not recorded | Not measured |

Reduced-motion handling is part of the reference: reveal start states only apply when reduced motion is not preferred, so content must be visible immediately for reduced-motion users.

## Responsive

Breakpoints measured in the stylesheet cluster at 40rem, 48rem, 64rem, 75rem, 90rem, 112.5rem and 160rem, with hover-specific rules gated behind hover-capable pointers at desktop widths. Mobile (around 390px wide): single column, 4-column grid, 1.25rem margins, display type at the small steps (hero word still oversized but wrapping within the viewport), navigation behind the Menu button, work cards full width, solution rows stacked, closing blocks stacked, footer columns stacked. Tablet (48rem and up): 8-column grid, work cards begin pairing. Desktop (64rem and up): 12-column grid, 2.5rem margins growing fluidly, asymmetric work grid, two-column closing blocks, hover effects active only where a hover pointer exists. Very wide screens scale display type up through the fluid clamp steps rather than adding more content. Capture limitation, stated honestly: this specification is based on the homepage only, inspected at desktop and mobile widths; inner pages, the menu overlay's exact choreography, the showreel lightbox behaviour and any signed-in or personalised states were not verified and are described only as far as the homepage evidence supports. Seasonal hero content may rotate; the structure, not the specific greeting, is the durable part.

## What does not exist

- No cookie or consent banner, consent-settings panel, or newsletter popup — do not build them, even as decoration.
- No pricing table, product catalogue, shopping cart or checkout; this is a services homepage.
- No testimonials carousel, star ratings, or client quote slider; partnership proof is the text outcome list.
- No search box, language switcher, or account sign-in in the header.
- No sidebar, breadcrumb trail, or pagination on the homepage.
- No dark-mode toggle; the cream ground is fixed.
- No real client logos, photography, video or copy; placeholders and invented names only.
- No chat widget, sticky bottom bar, or exit-intent overlay.

## Build

Build one self-contained page (semantic header, main sections in the order above, footer) with the seven-colour palette, the tight-tracked neo-grotesque type scale, the 4/8/12-column grid behaviour and the measured motion values from §8A. Use labelled placeholder boxes for the ice sculpture, showreel still, five work cards and the ideas feature, each with its fictional caption visible. All links point to `.example` destinations and any email uses a `.example` domain. Implement hover states only under hover-capable media queries, honour reduced-motion preferences, and keep every interactive element keyboard reachable with a visible focus ring in magenta. Do not add analytics, consent tooling, popups or external assets.

## Verify

Check before finishing: the hero word, manifesto, work grid, partnership list, six solution rows, ideas feature, closing blocks and footer all appear in order; no more than seven distinct hex values exist in the build; no proprietary font is named or loaded; every media area is a labelled placeholder; every link and email uses `.example`; there is no consent banner, consent panel or newsletter popup; every animation duration matches §8A exactly and "not recorded" items have no invented duration; reduced-motion users see all content without animation; at about 390px wide nothing overflows horizontally and the menu button works; at about 1440px wide the asymmetric work grid and two-column closing blocks render as specified; and all names, clients and copy are fictional.
