---
title: Sketchkeep — Saved, Shared Whiteboard
sourceUrl: https://freedraw.sh
siteType: Landing Page
author: tole
tags: whiteboard, collaboration, monospace, minimal, saas
---

# Sketchkeep — Saved, Shared Whiteboard

## Role
You are a front-end developer building a quiet, developer-flavoured landing page for a free online whiteboard. The page reads like a plain-text README rendered in a browser: one narrow column, monospace body text, hairline rules, and a single hand-sketched architecture diagram. Nothing glows, nothing parallaxes; the restraint is the brand.

## Goal
Recreate a minimal single-column landing page that explains, in about one screen and a half, that the whiteboard saves canvases to an account, shares them by email or link, and supports real-time co-editing. A visitor should be able to start drawing without an account, or sign in, from the hero. A short feature list and a copyable agent-endpoint block complete the pitch, followed by a one-line footer.

## Rules
- One narrow centred column for everything: header, hero, diagram, feature list, endpoint block and footer all share the same measure.
- All names, copy and the endpoint address are fictional. Links and any contact address use `.example` destinations only, e.g. `https://sketchkeep.example/mcp` and `hello@sketchkeep.example`.
- Do not add a cookie banner, newsletter popup, pricing table, testimonials, logos row, FAQ accordion, chat widget or marketing imagery.
- No stock photography and no illustration beyond the single line-drawn diagram described below.
- Motion values come only from the Motion Table; where it says "not recorded", keep the interaction instant or use a tasteful equivalent without claiming a measured duration.
- Keep every control keyboard reachable with a visible focus ring, and honour reduced-motion preferences.

# Replica Specification

## §1 Palette and type
The palette is almost entirely neutral, measured from the stylesheet as oklch tokens: page background pure white (oklch 1 0 0, theme colour `#ffffff`), foreground near-black (oklch 0.145 0 0), primary button fill a softer near-black (oklch 0.205 0 0) with near-white label (oklch 0.985 0 0), muted panel fill very light grey (oklch 0.97 0 0), muted secondary text mid grey (oklch 0.556 0 0), and hairline borders pale grey (oklch 0.922 0 0). There is no brand accent colour on the page; colour appears only inside the product itself, which this landing page never shows. Type does the branding instead: the whole page is set in a clean variable monospace at 14px, except the hero headline, which switches to a geometric variable sans, semibold, tight tracking, 36px on phones stepping to 48px from the small breakpoint up. Eyebrows, helper notes and the footer drop to 12px muted monospace. Corner radius is a consistent 0.625rem on panels and buttons. The content column is 56rem maximum with 16px side padding, widening to 24px from the small breakpoint.

## §2 Header
A 56px-tall bar inside the same 56rem column: the wordmark "sketchkeep" in semibold monospace at the left, and one small ghost button at the right reading "sign in" (for a signed-in visitor it would read "open app →"). No navigation links, no logo mark, no border under the bar. The header is static, not sticky, and identical on mobile.

## §3 Hero
Generous vertical padding (64px, rising to 96px on larger screens) above a 12px muted eyebrow in square brackets: "[ whiteboard · free · multiplayer ]". Below it the two-line sans headline "A whiteboard, saved, shared" / "and multiplayer." with a hard line break after "shared". A muted monospace paragraph, capped at 36rem, follows: "Keep canvases in your account, share them by email or link, and draw together in real time. Free." The call-to-action row wraps with 12px gaps: a solid near-black button "Start drawing" (36px tall, 14px medium label, hover fill at 80% strength), an optional outline button "Continue drawing" shown only when a previous anonymous canvas exists, and a ghost button "Sign in". Underneath, a 12px muted note: "No account needed. Sign in later to keep and share it."

## §4 Architecture diagram
Directly under the hero, a rounded panel with a hairline border and a 30%-strength muted fill, padded 8px on phones and 32px on larger screens. Centred inside is a line-drawn SVG sketch (viewBox 640×220, max width 42rem) that looks hand-drawn: four slightly irregular quadrilateral boxes with 1.5px near-black strokes, white fill and rounded joins, labelled in 13px monospace "browser", "api", "database" (upper right) and "cache" (lower right). Curved 1.5px muted-grey arrows with open chevron arrowheads connect browser → api, api → database and api → cache; the browser–api arrow carries a tiny 11px muted label "socket" above its midpoint. The boxes are deliberately not perfect rectangles — each corner is offset by a pixel or two so the sketch wobbles. Give the SVG an accessible label such as "Diagram sketch". It is static: no drawing-in animation, no hover states.

