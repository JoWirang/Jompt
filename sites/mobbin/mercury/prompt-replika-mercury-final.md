# Strata Treasury Lab — In-App "Cards" Screen with Open Filter Panel (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. You rebuild this one Strata Treasury Lab screen exactly 1:1 with its capture — look, text, numbers, colours, layout and components — without adding, changing or "improving" anything.

## Goal
Build ONE self-contained `index.html` (inline CSS and JS) of a single desktop landscape screen (1440×900, no phone frame): the Strata Treasury Lab business-banking web app, "Cards" page ("Manage" tab) with the filter pop-up open, as captured in the Mobbin gallery on 22 Nov 2026. All UI text is English and verbatim.

## Rules
- Copy text verbatim; no paraphrasing, case or punctuation changes. Do not fix typos. Do not change numbers or prices ("$972.04" stays "$972.04"). Values are a snapshot of 22 Nov 2026.
- Add nothing: no sections, pages, buttons, forms, popups, cookie banners, newsletter or decorations beyond the specification.
- Keep the interaction model: the filter pop-up is shown OPEN, as captured. Do not turn it into an accordion, do not close it, do not add an Apply button.
- Do not move elements or change font weights. No transient motion was observed.
- Source warning: older notes describe the public marketing homepage (hero "Radically different banking", feature cards, stats, pricing). That is a different page. Follow this specification only; build no homepage element (hero, "Open account"/"Explore demo" CTAs, pricing strip, count-up animations).
- Mobbin chrome ("Save"/"Copy", "See similar", similar-screens rail) is not part of the screen; do not build it.
- Hex values are visual estimates. Use a generic sans-serif stack (`system-ui, sans-serif`); no real font names.
- No external resources or images; the avatar "JL" is text initials. Draw icons with inline SVG or CSS.
- Every link/button with no observed target gets `data-dead` and does nothing. Honour `prefers-reduced-motion: reduce`.
- Do not invent anything unobserved; list it under "Not certain".

---

# Replica Specification

Business banking app (banking services through Keystone Ledger Bank and Pillarline Trust N.A., Members FDIC). One screen: "Cards" (Manage tab) with the filter panel open.

## §1 Palette (visual estimates)
Canvas very light grey #f5f6f7; sidebar #fafafa; panels/table white #ffffff; filter pop-up white with a soft shadow and #e5e7eb border; main text #111827; secondary text #6b7280; borders #e5e7eb; blue accent #2563eb (links, selected radio); selected sidebar item background #eceff1.

## §2 Typography
One clean sans-serif family. Heading "Cards" 26px, semibold, left-aligned. UI text 13.5–14px regular; selected items slightly stronger. No serif or mono. Small–medium corner radius (6–8px).

## §3 Layout
Fixed left sidebar 232px; 56px top bar above the content; content padding 24px 28px. Order: sidebar → top bar → heading "Cards" + "+ Create Card" button (right) → tabs "Manage" (active) / "Subscriptions" → toolbar "Add Filter" + "No filters applied" → table (partly covered) → filter pop-up as an overlay on the left of the table area.

## §4 Sidebar (top to bottom)
"Mobbin", "Home", "Tasks", "Transactions", "Payments", "Cards" (selected), "Capital", "Accounts", sub-items "Credit Card", "Checking ••2502" / "$972.04", "Savings ••5679" / "$1,020.00", then "Workflows", "Bill Pay", "Invoicing", "Reimbursements", "Accounting".

## §5 Top bar
Search field "Search for anything ⌘ K"; button "Move Money"; bell icon; avatar "JL".

## §6 Heading, tabs, toolbar
- Heading "Cards"; button "+ Create Card".
- Tabs "Manage" (active) / "Subscriptions".
- Toolbar: button "Add Filter"; text "No filters applied" (still shown while the pop-up is open).

## §7 Filter pop-up
- Left categories: "Type >" (active/expanded), "Status", "Cardholder", "Date created", "Spending", "Restrictions".
- Right panel: radios "Physical only", "Virtual only", "Either" (selected, blue radio); heading "Accounts"; "Select All"; checkbox "Checking ••2502" (check state not recorded — show unchecked).

## §8 Table (behind the pop-up)
- Headers: "…s month" (cut off as captured — do not guess the rest), "Type", "Account".
- Row 1: "$6.41" / "Virtual" / "Checking ••2502". Row 2: "$0.00" / "Virtual" / "Checking ••2502".
- The left column (card names) is hidden by the pop-up; do not invent it.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
| --- | --- | --- | --- | --- |
| 1 | Stat numbers count-up | scroll | Not verified (claim from older notes) | not recorded |
| 2 | Feature cards lift | hover | Not verified (claim from older notes) | not recorded |
| 3 | Demo-dashboard parallax | scroll | Not verified (claim from older notes) | not recorded |
| 4 | Scroll-triggered section reveals | scroll | Not verified (claim from older notes) | not recorded |
| 5 | Sticky nav + product dropdown | scroll | Not verified (claim from older notes) | not recorded |
| 6 | Virtual card appears on hover | hover | Not verified (claim from older notes) | not recorded |
| 7 | Text scramble/glitch on load | load | UNOBSERVED | not recorded |
| 8 | Loader/preloader | load | UNOBSERVED | not recorded |
| 9 | Filter pop-up open/close | click | UNOBSERVED (shown open, static) | not recorded |

Documented: 0. Build none of these. Clicks on sidebar, tabs, "Move Money", "+ Create Card", search and closing the pop-up were not observed: keep them static and `data-dead`.

## §9 Not present
Marketing hero, "Sign up"/"Log in"/"Open account", feature cards, stat band, pricing, press cards, footer, card-creation form, other popups, cookie banner, newsletter, video/audio/maps, Mobbin chrome, loader, pagination.

## §10 Not certain
Card names and left table column; full "…s month" header; rows below the two visible; filter options for categories other than "Type"; "Checking ••2502" checkbox state; "Subscriptions" tab content; exact sidebar icon shapes; sidebar item URLs; page title; click behaviour; tablet/mobile layout; loader. A live side-by-side comparison has not been done yet.

## Responsive
Only desktop landscape (1440×900) was observed. Tablet/mobile layouts are not verified; do not guess them.
