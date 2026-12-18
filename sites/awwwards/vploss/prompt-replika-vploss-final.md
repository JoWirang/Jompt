# Haven Supply 50 — Dark Fashion Designer Brand (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds editorial fashion sites exactly as observed, keeping their dark, cinematic mood without inventing content.

## Goal
Build a 1:1 replica of the Haven Supply 50 homepage, a fictional fashion label and designer portfolio (founder Vico Stahl) whose collections walked at the New York and Paris fashion weeks. Page title "Haven Supply 50". One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`/`<audio>`).

## Rules
- Colours (visual estimates): black `#111111` for hero, footer and campaign cards; grainy off-white `#F2EFE9` for light sections; white `#FFFFFF` text and look cards; strong red `#E83C0A`/`#ED3833` for the Paris imagery and the 404 numerals.
- Type: heavy condensed/wide uppercase sans headings ("NYFW '26", "CAMPAIGNS"); small bracketed nav labels like "[ LOOKS ]", "[SEE ALL]"; plain smaller body sans. Generic font stacks only.
- Replace the hero campaign video with a dark animated CSS panel; replace photos with monochrome gradient panels.
- A cookie banner exists on the source ("Accept All", "Decline All", "More Options"); keep it and let either button dismiss it.
- Copy text verbatim. Do not add prices. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
"Haven Supply 50", havensupply50.example. Wide, full-bleed, grid-based layout with huge uppercase headings. Skull mark logo. Pages: Home, /about, /contact, plus a 404 template ("LOST YOUR WAY?").

## §2 Header
Centre: skull logo with "Haven Supply 50" beneath. Left: "[ LOOKS ]", "[ RENT ]", button "Campaign". Right: "[ ABOUT Haven Supply 50 ]", "[ NEWS ]", "[ SUPPORT ME ]". Nav labels roll character by character on hover (0.6s, 20ms stagger).

## §3 Hero
Full-screen dark campaign film (model in a long black gown). "[PAUSE]" bottom left, "[MUTE]" bottom right, "[VISIT CAMPAIGN]" centred above the skull mark.

## §4 Looks
Huge "NYFW '26", sub-line "LOOKS FROM THE SHOW", link "[SEE ALL]". The heading is clipped by a curved divider where the dark hero meets the light section. Eight black-and-white looks in a grid: "LOOK 1 — The Hourglass", "LOOK 2 — Pinned", "LOOK 3 — Confined", "LOOK 4 — Ideal", "LOOK 5 — The Thread", "LOOK 6 — Armour / Ghost", "LOOK 7 — Enclosure", "LOOK 8 — Remnant".

## §5 Campaigns
Heading "CAMPAIGNS". Two cards: "NYFW — NEW YORK FASHION WEEK 2026" and "World on Fire Fashion Show — PARIS FASHION WEEK 2026" (red imagery). A ticker of look names (20s linear loop). Link "SEE ALL LOOKS".

## §6 About The Designer
Label "ABOUT THE DESIGNER". "Vico Stahl is the founder and designer behind Haven Supply 50. Born in Elmsbach, featured at the Paris & NY Fashion Week. My mission is to deliver fashion experiences that feel like a movie. Whether thats through exceptional design, stunning campaigns or unforgettable shows, I want to share the movie with you. I am 21 years old, my work is a reflection of the way I see life." Link "READ MORE". Photo caption "Vico Stahl at New York Fashion Week".

## §7 Support & Partners
"Support Haven Supply 50", "BECOME A PARTNER". "MY PARTNERS": Signal Mint Digital, Solo Flight Studio, Benny Made This, Fotostudio Wall, fabricworks, Fuchs & Partner, The Hair Atelier, Open Relief Fund.

## §8 Gallery
Four photos in a 40s linear marquee, no captions.

## §9 News
Heading "IN THE NEWS". "Runway Daily Online — 3rd of October — Runway Daily Online reviews Haven Supply 50 at Solo Flight"; "Vico — 1st of October — Haven Supply 50 starts into a new chapter with the new website"; "Vico — 24th of September — The New York '26 looks are now for rent". Link "ALL NEWS".

## §10 Footer
Huge heading "SKULLS AND NEEDLES EVERYWHERE". Links "LOOKS", "CONTACT", "RENT LOOKS", "COOKIE SETTINGS", "BACK TO TOP", "IMPRINT", "PRIVACY POLICY", "COOKIE POLICY", "POWERED BY SIGNAL MINT – DIGITAL". Bottom-right toggle "[ Stop music ]" with a small wave-bar visualiser (0.9s ease-in-out alternate).

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Hero campaign film | load | Looping dark frames (CSS stand-in) | loop | Verified |
| 2 | PAUSE / MUTE | click | Toggle the panel animation and the label | — | Verified (visible) |
| 3 | Music toggle | click | Label swap, wave bars | 0.9s alternate | Verified (visible) |
| 4 | Curved divider clips "NYFW '26" | scroll | Dark hero meets light section | — | Verified |
| 5 | Gallery marquee | auto | Horizontal loop | 40s linear | From CSS |
| 6 | Campaign ticker | auto | Horizontal loop | 20s linear | From CSS |
| 7 | Nav char-roll | hover | Characters roll | 0.6s, 20ms stagger | From CSS |

## Responsive
Only desktop observed. Breakpoints in the source: 991px and 767px; stack grids to two columns, then one.

## What Does Not Exist
No rental prices or price list, no loader, no autoplay carousel, no popups beyond the cookie banner, no sign-in or checkout.

## Build
Single `index.html`: Header → Hero → Looks → Campaigns → About → Partners → Gallery → News → Footer → cookie banner. Links to "#".

## Verify
Compare section by section and list differences as No. | Section | Source | Replica | Fix | Priority.