## §5 Feature list
A section with 64px vertical padding headed by a muted monospace line "# features". The list itself is a definition list fenced by hairlines top and bottom, with hairline dividers between rows. Each row is a grid: on phones the term stacks above its description with a 4px gap; from the small breakpoint the term sits in a fixed 10rem column with the description beside it. Rows have 12px vertical padding. Terms are medium weight foreground; descriptions are muted. Five rows, in order: "editor" — "Infinite hand-drawn canvas. Keyboard-first."; "storage" — "Canvases saved to your account. Open them from any device."; "share" — "Invite anyone by email, free. Access starts when they sign in."; "multiplayer" — "Edit together in real time. Live cursors."; "agents" — "Let agents read and draw on canvases. See below."

## §6 Agent endpoint block
A centred section, 64px vertical padding, text centred: muted heading "# agents", then a muted paragraph capped at 36rem: "Let agents list, read and draw on your canvases. Add this URL to your agent as a tool server. You approve access in the browser." Below it one wide button with a hairline border, 40%-strength muted fill, 20px horizontal and 12px vertical padding, 16px monospace text (18px on larger screens): the fictional endpoint `https://sketchkeep.example/mcp` truncated if needed, plus a small copy icon at the right that darkens on hover. Clicking copies the URL and swaps the icon for a check mark briefly (about a second and a half) before reverting. The whole button is the copy target; there is no separate input field.

## §7 Footer
A hairline top border, then a wrapping flex row in 12px muted monospace with 16px column gaps and 24px vertical padding: at the left "built on" plus an underlined link "sketch-engine" (underline offset 4px) pointing to a `.example` address; pushed to the right on larger screens, "©" plus the current year plus a fictional company name, then plain text links "terms" and "privacy" that darken to foreground on hover. On phones everything wraps left-aligned in reading order.

## §8A Motion Table
| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Hover | Solid hero button | Fill lightens to 80% strength of the near-black primary | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP transition and CSS |
| Hover | Endpoint copy button and outline/ghost buttons | Background colour shifts to muted fill | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP transition and CSS |
| Press | Any button | Shifts down 1px while active | not recorded | not recorded | CSS active translate rule |
| Load | Solid hero button | Opacity settles as its loading/disabled state resolves | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP transition (opacity) |
| Click | Endpoint copy button | Copy icon swaps to a check mark, then reverts after about 1500ms | icon swap instant; revert delay 1500ms | not recorded | JS timer literal |
| Hover | Footer text links | Colour shifts from muted to foreground | not recorded | not recorded | CSS hover rule, no transition declared on the link |
| Load / scroll | Hero, diagram, feature rows | No entrance, reveal or parallax animation | not recorded | not recorded | CDP capture, CSS and JS inspection |
| Hover | Diagram boxes and arrows | No hover response | not recorded | not recorded | CSS and JS inspection |

## Responsive
One breakpoint does nearly all the work (the small breakpoint, 40rem): below it the column padding is 16px, the headline is 36px, hero padding is 64px, the diagram panel padding is 8px, feature rows stack term-over-description, the endpoint text is 16px and the footer wraps left-aligned. At or above it: 24px column padding, 48px headline, 96px hero padding, 32px panel padding, feature terms move into a 10rem left column, endpoint text is 18px, and the copyright block is pushed to the right edge. The call-to-action row wraps at any width rather than shrinking buttons. The diagram SVG scales fluidly to the column width while keeping its 640:220 ratio, so labels shrink proportionally on phones instead of reflowing. There is no hamburger menu at any size because there is no navigation to hide.

## What does not exist
No cookie or consent banner, no pricing, no testimonials or customer logos, no screenshots or product imagery, no video, no newsletter form, no FAQ, no blog links, no social icons, no dark-mode toggle on the page, no sticky header, no scroll-triggered animation, and no footer sitemap. The whiteboard editor itself is not part of this page; "Start drawing" leaves the landing page.

## Build
Build a single static page (semantic header, main, section, footer; a definition list for features; one inline SVG for the diagram) with a small script only for the copy-to-clipboard button and its timed icon revert. Use a variable monospace for body text and a variable geometric sans for the headline, both self-hosted with swap display. Define the neutral palette as tokens (background, foreground, primary, muted, muted-foreground, border) so the whole page recolours from six values. Buttons come in three variants — solid near-black, outline, ghost — all sharing the 0.625rem radius and the 150ms colour transition. The diagram boxes are hand-offset quadrilateral paths, not rect elements, to keep the sketched wobble.

## Verify
Check at 1440×900 and 390×844: the column never exceeds 56rem; the headline breaks after "shared" and steps 36px → 48px; feature rows stack on the phone and split 10rem/1fr on desktop; the diagram keeps its ratio with all four labels legible; the copy button truncates the endpoint rather than overflowing, copies on click, shows the check mark and reverts; footer links darken on hover; no horizontal scrollbar appears; keyboard focus is visible on every button and link; and no banner, popup or entrance animation fires on load or scroll.
