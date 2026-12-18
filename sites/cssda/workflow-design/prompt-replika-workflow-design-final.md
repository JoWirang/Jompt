# Ledgerly Prime — Design Feedback SaaS Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, editorial SaaS landing pages: white canvas, large serif headlines, plain sans body, warm beige product previews.

## Goal
Build a 1:1 replica of the Ledgerly Prime site, a fictional tool for design feedback and revisions (pinned comments, recorded walkthroughs, revisions). One `index.html` with two views: home and Features (`#/features`). English copy verbatim.

## Rules
- Copy text verbatim, including the slip "Take a quick tour to see how Workflows works." — do not change "Workflows".
- Client names in the "Trusted by design teams at" row were blank/cut off — render nameless logo blocks.
- Demo labels that were blank or cut are not built.
- The walkthrough demo is a 10-second looping video in the source; build a static player poster showing "0:02" (no `<video>`).
- No cookie banner, no loader.
- Colours: white background, near-black #1a1a1a text and buttons, warm cream/beige preview panels (#f6f4f0, #feedba), muted grey secondary text, small orange-red and teal accents (#923d56, #547e69). Fonts: large bold serif display, plain sans body — generic stacks.
- Desktop only observed.

---

# Replica Specification

## §1 Identity
Ledgerly Prime — design feedback and revision tool.

## §2 Header
Logo left; "Features", "About", "Pricing" centre; "Log in" and dark button "Try now" right. "Features" opens the Features view.

## §3 Hero
H1 "Design feedback and revisions, all in one place"; "Share work, get comments pinned to the exact spot, and keep every revision in one place — no more chasing feedback across email, chat and screenshots."; buttons "Try now" (dark) and "Watch demo"; note "No credit card required"; "Trusted by design teams at" + logo placeholders; large cream product-preview panel.

## §4 Make feedback make sense
"Make feedback make sense" — "Get every note exactly where it belongs, with the context you need to act on it — no more guessing."

## §5 Live comments
"Live comments, right on the work" — "Add comments to images, PDFs, videos, websites, design-file frames and text — pinned to the exact spot, not buried in a thread."

## §6 Comment like a pro
"Comment like a pro" — "Give context-rich feedback in seconds with screen recordings, highlights, arrows and voice notes."

## §7 Walkthrough
"Get feedback from anyone" / "Record a walkthrough" — player panel with play icon and time "0:02 / 0:10".

## §8 More sections
"No design system needed"; "More ways to make feedback flow"; CTA "Try Ledgerly Prime free" — "Take a quick tour to see how Workflows works." — "Try now".

## §9 Footer
"About", "Careers", "Pricing", "Features"; "ProNet", "Microblog"; "Compare Ledgerly Prime": "Ledgerly Prime vs Markpin", "vs Rulet", "vs Bugflock", "vs Pastelo", "vs Loopcast"; "FAQs", "Help center", "Contact", "Feature requests"; "Policies", "Privacy policy"; "I *Heart* Ledgerly Prime"; "© 2025 All Rights Reserved by Ledgerly Prime".

## §10 Features view (top only observed)
H1 "Everything Ledgerly Prime does"; "No pitch, no bloat. Just what each feature does and who it helps, so you can tell in a minute whether Ledgerly Prime covers what you need."; filter pills "Collecting feedback", "Working with clients", "Managing the work", "Plugins and integrations", "Speed and quality"; heading "Most used" with two empty pale-grey cards and an image card in the middle.

## §8A Motion Table
| # | Trigger | Element | Effect | Status | Duration |
|---|---|---|---|---|---|
| 1 | autoplay | walkthrough video timer | 0:06 → 0:05 → 0:02, loops | verified | 10s loop (built static) |
| 2 | load | hero preview | fade-in | not verified | not recorded |
| 3 | scroll | header | sticky | not verified | nav .6s cubic-bezier(.645,.045,.355,1) (terminal) |
| 4 | hover | "Try now", "Features" | no visible change | not verified | .2s cubic-bezier(.455,.03,.515,.955) (terminal) |
| 5 | scroll | sections | reveal | not verified | simplify 0.6s, delay 0.2/0.8s (terminal) |
| 6 | load | images | lazy loading | not verified | — |

## Responsive
Only desktop observed; stack columns under 800px.

## What Does Not Exist
Client names, cut demo labels, Features content below "Most used", cookie banner, real video.

## Build
Single self-contained `index.html`, inline CSS/JS, no external resources, generic fonts, `prefers-reduced-motion` respected.

## Verify
Both views switch; all copy present verbatim; no external URLs.
