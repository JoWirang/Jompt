# Pebble Craft — Fashion Game Microsite (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds minimal, single-screen microsites exactly as observed, without inventing anything that was not seen.

## Goal
Build a 1:1 replica of the Pebble Craft intro screen, a fictional fashion game microsite. One `index.html`, one full-screen view, no scrolling, no visible navigation. English copy verbatim.

## Rules
- Copy text verbatim, including the missing full stop in the cookie text: "at any time You can consent".
- Colour and type are described in words only (no hex codes or font names were published): solid coral-red background, dark burgundy lettering, generic serif italic for the headline, generic sans for the rest.
- The screen is completely static in every observation (about four minutes): no loader, no moving elements, no marquee, no scroll effect. Build it with no animation and no JavaScript.
- The controls that exist only in the page text ("0/5", "toggle navigator", an unnamed button, "open jackets slider") were never visible and clicks had no effect. Do not render them as visible content.
- The game / jackets slider content was never opened and is not invented. There is no second page, no prices, no footer, no login, no forms.
- The cookie bar is shown in its second-load state (it did not appear on the first load) and covers the bottom line. Its buttons do nothing.
- Only a desktop viewport was observed; tablet and mobile behaviour is unobserved and not guessed.

---

# Replica Specification

## §1 Identity
Site name "Pebble Craft", tab title "Pebble Craft", type: game / fashion microsite, single page.

## §2 Site map
One page only. Scrolling changes nothing. No login area.

## §3 Colour
Flat coral-red background; dark burgundy lettering. The cookie bar is black and full width with a dark pill "Accept" button. Nothing else.

## §4 Typography
Wordmark centred at the top. Giant centred headline: "The Max Pebble Craft" in mixed-case italic above "Pebble Craft CIRCLE" in large, upright, widely spaced capitals. Small italic subtitle. Small bottom line.

## §5 Sections, in order
1. **Wordmark** — "Pebble Craft", top centre.
2. **Headline** — "The Max Pebble Craft" (italic) over "Pebble Craft CIRCLE" (spaced capitals), centre.
3. **Subtitle** (italic) — "Explore the Pebble Craft through the Pebble Craft Dictionary: an imaginative language of words that lets every woman craft her own wardrobe, blending design with personality."
4. **Audio line**, small, bottom centre — "Turn on audio for an immersive gaming experience." It is hidden behind the cookie bar.
5. **Cookie bar "Notice"**, fixed at the bottom, black, full width: heading "Notice"; top right "Continue without accepting X"; text "We and selected third parties use cookies or similar technologies for technical purposes and, with your consent, for other purposes (functionality, experience, measurement and "marketing (personalized ads)") as specified in the cookie policy. You can freely give, refuse or withdraw your consent at any time You can consent to the use of these technologies by using the "Accept" button. By closing this information by clicking on the "X" at the top right of this banner, you continue without accepting optional cookies."; bottom left link "Learn more and customize"; bottom right pill button "Accept".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | None on load | load | verified static |
| 2 | None on scroll | scroll | verified static |
| 3 | None over four minutes | time | verified static |
| 4 | Clicking the headline or the hidden controls | click | verified: nothing happens |
| 5 | Jackets slider, counter "0/5", audio | click | unobserved |
| 6 | Cookie buttons | click | unobserved (never clicked) |

## Responsive
Desktop only observed. Keep the single centred column; do not invent tablet or mobile rules.

## What Does Not Exist
A second page, game content, visible audio control, prices, footer, forms, cart, login, loader, any animation, a cookie bar on first load.

## Build
One `index.html`, inline CSS only, no JavaScript, no external resources, generic font stacks, honour `prefers-reduced-motion` (nothing moves anyway).

## Verify
- Headline, subtitle and audio line match the copy above exactly.
- The cookie bar covers the audio line and its text keeps the missing full stop.
- No scrollbar, no visible navigation.
