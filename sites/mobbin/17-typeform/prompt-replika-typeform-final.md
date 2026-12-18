# VergeCloud 31 — In-app integrations directory (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured web-app screen as a static web replica.

## Goal
Rebuild the "Apps & integrations" directory inside the VergeCloud 31 form builder: top bar, heading, tabs, search row and a one-column list of 15 categories.

## Rules
- Build only what this specification lists; copy every string verbatim.
- One self-contained index.html: inline CSS and JS, no external fonts, images, scripts or requests.
- Wordmark as text and category icons as small generic coloured squares; no `<img>`, `<video>` or `<audio>`.
- System sans-serif stack; the source typeface was not published or recorded.
- Everything is static: tabs, search, dropdown and rows do not navigate or filter.
- The surrounding gallery chrome (breadcrumbs, Save/Copy, tags, "See similar" pill) is not part of the screen and is not built.
- Colours are visual estimates from the capture, not stylesheet values.

---

# Replica Specification

## §1 Identity
- Product: VergeCloud 31 (fictional stand-in), https://vergecloud31.example — online form builder, behind sign-in.
- Screen: "Apps & integrations" directory. Desktop, light theme, English.
- Palette: canvas #ffffff, ink #000000 / #111111, secondary #6b7280, placeholder #9ca3af, divider #e5e7eb; black primary button with white text. No dominant brand accent.

## §2 Top bar
- Left: wordmark "VergeCloud 31". Nav: "My forms" (active), "Results", "Template gallery", "Help".
- Right: field "Search", black button "+ Create VergeCloud 31", avatar "JD" (title "Jane Doe").

## §3 Heading
- H1 "Apps & integrations" — large, bold, left-aligned.
- Subhead (grey): "Discover apps to connect and take your VergeCloud 31 further."

## §4 Tabs
- "Discover" (active, underlined) and "My apps" (label only).

## §5 Search row
- Field "Search apps" and dropdown "All categories" (no other options recorded).

## §6 Browse by category
- H2 "Browse by category".
- One column of rows, thin grey dividers; each row: small coloured icon square, name, count, chevron "›".
- Rows: "CMS 3" / "Collaboration 25" / "Developer tools 2" / "Documents 13" / "Payments & e-commerce 3" / "Productivity 25" / "Research & customer experience 3" / "Rewards 1" / "Sales 17" / "Scheduling 1" / "Marketing automation 17" / "Lead generation 19" / "File management 5" / "Analytics & reporting 20" / "Automation 1" (the last row is clipped by the capture edge; nothing below it is shown).
- Content column about 880px wide, left-aligned with generous whitespace.

## §8A Motion Table

| # | Element | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Category rows | Hover | not recorded | B |
| 2 | Category counts | Scroll | static; no count-up observed | B |
| 3 | Loader / preloader | Load | none in the static capture | B |
| 4 | Homepage effects (reveals, demo form) | Scroll / click | belong to the marketing homepage, not this screen | X |

Status key: V = verified, B = not yet observed, X = absent from this screen.

## Responsive
- Captured on desktop only. The build keeps the column centred-left and lets the top bar wrap on narrow viewports; tablet and mobile layouts are not verified.

## What Does Not Exist
- No individual app cards (categories only), no homepage hero or marketing sections, no footer, no modals, no cookie banner, no dark-mode toggle.
- No "My apps" content and no category detail pages.

## Build
- Single index.html; inline CSS; `prefers-reduced-motion` respected.

## Verify
- 15 category rows in the listed order with exact counts; no external requests.
