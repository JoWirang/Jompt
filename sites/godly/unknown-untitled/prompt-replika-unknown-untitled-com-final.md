# Mateo Cruz Plus — Industrial Design Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds a quiet, image-led design studio site: a giant thin wordmark and a long two-column image grid.

## Goal
Build a 1:1 replica of the fictional studio Mateo Cruz Plus (mateocruzplus.example), founded 2016 in the fictional city of Lutecia. One `index.html` with two views: home and About (`#/about`, title "Mateo Cruz Plus, Mateo Cruz Plus – About"). English copy verbatim.

## Rules
- The studio name is written doubled everywhere: "Mateo Cruz Plus, Mateo Cruz Plus". Keep it.
- Off-white page (#f9f9f9), thin black sans text, grey #a0a0a0 secondary. Generic sans stack, light weight. No fonts named.
- Grid images are replaced by pale grey labelled blocks; tiles carry no captions. Only two tile titles are known: "Veltra, EV Charger" and "Veltra, Wind Turbines" — invent no others.
- No animation was verified. Allowed: opacity/colour transitions of .2s cubic-bezier(.215,.61,.355,1); logo opacity .6s. No keyframes. No cookie banner, no pop-up, no prices.

---

# Replica Specification

## §1 Identity
Mateo Cruz Plus, a design office for industrial design, strategy and creative direction. Language English plus a "中文" header link.

## §2 Header
Left to right: "Mateo Cruz Plus, Mateo Cruz Plus" (home link), "About", "<3", "中文"; right side "Website," and a live viewport readout like "1904×998px" that updates on resize (text, not a link).

## §3 Hero wordmark
Edge-to-edge giant thin black one-line wordmark "Mateo Cruz Plus, Mateo Cruz Plus", cropped by the viewport.

## §4 Project grid
Two-column grid of muted photo/render/sketch tiles running down a very long page (about 14 project links, no visible labels). A large thin black title sits at the top left over the tile in view: "Veltra, EV Charger", changing to "Veltra, Wind Turbines" on hover of another tile (text change only).

## §5 Intro and footer
"Mateo Cruz Plus, Mateo Cruz Plus materializes its creative vision through global design development, strategic consulting, and brand imagery. The design office delivers forward-thinking concepts driven by societal awareness. Its name reflects an approach that transcends individual expression, prioritizing purpose and meticulous execution."
Footer: "hello@mateocruzplus.example" / "14 rue des Tilleuls, F-00000 Lutecia, Gallora" / "Social:" "Social" "," "Boardwell".

## §6 About view
- "Established in 2016 in Lutecia, Mateo Cruz Plus, Mateo Cruz Plus materializes its creative vision through global design development, strategic consulting, and brand imagery. The design office delivers forward-thinking concepts driven by societal awareness. Its name reflects an approach that transcends individual expression, prioritizing purpose and meticulous execution."
- "By partnering with leading technology, luxury, and renewable energy companies, the creative office envisions objects and reimagines scenarios in an era marked by material scarcity and an ever-evolving digital landscape. The research, design, and vision created for our partners allows them to evolve with relevance in these times and beyond."
- "Fueled by a culture of experimentation, Mateo Cruz Plus, Mateo Cruz Plus self-initiates projects alongside its commissioned works, deepening the studio's commitment to a continual search for new material, form, and experiences."
- "Selected Clients": Lumenbook, Veltra, Carvano, Plinth, Orbisa, Keymark.
- "Services": "Industrial Design:" "From ideation to product development, including design language study and engineering support." / "Forward-thinking Strategy:" "Creation and visualization of unprecedented experiences; Future scenarios for objects, infrastructure, system, and space." / "Creative Direction:" "Brand strategy encompassing product and imagery, from portfolio analysis to consumer-facing physical and digital interfaces."
- "Contacts": name, email, address, "Social: Social, Boardwell". Credit: "Website designed by Studio Nomen" / "& coded by Silvan Jorel".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Tile title text change | hover / tile in view | unobserved (text swap only) |
| 2 | Grid images appear progressively | load / scroll | unobserved (loading, opacity .2s) |
| 3 | First load renders blank white | load | unobserved |
| 4 | Scroll fade/slide | scroll | unobserved |

## Responsive
Only desktop 1904×998 observed; collapse grid to one column under 700px.

## What Does Not Exist
H1 tag, keyframes, cookie banner, pop-ups, prices, forms, tile captions.

## Build
One `index.html`, inline CSS and JS, hash route for About, live viewport readout, reduced-motion support.

## Verify
- Doubled name everywhere; only two tile titles; viewport readout updates on resize.
