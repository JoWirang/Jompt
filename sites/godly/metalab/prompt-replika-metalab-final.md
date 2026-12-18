# Folio System Co — Product Design Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds restrained, typography-led studio sites: one oversized serif statement, tiny utilitarian sans labels and almost nothing else on screen.

## Goal
Build a 1:1 replica of the Folio System Co homepage (https://foliosystemco.example), a fictional product design studio founded 2006 in Harbour City, Westmark, Northmere. One `index.html` with the header, a live time-zone ticker, the hero with client pills, the Menu overlay and the footer strip. English copy verbatim.

## Rules
- Copy text verbatim, including capitalisation and punctuation: "We Make Interfaces", "Interfaces That Matter", "0 -> 1" (not "0 to 1"), "EST 2006" (not "EST. 2006"), "WM, NM", "Selected work from the past 20 years.", "Crafting the original interface for the world's leading prompt-to-image AI service."
- Add nothing: no hero CTA ("See the work" / "Start a project"), no subhead, no "475+ products shipped, 24 unicorns" outcome line, no featured project preview, no services section, no studio note, no testimonials, no forms, no cookie banner, no newsletter. Those came from an old audit format, not from the site.
- No hex codes or font names are published; colours below are visual estimates. Use a system serif stack (Georgia, "Times New Roman", serif) for the statement and a generic sans stack for labels.
- Client pills and the hover preview are third-party reported plus one live check; descriptions exist only for Dreamfield — never invent the others.
- Imagery (aurora hero, chrome shape, client backgrounds) is drawn with CSS gradients; no photos, video or audio.
- Only desktop was observed; keep the layout simple under 640px.

---

# Replica Specification

## §1 Identity
Folio System Co (Folio System Co, Ltd.) — portfolio / company profile of a product design studio. Est. 2006, Harbour City, Westmark, Northmere; part of Smallco (third-party reported). English only, no login, no pricing. Light theme by default on the homepage, explicit theme toggle.

## §2 Header
"Menu" button on the left, small serif wordmark "Folio System Co" centred, theme toggle on the right labelled "Turn on dark theme" (in light) / "Turn on light theme" (in dark); the label follows the theme.

## §3 Time-zone ticker
A thin strip under the header shows one city code and its live time at a time, scrolling vertically through exactly 10 zones in this order: YYZ, LDN, CDG, TST, YYJ, NYC, SFO, FRA, SYD, CPT. Times update every second. (An older list of 26 codes was refuted by a live check on 23 Nov 2026.)

## §4 Hero
Pinned hero over a dark aurora gradient with a chrome 3D-like shape. Small labels: "0 -> 1", "EST 2006", "WM, NM". Oversized serif statement on two lines: "We Make Interfaces" / "Interfaces That Matter". Client-name pills: Chatterly, Rydr, Dreamfield, Coinhaus, Searchly, Rivermart, TALKS, Calmspace. No buttons.

## §5 Client hover preview
Hovering (or focusing) a pill crossfades a full-screen blurred background for that client, shows its name in large serif on the right, a preview card bottom-left and, for Dreamfield only, the description "Crafting the original interface for the world's leading prompt-to-image AI service." centre-top. Hover-out reverses it.

## §6 Menu overlay
"Menu" opens a full-screen overlay; the button reads "Close ×". Links: Home, Work, Dreamfield (the rest of the overlay was not recorded). Closing returns to the hero and resets scroll to the top.

## §7 Footer
No conventional columns. One bottom strip: "Folio System Co" / "Make" / "Interfaces" / "Gallery Site of the Day" / "Web Prize of the Day". No copyright, address, email, phone or social row.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Time-zone ticker | auto | one zone at a time, vertical scroll through 10 codes | verified live |
| 2 | Theme toggle | click | light/dark swap, label changes | verified |
| 3 | Hero intro | load | narrow centre strip expands to the full hero (under ~6 s) | verified live |
| 4 | Scroll-driven hero zoom | scroll | hero pinned, chrome shape grows toward the viewer, headline drifts down | verified live |
| 5 | Client hover preview | hover pill | full-screen crossfade, large name, preview card; reverses on hover-out | verified live |
| 6 | Menu overlay | click "Menu" | full-screen overlay, button becomes "Close ×" | verified live |
| 7 | Line-by-line statement fade, constellation drift, frame reveals | — | — | not verified, not built |

All motion is disabled under prefers-reduced-motion.

## Responsive
Desktop observed only. Under 640px reduce side padding to 20px and let the meta labels wrap.

## What Does Not Exist
Hero CTA, subhead, outcome line, featured preview, services, studio note, testimonials, forms, search, cart, popups, cookie banner, newsletter, language switcher, pricing, video/audio, loader. Case studies other than a Dreamfield link are not built.

## Build
One self-contained `index.html` with inline CSS and JS: theme toggle, ticker using Intl.DateTimeFormat, scroll-linked zoom, pill hover preview, menu overlay. Generic font stacks, CSS gradient imagery, no external resources.

## Verify
- Statement, labels and footer strip match the copy above exactly.
- Ticker shows exactly 10 zones in the listed order.
- Only Dreamfield has a description in the hover preview.
- Nothing from "What Does Not Exist" appears.
