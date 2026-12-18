# ChronoBox — Tennis Brick-Breaker Promo Landing (1:1 Replica Prompt)

## Role
You are a front-end developer who builds branded browser-game landings: a one-screen court, a huge title, one "PLAY" pill and a slide-in menu.

## Goal
Rebuild "ACE ChronoBox", the landing of a fictional apparel brand's tennis game (chronobox.example), as one `index.html`: loading screen, court scene, consent dialog and menu overlay on a single URL.

## Rules
1. Copy text verbatim, including the visible bug "Welcome to undefined Consent Management".
2. "PLAY" and the menu items open nothing; do not claim that playing needs a sign-in. No audio.
3. The 3D court is a labelled placeholder; only a simple ball, paddle and blue brick blocks move inside it.
4. The logo is a fictional white heron mark.
5. A reload skips the loader and the consent dialog.

---

# Replica Specification

## §1 Colour and type (described, no hex published)
Dark green court and backgrounds, bright yellow-green accent, white lettering, blue bricks. Large clean bold capitals without serifs; small plain capitals on "PLAY".

## §2 Loading screen
Dark green, white logo top left, glowing yellow-green tennis ball centre bouncing (500ms, cubic-bezier(.5,.05,1,.5), infinite alternate), thin horizontal bar filling; a paddle moves 3s, cubic-bezier(.55,0,.1,1), infinite alternate.

## §3 Home (one viewport)
Court seen from above at an angle, blue brick wall, ball and paddle, "ChronoBox" and the logo on the court wall. White logo top left; three-line hamburger top right. Centre left, very large: "ChronoBox" in white, "ACE ChronoBox" in yellow-green, thin yellow-green rule below. Bottom right: outlined pill with a ball icon and "PLAY" (no hover change).

## §4 Consent dialog (after the scene loads)
"Welcome to undefined Consent Management". Body: "We and our 3 partners are committed to protecting your privacy. In order to offer you an optimal browsing experience, we process your personal data for audience measurement, content personalization, content performance measurement, advertising performance measurement, advertising personalization, as well as for targeted advertising campaigns. By clicking "Agree", you accept the use of cookies and of all the data processing outlined above, as well as our legitimate interest in using your data for the purposes set out in our privacy policy. By clicking "Disagree", you refuse the use of cookies, with the exception of those required for the site to function properly. Please note that refusing cookies may affect the browsing experience, and you may not be able to access certain features."
Links and buttons: "our 3 partners", "Learn More →", "Disagree and close", "Agree and close". Closing it zooms briefly into the brick wall, then pulls back.

## §5 Menu overlay
Dark green panel about a third of the width slides in from the right; the page dims and "ChronoBox" turns muted olive grey. Speaker icon top left of the panel, "X" top right, yellow-green dividers: "HOW TO PLAY", "THE PRIZES", "GAME RULES", "FAQ", "PRIVACY POLICY", "PLAY" (pill), "COOKIES SETTINGS", "chronobox.example", "UNITED KINGDOM (EN)".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Loader ball bounce, paddle, bar | load | verified (timings above) |
| 2 | Camera drifts slowly; ball and paddle move | always | verified |
| 3 | Zoom into bricks and back | closing consent | verified |
| 4 | Menu slides in, title dims | hamburger | verified |
| 5 | "PLAY" hover, page scroll | — | no change |

## Responsive
Only desktop observed; on phones the panel takes most of the width.

## What Does Not Exist
Login or member gate, newsletter, search, forms, a second page.

## Build
One `index.html`, inline CSS/JS. Reduced motion: no loader, no drift, no zoom.

## Verify
- Closing the consent dialog leaves the clean home; the menu opens and closes.
