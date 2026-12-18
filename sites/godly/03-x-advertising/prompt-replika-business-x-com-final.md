# Threadline Nine — Advertising Platform Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer specialising in typographic, minimal SaaS-adjacent marketing sites. You reproduce sites faithfully; you do not redesign them.

## Goal
Rebuild the Threadline Nine business/advertising "Introduction" homepage (threadlinenine.example) 1:1: two-column layout with a fixed left sidebar, a large typographic hero over a light grey panel, a dark "Start your next ad" section and the footer.

## Rules
- Copy text verbatim; keep capitalisation and punctuation.
- Black, white and grey only. No accent colour.
- Bold, tight black sans everywhere; left-aligned headlines.
- Pills are fully rounded ("Get started", "Create ads").
- Add nothing: no invented case-study text, embeds, popups or extra sections. Uncaptured content becomes a neutral snapshot placeholder dated 22 Nov 2026.
- Follow the live headline, not the older gallery preview.

---

# Replica Specification

## §1 Identity
Threadline Nine Business — company profile / landing page for the Threadline ads product (SaaS-adjacent, not a dashboard). Style: typographic, geometric, minimal, clean, large type.

## §2 Left sidebar (all pages, fixed)
- Logo mark at the top.
- Vertical menu in order: "Introduction" / "Basics" (dropdown) / "Threadline Nine" (dropdown) / "Products" (dropdown) / "Resources" (dropdown) / "Help Center" (external) / "Blog" (external) / "Premium Business" (external) / "Sign In".
- A language picker (English shown) and a theme toggle "System / Light / Dark" with System selected.

## §3 Top bar
"Explore" on the left and a black pill "Create ads" on the right, above the content column.

## §4 Hero
- Live headline, verbatim: "Increase sales with Threadline Ads". (Older gallery preview: "Real-time conversations." / "Real results".)
- A very large light grey panel (~#EDEDED) below the headline. In the preview it held a thin line diagram: overlapping circles on a horizontal axis with a black mark in the centre and bordered labels "Where ideas move forward." and "Where everything happens first."; live it stayed empty.
- Bottom-right copy, verbatim: "Reach high-intent audiences, participate in real-time conversations, and drive measurable business results with Threadline Ads."
- Black pill "Get started" and a text link "Talk to an Ads expert".

## §5 Middle content
An embedded post from @threadlinenine and dated case studies (e.g. Jul 2024, Jan 2026). Copy not captured: render as static snapshot cards dated 22 Nov 2026 without invented quotes.

## §6 Dark section
Black background, white text, verbatim: "Start your next ad" / "Grow on Threadline".

## §7 Footer
Columns Company / Products / Resources / Insights, a legal note, and "Threadline Corp. © 2026".

## §8 Colour and Type
White #FFFFFF, panel grey #EDEDED, ink #000000, secondary grey #71767B, hairline #E5E5E5, dark section #000000. One bold, tight sans (generic stack). No shadows.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Sidebar dropdowns | click | Basics / Threadline Nine / Products / Resources expand and collapse in place |
| 2 | Theme toggle | click | System / Light / Dark switches the page palette |
| 3 | Pill hover | hover | Black pills lighten slightly |
| 4 | Content fade-in | scroll | Blocks fade up gently on entering view |

## Responsive
Under 900px the sidebar collapses into a top bar with a menu button; the hero stacks headline, panel, copy.

## What Does Not Exist
No accent colours, no video embeds, no maps, no cookie banner in the replica, no loader. Ads Manager and Sign In sit behind login and are not rebuilt.

## Build
One self-contained HTML file, inline CSS/JS, the diagram as inline SVG, generic font stacks, prefers-reduced-motion respected.

## Verify
Compare sidebar order, top bar, hero headline and copy, panel, dark section and footer against this spec. Report differences ordered by severity.
