# OrbitQuest Digital — Design Objects Homepage (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a dark, poetic lighting-and-objects brand homepage exactly as observed.

## Goal
Build one self-contained index.html replicating OrbitQuest Digital (orbitquestdigital.example): black header, framed hero "ACT V : ENTER THE DREAM", fable text, cream sculpture section, Objects and Incense sections and a footer with subscribe form.

## Rules
- Copy verbatim, uppercase as written.
- Inline CSS/JS only; no external fonts, images, video or libraries. Generic sans stack.
- Imagery as CSS placeholder panels (dark interior with warm lights, red sculpture, objects table, incense box).
- No prices, products, testimonials or cookie banner.
- Respect prefers-reduced-motion.

---

# Replica Specification

## §1 Identity
- Brand: OrbitQuest Digital. Tab "orbitquestdigital.example – OrbitQuest Digital".
- Palette: black #000, cream #f1ebdf, white #fff, blue-grey display #8a9bb0, copper frame #b07a43.
- Transitions 0.15s cubic-bezier(.4,0,.2,1).

## §2 Header
Black, cream type: "MENU" left, "OrbitQuest Digital" centre, "LOG IN" and "ORDER (0)" right; thin white rule below.

## §3 Hero
Large blue-grey "OrbitQuest Digital" over a dark copper-framed rectangle (dark interior, small warm lights). "ACT V" at left edge; cut-off "GOL" at bottom right. H1 "ACT V : ENTER THE DREAM".

## §4 Fable
"THE TELLER OF THE FABLE. THE COLLECTOR OF DREAMS. THE WITNESS TO LOVE AND KNOWLEDGE, WITHIN, AND WITHOUT."

## §5 Cream section
Dark red sculpture + "The seed in bloom, wrapped in beauty as an offering. Beauty as a beacon for those who seek knowledge."

## §6 Objects
Table with objects; "OBJECTS" / H1 "EXPLORE OBJECTS".

## §7 Incense
Brown incense sticks in a white-framed box, "BY MAPLE WORKS", curling smoke; H1 "EXPLORE INCENSE".

## §8 Footer
H2 "SUBSCRIBE" with "FIRST NAME *", "LAST NAME *", "EMAIL ADDRESS *", "SUBMIT". H2 "RESOURCES": "LOCATE A GALLERY", "FOR DESIGN PROFESSIONALS", "DIGITAL CATALOG", "FREQUENTLY ASKED QUESTIONS". H2 "LEGAL": "PATENTS AND TRADEMARKS", "PRIVACY POLICY", "TERMS AND CONDITIONS". H2 "COUNTRY/REGION": "Americas (US dollar $)". "©2026 OrbitQuest Digital LLC, OrbitQuest Digital IS A REGISTERED TRADEMARK OF OrbitQuest Digital LLC".

## §8A Motion Table
| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|
| Links/buttons | hover | colour/opacity | 0.15s | cubic-bezier(.4,0,.2,1) |
| "GOL" strip | load | possible marquee (unverified) | not set | linear |
| Hero | reload | briefly blank then restores | not recorded | — |

## Responsive
Not observed; footer columns stack under 800px.

## What Does Not Exist
No prices, product descriptions, testimonials, contact details, cookie banner, video or iframe.

## Build
Single index.html, inline CSS/JS.

## Verify
Header, framed hero, fable text, three image sections, footer form and columns.
