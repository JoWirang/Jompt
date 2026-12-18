# Beacon Labs 22 — Mobile App Screen: Gift Preview with Confetti (1:1 Replica Prompt)

## Role
Rebuild one captured mobile app screen — the Beacon Labs 22 gift "Preview" screen — as a faithful, self-contained single page. The source capture is a looping video; reproduce it with a CSS animation. This is a screen replica only, not a full app.

## Goal
Show a tall portrait phone frame (390 px wide, rounded corners) centred on a white page. Inside: pale grey screen, status bar, `×` + `Preview` header, and one rounded white gift card that loops from a wrapped gift (`Tap to unwrap`) through a confetti burst to the revealed `Two Tacos`, with `Alex got you a gift!` below. The bottom third of the screen stays empty pale grey.

## Rules
- Build only from this prompt and the companion specification file. Copy text verbatim.
- No `<video>` or `<audio>`: the loop is a CSS animation of about 8 s (midpoint of the observed ~6–10 s). Under `prefers-reduced-motion`, stop the animation and show State B (tacos revealed).
- The gift and taco illustrations are CSS shapes / inline SVG. No image files, external fonts, scripts or network requests.
- Do not build the gallery's own labels (title, breadcrumb, Save/Copy, tags, "See similar", "Explore similar screens") or the gallery's pause/play overlay.
- Do not build the unverified line `They sent you a`, nor the partly cropped white word on the gift image's left edge.
- No tab bar, call-to-action button, text field, price, store name, delivery info or home indicator.
- Use generic system sans-serif font stacks.

---

# Replica Specification

## §1 Identity
Beacon Labs 22 is a food-delivery app; this screen previews a food gift sent to a friend. Language: English. Domain shown only as plain text: `beaconlabs22.example`.
Colours (visual estimates): screen background pale grey `#E8E8E8`; card white / very pale off-white `#FFFFFF`; card header strip slightly darker grey `#DADADA`; tooltip black `#000000` with white text; gift illustration dark purple ground `#3B1F5C` with pink `#F4A6C8`, green `#3DBB7A`, blue `#4A7BF7` accents; confetti blue, yellow `#FFC83D`, green; text black `#000000`.

## §2 Status bar
Black text and icons on the pale grey background. Left `9:41`; right, in order: four rising signal bars, Wi-Fi fan, horizontal battery pill nearly full. No notch and no camera cut-out — the grey runs unbroken between the rounded top corners.

## §3 Header
Left: black `×` (close). Centre: black semibold `Preview`. No other icons or buttons.

## §4 Gift card
The only content block: a rounded white card filling roughly the top 40% of the screen, with a slightly darker grey header strip.
- Strip text, centred, small regular black: `Sam will see this:`
- Illustration area (white inside the card) with two states driven by the loop:
  - **State A — wrapped gift (loop start):** a black rounded tooltip centred above the gift with white text `Tap to unwrap` and a small downward pointer. Below it, a rounded rectangle illustration on dark purple: pink layered cake with white icing and a lit candle, a cupcake, pink/green/blue party hats, and a purple ribbon crossing the image with a large bow in the centre.
  - **Confetti burst (transient):** small coloured pieces — blue, yellow and green dots, short dashes, and at the peak a blue squiggle on the card's right side, with dots and small rectangles scattered across the card — fall and fade.
  - **State B — revealed:** gift and tooltip are gone. Two tacos on white: front taco upright on the left (brown/orange shell, green filling), second taco behind and tilted right, yellow cheese visible on top. A few small confetti specks remain. Centred below: small regular black `Two Tacos`.
- Near the bottom of the card, centred, large bold black H1: `Alex got you a gift!`
- `Sam will see this:` and `Alex got you a gift!` do not change between states.

## §5 Empty lower area
The bottom third of the screen is empty pale grey down to a thin, slightly darker grey strip at the very bottom edge above the rounded corners. No footer and no home indicator.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Status bar `9:41` (static) | Not recorded | Not recorded | Not verified |
| 2 | Header `Preview` + `×` (static) | Not recorded | Not recorded | Not verified |
| 3 | Card strip `Sam will see this:` (static) | Not recorded | Not recorded | Not verified |
| 4 | Loop: State A → confetti burst → State B | ~6–10 s (estimate); build uses 8 s | Not recorded | Verified (loop observed) |
| 5 | Confetti burst (transient; positions change per frame) | Not recorded | Not recorded | Not verified |
| 6 | `Alex got you a gift!` (static) | Not recorded | Not recorded | Not verified |
| 7 | Empty grey lower area (static) | Not recorded | Not recorded | Not verified |
| 8 | No `<video>` in the build (CSS animation instead) | Not applicable | Not applicable | Verified |
| 9 | `prefers-reduced-motion`: animation off, State B shown | Not applicable | Not applicable | Verified |
| 10 | No loader on the screen | Not applicable | Not applicable | Verified |

Suggested timeline for the 8 s loop: 0–3.2 s State A visible (gentle gift wobble acceptable); ~3.2–3.6 s gift scales/fades out; 3.4–5.6 s confetti falls and fades; 3.6–7.4 s State B visible; 7.4–8 s fade back to State A.

## Responsive
The screen exists only as a portrait phone capture. Keep the 390 px frame centred; on very narrow viewports let it fill the width.

## What Does Not Exist
No tab bar, no Send/Claim/Continue button, no text field, no price, no restaurant or store name, no delivery info, no home indicator, no cookie banner, loader or modal, no video element.

## Build
One self-contained `index.html` with inline CSS (keyframes for the loop) and optional tiny inline JS. All artwork in CSS/inline SVG. No external URLs, media tags or web fonts.

## Verify
Confirm the loop runs A → confetti → B and back in about 8 s, both static lines stay fixed, reduced motion shows State B only, no gallery chrome, and no external requests.
