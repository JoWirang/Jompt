# Harbor Craft One — Air-Defence Concept Scrollytelling Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, cinematic, full-screen chapter scrollytelling sites with HUD overlays.

## Goal
Build a 1:1 replica of the Harbor Craft One site (fictional, https://harborcraftone.example): a creative concept for an airborne carrier that releases interceptor drones, told in 9 full-screen chapters. The site states itself to be a fictional creative project; keep that note. One `index.html`, plus a generic unbranded 404 view for /pricing, /about, /blog, /contact, /careers. English copy verbatim.

## Rules
- Copy text verbatim, including lowercase labels and numbers. All numbers are fictional parts of the concept.
- Colours (visual estimates): near-black #0A0A0A, white #FFFFFF, gold/amber #D89A3A, night blue #12233D, dark teal #0E2E33, red-orange #E8442A ("AIR ALERT ACTIVE"), pale blue-grey #B9C4CC (edge tab).
- Type in words: very large bold plain sans-serif headings in sentence case ending with a full stop; small spaced uppercase labels; monospace status text. Generic font stacks only.
- 3D aircraft and scenery are drawn as CSS/SVG labelled panels with scroll cross-fades. No `<video>`, no audio, no external resources.
- No cookie dialog, no carousel, no forms.

---

# Replica Specification

## §1 Identity
Harbor Craft One — creative concept / scrollytelling site, 9 full-screen chapters. Desktop 1919×998.

## §2 Entry / loader
Black screen, large wireframe aircraft, "Harbor Craft One.0", "Harbor Craft One OS 3.0 — BOOT SEQUENCE", "LOADING 52%" (first load) / "LOADING 100%" (reload), "ENTRY — 9 CHAPTERS", "SCROLL TO BEGIN". Bottom-left status lines: "sound on. best with sound", "system armed", "battery — 93%", "air alert — active". Bottom right "designed by NORTHWIRE ↗". The preloader fades out over 1.2 s.

## §3 Persistent chrome
Left: "Chapters" button and counter, e.g. "01 / 09 prologue"; centre "Harbor Craft One.0"; right "sound on" ("press M to mute"). Bottom centre "Scroll to continue" (entry: "Scroll to begin"). Bottom right "designed by NORTHWIRE ↗". A pale vertical tab "W. Honors" on the right edge.

## §4 01 / 09 Prologue
Dark blue night, aircraft silhouette, city lights below. "Every night the sky gets louder." — "Hundreds of attack drones. A few minutes of warning." Top left "harborline, 02:14". Live-feed panel bottom left: "LIVE FEED — SECTOR NORTH", "ALT 2,997 M", "HDG 075°", "40.00 N 30.00 E", "02:16:38 LOCAL", "AIR ALERT ACTIVE". The HUD ticks (time, altitude, heading change).

## §5 02 / 09 The threat
Golden streaked sky / city bokeh. "550 km/h" — "New jet drones fly faster than most interceptors on the front." Label "1,400 launched in early 2026, against 180 in all of 2025".

## §6 03 / 09 Meet Harbor Craft One
Dark carrier above clouds at a golden sunrise. Label "Harbor Craft One air defense". "Meet Harbor Craft One." — "A carrier above the clouds. Twelve interceptors in its belly."

## §7 04 / 09 Anatomy
Labels "anatomy", "matka carrier, 3.8 m wingspan", "industrial design study, NORTHWIRE lab". Visual not verified: labelled panel.

## §8 05 / 09 Intercept
Four full-screen steps: "01 / 04 — Detect." — "Radar, thermal and acoustic sensors find the target and name it."; "02 / 04 — Release." — "The bay opens. One operator confirms with a single tap."; "03 / 04 — 620 km/h." — "Vesta closes in faster than the jet drones it hunts."; "04 / 04 — A miss is not a loss." — "Vesta breaks off and flies home to recharge."

## §9 06 / 09 Swarm
Dark teal grid, top-down drone with four ducted fans inside concentric pale-blue rings and a dashed ring. Label "mesh link, no GPS needed". "One operator. Twelve hunters." — "The swarm flies itself. A person confirms every target." Heading animates in.

## §10 07 / 09 Economics
Orange/brown sky. Label "what $3.5 million buys". Big numbers "1" — "legacy missile"; "7,291" — "vesta sorties". "Vesta costs $4,800 and flies up to ten sorties."

## §11 08 / 09 Deployment
"Pickup to sky in 12 minutes." — "One truck. Two people. Ready before the next alert." Visual not verified: labelled panel.

## §12 09 / 09 Briefing / footer
Mauve/gold gradient sky, triangular carrier with small interceptors. Large "Harbor Craft One.0"; "Protect the sky you live under."; white pill "Request a briefing"; "identity, interface and 3D experience by NORTHWIRE". Footer bar: left "This entire site is a fictional creative project by NORTHWIRE"; right "Export compliance", "Privacy", "Designed by NORTHWIRE".

## §13 404 view
White page, centred card: "Page not found" — "Looks like you've followed a broken link or entered a URL that doesn't exist on this site." — "If this is your site, and you weren't expecting a 404 for this path, please visit the host's 'page not found' support guide for troubleshooting tips." No branding.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Preloader | Counts up, then fades out | Verified | 1.2 s ease |
| 2 | Load | HUD live feed | Clock, altitude and heading tick | Verified | 1 s steps |
| 3 | Scroll | Chapters | Scene cross-fade, headings fade/slide in | Verified | 0.6 s ease |
| 4 | Click | "Chapters" menu | Opens list, jumps to chapter | Verified | 0.25 s ease, translateY(-6px) |
| 5 | Click | Sound toggle | Label only; audio not verified | Not verified | — |
| 6 | Load | Autoplay video / carousel / cookie dialog | Does not exist | Absent | — |

## Responsive
Desktop only observed; headings scale with clamp(56px,10vw,160px).

## What Does Not Exist
No product prices (the money figures are fictional concept numbers), no autoplay video, carousel or cookie dialog, no loaded sub-pages, no forms.

## Build
One self-contained `index.html`, inline CSS/JS, CSS/SVG scenes, `prefers-reduced-motion` support.

## Verify
Nine chapters with correct counters; HUD ticks; Chapters menu jumps; fictional-project note in the footer.
