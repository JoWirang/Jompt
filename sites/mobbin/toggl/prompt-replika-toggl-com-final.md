# Beacon Labs 74 — Team Time-Tracking Marketing Homepage, Partial Capture (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. Rebuild the captured part of the Beacon Labs 74 homepage (beaconlabs74.example) as a 1:1 replica: copy, order, colours, layout and components, without adding, changing or "improving" anything.

## Goal
Build only what was captured above the cookie dialog: the top announcement banner, the navigation and the hero, including the two hero panels that were partly covered. The observation (28 Nov 2026, desktop, viewport 1919 × 998) is PARTIAL: one screenshot only, then the site was skipped because a cookie dialog covered roughly the bottom quarter of the homepage. No scroll, hover, reload or second page was observed.

## Rules
- Copy all text verbatim from §3–§5. Do not paraphrase, shorten or change case.
- Never build the cookie dialog. Its text is recorded in §7 for reference only.
- Show "Weekly project report" and "Team activity" as cut-off panels; do not complete their content. Use neutral placeholders.
- Do not build anything below the hero: the rest of the homepage was never observed.
- No stand-ins exist on this site beyond the fictional brand; do not claim any.
- All motion values in §8A come from a terminal CSS inspection only and were not observed on screen. Do not use them as observed behaviour.
- No external fonts, images, scripts, video or audio. Use generic font stacks.

---

# Replica Specification

## §1 Identity
- Name: Beacon Labs 74 (beaconlabs74.example).
- Type: time-tracking app for teams (time tracking, capacity, profitability, project planning).
- Language: English.
- Colours (screen): dark purple top banner; pale cream homepage background; dark purple bold hero heading; lime green "Try for free" / "Start tracking for free" buttons; pink-purple pill login button.
- Colours (terminal-only hex, most frequent): `#4e0e58` dark purple, `#f8f7f1` cream, `#e8ead8`, `#e4dde5`, `#fae0fe` pale pink, `#e9f4b3` pale lime, `#d65ee6` pink-purple, `#fff`, `#000`.
- Typography: large, bold hero heading. The source uses a proprietary geometric sans (two weights); use a generic sans-serif stack. Single `<h1>`.
- Container max width (terminal): `1120px`. Breakpoints (terminal): `991px`, `767px`, `479px`.

## §2 Structure
Order captured: top banner → navigation → hero (text left, panels right/below) → cookie dialog covering the rest (not built).

## §3 Top banner
Full-width single row, dark purple:
"Already using Beacon Labs 74 or Beacon Labs 74 Plan?" / "Both remain available and supported for existing users" / "Login to Beacon Labs 74" / "Login to Beacon Labs 74 Plan"

## §4 Navigation
One row: "Beacon Labs 74" (logo) / "Product" / "Solutions" / "Resources" / "Enterprise" / "Pricing" / "Book Demo" / "Login" / "Try for free".

## §5 Hero
- Heading: "The time tracker millions trust"
- Subheading: "Beacon Labs 74 gives teams the time data they need for better capacity, profitability, and project planning."
- Buttons: "Start tracking for free" (lime) / "Watch 1-min tour"
- Panels (partly covered, keep cut off): "Weekly project report" / "Team activity"

## §6 Second page
None observed. Not built.

## §7 Cookie dialog (reference only, never built)
"Beacon Labs 74 uses cookies" / "We use cookies to personalise content and ads, to provide social media features and to analyse our traffic. We also share information about your use of our site with our social media, advertising and analytics partners who may combine it with other information that you've provided to them or that they've collected from your use of their services." / "Detailed information on how we use cookies can be found in our Cookie Declaration and the Privacy Policies." / "ConsentKit by Privaro" / "Necessary" / "Preferences" / "Statistics" / "Marketing" / "Show details" / "Allow all" / "Allow selection" / "Deny". In the static HTML the dialog is only a consent script; there is no dialog markup and no transition rule.

## §8A Motion Table
Verified on screen: 0 animations. Pending: 1.

| No. | Trigger | Element | Animation | Status | Duration | Note |
|---|---|---|---|---|---|---|
| 1 | Load | Cookie dialog "Beacon Labs 74 uses cookies" | Appears over the lower homepage; entrance motion not visible in the screenshot | Pending | not recorded | Dialog not clicked; not built |

Terminal-only values (not observed, not used as fill): `problem-marquee 30s linear infinite` (paused on hover); hero UI image `4s ease-in-out infinite c-hero_levitate` (keyframes definition not found); CTA clock `tickBounce 24s`; nav dropdown viewport `width/height 250ms ease` with `scaleIn` / `scaleOut 200ms ease`; common transitions `.2s`, `.25s`, `.3s`, easing `cubic-bezier(.48, 1, .52, 1)`.

## Responsive
Only desktop was checked. Other sizes are not verified; keep the captured part readable on narrow screens (wrap the banner, collapse the nav links, stack the hero) without inventing new content.

## What Does Not Exist
No cookie dialog in the build; nothing below the hero; no second page; no scroll, hover or reload states; no popup or chat widget besides the cookie dialog; no stand-in content beyond the brand name.

## Build
One self-contained `index.html` with inline CSS and JS: top banner, navigation and hero with two cut-off panels using neutral placeholders. A gentle levitate on the hero panels is optional only if disabled under `prefers-reduced-motion`; prefer static. No external requests, fonts, images, video or audio.

## Verify
Compare with the screenshot: banner copy and links, nav order, hero heading and subheading verbatim, two buttons, both panel labels shown cut off, no cookie dialog, nothing below the hero. Report differences as: No. | Page | Element | Source | Build | Needs fixing?
