# PulseGrid One — SaaS Dashboard: Fraud and Risk Rules Screen (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (UI design, interaction design, visual hierarchy, design systems, responsive design, accessibility). Rebuild the PulseGrid One risk-rules screen inside the PulseGrid One Dashboard (pulsegridone.example) as an exact 1:1 replica of the gallery capture: look, copy, numbers, colours, layout, components and behaviour, without adding, changing or "improving" anything.

## Goal
Deliver one desktop dashboard screen with the "PulseGrid One" tab active: left sidebar, top bar, breadcrumb, page header, tab bar, a wide "Rules" panel on the left and "Risk insights" plus "Recent activity" panels on the right. The older text audit covered the public marketing site, a different surface; none of that marketing content is built here.

## Rules
- Copy text verbatim. "Block if :card_fingerprint: is on a card fingerprint blocklist" stays as is. "is in Afghanistan, Belarus, Cuba, Iran, North Korea, Russia, South Sudan, Syria, Ukraine, Venezuela" stays complete. "No PulseGrid One activity yet in the last 24 hours" stays as is.
- Keep numbers exactly: "Blocked payments $0.00" (not "$0"), "Reviewed payments 0", "Last 60 days" (not 30).
- Add nothing: no marketing hero ("Financial infrastructure to grow your revenue."), no "Summit 2027" banner, stats band, customer stories, testimonials, marketing footer or "Start now" button; no gallery chrome ("MCP / Customers / Pricing", "Save"/"Copy", "See similar"); no extra pages, forms, popups, cookie banner, badges or decorations.
- Keep the interaction model: all rules are shown at once (not an accordion). "Lists / Rules / Settings" tabs are observed labels only; "Add rule" and "Duplicate / Delete / Edit" are observed controls only, not working forms.
- Keep the architecture: one dashboard screen. Do not build Home/Payments/Billing/Connect pages.
- Keep positions: the blue "PulseGrid One Dashboard" link sits in the header area; "Risk insights" sits in the right panel.
- Font weights are regular for body, semibold for headings and rule labels; never extra-bold.
- No animation was observed; add none. No photos or illustrations exist; add none.
- If unsure, pick the version closest to the capture, do not invent, and list it as uncertain.

---

# Replica Specification

## §1 Identity
PulseGrid One Dashboard — "PulseGrid One" fraud/risk-rules screen. SaaS web app behind a login. Observed 22 Nov 2026 (browser capture, desktop landscape). English only. Light theme (white canvas); no theme toggle on this screen. Insight numbers are a capture snapshot, not live data.

Palette (visual estimates unless marked): canvas `#ffffff`; primary text dark navy `#0a2540` (third-party reported, alt `#061b31`); secondary grey `#6b7c93`; violet accent `#635bff` (third-party reported, alt `#533afd`) for the active tab underline, links and rule pills; borders/dividers light grey `#e3e8ee`. No gradients, no other saturated colours.

Typography: one clean, compact dashboard sans-serif (font name unverified; use a generic stack). Regular body, semibold headings and rule labels, tabular numerals for stats ("$0.00", "0"). Small corner radius, thin grey dividers, minimal shadows.

## §2 Layout and order
Dashboard shell: narrow left sidebar + main content area. Top to bottom: top bar "PulseGrid One" (dropdown) → breadcrumb "Home / Payments / PulseGrid One" → page header ("PulseGrid One" + subheading + "PulseGrid One Dashboard" link) → tab bar → two columns: "Rules" panel left (wider), "Risk insights" and "Recent activity" panels right (narrower). The sidebar runs the full height. Only small UI icons, no imagery.

## §3 Sidebar
Shell title: "PulseGrid One Dashboard". Items: "Home", "Payments", "Billing", "Connect", "PulseGrid One" (active, highlighted), "More", "Developers". Content below "Developers" is cut off in the capture; show a cut-off marker and build nothing below.

## §4 Top bar and breadcrumb
Top bar: "PulseGrid One" with a chevron dropdown indicator (contents not observed; other top-bar details not recorded). Breadcrumb: "Home / Payments / PulseGrid One".

## §5 Page header and tabs
Heading: "PulseGrid One". Subheading: "Your risk rules and recent PulseGrid One activity." Blue link: "PulseGrid One Dashboard" (partly covered in the capture; exact context unreadable).
Tabs: "PulseGrid One" (active, violet underline), "Lists", "Rules", "Settings" (contents of inactive tabs not observed).

