# Verdant Market Craft — Creative Developer Portfolio (1:1 Replica Prompt)

- **URL:** https://verdantmarketcraft.example
- **Site type:** portfolio of a creative developer & brand engineer — "built like a print shop"
- **Recognition:** Award Gallery Website of the Day, 2 Nov 2026 (judge score 8.20). Tags: Animated, Typographic, 3D canvas.
- **Observed:** 23 Nov 2026, live browser. Colours are visual estimates; no font names published.

## Role
You are a senior UI/UX designer and creative front-end developer who rebuilds sites 1:1 — copy, layout, type, motion and interaction — without adding or "improving" anything.

## Goal
Rebuild the Verdant Market Craft homepage (status bar, header, two-wheel project press, 17-project index) exactly as specified. Build only from this specification.

## Rules
1. Copy text verbatim (case, punctuation, numbers).
2. Add nothing: no footer (its content was not recorded), no cookie banner, newsletter, marquee or extra arrows.
3. Keep the interaction model: the wheels turn on scroll, drag and arrow keys — never a click carousel or static list. The theme toggle switches the WHOLE site.
4. Keep the architecture: homepage + /about + /lab (Writing, Studio, Contact follow the same nav). Their contents were not recorded — do not invent them.
5. "UT: 02:42MST" stays in the top status bar.
6. Display titles are heavy/bold — never medium.
7. The blur frame while the centre card changes is transient; the end state is a readable card.
8. Replace project imagery with flat stand-in tiles of the same composition and note it in the report.

---

# Replica Specification

## §1 Identity
- Name: Verdant Market Craft. Tab title: "Verdant Market Craft, home". Logo mark "C".
- Dark theme (default): near-black background, white type, pale grey meta text; black-on-black wireframe wheel.
- Light theme: light grey paper with a fine dot texture, black wireframe grid squares, cream/white project tiles with black type, one mint-green tile with a colour illustration (person in an orange jacket, meditating).
- Type: (1) very large heavy grotesque display for "Selected work" and project titles; (2) small tidy mono uppercase for the status bar; (3) small sans for nav pills and project meta.

## §2 Status bar (top, one row, mono uppercase)
"UT: 02:42MST" / "FPS: 1" (becomes 4 while the wheel turns) / "PRESENCE: ON" / "Booking: Q1 '27". A small toast bottom left reads "Someone joined 76 online".

## §3 Header
Logo "C" + "Verdant Market Craft, home" top left. Nav pills in order: "About", "Lab", "Writing", "Studio", "Contact". Command-menu button "⌘K". Bell button "What's new". Theme toggle "Light" / "Dark". Hovering "About" gives the pill a light grey background; no dropdowns.

## §4 Hero — "two linked wheels" press
- Large title "Selected work".
- A big wireframe grid wheel with project tiles riding on it, linked to a second wheel.
- Centre card: "N°01 / 17" — "Kiln" — "W/KILN 2026" — "View project".
- Helper text: "Drag or scroll to turn, arrow keys browse, the center link opens the project."
- The page does not scroll vertically while the press is active; one half-page scroll moved the centre from "N°01/17 Kiln" to "N°10 / 17 PHB, W/J.BRAMBLE, 2025".

## §5 "Selected work" index (dotted leaders, 17 projects, in order)
1 "Kiln" — "W/KILN" — "2026" · 2 "Harlow AI" — "W/BURLY STUDIO" — "2025" · 3 "Nomi" — "W/MONOLITH" — "2024" · 4 "Vessa" — "W/BONDRA" — "2023" · 5 "Bend" — "W/BURLY STUDIO" — "2025" · 6 "Pursuit" — "W/DEPOT" — "2025" · 7 "Vantix" — "W/SHADOW" — "2024" · 8 "Noir" — "W/PROMPT" — "2024" · 9 "Aria" — "W/CURIO" — "2025" · 10 "Hexa" — "W/HEX" — "2023" · 11 "BLOOM" — "W/PETAL" — "2025" · 12 "Atlas" — "W/ORBIT" — "2024" · 13 "Vibe" — "W/NOISE" — "2023" · 14 "Lume" — "W/GLOW" — "2025" · 15 "Halo" — "W/SAINT" — "2024" · 16 "Echo" — "W/REVERB" — "2023" · 17 "Nora" — "W/ROSE" — "2025"

## §6 Footer
Not recorded — do not add one.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Theme toggle switches entire site dark ↔ light paper | click | verified | not recorded |
| 2 | No preloader; loads straight into the press | load | verified | — |
| 3 | Centre scene slowly zooms/pans while idle | time | verified | not recorded |
| 4 | Wheel cards drift while idle | time | verified | not recorded |
| 5 | HUD ticks (FPS, online count, toast, UT clock) | time | verified | not recorded |
| 6 | Two wheels rotate on scroll (scroll-jacked) | scroll | verified | not recorded |
| 7 | Blur frame with overlapping titles while centre card changes | scroll | verified | transient |
| 8 | Wheel responds to drag and arrow keys | drag / keys | stated on page, not tested | not recorded |
| 9 | "⌘K" menu and "What's new" dialog | click | not observed | not recorded |

## Responsive
Viewport size not recorded; tablet and mobile not verified. Keep the press centred and let the index stack.

## What Does Not Exist
No prices, cart, forms, popups, cookie banner, newsletter, login, video, audio or maps. English only. The gallery capture's portrait and "DO YOU REMEMBER YOUR LAST DREAM?" headline were not visible on the live homepage — do not build them.

## Build
Single self-contained index.html: inline CSS/JS, working dark/light toggle, wheel turning on wheel/drag/arrow keys, dotted index of 17 projects, generic font stacks, prefers-reduced-motion respected. "View project" targets are unverified — use placeholders.

## Verify
Compare side by side section by section; report differences as No. | Page | Section | Source | Replica | Fix | Priority, starting with architecture, typography and interaction model.
