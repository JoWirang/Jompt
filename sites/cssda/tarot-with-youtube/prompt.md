# Meridian Studio 35 — Interactive Tarot Reading Experience (1:1 Replica Prompt)

## Role
You are a senior creative front-end developer who builds immersive, celebratory single-page experiences: dark celestial backgrounds, gold metallic accents, jewel-toned card art and tactile card interactions.

## Goal
Rebuild Meridian Studio 35 Tarot, a fictional video platform's campaign site offering three interactive tarot readings hosted by its creators (an award-gallery entertainment nominee, 2022). The live site is gone: on 22 Nov 2026 the URL returned only a plain host 404 page ("Error: Page not found" / "The requested URL was not found on this server."). Rebuild the documented experience as one `index.html`, permanent and accessible. English copy verbatim from the documented sources.

## Rules
- Nothing here is a live observation: layout, colour, copy and flow come from the gallery record and contemporary coverage. Do not add colours, sections or components beyond this description.
- Colours are described only (no hex published): deep near-black background, gold and warm metallic accents, rich jewel tones (amethyst, emerald, ruby, sapphire) in the card art, glowing starlit effects. Suggested values: bg `#07060d`, surface `#14111f`, gold `#d9b45a`, pale gold `#f3e3b3`, muted `#a59cbc`.
- Typography is described only (no font name published): an elegant, slightly condensed display serif for card names and mystical headlines; a clean sans for instructions and body. Use generic stacks.
- Imagery is card art and creator video in the source: build card faces with CSS/SVG and the video reading as a labelled placeholder panel with a text version beside it. No `<video>`, no webcam, no external media.
- Robustness fixes from the audit are required: the card draw also works from a plain "Draw a card" button, a reduced-motion mode exists, every video reading has a text version, and there is no limited-time expiry messaging.
- Creator names are fictional stand-ins.

---

# Replica Specification

## §1 Identity
- Name: Meridian Studio 35 Tarot — https://meridianstudio35.example (dead; host 404).
- Type: entertainment / interactive campaign. Gallery tags: animated, responsive, WebGL. Gallery ABOUT: "Three interactive tarot reading experiences featuring your favorite Meridian Studio 35 creators. Available on mobile and desktop."
- Built for a "World Tarot Day" celebration (7 Jun 2022). Tech in the source: WebGL, Web Share API, webcam input, video masking.

## §2 Hero / landing
Headline area with the ABOUT line: "Three interactive tarot reading experiences featuring your favorite Meridian Studio 35 creators. Available on mobile and desktop." Starlit dark background with a fanned deck of glowing cards.

## §3 Theme choice
Three theme cards: Love, Wellness, Fortune. Copy: "Choose from Love, Wellness, and Fortune themed readings guided by Meridian Studio 35 creators prominent within the community." Selecting a theme re-themes the accent (Love = ruby, Wellness = emerald, Fortune = gold).

## §4 The deck
Copy: "Inspired by the themes of the 22 Major Arcana, browse through the reimagined Meridian Studio 35 deck and you may discover your favorite creator alongside your fate!" A browsable grid of the 22 Major Arcana cards (The Fool … The World), each reimagined with a creator silhouette.

## §5 The reading
A shuffle / draw interaction (draw three cards, cards flip in 3D) followed by a creator video reading panel. Copy: "Lumenia, Vera Solen and Edda Whisper will read your cards from a custom, Meridian Studio 35-inspired tarot deck featuring familiar faces like Sadie Norland, Larkin, NOVA FOUR and other popular creators and artists!" Each reading has a text version beside the video panel. A plain "Draw a card" button is always available.

## §6 Result & share
"What will your cards reveal in the areas of Love, Fortune, and Wellness?" with a share button (Web Share where supported, otherwise copy-to-clipboard of the page link).

## §7 Footer
"In celebration of World Tarot Day we teamed up with Meridian Studio 35 to create three interactive tarot readings."

## §8A Motion Table
| # | Trigger | Element | Motion | Status |
|---|---|---|---|---|
| 1 | Draw | Drawn cards | Flip in 3D to reveal the face | documented, unverified live |
| 2 | Shuffle | Deck | Fan / shuffle animation | documented, unverified live |
| 3 | Hover | Card art | Glow | documented, unverified live |
| 4 | Draw → reading | Reading panel | Video-masking style reveal transition | documented, unverified live |
| 5 | Theme select | Page accent | Re-themes the accent colour | documented, unverified live |
| 6 | Scroll | Page | Smooth scroll | documented, unverified live |

No durations were published; use 0.6–0.9s ease-out stand-ins and switch every motion off under `prefers-reduced-motion`.

## Responsive
The record claims mobile and desktop support (not verified live). Build mobile-first: theme cards and drawn cards stack on narrow screens; the 22-card grid goes from 2 to 6 columns.

## What Does Not Exist
Accounts, payments, commerce, limited-time expiry messaging, real creator video, webcam capture, any live-observed copy beyond the quotes above.

## Build
One self-contained `index.html`: inline CSS and JS, CSS/SVG card faces and starfield, 3D flip with `transform-style: preserve-3d`, button-driven draw, text readings, theme re-colouring through CSS variables, no external requests, no `<video>`.

## Verify
- All five quoted lines appear verbatim; three themes; 22 named Major Arcana cards.
- "Draw a card" reveals three cards with text readings; reduced-motion users get instant reveals.
- Theme selection changes the accent; share button works without network requests.
