# Loom Works Press — Pro Athlete Personal-Brand Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds athlete brand sites: dark smoky openings, bold condensed capitals, deep purple and gold, record cards, polaroid collages and a footer that carries the whole navigation.

## Goal
Rebuild the site of "Loom Works Press", a fictional professional football receiver for the fictional Frostbay Raiders (loomworkspress.example), as one `index.html` with hash views: home, `#/on-field`, `#/off-field`, `#/foundation`, `#/partnerships`, `#/journal`, `#/inquiries`.

## Rules
- Copy text verbatim; keep every statistic and date format.
- No top menu. Navigation lives in the footer.
- Record cards are buttons, not accordions. Do not invent what clicks open.
- Truncated text stops where it was cut, followed by "[text truncated in observation]".
- Photos and video are labelled placeholder boxes.
- Do not add prices, forms, cookie banners or newsletters. Sub-pages other than Partnerships say their content was not observed.
- Use a generic bold condensed stack; the gold signature is a script (its wording was not recorded).

---

# Replica Specification

## §1 Colours
Deep purple #4F2BAB, gold #D4A24A, near-black purple opening, white text; content sections light.

## §2 Loader
Dark purple, logo "LW", "Still loading the experience.", button "Retry loading" (the first load stalled at 86%).

## §3 Hero
"Loom Works Press". "From a St. Ellen, Delta County to the Grand Gala runway. Every move Loom Works Press makes carries intention, style," [text truncated in observation]. Opens on a full-screen clip of "The Catch" (one-handed grab, "4TH & 21 · 32-YARD ONE-HANDED GRAB"), then changes after about 5 seconds to a black-and-white studio portrait in glasses; game footage keeps playing only inside the two lenses. A converging gold wireframe tunnel was reported once but not verified.

## §4 Record cards (five buttons, "Open …")
1. "THE CITRINE BOWL — 14 REC · 227 YDS · 4 TD"
2. "SINGLE SEASON RECORD — 88 REC · 1,400 YDS · 7 TD"
3. "THE CATCH — 4TH & 21 · 32-YARD ONE-HANDED GRAB"
4. "OFFENSIVE PLAYER OF THE YEAR — 128 REC · 1,809 YDS · 8 TD"
5. "ALL-STAR BOWL SELECTION — 4× SELECTION · 2020–2024"

## §5 Polaroid band
Tilted stacked polaroids (pink jacket, headphones, red glasses) over giant outline text "I W… TO RE… OR MOR… BALL"; they fan across the words as you scroll.

## §6 Partnerships
"Featured partnerships" with selector buttons "Ironhide", "Surgeade", "Pippa Cola", "Prairie Mills", "Okapi", "Thump". Giant textured purple "PARTNERSHIPS" behind two tilted polaroids, partner heading and text at left, dot navigation. Ironhide: "The signature partnership. Loom Works Press is the face of Ironhide football — custom game-day cleats, des…" [text truncated in observation], "VIEW ALL". Other partners show their name only (their copy was not recorded). Switching is instant.

## §7 Quote
"21 IS GONNA GO OUT THERE AND MAKE A PLAY"

## §8 Gallery links
"All-hands at Ironhide HQ", "White on white, road game", "Aubenne, all white", "Loom Works Press in a sparkly suit", "Jets camp days", "Suited for the honors", "Big in Lanhai", "On set with Pippa Cola", "Orchard Gardens, off duty", "Touchdown, Union Trust", "Aubenne tailoring", "Aubenne streets", "Rain check, Aubenne", "Coliseu moment", "Furnace Field nights", "Hoshigawa drip", and "Loom Works Press in his Raiders helmet".

## §9 Logo marquee and footer
Scrolling strip: Thump, Barrow's, Union Trust, XP Sports, Tiny Emperor, B&H, Slumber Index, Ironhide.
Footer: "Home", "On-Field", "Off-Field", "Foundation", "Partnerships", "Journal", "Inquiries"; "Open journal"; "Instagram", "TikTok", "X", "Twitch"; "A Gathering Project", "Privacy", "Terms", "©2026 Loom Works Press", "Site by Stitchlab"; sound control "Turn sound off" shown pressed ("Sound on").

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Clip gives way to the portrait (~5s) | load | verified |
| 2 | Footage inside the lenses loops | time | verified |
| 3 | Polaroid stack | scroll | verified |
| 4 | Partner logo marquee | time | verified |
| 5 | Partner tab swap, under 1s | click | verified |
| 6 | Card modals, page transitions, card throw | click | not observed (not built) |

## Responsive
Not observed; stack cards and collage on narrow screens.

## What Does Not Exist
Top menu, prices, login, dark/light toggle, forms.

## Build
One `index.html`, inline CSS/JS, hash views. Reduced motion: no loader, portrait shown at once, no marquee.

## Verify
- Five record buttons with exact statistics.
- The footer reaches all seven views.
