# Harbor Signal — Fullscreen Browser Game Replica Prompt

## Role
Rebuild the observed single-screen browser game as a self-contained static HTML/CSS/JS experience using CSS landscape art in place of the unrecorded original game assets.

## Goal
Represent a vivid title screen, three-line block game title and yellow BEGIN button, then the observed diagonal transition, LOADING screen and illustrated street scene.

## Rules
- Use only this prompt and `replika-messenger-abeto-co-spesifikasi.md`.
- Fictional game name and branding: `Harbor Signal`. Do not reuse the original game name or source URL. No real brands, names or outside imagery.
- Keep a single full-viewport no-scroll experience without header/footer/navigation or extra explanatory copy. All scene details are communicated visually in CSS shapes; the game street itself has no text or HUD.
- The only text in the title screen is the three-line title `HAR / BOR / SIG` and `BEGIN`; the transition screen says `LOADING`.
- Preserve the observed simple colors and composition without inventing font names or numeric colors in the prompt. Generic sans-serif. Do not add screens or controls.
- The initial loader has a short practical delay rather than the observed 10–25 second wait. Record that adaptation in the spec. Clicking BEGIN runs a diagonal wipe, LOADING, then the street view. This is a visual preview, not a functional game.
- Self-contained `index.html`; inline CSS/JS only; no images, media, network, cookie UI or external fonts. Honor reduced motion.

---

# Replica Specification

## §1 Identity
`Harbor Signal`, fictional full-screen browser game. Single page and no URL change. Generic sans-serif, no external font.

## §2 Initial load
White full viewport with a teal diagonal shape rising from below. Use a practical 1.2-second initial delay, replacing the observed 10-second first load and approximately 25-second reload. Do not reproduce the fade/zoom as no exact timing was recorded.

## §3 Title screen
Bright teal-blue sky above a colorful illustrated island/city with trees, a lighthouse and a dark tall building. Huge heavy rounded white block lettering with dark outline/shadow on three lines: `HAR`, `BOR`, `SIG`. Small rounded yellow button `BEGIN` below. Nothing else; no header or footer.

## §4 Begin transition and street view
BEGIN starts a diagonal wipe, then full-screen `LOADING`, then a flat hand-drawn comic street illustration: curved uphill road between grey-green buildings, turquoise vending machine on the left, round orange-framed convex mirror, traffic cone, orange parking sign with right arrow, and a rear-view central character wearing a white top, dark skirt, orange shoes, carrying a red Harbor Signal bag. Street contains no readable text, HUD, menu or button. CSS illustration stands in for the game scene; do not simulate game controls.

## §5 Motion and evidence limits
The loader's observed frame sequence was 1 second per 8-frame cycle with delays of 0 to 0.875 seconds. Original overall loading duration is shortened for usability. Island fade/zoom, transition and scene timing were unrecorded. Scroll changes nothing. Tablet/mobile were not observed; fit the scene to smaller viewports without adding layout content.

## What Does Not Exist
No header, navigation, footer, prices, login, cookie banner, page text over the street, HUD, additional game controls, external assets, video, iframe or network requests.

## Verify
One viewport-only scene at a time; initial title then BEGIN transition to street; no scroll, links, unrelated copy, real brand name or external resource. Reduced-motion users receive the same states without transition animation.
