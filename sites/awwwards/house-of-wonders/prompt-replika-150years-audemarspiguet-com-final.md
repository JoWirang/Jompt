# Alder Systems One — 150-Year Watchmaking Experience (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who builds quiet, museum-like brand anniversary experiences: serif capitals, warm interiors drawn in layers, and a few precise controls.

## Goal
Rebuild the Alder Systems One "150 Years" microsite (a fictional watchmaker from the fictional village of Val Orne, aldersystemsone.example) as one `index.html`: entry screen, welcome modal, the "Mechanical Secrets" room, the Experiences menu overlay and the "Beating Heart" page.

## Rules
- Copy text verbatim; capitals stay capitals. Keep the truncated labels "INTRICATE COM..." and "SHAPING MATE..." truncated.
- No animation was verified: view changes are instant. Do not invent durations.
- Do not build the cookie strip, a footer, audio, or the contents of "LIBRARY".
- The gold spiral mechanism, hanging watch parts and white rabbit are drawn placeholders.
- Colours and fonts are described in words only; use a generic elegant serif and spaced small capitals.

---

# Replica Specification

## §1 Identity
Interactive anniversary microsite, single-page app. Observed on desktop only.

## §2 Flow
1. Blank pale cream screen with small pale gold serif "WELCOME TO Alder Systems One" near the bottom.
2. Welcome modal (cream white, dark text, dark button).
3. "TIME TO EXPLORE!" enters as a guest to the room. A reload returns straight to the room (guest remembered).
4. Menu button opens the Experiences overlay; "BEATING HEART" opens that page.

## §3 Welcome modal
"WELCOME TO THE / HOUSE OF Alder Systems One"
"Watchmaking is a passion that grows with time. Explore 150 years of horological mastery, bold design, passion and free-spirit... and the beat goes on. Want to get started and save your journey?"
Buttons: "LOG IN TO SAVE YOUR JOURNEY" (inactive) and "TIME TO EXPLORE!".

## §4 Room header
Left "150 YEARS"; centre "Alder Systems One" over "Val Orne"; right "SURPRISE ME" with a badge "0" and the menu button.

## §5 Mechanical Secrets room
Full screen: warm cream wall and a midnight blue forest; a large rose-gold and copper spiral watch mechanism in the centre with round white "+" markers; hanging watch parts; a small white rabbit on a pedestal bottom right; label "MECHANICAL SECRETS" on the left side.

## §6 Experiences overlay (dark navy, gold-edged cards with pale images, scrolls)
Navigation: "EXPERIENCES", "Alder Systems One", "150 YEARS OF AS", "YOUR AS LOCKER 0", "VISIT US", "LANGUAGE".
- "ASTRONOMY": "NEW" "ORIGINS OF TIME" "From First Measures to Modern Mastery"; "NEW" "THE 150 HERITAGE" "An Ultra-Complication Perpetuating 'Métiers d'Art'".
- "MECHANICAL": "OPENWORKED PERPETUAL CALENDAR", "THE RESTORATION WORKSHOP", "BEATING HEART", "RABBIT RACER", "INTRICATE COM..."
- "DESIGN": "THE ÉTABLISSEURS", "THE FRAME JUMPING HOUR", "AS#5", "MIX & MATCH", "SHAPING MATE..."
- "LIBRARY": heading only.

## §7 Beating Heart (warm brown leather, faint watch parts, white serif)
"BEATING HEART"
"It takes time and precision to craft remarkable mechanical timepieces. Are you up for the challenge? Assemble the key parts of our latest flying tourbillon, AS#3, Calibre 4108, and witness its beating heart."
Button "ASSEMBLE THE TOURBILLON" (no further screen).

## §8A Motion Table
| # | Element | Trigger | Status |
|---|---|---|---|
| 1 | Cream screen then room | load | not observed (instant) |
| 2 | Spiral mechanism and hotspots | time | not observed |
| 3 | "SURPRISE ME" and menu button | hover | no visible change |
| 4 | Beating Heart background | time | not observed |
| 5 | Menu content | scroll | ordinary scrolling |

## Responsive
Only desktop was observed. On phones the header keeps its three groups in two rows and menu cards stack in one column.

## What Does Not Exist
Footer, cookie strip, audio, login flow, animated transitions, other experience pages.

## Build
One `index.html`, inline CSS/JS/SVG, views switched by hash, guest state in sessionStorage.

## Verify
- Entry shows the cream screen, then the modal; after "TIME TO EXPLORE!" a reload skips the modal.
- The menu lists all four groups with the two truncated labels intact.
