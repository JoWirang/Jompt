# Threadline Studio — Visual Website Builder Editor Screen (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. Rebuild ONE desktop screen of the Threadline Studio Designer editor, exactly as recorded in a static gallery capture: layout, copy, numbers, colours, components and (lack of) behaviour. This is a reference reconstruction, not a redesign.

## Goal
Recreate the dark three-column editor at 1440×900: top bar, left "Video Tutorials" panel, centre canvas showing the "VERSUS" portfolio site being built, right Style panel in its empty state, and an open video-tutorial pop-up floating over the canvas. Source note: an earlier text-only note described the marketing homepage ("Build for what's next"). That is a different screen and is NOT built here.

## Rules
- Copy text verbatim: keep case, punctuation and durations. `HTML and CSS for beginners - Threadline Stu…` stays truncated.
- Do not change numbers: `1064 PX`, `(21:17)`, `(12:16)` stay as recorded.
- Add nothing: no extra sections, pages, buttons, forms, cookie banner, newsletter, eyebrow labels, marquee, gallery chrome (Save/Copy, "See similar"), marketing homepage content, logo wall, pricing strip, player controls or close button.
- Do not change the interaction model: the tutorial list is static (not an accordion or player), the pop-up is already open (not toggleable), the right panel stays empty (`None Selected`).
- Keep one screen. Keep the pop-up overlapping the lower `Work` thumbnails, which are cropped at the bottom.
- Canvas headline is medium-bold, not extra-bold.
- Replace the dark interior photo and the `Work` thumbnails with stand-ins: dark gradient with a large letter `A`; inline-SVG illustrations.
- No video, audio, external images, fonts, scripts or requests. System sans-serif only. Do not invent unrecorded details.

---

# Replica Specification

## §1 Identity
Threadline Studio, Designer editor (`threadlinestudio.example`). The captured screen shows the Designer with a video-tutorial list while a portfolio site is being built. App sits behind a login; only the captured screen is replicated. Static content at the moment of capture; English only; dark editor theme with no light/dark toggle. Observed 22 Nov 2026, 21:20–21:23 (UTC+7).

Palette (visual estimates only, nothing published): editor charcoal/black `#1E1E1E`–`#2B2B2B` (panels, top bar); UI text `#E8E8E8` primary, `#9A9A9A` secondary; sparing teal/green accent `#2BB673`–`#3ECF8E`. Canvas portfolio is dark with white text; `Work` thumbnails are colourful (illustration, food photo, teal octopus/robot illustration). Pop-up is dark with white text.

Type: clean system sans-serif for the editor UI and the canvas site. Large canvas headline, medium-bold. Canvas nav and `GET A QUOTE` are all caps.

## §2 Layout
Three columns inside a 1440×900 landscape viewport: full-width top bar; narrow charcoal left panel; largest centre canvas; narrow charcoal right panel; video pop-up floating over the canvas. Full-bleed editor, no margins, no footer.

Order: top bar → left "Video Tutorials" → centre canvas `VERSUS` (nav → hero → `Work`) → video pop-up → right panel (`None Selected`, tabs, `Style selector`, instruction message).

## §3 Top bar
Labels in recorded order: `English`, `Home`, `1064 PX`, `Designing`, `Share`, `Publish`. Exact left/centre/right placement is approximate. `Share` and `Publish` are non-functional. `1064 PX` is a display value, not a working control.

## §4 Left panel — Video Tutorials
Heading `Video Tutorials`. Full list, order unchanged:
- `Intro` (row as recorded), `Intro to HTML & CSS (3:38)`, `Intro to Designer (2:55)`
- Group `Web Structure`: `The Box Model (1:55)`, `Elements Hierarchy (3:58)`, `Navigator (2:46)`
- Group `Element Basics`: `Element Panel (1:50)`, `Section (4:15)`, `Container (2:45)`, `Columns (2:22)`, `Div Block (3:38)`
- Group `Advanced Elements`: `Forms Fundamentals (12:16)`, `Navbar (9:38)`, `Slider (6:48)`, `Components (6:09)`
- Group `Styling Basics`: `Intro to Style Panel (2:49)`, `HTML Tags (8:42)`, `Classes (14:56)`, `States (2:48)`
- Group `Layout`: `Spacing (6:28)`, `Display Settings (9:50)`, `Intro to Flexbox (9:00)`, `Grid (21:17)`, `Position (16:51)`
- Group `Responsive Design` — items below it were out of view and are not built.

## §5 Centre canvas — portfolio "VERSUS"
Nav: `VERSUS`, `PORTFOLIO`, `ABOUT`, `CONTACT`. Hero: dark interior with a large letter `A` (gradient stand-in). Headline `We build beautiful web and mobile apps.` Outline button `GET A QUOTE`. Section `Work` with thumbnails (illustration, food photo, teal octopus/robot illustration) as SVG stand-ins without invented captions; the lower thumbnails are partly hidden by the pop-up and cropped at the bottom edge.

## §6 Video tutorial pop-up
Already open, static: `HTML and CSS for beginners - Threadline Stu…` (truncation kept), title card `INTRO TO / HTML & CSS`, tag `INTRO`. Video content, duration, player controls and close button were not recorded; do not add them.

## §7 Right panel — Style
`None Selected`. Tabs: `Style`, `Settings`, `Interactions`. `Style selector` with value `None`. Message: `Make a selection` / `Select an element on the canvas to activate this panel`. Disabled empty state.

## §8 Components and flows
All elements are static. No filter, sort, search, pagination, form, cart or checkout. The implied flow (open tutorial → pop-up opens) has an unrecorded trigger; do not assume it.

## §8A Motion Table
Documented motions: 0. This is a single static capture; build no motion.
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Audience tabs crossfade | click | Unverified claim from the homepage note; not on this screen |
| 2 | Stat count-up | scroll | Unverified claim; not built |
| 3 | Customer story carousel | auto | Unverified claim; not built |
| 4 | Capability blocks rise | scroll | Unverified claim; not built |
| 5 | Logo wall drift | auto | Unverified claim; not built |
| 6 | Scroll micro-interactions on screenshots | scroll | Unverified claim; not built |
| 7 | Sticky navigation | scroll | Unverified claim; not built |
| 8 | Text scramble on load | load | Not observed |
| 9 | Loader | load | Not observed |
| 10 | Hover on cards/buttons | hover | Not observed |
| 11 | Pop-up video playback | auto | Not observed; pop-up is static |

## Responsive
Observed only at desktop landscape (1440×900). Tablet and mobile layouts are unverified; do not guess them. A local build may scale the fixed editor down or allow horizontal scroll on small screens without rearranging it.

## What Does Not Exist
No marketing homepage content ("Build for what's next", logo wall, customer proof, pricing), no blue CTA, form, search, cart, cookie banner, newsletter, other pop-ups, footer, working video player, audio, map, 3D, theme toggle or gallery chrome.

## Build
One self-contained `index.html` (inline CSS and JavaScript), desktop landscape 1440×900, no phone frame. Stand-ins: dark gradient with large `A`; inline SVG thumbnails. Record stand-ins as differences in the verification report.

## Verify
Compare section by section and report: No. | Page | Section | Source | Replica | Fix needed | Priority (Critical/High/Medium/Low). Order by impact: (1) wrong architecture, typography, line breaks or interaction model; (2) missing or invented elements; (3) paraphrased text, "fixed" truncation, changed numbers; (4) small details such as spacing, punctuation and accent overuse. Scan the HTML for external URLs and media tags.
