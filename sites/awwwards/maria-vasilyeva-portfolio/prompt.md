# Oakhaven Studio North — A Portfolio That Plays Like an Endless Playlist (1:1 Replica Prompt)

## Role
You are a senior interaction designer and front-end developer who turns a portfolio into an instrument: scroll-driven collage strips, a playhead, staff lines and handwritten notes.

## Goal
Rebuild Oakhaven Studio North (oakhavenstudionorth.example), the fictional portfolio of a senior visual and interactive designer, as one `index.html`: a single full-viewport playlist that loops forever, plus a MENU overlay.

## Rules
1. One stage only: no about section, services, footer, separate hero, vertical project stack, contact form, newsletter or cookie banner.
2. Copy text verbatim; cut-off words stay cut off as part of the collage.
3. Photos are labelled placeholders; app screens and type cards are built.
4. The four menu items are not pages. "View project" and "SOUND" make no sound and open nothing.
5. Do not invent project copy for project 04.

---

# Replica Specification

## §1 Colour and type
#131313 ink, rails and menu; #F9F9F9 paper; warm pale stage. Colour only inside collages (lilac, green, pink, orange, yellow, navy, red, tan). Very large heavy condensed uppercase headings with a lighter year; widely spaced monospace counter and labels; light high-contrast serif menu; casual handwritten annotations.

## §2 Loader
Repeated lines "LOADING THE PLAYLIST" with a percentage (75%, then 100%). Brief.

## §3 Stage
Black ~40px rails: left "Oakhaven Studio North" / "VISUAL & INTERACTIVE DESIGNER"; right "MENU", "SOUND: ON / OFF" (OFF), "ANNOTATIONS: ON / OFF" (ON). About seven fixed grey staff lines; a thin black playhead with ▼ top and ▲ bottom; collage strip; thinner thumbnail filmstrip at mid height; counter "01"–"09" bottom left, "► Spectre" bottom centre, "View project" bottom right; handwritten "Scroll" in an ellipse top centre and "More details" with a curved arrow.

## §4 Projects, in loop order
- 01 SPECTRE (2024): "MY ANXIETY CAN'T COUNT TO FOUR. NEITHER CAN I", "12", "ROME", "08 2022", "Spectre light, Book, Regular, Bold.", "spect", "Your trusted companion" (white ghost mark), "$3,10".
- 02 CORDILLERA (2025): "CORDILLERA", "Meet Cordillera.", "Hiring: Designer!", "110", "49:58:49:1".
- 03 SUNLOOP (2024): "VOLU meets CONSULAR", "Solar Panels", "Heat & electricity", "Photovoltaic", "Underground storage", "96,000€", "Nico", "Can you please help me track my order?".
- 04 VOLU (2024): a large black-and-white house exterior.
- 05 CALETA (2025): "Caleta", "Furnitu|", "N&W", "Paylark.".
- 06 PAYLARK (2022-2024): "PAYLARK." with a pink dot, "Furnitu|", "N&W", "Paylark.".
- 07 HELIXAPP (2022): "Hello, June!", "34,000", "Search for diseases, markers and genes", "Inherited diseas".
- 08 CIMBRA (2023): "CIMBRA", "35", "50.000€", "4,250", "OLD STYLE ROMAN", "PEAK YOU", "I want to... / looks... / this.".
- 09 PLAYGROUND (2025-2026): "RHYTHM — SLIPPERY THING — NOT IDEAL — BUT MANAGEABLE — SLOW — BREA — BEST — NERVOU — WHA", "En producción", "Pendiente del envío", "En tránsito", "60.000€", "Your AI trusted companion", "Your trusted".

## §5 Menu overlay
Black full screen: "NOTES (01)" + "Selected", "MELODY (02)" + "An", "OVERTURE (03)" + "About", "JAZZ (04)" + "Thoughts" on hairlines, with hand-drawn scribbles; bottom "Get in touch", "Photogram", "Moodshelf". MENU closes it at the same position.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Strip moves left on scroll down, loops 09 → 01 and back | wheel / drag / arrows | observed |
| 2 | Thumbnail row moves slower | same | observed |
| 3 | Playhead moves the opposite way (~125px per half screen) | same | observed |
| 4 | Cards inside a cluster shift against each other | same | observed |
| 5 | Loader count | load | observed |
| 6 | Menu open/close; scribble on hover | click / hover | observed |
| 7 | Annotations show/hide instantly | toggle | observed |

Nothing moves on its own. No durations or easings were verified.

## Responsive
Only 1919×998 observed; on phones clusters scale down and the strip is dragged by touch.

## Build
One `index.html`, inline CSS/JS. Arrow keys move the playlist; menu items have focus equivalents of hover. Reduced motion: no loader, no in-cluster parallax.

## Verify
- Scrolling past project 09 returns to 01 and the counter follows.
