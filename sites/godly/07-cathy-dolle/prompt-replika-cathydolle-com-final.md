# Aurelia Lab One — Interactive Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and creative front-end developer experienced with sparse, experimental, canvas-driven portfolios. You rebuild faithfully; you do not redesign.

## Goal
Rebuild the Aurelia Lab One homepage (aurelialabone.example) 1:1: a stark white page that shows almost nothing at first, a tiny serif small-caps header, a small black outlined square in the centre, a hidden 12-project LIST / SLIDER index with an "OPEN PROJECT" control, and "CONTACT" bottom-right.

## Rules
- Copy text verbatim, including the French labels "Retour à l'accueil" and "Accéder à Shop/playground".
- White and black only. No other colours, no dividers, shadows or rounded corners.
- Serif small caps for all text (generic serif stack; no named font).
- Project imagery was never visible during observation: use abstract monochrome placeholders, never invented artwork or descriptions.
- No footer, no CTA buttons, no search, cart, language switcher or hamburger.

---

# Replica Specification

## §1 Identity
Aurelia Lab One — portfolio of an interactive designer / front-end developer. Style: experimental, minimal, clean, interactive, editorial; colour: muted. English body copy with French navigation labels.

## §2 Header
- Top-left: "Aurelia Lab One" (small serif small caps), a home link labelled "Retour à l'accueil".
- Top-right in order: "ABOUT" / "SHOP" / "PLAYGROUND"; Shop/Playground carry the label "Accéder à Shop/playground".
- External links Picturegram and Streamly; email hello@aurelialabone.example.

## §3 Centre square
A small black outlined square in the centre of the page, acting as custom cursor / loading marker.

## §4 LIST / SLIDER — 12 projects
Toggle "LIST" / "SLIDER". Projects, numbered and clickable, verbatim:
01 ORD / 02 PIERRE MAREL / 03 LUCKY LEAVES / 04 REVONNE / 05 NICOLAS BRUN / 06 KVSR / 07 JEAN SOMCHAI / 08 JESS HARLOW / 09 SERVICES CONTENU / 10 MARTIN LORIN / 11 .GRAIN / 12 RUE SAINT AMEL.

## §5 "OPEN PROJECT"
A control labelled "OPEN PROJECT" acts on the active project.

## §6 CONTACT
"CONTACT" bottom-right, pointing to hello@aurelialabone.example.

## §7 Colour and Type
White #FFFFFF, black #000000. Serif small caps throughout, small sizes.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Custom cursor square | pointer move | The small outlined square follows the pointer with easing |
| 2 | Project reveal | hover | Hovering a project name reveals its placeholder image near the cursor |
| 3 | LIST / SLIDER | click | Switches between a vertical list and a horizontal slider of projects |
| 4 | Slider drag | drag / wheel | Slider moves horizontally; the active project updates "OPEN PROJECT" |

## Responsive
On touch screens the custom cursor is hidden and the square stays centred; the list remains readable at small sizes.

## What Does Not Exist
No video, audio, map, 3D models, embeds, footer, dark toggle, language picker, login, cookie banner or loader screen.

## Build
One self-contained HTML file, inline CSS/JS, monochrome CSS placeholders, generic serif stack, prefers-reduced-motion respected.

## Verify
Compare header text and positions, centre square, toggle, the 12 project names and order, OPEN PROJECT and CONTACT against this spec; report differences ordered by severity.
