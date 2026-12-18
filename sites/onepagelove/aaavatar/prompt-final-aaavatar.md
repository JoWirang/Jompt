# Meridian Studio 915 — Desktop app landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. You rebuild existing pages faithfully; you do not redesign them.

## Goal
Rebuild the Meridian Studio 915 homepage (meridianstudio915.example), a desktop app that gives a whole team one consistent profile photo: pinned nav, hero, portrait grid, four steps, red repeating strip, CTA, FAQ and footer.

## Rules
- Copy verbatim from the recorded inspection; invent no copy, testimonials, email, address or phone.
- FAQ answers were not recorded: show each answer as "Answer not recorded".
- Portraits and the five source videos become labelled panels, never video or photos.
- The red strip's motion is unconfirmed: build it static.
- No extra sections, popups, cookie banner or loader.

---

# Replica Specification

## §1 Identity
Meridian Studio 915 — meridianstudio915.example. Desktop app for consistent team profile photos.
Palette: white #FFFFFF, ink #111111, red accent #E5484D, purple #D47EFF, light grey surfaces #F4F4F5.
Type: bold/medium geometric display sans for headings, neo-grotesque sans for body (generic stacks). Rounded corners everywhere.

## §2 Header (sticky)
Logo "Meridian Studio 915"; links "For who", "Use cases", "Blog", "Pricing"; dark button "Download for Desktop".

## §3 Hero
Black pill "NEW 915 AGENCY". H1 "One consistent profile photo for everyone on your team". Line "No credit card needed". Line "Works with video calls, team chat, workplace suites and mail". Buttons "Download for Desktop" and "Try it in your browser".
Portrait grid: rounded labelled panels, 4 columns on desktop, 2 at ≤900px.

## §4 Steps
H2 "From a folder of random portraits to one consistent look".
- H3 "Drop your photos in."
- H3 "Pick a background." — controls "Set background on 5 portraits", "Original photos", swatch "#D47EFF", "Upload background".
- H3 "Retouch your portraits." — toggle "Retouch" / "No retouch".
- H3 "Pick a style." — chips "Balloon", "Windy", "Sticker", "Flowers".
Two columns on desktop, one at ≤900px.

## §5 Red strip and CTA
A red repeating text strip "TIME FOR A NEW PROFILE PIC?" (static). H2 "Time for a new profile pic?" with the download buttons. A large empty white gap follows the style image (recorded as-is).

## §6 FAQ
H2 "Frequently asked questions" with six questions: "Is it really free?", "Does it work on my computer?", "How do I get my photo on all my accounts?", "Which formats can I export?", "Will this make me look fake?", "What happens to my photos?" — each answer "Answer not recorded".

## §7 Footer
Groups: "For HR teams", "For teams & companies", "For fun", "Get started", "Get the app", "Legal": "Privacy", "Cookies", "Terms". "Copyright © 2025-2026 Meridian Studio 915". "A tool from Northfield Tools". Five columns desktop, two at ≤900px.
Sub-pages (not built here): Pricing — "Start for free. Upgrade when it sticks.", Starter "Free" ("Perfect to try"), Pro "€4.99" "per month excl. VAT" ("For teams that want it to look right"), Pay-as-you-go; Blog — "notes on profile photos", "The 2026 profile photo guide".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | colour / background / radius hover transitions | 0.15s | cubic-bezier(.23,1,.32,1) | verified |
| 2 | Keyframes | none | — | verified |
| 3 | Appear-on-load effects (4 elements) | not measured | — | verified, JS-driven |
| 4 | Sticky nav | — | — | verified |
| 5 | Red strip marquee motion | not recorded | — | not observed, built static |
Reduced motion: disable the hover transitions.

## Responsive
≤900px: portrait grid 2 columns, steps 1 column, footer 2 columns, nav links collapse leaving logo + download.

## What Does Not Exist
No email, address, phone, testimonials, video, iframe, loader, cookie banner or popup.

## Build
One self-contained HTML file; inline CSS and JS; portraits as CSS gradient panels; generic fonts.

## Verify
Compare section by section and log differences: No. | Section | Reference | Replica | Fix | Priority.
