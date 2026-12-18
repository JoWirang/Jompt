# Aperture Journal — Social Content Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful studio sites: clashing type pairs, living headline letters, stacking project cards and endless logo strips.

## Goal
Build a 1:1 replica of Aperture Journal, a fictional content, video and animation studio from Valmarin. One `index.html` with the home view and hash views Over, Werk, Wat We Doen, Contact and FAQ. The page copy is Dutch and stays Dutch, verbatim.

## Rules
- Never translate the copy. Keep "Geen loggggg bureauproces" (the joke spelling) and the cut at "voordat je…".
- Keep "©2026" and "(000) 203 21 18".
- "BRENGT JE MERK" is a heavy condensed grotesque; "IN BEWEGING" is a light high-contrast serif. Their contrast is the point.
- The headline letters may distort on load but must settle into readable text.
- The cookie notice exists on this site; no loader, newsletter or forms.
- Only #f4f4f4 and #101010 are published; the accent is a bright blue described in words (use the named colour `blue`).
- Do not draw photos or videos: use labelled image placeholders. Generic fonts; no external requests.

---

# Replica Specification

## §1 Identity
Aperture Journal — https://aperturejournal.example. SOTD 8 November 2026, 7.24/10. By Daan Verhoef.

## §2 Ticker and header
A thin repeating "HELLO WORLD" ticker. Persistent header: blue script wordmark "Aperture Journal"; white pill nav "OVER / WERK / WAT WE DOEN"; "CONTACT" with a blue dot.

## §3 Hero (pinned)
"Social content, video's & animatie". Two giant lines "BRENGT JE MERK" / "IN BEWEGING". "Ontdek meer ↓" with a hand-drawn blue squiggle, jumping to the intro. A round badge "THIS IS HOW WE SCROLL" rotates slowly bottom-right. The next section slides over the hero.

## §4 Client strip
Blue wordmarks looping left: zen, Stadsarchief Noord, Hartaid, OBIDA, Source, Fontaine, REUZ, Jansma, Hendrik FC (set repeated three times).

## §5 Intro
"Wie wij zijn" / "De creatives van Aperture Journal" / "Geen loggggg bureauproces. Wij zijn een club makers die snel schakelt en meedenkt. Gevat, voordat je…" / "MEER OVER ONS". Two tilted overlapping polaroid placeholders and an "AJ RUN CLUB" sticker.

## §6 Recent Werk
"Niet te missen, wel te delen. Hier een greep uit wat we maken." / "Recent Werk". Cards that stack as you scroll: "P. VAN DER WEL", "OBIDA", "HENDRIK FC" on coloured frames over bright blue. Hover shows a blue pill "BEKIJK CASE" at the cursor. Button "BEKIJK ONS WERK".

## §7 Wat we Doen
"Onze diensten" / "Wat we Doen". Cards with video placeholders labelled "Unable to play media.": "ANIMATIE" — "2D, 3D en motion graphics die blijven hangen"; "VIDEO" — "Jouw verhaal, op beeld"; "SOCIAL" — "Social content die je laat stoppen met scrollen". Then "Ontdek meer".

## §8 Team, closing, footer
"De creatives van Aperture Journal" / "ABCDEF-Team": six portrait placeholders Bas, Joris, Femke, Sem, Noor, Luuk; "Ontdek meer over ons". Closing: "Ook iets in Beweging brengen?" / "Zeg waar je mee zit. Wij maken het zichtbaar." (no button). Footer: NAVIGATIE (Over, Werk, Wat we doen, Contact, FAQ); CONTACT (Kanaalkade 15, 0000 AA Valmarin, hello@aperturejournal.example, (000) 203 21 18); SOCIALS (Instagram, Vimeo, LinkedIn). "©2026 Aperture Journal", "Privacyverklaring", "Algemene voorwaarden", "© Design by Daan".

## §9 Cookie notice and other views
Bottom-right: "Zone 1 | Notitie" with "Accepteer". Werk lists the three project names, Contact shows the footer details, the rest show "[Page content not recorded in observation]".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Headline letters stretch and settle | load | verified |
| 2 | Logo strip, about one logo per 4 s | auto | verified |
| 3 | Rotating badge | auto | verified |
| 4 | Work cards stack | scroll | verified |
| 5 | "BEKIJK CASE" pill | hover | verified |
| 6 | Letter weight follows the mouse | mouse | unverified |
| 7 | Pinned hero, ticker | scroll, auto | unverified (built) |

With `prefers-reduced-motion`: letters, strip, ticker and badge stay still.

## Responsive
Only desktop was observed. Under 760px hide the pill nav behind a wrapped row and stack all grids.

## What Does Not Exist
Forms, newsletter, login, prices, pagination, filters, search, map, language or theme toggle, chat, back-to-top, loader.

## Build
One `index.html`, inline CSS and JS, sticky positioning for hero and card stack, hash views.

## Verify
- Dutch strings are exact; hero ends readable; notice closes on "Accepteer".
- No external requests, no video tags.
