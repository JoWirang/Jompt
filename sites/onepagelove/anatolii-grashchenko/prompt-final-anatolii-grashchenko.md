# Ridgeline 997 — Creative Technologist Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds experimental single-screen portfolios driven by canvas visuals and live data.

## Goal
Build a 1:1 replica of the Ridgeline 997 homepage (fictional, https://ridgeline997.example): one fixed black screen with a red point-cloud human figure, faint live health statistics, a fixed info block and a footer. One `index.html`, home page only.

## Rules
- Copy is verbatim from the record; nothing invented. No H1 or any heading on the homepage.
- Black background, light grey text, faint white loader text, red dots. Neutral grotesk sans with generic fallback.
- The point-cloud is drawn on a canvas with inline JS; no images, no `<video>`, no external resources.
- Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Ridgeline 997, Creative Technology Director portfolio. Observed 29 Nov 2026. Sub-pages (/pricing, /about, /blog, /contact, /careers) are the same host 404: "404", "File not found", "The site configured at this address does not contain the requested file.", "Read the full documentation", "PageHost", "PageHost Status", "@ridgeline997".

## §2 Loader
"LOADING..." centred (uppercase via CSS, 16px, letter-spacing 0.2em, 20% white), fades out with opacity 0.6s.

## §3 Health statistics (faint, top)
"Pulse: 89", "Steps Today: n/a", "Steps Average (30d): 4256" (later 4257), "Sleep Today: n/a", "Last Workout: 2 days ago", "Active Calories: 0", "Last Sync: an hour ago".

## §4 Figure
Red point-cloud forming a person, slowly shifting.

## §5 Info block (fixed bottom, clamp(20px, 2dvh, 50px), font clamp(16px, 1vw, 24px))
"Ridgeline 997 | Creative Technology Director", "Founder @ridgeline997 | Teacher @ridgeline997 Coding Class", "Instagram | Email".

## §6 Footer
"Ridgeline 997", "© 2025 Ridgeline 997. All rights reserved.", "Terms of Service", "Privacy Policy", "Accessibility". No email, address or phone.

## §8A Motion Table
| # | Motion | Timing | Status |
|---|---|---|---|
| 1 | Loader fade-out | 0.6s ease | Verified |
| 2 | Point-cloud figure shifts (canvas, JS) | not recorded | Verified |
| 3 | Stats update (4256 → 4257) | interval not recorded | Verified |
| 4 | Fixed viewport, body overflow hidden — no scroll | none | Verified |
| 5 | Link hover underline, no transition | none | Verified |

## Responsive
Breakpoint 800px: info block text 13px.

## What Does Not Exist
No navigation, no headings, no products, prices, testimonials or contact details; no other transitions.

## Build
One self-contained `index.html` with inline CSS and JS, background near-black, text light grey.

## Verify
Loader fades in 0.6s; page does not scroll; all stats and footer text verbatim; reduced motion freezes the figure.
