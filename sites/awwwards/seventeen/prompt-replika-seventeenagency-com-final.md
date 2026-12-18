# Atelier Nord Works — Creative Agency Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds minimal agency portfolio sites with a vertical service list, scroll-driven colour-block project columns and an illustrated About view.

## Goal
Build a 1:1 replica of the Atelier Nord Works site (fictional, https://ateliernordworks.example): a creative agency showing projects as flat colour blocks. One `index.html` with the home page and a second view "About" (opened from the "About" pill, with a way back). English copy verbatim.

## Rules
- Copy text verbatim; the clipped tagline "Blurring boundary" stays clipped.
- Colours (visual estimates): plain white page, small grey service list, bold black logo mark, pale grey pills. Project blocks in order: red, dark blue-grey, green, pale green, mustard brown, teal, pink, bright blue, dark brown (a tenth lilac block was seen but has no captured title — do not build it). Terminal tokens include accent blue #00b2ff and mint #64ffda.
- Type in words: large bold upright condensed sans-serif titles; small grey sans list. Generic font stacks only.
- Thumbnails are flat colour blocks — no photos, no `<video>`, no external resources. No cookie banner, login or age gate. No footer (never reached).

---

# Replica Specification

## §1 Identity
Atelier Nord Works — creative agency (project portfolio). English. Desktop observed.

## §2 Header (fixed)
Bold black square logo mark (no text) top left with "A Creative Agency" beside it; pale grey pills "About" and "Contact" top right.

## §3 Service list (left)
"Campaign", "Branding", "Strategy", "Design", "Motion", "Live Action", "Experience".

## §4 Project column (centre)
Wide flat colour blocks with the title and tagline to the right; each scroll step highlights the next project and its block widens:
1. "Frontcraft" — "Expanding the realms of guidelines into new dimensions"
2. "Ancient Arts Museum x Outergrid" — "Art of the past in a space for the future"
3. "Fizzwell" — "Experience points you toward a new flavour"
4. "Fizzwell" — "Taste your dreams"
5. "Elemira" — "Beauty beneath the surface"
6. "Vista Kino" — "Reframing the beauty of cinema"
7. "OPEN Field Festival" — "Blurring boundary"
8. "Facetory" — "Form follows function and feeling"
9. "Tempora x Pro Hoops" — "Counting down to dramatic highs"

## §5 Intro frame
Briefly on first load, scattered number words "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen" appear before the colour column settles.

## §6 Second view: About
Pale grey-green background. Stacked words on small white squares in large bold black type: "A" / "collective" / "of" / "Odd Minds" / "bringing" / "new" / "angles" / "underpinned" / "with" / "meaning". "Menu" top right, "A Creative Agency" bottom right. Small black line drawings: backpack, mug, ice lolly, running figure. Scrolling down: a black screen with small grey icons loosely arranged in a spiral, no readable text, header hidden.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Number words → colour column | Words fade out, column appears | Not verified | use 0.8 s cubic-bezier(0.65,0.06,0.33,0.89) |
| 2 | Scroll | Colour block + title | Active block widens, title highlights | Not verified | width 1 s cubic-bezier(0.32,0.72,0,1) |
| 3 | Scroll | Header | Fixed | Not verified | — |
| 4 | Hover | About / Contact pills | No visible motion | Not verified | 200 ms cubic-bezier(0.32,0.72,0,1) |
| 5 | Scroll | About icon field | No change | Not verified | — |

## Responsive
Desktop only observed; hide the service list and stack titles under 900px.

## What Does Not Exist
No footer, no photos or video, no cookie banner, login or forms, no tenth project block.

## Build
One self-contained `index.html`, inline CSS/JS, flat colour blocks and inline SVG line drawings, `prefers-reduced-motion` support.

## Verify
Nine projects in order with the right colours; the active block widens on scroll; About view opens and returns.
