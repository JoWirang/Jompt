# Ridgeline 74 — Security Verification Holding Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who reproduces exactly what was observed and nothing more: here, a plain white security-verification page that blocked every visit to the source site.

## Goal
Build a 1:1 replica of what the Ridgeline 74 site (https://ridgeline74.example) showed on 29 Nov 2026: in both browser environments, every page returned the same security verification page from a third-party bot-protection service (stand-in name "Bastion Shield"). No Ridgeline 74 branding, navigation, hero or content was ever visible. One `index.html` that recreates the verification page as a documented note page. Flag it as a candidate for full replacement once a live observation succeeds.

## Rules
- Do NOT invent any Ridgeline 74 branding, navigation, hero, product, pricing or content — none was ever seen.
- Do NOT include the per-visit Ray ID or the per-visit challenge token.
- The widget (an embedded challenge frame in the source) is rendered as a labelled panel, never as an `<iframe>`.
- No `<video>`, no `<img>`; imagery and the spinner are CSS only.
- The H1 is the verification page's own heading "ridgeline74.example", not a Ridgeline 74 heading.
- Colours (approximate from the visual observation, nothing measured): white page, dark grey text `#313131`, mid grey `#595959`, light grey borders `#d9d9d9`, a small orange service accent `#f38020` in the footer. Generic system sans.
- The source pages /pricing, /about, /blog, /contact and /careers were identical verification pages; in the single-file build they are hash links that show the same view.

---

# Replica Specification

## §1 Identity
- Name: Ridgeline 74 — https://ridgeline74.example (no redirect). Browser tab title: "Just a moment...".
- Blocker: the bot-protection verification page appeared on ALL pages in BOTH environments. Clicking the "Verify you are human" checkbox 8 times in total (5 in environment 1, 3 in environment 2) always reset; the page never continued to site content.
- Sticky elements: none — the page fits one viewport with nothing to scroll.

## §2 Verification page (centred, white)
In order, centred in a narrow column:
1. H1 "ridgeline74.example"
2. H2 "Performing security verification"
3. Spinner with the label "Verifying..."
4. Text "This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot."
5. A labelled panel standing in for the embedded challenge: "Widget containing a Bastion Shield security challenge", with a checkbox row "Verify you are human".

## §3 Footer
"Performance and Security by Bastion Shield" and links "Bastion Shield", "Privacy", "Help".

## §4 Sub-pages
/pricing, /about, /blog, /contact, /careers — identical verification pages (same H1 and H2). On /contact a round loading spinner was also seen.

## §5 Media
Video: 0. Iframes: 1 in the page listing (the challenge widget, injected by script; 0 in the raw HTML). Images: 0.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | "Verifying..." spinner (challenge widget) | not recorded | not recorded | unverified |
| 2 | Round loading spinner (/contact) | not recorded | not recorded | unverified |
| 3 | 0 `<video>` on the verification page | not applicable | not applicable | verified |
| 4 | 1 challenge-widget iframe in the listing | not recorded | not recorded | unverified |
| 5 | prefers-reduced-motion in the site CSS | not recorded (terminal blocked) | not recorded | unverified |
| 6 | No keyframes in the downloaded challenge-page CSS | not applicable | not applicable | verified |
| 7 | Static area below the widget | not recorded | not recorded | unverified |
| 8 | "Verify you are human" checkbox | not recorded | not recorded | unverified |
| 9 | No transition rules in the challenge-page CSS | not applicable | not applicable | verified |
| 10 | No other motion observed | not applicable | not applicable | verified |

Counts: verified 4, unverified 6. Use a simple continuous CSS rotation for the spinner as a stand-in and stop it under `prefers-reduced-motion`.

## Responsive
Single centred column (max-width about 640px) with side padding on small screens. Nothing else was observed.

## What Does Not Exist
Any Ridgeline 74 content: branding, navigation, hero, products, prices, testimonials, contact details. Ray ID, challenge token, real embedded widget, working checkbox, cookie banner.

## Build
One self-contained `index.html`: inline CSS and a tiny inline script (the checkbox only resets back to "Verifying..." and never proceeds), CSS spinner, hash links for the identical sub-pages, no external requests, no `<video>`, no `<iframe>`.

## Verify
- Tab title "Just a moment...", H1 "ridgeline74.example", H2 "Performing security verification".
- Spinner "Verifying...", explanatory text, labelled widget panel, service footer with three links.
- No invented Ridgeline 74 content anywhere.
