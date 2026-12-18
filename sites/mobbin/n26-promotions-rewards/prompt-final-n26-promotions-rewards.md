# Meridian Studio 51 — iOS Promotions & Rewards partner offer screen (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates a single captured mobile app screen faithfully from a written specification, adding nothing that was not observed.

## Goal
Build one self-contained `index.html` showing the Meridian Studio 51 iOS partner-offer screen for "Shieldwave" (Mobbin tags "Promotions & Rewards", "Button") inside a rounded iPhone-style frame (about 390px wide) centred on a white page. UI text is English and copied verbatim.

## Rules
- Build only this screen; no full app, public homepage or Mobbin gallery chrome.
- Copy every readable string verbatim; do not invent the unreadable mock-up text — build those parts as text-free panels/lines.
- The "ABOUT SHIELDWAVE" paragraph is built as a short summary (not verbatim), as in the original build note.
- The build ends at "HOW TO REDEEM" (the source image ends there). No promo-code string, expiry date, price or terms.
- Colours in words: light grey status bar; bright blue hero with a diagonal split; white main body; one full-width mint/teal button with white text; dark grey/black headline and body; "68% off" in lighter grey; small grey uppercase labels; logo is a blue mountain in a pale blue circle. Generic system sans-serif stack.
- No images, video, audio, iframes or external resources; draw the hero, phone mock-ups, map and logo with CSS or inline SVG.
- Home indicator is built (present on the screen). No tab bar, back/close, in-app nav bar, search, text fields or second button.
- Links and buttons with no destination are marked `data-dead` and do nothing.
- All motion is unobserved; build static and include a `prefers-reduced-motion` rule.

---

# Replica Specification

## §1 Screen structure
Flat screenshot with rounded corners on a white page: light grey status bar, bright blue hero with diagonal split, white body.

## §2 Status bar
"09:41" on the left with a leading zero (unlike other screens' "9:41"); cellular bars, Wi-Fi and black-outlined battery on the right. No notch, no Dynamic Island.

## §3 Hero illustration
Three tilted phone mock-ups inside the blue hero:
- Left mock-up heading: "Shield yourself from cyber threats" (small body text below is unreadable).
- Middle mock-up: unreadable small text.
- Right mock-up: a map of Europe with the word "Germany" (following reference partly readable), a blue button and a grey button with unreadable labels.
Build the hero as a blue panel showing only the readable headings.

## §4 Offer content
- Blue mountain logo above the heading.
- H1: "Shieldwave".
- "68% off".
- Button (full width, mint/teal, white text): "Copy code and visit site".
- Label: "ABOUT SHIELDWAVE".
- Summary paragraph: Shieldwave is a leading VPN provider with more than 5500 fast, secure servers in 60 countries; no activity is logged and a built-in Dark Web Monitor watches for leaks; go online with full privacy.
- Label: "HOW TO REDEEM" — the last text in the image; nothing follows it.

## §5 Footer
Short dark grey home indicator centred at the very bottom, just below "HOW TO REDEEM".

## §6 Forms, prices, testimonials
No form. "68% off" is a percentage (offer text), not a price. No other price, code or expiry. No testimonials. "USD" appears 0 times.

## §7 Notes
The hero mock-up text is unreadable even at 2× zoom and is not invented. The screen ends abruptly after "HOW TO REDEEM" — a cut in the source image, not the viewport.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Status bar "09:41" (static) | none | Not verified | not recorded |
| 2 | Blue hero + phone mock-ups (static) | none | Not verified | not recorded |
| 3 | "Shieldwave" heading + logo (static) | none | Not verified | not recorded |
| 4 | "68% off" (static) | none | Not verified | not recorded |
| 5 | "Copy code and visit site" button (static) | none | Not verified | not recorded |
| 6 | "ABOUT SHIELDWAVE" + summary (static) | none | Not verified | not recorded |
| 7 | "HOW TO REDEEM" + home indicator (static) | none | Not verified | not recorded |
| 8 | Video (0 in build; none on screen) | — | Verified | not applicable |
| 9 | prefers-reduced-motion rule present | — | Verified | not applicable |
| 10 | Loader (none on screen) | — | Verified | not applicable |

## Responsive
Observed only as one portrait phone screen. Keep the ~390px frame centred; on narrower viewports let it fill the width.
