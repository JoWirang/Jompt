# Kestrel Studio — Real Estate Brand Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds fixed-viewport studio sites with a single hero, an overlay menu and a project index, exactly as observed.

## Goal
Build a 1:1 replica of the Kestrel Studio homepage plus its Work view. Kestrel Studio is a fictional UK brand studio for branding, digital and placemaking, focused on real estate. Tab title "Kestrel Studio Brand Studio UK | Kestrel Studio"; Work view "Real Estate Branding Work | Projects | Kestrel Studio". One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`).

## Rules
- Colours (described only, no published hex): black left ~73% of the homepage, pale grey right panel ~27%, dark navy cookie panel, dark green stepped logo and menu strip, dark red superscript numbers, iridescent purple/blue/pink metallic blob, white Work page.
- Type: large elegant serif for the hero, menu and project list; small plain body; tiny uppercase labels ("SCROLL", "REAL ESTATE / BRANDING"). Generic font stacks only.
- The homepage is one fixed viewport: scrolling moves nothing.
- The cookie panel appears on first load, covers the right ~27% and hides the menu button; closing it leaves a small gear icon bottom-right, and it does not return on reload (remember the choice locally).
- Main easing cubic-bezier(.22,1,.36,1), overlay 0.42s. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Kestrel Studio, kestrelstudio.example. Header: dark green stepped-block logo top left (the wordmark is drawn from the steps), "Menu +" top right. No other nav bar.

## §2 Cookie Panel
"Can we use cookies for…" / "We use cookies to improve your experience and analyse how visitors use our website." / "We respect your privacy and will never sell or share your personal data with third parties." / "Choose what you allow below." Toggles, all Off: "Embedded media" ("We embed videos & content from other services."), "Analytics" ("We measure how you use our website & improve our offering."), "Marketing" ("We deliver ads tailored to your interests."), "Lead generation" ("We track whether you fill in forms on our site."). Buttons "Do Not Accept", "Accept", link "Manage", close X ("Close Cookie Control").

## §3 Hero
Heading "An independent creative studio for branding, digital & placemaking." — the descriptive word rotates (caught mid-transition as "studio for branding," with "1." beneath). Body "Kestrel Studio is an independent brand studio. From the big idea, to the finer details, we create distinctive, memorable brands for the world's most ambitious companies." Bottom left "SCROLL"; bottom right of the black area "REAL ESTATE / BRANDING". Right panel: showreel thumbnail (pale green gradient with a dark red corner) captioned "[PLAY SHOWREEL - LOADS VIDEO]". A large iridescent liquid-metal blob floats centre-right over the black area, slowly rotating and morphing.

## §4 Menu Overlay
Slides in from "Menu +". Large serif items with dark red superscripts: "Work 01", "Studio 02", "Services 03", "CGI 04", "KestrelHUG 05", "Thoughts 06", "Contact 07". Underlined "PHOTOGRAM", "LINKLINE"; "CAREERS", "LEGAL & POLICIES"; pill "KestrelZINE" with a black dot. Dark green bottom strip: "© 2026 Kestrel Studio CREATIVE LTD" / "COMPANY REGISTRATION NO. 00000000" / "VAT REGISTRATION NO. 000 0000 00".

## §5 Transition To Work
Clicking "Work 01" shows a full black screen where the stepped logo animates in ("K E / S T / R" stacked) for a couple of seconds, then the Work view appears.

## §6 Work View
White background, same header. Filters "VIEW ALL" (underlined), "BRAND", "DESTINATION", "DIGITAL", "RESIDENTIAL", "WORKSPACE". Twenty projects in large serif with dark red superscripts: Cityline Amberly 01, Shire Hall Kestwick 02, Paradiso 03, Hollow Hills Residential 04, Byway 05, Life in Place 06, Kestwick KT0 07, Thornbury Square 08, KestrelHUG 09, Ascenda 10, Ninefold Elms 11, Baron's Court Yard 12, Makers Wharf 13, Parkside 14, Wendmoor Common 15, Bellmere Gate 16, Dominion Estates 17, 6 Joiner Street 18, Ashmore 19, Cora 20. Right: "Featured Work preview" photo (office interior, dark teal wall with framed pictures, red leather chair, large plant, blurred passer-by). Bottom left "ARCHIVE" (underlined); bottom centre up/down chevrons (up grey/disabled, down black).

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Blob rotates and morphs | load | slow loop | Verified |
| 2 | Hero word rotation | load | not recorded | Verified |
| 3 | Menu slide-in | Menu + | 0.42s cubic-bezier(.22,1,.36,1) | Verified |
| 4 | Work transition with stepped logo | Work 01 | a few seconds | Verified |
| 5 | Cookie panel on first load, gear only afterwards | load | — | Verified |
| 6 | Cookie buttons, filters, project clicks, chevrons | click | — | Not verified (keep simple) |

## Responsive
Desktop only observed. Under 800px stack the black area above the grey panel.

## What Does Not Exist
No prices, no login, no forms, no cart, no scrolling content on the homepage.

## Build
Single `index.html` with Home and Work views switched by JS. Links to "#".

## Verify
Compare view by view; list differences as No. | Section | Source | Replica | Fix | Priority.
