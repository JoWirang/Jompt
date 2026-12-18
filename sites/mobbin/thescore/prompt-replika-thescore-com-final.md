# Beacon Labs 36 — Sports News & Live Scores Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dense, dark sports-news portals: black page, bold white sans headlines, blue action buttons and a horizontal live-score strip.

## Goal
Build a 1:1 replica of the Beacon Labs 36 home page (https://beaconlabs36.example), a fictional sports-news and live-score portal (GFL, GBA, GHL, GLB, college football). One `index.html`, English copy verbatim, built only from what was captured.

## Rules
- The observation is PARTIAL (29 Nov 2026, desktop, home page loaded twice): it stopped at a large cookie panel that covered the lower hero and the right column on load 2. No full scroll, no hover, no second page. Build only the captured part.
- Copy every string verbatim; text was read from screenshots only.
- Do NOT build the cookie panel (cookie/privacy banners are never replicated).
- The blue "LIKE US ON FACEBOOK" / "TAP HERE" banner and the score strip appeared on load 2; include them (load 2 is the fuller state).
- Nothing animated was verified (§8A: 0 verified, 2 unobserved). The hero image went from blurred (loading) on load 1 to sharp on load 2 — a loading change, not a motion.
- Colours observed in words: black page, bold white sans-serif text, blue buttons, blue Facebook banner, white "Beacon Labs 36" wordmark with a yellow underline. Terminal-measured theme values: action blue #056ffa (hover #0578ff, pressed #0260da), dark blues #012c65 / #053c84, black #000 background, white text, filter grey #2c2e31.
- Type: bold white sans-serif headlines. Generic sans-serif stack only; no font names.
- Imagery as CSS placeholders. Desktop only was checked.

---

# Replica Specification

## §1 Identity
- Name: Beacon Labs 36. URL: https://beaconlabs36.example. Type: sports news + live scores. Language: English.
- Page order (as far as captured): top bar — logo header + sport navigation — Facebook banner — score strip — hero + headline — "HEADLINES" column — "RELATED NEWS" / "ALL" / "ARTICLES" / "VIDEOS".

## §2 Top bar
One row: "Sportsbook", "Casino", "Beacon Labs 36", blue button "Download App".

## §3 Header and navigation
Logo "Beacon Labs 36" (white wordmark, yellow underline), hamburger menu, "TOP NEWS", "GFL", "GBA", "GHL", "GLB". The page `<h1>` on the source is "Top News".

## §4 Facebook banner (load 2)
Blue full-width banner: "LIKE US ON FACEBOOK" / "TAP HERE".

## §5 Score strip (load 2)
Horizontal row: "GBA", "HAV 112 4:00", "COR 101 4th", "IRO 19 6:10", "CAS 12 1st", "ORC 11 6:53", "MER 7 1st", "PIK 4:30 AM", "HAL Today", "GHL", "TRB 2 7:31", "FLR 1 3rd".

## §6 Hero
Large photo on the left (placeholder) with the headline "CFB Blitz: Westvale's reality check tops afternoon takeaways". Under the hero: tabs "RELATED NEWS", "ALL", "ARTICLES", "VIDEOS".

## §7 Right column
"HEADLINES" with the visible headlines:
- "Report: Metros sign Bendle to 8-year, $130M extension"
- "Southvale beats Westvale in rivalry rout, shaking Wardens' Great Plains title game hopes"
- "Report: Bluebirds ink Moreland to reliever-record 5-year, $115M deal"
- "Whitcombe hopes to remain Lakeshore coach: I know 'what needs to be fixed'"
- "Kestrels, Tavarone agree to part ways"
Anything hidden behind the cookie panel is not built.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load / reload | Hero image | Blurred/loading image becomes a sharp photo | unobserved (loading change) | not recorded |
| 2 | Not observed | Score strip / headlines | No visible motion | unobserved | not recorded |

Terminal-only values (do not fill §8A): nav underline hover `transition: width .3s, opacity .6s`; hamburger menu `transform .3s cubic-bezier(.85,.09,.15,.91)`; generic skeleton shimmer 1.5–1.6s.

## Responsive
Only desktop was checked; other sizes are not verified. Stacking the hero and the "HEADLINES" column under 800px is acceptable.

## What Does Not Exist
In the build: the cookie panel (its text — "We enhance and personalize your user experience with targeted advertisements…", "Accept Cookies", "Reject All", "Your Privacy Rights" — is recorded but not built), content below the tabs, hover states, a second page, login, forms.

## Build
One `index.html`, inline CSS only: top bar, header with wordmark and nav, blue banner, score strip, two-column main (hero placeholder + headline + tabs | "HEADLINES" list). No scripts needed; `prefers-reduced-motion` respected.

## Verify
- All score entries and headlines verbatim, in order.
- No cookie panel, no `<video>`, no external requests.
