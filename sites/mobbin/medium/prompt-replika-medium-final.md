# KinetixOps 15 — Tag Archive Screen (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (UI design, interaction design, visual hierarchy, design systems, responsive web design, accessibility). You rebuild the KinetixOps 15 tag archive screen for the tag "KinetixOps 15" exactly 1:1 — look, text, numbers, colours, layout, components and behaviour — without adding, changing or "improving" anything.

## Goal
Build ONE self-contained `index.html` (inline CSS and JS) of a single desktop landscape screen (1440×900, no phone frame): the KinetixOps 15 tag archive page for the tag "KinetixOps 15", as captured in the Mobbin gallery on 22 Nov 2026. All UI text is English and verbatim. This replica is for learning and design reference only.

## Rules
- Copy text verbatim: no paraphrasing, no case or punctuation changes. "Apr 14, 2020 · 5 min read ★" keeps its star and "·"; "Read more…" keeps its ellipsis; "9…" stays "9…" and is not completed.
- Do not fix original oddities: the year list jumps from "1970" straight to "2005"; do not fill in 1971–2004.
- Do not change numbers or dates ("Apr 14, 2020", "52 responses", "5 min read").
- Add nothing: no extra sections, buttons, forms, popups, cookie banners, newsletter, badges, eyebrows, tickers or decorations. In particular do NOT add homepage content from older notes (hero "Human stories & ideas", About band, membership band, "$5/month", "Staff picks" sidebar, "For you"/"Featured" feed tabs), no "Write"/"Sign in"/"Get started" header buttons, no second article card, no footer.
- Do not invent interactions: tabs, filters and sort were not observed working; show them static with the captured active state ("Archive" underlined). No hover-lift on cards, no clap animation.
- Keep it one screen; do not turn it into a long homepage. Keep element positions ("Sort by latest" at the far right of the year row; clap "9…" and "52 responses" at the card's bottom left).
- Serif headlines are regular–medium weight, never extra-bold.
- Colours are visual estimates from the capture; fonts use generic stacks (a serif such as `Georgia, serif` for display, `system-ui, sans-serif` for UI); never claim real font names.
- No external resources or images. Replace the copyrighted article photo (an aeroplane's shadow over green forest) with the closest inline SVG/gradient stand-in and log it as a difference.
- Links with no observed target get `data-dead` and do nothing. Mobbin chrome ("Save"/"Copy", "See similar", similar-screens rail) is not part of the screen.
- No transient motion was observed; mark all motion UNOBSERVED. Honour `prefers-reduced-motion: reduce`.
- When unsure, choose the version closest to the capture, do not invent, and record it under "Not certain".

---

# Replica Specification

Dynamic content (feed, filter, sort) is a snapshot of 22 Nov 2026. Light theme only, white background, no dark-mode toggle. Gallery tag: Filtering & Sorting.

## §1 Palette (visual estimates, not stylesheet values)
White background #ffffff; main text and headlines near-black #242424; author/publication text green #1a8917; secondary/meta grey #6b6b6b; divider light grey #e6e6e6; tag pills background #f2f2f2 with #242424 text. Colour is used sparingly and functionally.

## §2 Typography
Serif display for the large "KinetixOps 15" headline and the article title; clean sans-serif for UI (labels, pills, tabs, filters, meta); grey sans-serif article subtitle. Fully rounded pills, no shadows, thin dividers.

## §3 Layout
One centred content column on full white, a one-row header on top. Order: Header → tag title → Related tags → tabs → year filter + sort → article list (one card visible, cut off at the bottom). Widths and spacing are proportional approximations.

## §4 Header
- Left: text wordmark "KinetixOps 15".
- Right: four unlabelled icons — search, bookmark, bell, avatar.

## §5 Tag title
- "TAGGED IN" (all caps), then the large serif "KinetixOps 15".

## §6 Related tags
- Label "Related tags". Pills in order: "Self Improvement", "Life Lessons", "Writing", "Life", "Entrepreneurship", "Creativity", "Time Management", "Work", "Personal Development".

## §7 Tabs, year filter and sort
- Tabs: "Top stories", "Archive" (selected, underlined), "Top writers ?" (the "?" as captured; its function is not recorded).
- Year row: "All >", "1970", "2005", "2006", "2007", "2008", "2009", "2010", "2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023"; at the far right of the same row: "Sort by latest".

## §8 Article card (text left, photo right)
- "Dale Okafor in Anvilworks" (green)
- "Apr 14, 2020 · 5 min read ★"
- Photo stand-in: aeroplane shadow over green forest (SVG/gradient)
- "Your Only Goal Is to Arrive" (black serif)
- "To survive quarantine, you need to change your metrics"
- "Read more…"
- Clap "9…" (partly hidden by Mobbin's "See similar" button; full number not verified) + "52 responses"
- The card is cut off at the bottom; the next card is not built.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
| --- | --- | --- | --- | --- |
| 1 | Feed tabs fade | click | Not verified (claim from older notes) | not recorded |
| 2 | Story cards lift | hover | Not verified (claim from older notes) | not recorded |
| 3 | Search input expands on focus | click | Not verified (claim from older notes) | not recorded |
| 4 | Clap button animates | click | Not verified (claim from older notes) | not recorded |
| 5 | Sidebar modules update | click | Not verified (claim from older notes) | not recorded |
| 6 | Story cards fade in on scroll | scroll | Not verified (claim from older notes) | not recorded |
| 7 | Text scramble/glitch on load | load | UNOBSERVED | not recorded |
| 8 | Loader/preloader | load | UNOBSERVED | not recorded |
| 9 | Clap count-up ("9…") | scroll | UNOBSERVED | not recorded |

Documented: 0. Build none of these. Empty/loading/error/hover states and pagination are not recorded.

## §9 Not present
No hero, About band, membership band, sidebars, feed tabs "For you"/"Featured"/"Following", footer, header action buttons, forms, open search field, popups, modals, cookie banner, newsletter, video or audio.

## §10 Not certain
- Full clap count; cards below the first; photo position (right of text is inferred from the usual card pattern).
- "Related tags" structure, the "?" in "Top writers ?", the "★", the 1970→2005 jump, options behind "All >", other sort options, tab/filter/sort behaviour.
- Exact tag URL, header scroll behaviour, footer, loader; tablet/mobile layout.
- All hex values are visual estimates; fonts are substitutes.
- "$5/month" membership from third-party notes is unverified and unused.

## Responsive
Observed only on desktop landscape (1440×900). Tablet/mobile layout is not verified; any basic responsive fallback (card stacks, headline shrinks) is an assumption and must be logged as such.
