# Bramble Labs Co — "The New Hollywood" Photography Exhibition (1:1 Replica Prompt)

## Role
You are a senior front-end developer and interaction designer who builds cinematic, gallery-style exhibition sites with long intros, 3D photo spirals and hover-driven choosers.

## Goal
Build a 1:1 replica of the Bramble Labs Co exhibition site: a black-screen intro that becomes a 3D photo spiral, a "choose your gallery" page with two magazine covers (ORIEL and VESPER, both fictional magazines), and a second view with the introduction to the Oriel gallery. Every photo and cover is a generated CSS placeholder panel with the same composition.

## Rules
- Copy text verbatim; keep capitals, punctuation and the capital "They" after the colon. Do not fix typos. Do not change numbers or dates ("2018 to 2025").
- Add nothing that is not listed: no scroll content, no cookie banner, no login, no footer, no eyebrow labels, no ticker, no arrows. The text "Ada Lorne editor-in-chief", a "Skip Intro" link, a "Close menu" control and the markup heading "The Oriel and Vesper Photoshoots Magazines" were only in the markup of the original and are NOT built.
- Never invent the exact hover word for Oriel ("WELCOME to ORIEL" was never observed) — on hovering the Oriel cover show the mirrored state but no welcome word. The destination of "Go to Gallery" and the Vesper gallery are unobserved: the button does nothing and the Vesper gallery does not exist.
- Colours and fonts are described in words only (elegant high-contrast serif, plain sans, script accent); use generic font stacks and no named typefaces.
- Animation timings were not recorded; waits in the original were long (about 15s intro, about 30s total on first load) and are shortened in the replica, with a note.
- The spiral and hover must really move; do not freeze transient animations. Respect `prefers-reduced-motion` by showing the spiral statically.

---

# Replica Specification

## §1 Identity
Site "Bramble Labs Co (ORIEL & Vesper, The New Hollywood Photography Exhibition)". Second view title "ORIEL: The New Hollywood". Multi-view: gallery chooser plus Oriel intro, kept in one file as separate views.

## §2 Site Map
Chooser (home) → click "Oriel Gallery" → cut to a black screen with small grey serif "THE NEW HOLLYWOOD" → Oriel intro view. "Go to Gallery" (unobserved destination) and the Vesper gallery are not built.

## §3 Colour (words only)
Black everywhere (intro, chooser, nearly black Oriel intro). White text; grey text on the Oriel intro and for the hover greeting. Pale grey-white background while a cover is hovered. Covers are full-colour photos with strong red, blue and mauve tones.

## §4 Typography (words only)
Intro "THE ORIEL" and "and VESPER": elegant high-contrast serif, white; "and" small, in a flowing script, overlapping the line. Hover greeting "WELCOME to VESPER": large grey elegant serif, "to" in script. Chooser heading "Choose which gallery you want to explore": plain letters. Oriel intro text: grey elegant serif. Cover title "ORIEL": large white capitals; other cover text small and plain.

## §5 Intro and Stage
1. Plain black screen.
2. Centred white serif text "THE ORIEL" on one line and "and VESPER" on the next, with small white serif text below: "As seen in the Bramble Labs Co Tower, located in" / "New York City" and a small circular loading mark underneath.
3. After the wait, the intro turns into a 3D spiral or vortex of tilted photographs floating and rotating on black (portraits of people, including a woman in black on a blue ground and a woman in black lace on a mauve ground), drawn as CSS placeholder panels.
4. After a longer wait the spiral settles into the chooser.

## §6 Gallery Chooser
Single viewport, no scrolling, no scrollbar. Black background. Plain white centred text at the top: "Choose which gallery you want to explore". Two magazine covers side by side, slightly tilted:
- Left, ORIEL: a woman lying down holding a red ribbon and a red carnation in her mouth; large white capitals "ORIEL" and the line "The romance of fall fashion starring MARISOL VANE".
- Right, Vesper: a close-up of a man; texts "Mavericks of Hollywood Vesper", "KAI UNFILTERED" and small "STORY AND PHOTOS BY INES CALLOWAY".

### Hover
The hovered cover moves forward and scales up while the other cover fades to a washed-out pale version; the page background turns pale grey; the heading disappears. For the Vesper cover large grey elegant serif text appears at the top right: "WELCOME to VESPER" (with "to" in script). For the Oriel cover the same mirrored state happens without any invented greeting word.

## §7 Oriel Intro View
Almost black background, centred grey elegant serif text in three paragraphs:
1. "ORIEL has long been a partner for women in Hollywood — to connect, to provoke, to move the cultural needle. In these photographs, taken from 2018 to 2025, their growing power dominates every frame."
2. "The old binary — serious actress or brand-builder, artistic or commercial — has collapsed. In its place stands a new kind of force: the multihyphenate woman who shapes her own image and owns the infrastructure behind it."
3. "Performers like Maren Voss, Dalia Quince and Odessa Wren no longer merely take roles: They choose them, develop them, and use their visibility to elevate passion projects. Their legacy is built on craft — but also on never surrendering the narrative."
Then a "Go to Gallery" button at the bottom centre (non-functional).

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Intro to spiral to chooser | load | text appears, then photos spiral and float, then settle into the chooser | not recorded | verified |
| 2 | Cover hover | hover | hovered cover grows and moves forward, other fades, background pale grey, greeting appears (Vesper) | not recorded | verified |
| 3 | Gallery transition | click "Oriel Gallery" | cut to black "THE NEW HOLLYWOOD" then the Oriel intro view, no motion | not recorded | unverified |
| 4 | Oriel hover greeting word | hover Oriel cover | exact word not captured | not recorded | unverified |

## What Does Not Exist
Cookie banner, login, forms, footer, scrolling content, scroll animations, Vesper gallery pages, any destination for "Go to Gallery".

## Build
One `index.html`, inline CSS and JS, three states (intro/spiral, chooser, "THE NEW HOLLYWOOD" cut, Oriel intro) switched by JS, CSS 3D transforms for the spiral and covers.

## Verify
- Intro text, spiral, chooser appear in order (shortened waits, noted on the page).
- Hovering Vesper shows "WELCOME to VESPER" and pale background; hovering Oriel shows no welcome word.
- Clicking the Oriel cover cuts to the black screen and then shows the three paragraphs and "Go to Gallery".