## §6 Left panel — Rules
Heading "Rules". Sub-heading "Block if:". Button "Add rule". Rule rows, field tokens shown as pills/chips:
1. "Block if :card_fingerprint: is on a card fingerprint blocklist"
2. "Block if :card_country: is in Afghanistan, Belarus, Cuba, Iran, North Korea, Russia, South Sudan, Syria, Ukraine, Venezuela"
3. "Block if :cvc_check: is fail"
4. "Block if :risk_level: is highest"
5. "Review if :risk_level: is elevated"
6. "Allow if :email: is in a list"
7. "Request 3DS if 3D Secure is required for card"
8. Cut off at the bottom edge: "Request 3DS if 3D Secure is recommended for card [Disabled]" — nothing below it is built.
Small per-row actions: "Duplicate / Delete / Edit".

## §7 Right panel — Risk insights
Heading "Risk insights". Link "See all". Period label "Last 60 days". Stat tiles: "Blocked payments $0.00", "Reviewed payments 0", "Disputes $0.00", "Disputes in the last 60 days 0".

## §8 Right panel — Recent activity
Heading "Recent activity". Link "See all". Rows (observed empty state):
- "Today" — "No PulseGrid One activity yet in the last 24 hours"
- "Yesterday" — "No PulseGrid One activity yet"
- "Last 7 days" — "No PulseGrid One activity yet"

Components: active sidebar item highlighted (collapse behaviour not recorded); dropdown chevron present; rules shown all at once; "Add rule", row actions, "See all" and the header link are shown with `href="#"`, destinations and click behaviour not observed. Loading, error and hover states, filters, sort, search and pagination were not observed.

## §8A Motion Table
Documented: 0 movements. This is one static capture; build no motion from this table without a fresh live observation.

| # | Movement | Trigger | Behaviour | Duration / easing | Status |
|---|---|---|---|---|---|
| 1 | Gradient mesh drift in hero | auto | Slow mesh movement | not recorded | Unverified older claim (marketing site) |
| 2 | Floating dashboard cards + parallax | scroll | Cards float | not recorded | Unverified older claim |
| 3 | Stat count-up | scroll | Numbers count up | not recorded | Unverified older claim |
| 4 | Customer cards expand | hover | Cards expand | not recorded | Unverified older claim |
| 5 | Testimonial fade-in | scroll | Fade | not recorded | Unverified older claim |
| 6 | Section reveals | scroll | Sections appear | not recorded | Unverified older claim |
| 7 | Sticky nav + mega-menu | scroll | Sticky nav | not recorded | Unverified older claim |
| 8 | Text scramble on load | load | None seen | not recorded | Not observed |
| 9 | Loader on load | load | None seen | not recorded | Not observed |

## Responsive
Observed on desktop landscape only. Tablet/mobile are unverified; keep the screen usable on narrow widths (collapse the sidebar into a top strip, stack the right panels under the rules) without inventing content.

## What Does Not Exist
No hero, marketing banner, stats band, customer stories, testimonials, marketing footer, "Start now" / "Contact sales" buttons. No photos, illustrations, charts, forms, search field, popup, modal, cookie banner, newsletter, video/audio, map or 3D. No gallery chrome. Older audit suggestions (add CTA, pricing strip, payment-link demo, heavier headline) are intentionally not applied.

Uncertain: the total number of rule rows and sidebar items below the cut; context of the header link; exact value-to-label mapping in "Risk insights"; exact position of row actions; dropdown and tab contents; top-bar details; token pill shape; logo shape; page title; scroll behaviour.

## Build
One desktop screen in one self-contained `index.html` with inline CSS and JS: sidebar, top bar, breadcrumb, header, tab bar, Rules panel (left), Risk insights and Recent activity (right). Show the cut-off 8th rule and the cut-off sidebar with markers. The logo is a text wordmark "PulseGrid One Dashboard". No external requests, fonts, images, video or audio.

## Verify
Compare the replica with the capture section by section. Report differences as: No. | Page | Section | In the source | In the replica | Fix needed | Priority (Critical/High/Medium/Low). Order by impact: (1) wrong architecture, typography, line breaks or interaction model; (2) missing or invented elements; (3) paraphrased copy, "fixed" typos, changed numbers; (4) small details such as spacing, punctuation, link styling, over-used accent colour.
