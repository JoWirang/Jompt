# Lumen Craft 949 — Fine-Dining Restaurant Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds ultra-minimal, image-led restaurant sites exactly as observed, without redesigning anything.

## Goal
Build a 1:1 replica of Lumen Craft 949 (lumencraft949.example), a fictional fine-dining restaurant. One `index.html` with two views: the home page (one dark full-screen photo, four corner links, a faint centred name) and "Information" (hash route `#/information`). English copy verbatim.

## Rules
- Copy text verbatim, including the price spacing ("5 900 NOK") and the arrows in the month pairs.
- Add nothing: no sections, footer, buttons, forms, cookie banner, newsletter or extra decoration. The home page has no footer.
- The text below the month pairs on Information was cut off in observation; do not complete it.
- Colours and fonts are described in words only: near-black page, very dark green/brown dish photo, small thin white text, very low contrast. Use generic font stacks.
- Durations of every motion were not recorded; use gentle placeholders and respect `prefers-reduced-motion`.
- Replace the original photo with a CSS gradient of the same composition (dark dish, a diagonal band of light).
- Only desktop (1919×998) was observed.

---

# Replica Specification

## §1 Identity
Name "Lumen Craft 949"; site type: single-image fine-dining restaurant site; page titles not recorded. Chef credit line (fictional): "Eskil Holm Brandt".

## §2 Home view
1. **Full-screen photo** — fills the viewport; very dark dish in dark green and dark brown with a soft diagonal field of light.
2. **Corner navigation** — small thin white text: "Information" (top left), "Reservations" (top right), "Gift Cards" (bottom left), "Contact" (bottom right). Only "Information" works; the others' destinations were not observed.
3. **Faint centre text** — "Lumen Craft 949", three tiny flower/star symbols, "Eskil Holm Brandt". Nearly invisible on load; fades in to readable after scrolling or after a moment. Scrolling reveals no further content.

## §3 Information view
Black page, white text, one text column.
1. Heading "Information".
2. Prices: "Seasonal tasting menu: 5 900 NOK per guest"; "Wine selections: 3 950 NOK per guest"; "Prestige wine selections: 8 950 NOK per guest"; "Seasonal non-alcoholic drink selections: 1 900 NOK per guest".
3. "We release reservations on the 1st of each month at 12:00PM CET (mid day), two months ahead of the desired booking."
4. "We offer tables for 1-6 guests in our main dining room. For larger tables we offer our private dining room."
5. Email "hello@lumencraft949.example".
6. Month pairs: "January → March", "February → April", "March → May", "April → June", "May → July", "June → August", "July → September", "August → October", "September → November", "October → December", "November → January", "December → February".
7. Text below was cut off — not observed.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Centre text and symbols fade from near-invisible to readable | load / scroll | verified | not recorded |
| 2 | Very slow pan/zoom of the hero photo (light band shifts) | load / scroll | verified | not recorded |
| 3 | Hover on "Information" / "Reservations" | hover | no visible change | — |

## Responsive
Only desktop observed. Keep the four corner links pinned to the corners at every width; the Information column narrows with side padding on small screens.

## What Does Not Exist
Headline on first load, sections, footer, buttons, forms, login, cookie banner, hover effects.

## Build
One `index.html`, inline CSS and JS, hash routing between home and `#/information`, gradient photo placeholder, CSS fade and slow pan.

## Verify
- Home shows only the photo, four corner links and the faint centre text that fades in.
- Information shows four prices, two rules, the email and 12 month pairs, nothing after.
- No external requests, no `<video>`, reduced motion disables the pan and fade.
