# MetricFlow West — In-app course template gallery (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured web-app screen as a static web replica.

## Goal
Rebuild the "Templates" screen of the MetricFlow West AI learning platform: app top bar, left sidebar, heading, filter tabs, template search and two large AI template cards.

## Rules
- Build only what this specification lists; copy every string verbatim.
- One self-contained index.html: inline CSS and JS, no external fonts, images, scripts or requests.
- Wordmarks as text; no `<img>`, `<video>` or `<audio>`.
- System sans-serif stack; the source typeface was not published or recorded.
- Tabs may toggle their active state; nothing else navigates (links use "#").
- The surrounding gallery chrome (breadcrumbs, Save/Copy, tags, "See similar" pill) is not part of the screen and is not built.
- Colours are visual estimates from the capture, not stylesheet values.

---

# Replica Specification

## §1 Identity
- Product: MetricFlow West (fictional stand-in), https://metricflowwest.example — AI learning / knowledge platform, behind sign-in.
- Screen: "Templates". Desktop app shell, light theme, English.
- Palette: white #FFFFFF, ink #111111, secondary #6B7280, placeholder #9CA3AF, border #E5E7EB, black "+ Create" button, card 1 pale blue #DCE8F7, card 2 pale lilac #E9E2F7.

## §2 Top bar
- Left: logo "MetricFlow West". Centre: "Home" / "My learning" / "Library" / "Templates" (active) / "People".
- Right: search field "Search", black button "+ Create", round avatar "J" (title "Jane").

## §3 Sidebar (about 240px)
- Workspace "Jane's", then "Home" / "My learning" / "Library" / "Templates" (active) / "People" / "Settings".

## §4 Heading
- H1 "Templates"; subhead (grey) "Start from a template to create learning experiences in minutes."

## §5 Filter tabs
- "All" (active) / "Onboarding" / "Compliance" / "Sales & Business devel…" / "Technology & Engineer…" / "Leadership" / "Product" (two labels stay truncated with an ellipsis).

## §6 Search
- Field placeholder "Search templates".

## §7 Template cards (two equal columns)
- Card 1, pale blue: large wordmark "MetricFlow West AI", small badge "AI", tagline "Generate a course from a document".
- Card 2, pale lilac: large wordmark "MetricFlow West AI", small badge "AI", tagline "Generate a course from a prompt".
- Cards are mostly empty, flat, medium radius; nothing below them was captured.

## §8A Motion Table

| # | Element | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Filter tabs | Click | not recorded; active state swaps instantly | B |
| 2 | Template cards | Hover | not recorded | B |
| 3 | Loader / preloader | Load | none in the static capture | B |

Status key: V = verified, B = not yet observed, X = absent from the source.

## Responsive
- Captured on desktop only. On narrow viewports the build hides the sidebar and stacks the two cards; these layouts are not verified.

## What Does Not Exist
- No content below the two cards, no other templates, no footer, no modals, no cookie banner, no dark-mode toggle.
- No other app pages (Home, My learning, Library, People, Settings).

## Build
- Single index.html; inline CSS and JS; `prefers-reduced-motion` respected.

## Verify
- Shell, heading, seven tabs and both cards match the copy above; no external requests.
