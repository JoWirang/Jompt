# Cinder Works 40 — Visual Feedback SaaS (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds calm, light SaaS landing pages exactly as observed, keeping unverified copy out.

## Goal
Build a 1:1 replica of the Cinder Works 40 homepage (cinderworks40.example), a fictional visual-feedback tool that lets clients pin comments on any website and sends them to a coding agent, plus its blog page and the 404 page as extra views. One self-contained `index.html`, inline CSS and JS, no external assets, no `<video>`, no `<iframe>`.

## Rules
- Copy text verbatim. Testimonial quotes and FAQ answers were not verified: show testimonial names only with a "quote text not verified" panel, and FAQ topics only.
- Colours (described, not measured): pale off-white background, black logo box and text, one red for primary buttons and the login arrow; outline secondary buttons.
- Type: generic sans-serif for everything, generic monospace for small labels. No named fonts.
- Only transitions observed: `background 0.2s ease, transform 0.15s ease`. No CSS keyframe animations, no loader. The demo is a labelled static panel.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Cinder Works 40 — "Visual feedback for the new way of building". Tab title "Visual feedback for the new way of building | Cinder Works 40".

## §2 Header
Black square logo "Cinder Works 40" top left; nav "Features", "Compare", "FAQ", "Pricing"; red arrow/login icon top right.

## §3 Hero
H1 "Visual feedback for the new way of building". Sub-copy "Pin comments on any website, web app, prototype or landing page and send them straight to your coding agent." Red button "Free trial", outline button "Live test". Label "USED BY 500+ AGENCIES & FREELANCERS". Below, a black-framed demo panel labelled "Cluster" with a comment box and a "Play / Pause" control (first-load frame: a comment being typed).

## §4 Features
H2 "Everything your current review process was missing." H2 "Paste your URL and get a shareable preview" / "your clients can comment on directly. Send comments directly to your agent to resolve." Four H3s: "Pin comments to elements and tag your team"; "Share with anyone, no account needed"; "Track every issue to resolution"; "Hand over feedback to your agent via MCP". Comments panel: "Comments", "All · 16", "Open · 4", "Resolved · 12", "16 comments", "Newest first". Chips "For websites", "For web apps", "Turn on public access", line "500+ agencies and freelancers use Cinder Works 40".

## §5 Testimonials
H2 "What people say once they've tried it". Names only: Kiara Wendell, Bram Joss, Milo Carver, Daria D., Fenn Castell, Kai Kestrel, with a panel "quote text not verified".

## §6 Compare
H2 "How does Cinder Works 40 Compare to others?" Comparison against Pinmark, Redline and Crayonbox on: WebGL and Three.js rendering, AI agent execution via MCP, guest access control, review on any device, no guest sign-in, free plan.

## §7 FAQ
H2 "The things people ask us most". Topics: whether clients need an account; animations and scroll effects; login-protected web apps; mobile use; project/client limits; installation; what happens after feedback is sent; non-technical clients.

## §8 Pricing
H2 "Try Cinder Works 40 for free" / "No confusing tiers. Scale based on the projects volume and team you have." All "/ Monthly":
- Free $0 — 1 active project; 1 page; 1 user; unlimited guests.
- Freelance $9 — 1 active project; full website; 1 user; unlimited guests; file uploads in comments; Huddle integration; email support.
- Pro $29 — 3 active projects; full websites; unlimited users; unlimited guests; file uploads in comments; all integrations + MCP; email support; 48h response.
- Agency $59 — unlimited projects; full websites; unlimited users; unlimited guests; file uploads in comments; all integrations + MCP; email support; 24h response.
- Web app add-on $19 — collect in-app feedback; access control; collaboration settings; comment inbox; project limits based on the core plan.

## §9 CTA and footer
H2 "Try Cinder Works 40 today" + "Free trial". Footer: "Visual feedback for the new way of building digital products." / "Featured on Launchlist.example" / "All rights reserved." / "© cinderworks40.example 2026" / "Blog", "Login", "Privacy Policy", "Terms of Service". No email, address or phone.

## §10 Extra views
- Blog: label "LATEST ARTICLES", H2 "The Cinder Works 40 blog", six cards: "Best visual feedback tools in 2026: Comparing 7 top tools" (Jul 27, 2026); "Looking for a Crayonbox alternative? Here's how Cinder Works 40 compares." (Jun 11, 2026); "Client website feedback checklist: what to review before launch" (Jun 8, 2026); "How to use Cinder Works 40 MCP with Codewright to apply website feedback automatically"; "How to run a client website review without a single email"; "Sitebuilder MCP + Cinder Works 40: How to turn client feedback into website changes automatically".
- 404 (the /pricing, /about, /contact, /careers addresses): "404" centred with a blur-in on load, "Nothing to see here.", red button "Go home".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Button background / transform transitions | 0.2s / 0.15s | ease | Verified |
| 2 | Demo frame changes between views | not recorded | — | Verified (static panel in build) |
| 3 | "404" blur-in on load | not recorded | — | Verified |
No keyframe animations and no loader exist.

## Responsive
Not recorded; stack plans and feature cards to one column under 800px.

## What Does Not Exist
No loader, no cookie banner, no testimonial quotes, no FAQ answers, no contact details, no video or iframe in the build.

## Build
One `index.html`; JS switches between home, blog and 404 views.

## Verify
- Five plans with exact prices and features; six testimonial names without quotes.
- Blog view lists six articles; 404 view has "Go home".
- No external requests, no `<video>`, no `<iframe>`.
