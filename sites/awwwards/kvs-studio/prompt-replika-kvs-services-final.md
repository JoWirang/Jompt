# Margin Journal — Gated Design Studio with Scrambling Type (1:1 Replica Prompt)

## Role
You are a creative front-end developer who builds experimental studio sites: a television-shaped loader, typewriter labels in curly braces that keep scrambling, and a black stage with orange highlights.

## Goal
Rebuild Margin Journal, a fictional design and development studio in the fictional city of Veresk (marginjournal.example), as one `index.html`: TV loader, "CLICK TO ENTER" gate, black home page and a CONTACT overlay.

## Rules
1. Copy text verbatim, including curly braces, "{&WEAVE}our product :)", "{VERESK/} {NORVAL}" vs "{VERESK/ / NORVAL}", and the full-stop vs comma versions of the partner line.
2. Repeat "{QUICK}" and its tool list ten times.
3. No audio; "{SOUND} / ON / OFF" does nothing. No cookie banner or case-study page.
4. Testimonial quotes were not observed; names only. Contact steps stay cut off.
5. The chrome 3D form, the molten ground and the red terrain are labelled placeholders; the character-art shape is built from text.
6. Colours and fonts are described; use a generic monospace and a blackletter-like fallback.

---

# Replica Specification

## §1 Loader and gate
TV shape: black frame, white screen, small black dot top left, scrambling characters centre, "0 %" bottom left rising to "100 %" (original ~52s, checkpoints 3–5%, 47%, 100%; compress to a few seconds). Then a horned character-art shape with a grey blurred shadow, "CLICK TO ENTER" on orange, "{HEADPHONES RECOMMENDED}" bottom left; a red vertical strip "S. / Site of the Day" right and a yellow diagonal badge "LUMA / OF THE DAY" bottom left. A reload goes straight to the gate.

## §2 Hero
Black dotted background. Top left spiky blackletter "Margin Journal". "{PREMIUM DESIGN AND / DEVELOPMENT PARTNER. / DELIVERING EXCELLENCE}", "{VERESK/} {NORVAL}", "{SOUND} / ON / OFF" (ON highlighted), "CONTACT" on orange. Left edge "{Margin Journal}". Bottom left "{EVERY SOLUTION IS CRAFTED WITH PURPOSE, ENSURING EXCEPTIONAL QUALITY AND RESULT}". Bottom right "CLICK TO BREAK" and "44.1200°N, 17.8800°E". Centre: large silver spiky 3D form over a red dotted terrain.
The first entry instead showed "{MAY YOUR PIXELS BE AS SHARP AS OUR DESIGN AND THE JOURNEY AS SMOOTH AS OUR DEVELOPMENT. MAY YOUR PROJECTS BE AS BOLD AS OUR IDEAS AND YOUR VISION AS CLEAR AS OUR CODE.}".

## §3 Tools
"{QUICK}": "{FIGMA}", "{HTML/CSS}", "{FIGJAM}", "{REACT}", "{JAVASCRIPT}", "{TYPESCRIPT}", "{JITTER}" ×10; "TAP TO OPEN", "001".

## §4 Collaboration band
"WHAT IF THIS IS THE SIGN TO COLLABORATE" / "{PREMIUM DESIGN AND / DEVELOPMENT PARTNER, / DELIVERING EXCELLENCE}" / "{VERESK/ / NORVAL}" / "{SOCIALS}", "LKDN", "YT", "IG", "CONTACT".

## §5 Client words, team, services, clients
"{STRAIGHT FROM THE CLIENT}": "{ADRIAN KOSTA}", "{MANAGING DIRECTOR, REPORTIX APPLICATIONS}", "{MARIN DOBREV}", "{RENZO BALDINI}", "{HARI KUMAR SEN}", "{KABIR CHANDRA}".
"AS FOUNDER OF {Margin Journal}, / MARIN LEADS PRODUCT / DESIGN WITH A FOCUS / ON STRUCTURE, CLARITY, / AND PERFORMANCE. / HIS WORK SPANS AI / SOLUTIONS, / SAAS PLATFORMS, / AND SCALABLE DIGITAL / SYSTEMS, DELIVERING / EXPERIENCES THAT ARE AS / STRATEGIC AS THEY ARE / REFINED."
"{THE WORK WE DO}": "{WEB DESIGN}", "{DIGITAL PRODUCT DESIGN}", "{CRO AKA CONVERSION RATE OPTIMISATION}", "{MOTION & INTERACTION DESIGN}", "{FRONTEND DEVELOPMENT}", "{BACKEND DEVELOPMENT}", "{WEB APPS}", "{NATIVE APPS}", "{CHROME EXTENSIONS}", "{AI APPS}", "{AI AGENTS}"; "CREATE WHAT OTHERS WON'T DARE TO".
"{THOSE WHO CHOSE US}": "{KOKORO}", "{VIVARA}", "{REPORTIX APPLICATIONS}", "{ROWAN KAY}", "{EXPERA}", "{GIFTLY}", "{CHAPTERLY}", "{ALLTEAM}", "{SOLO80}", "{GLIDE NORTH}", "{PAIRWISE}", "{DESIGNPACKS}", "{MAISON33Q}", "{OPPORTUNA}", "{HIREJOB}", "{&WEAVE}our product :)".
Footer: "{MARIN VISUAL SOLUTIONS KFT}", "{VERESK, NORVAL}", "{SOCIALS}", "LKDN", "YT", "IG", "LUMA of the Day".

## §6 Contact overlay
Same URL: "01 LET'S PA…", "02 TELL US…", "03 PLEASE S…", "CLOSE".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Loader scramble and count | load | verified (~52s) |
| 2 | Gate shape appears | load end | no motion |
| 3 | Black hero: terrain and form animate in, words scatter into place | click | verified |
| 4 | Labels scramble and resolve repeatedly | time / mouse | verified |
| 5 | Red terrain becomes the chrome form | hover | verified |
| 6 | "CLICK TO BREAK" scrambles | hover | verified |

## Responsive
Not observed; labels reflow into two rows on phones.

## What Does Not Exist
Audio, cookie banner, case-study pages, testimonial quotes.

## Build
One `index.html`, inline CSS/JS. Reduced motion: no loader, no scramble, no scatter.

## Verify
- Entering shows the black hero; the labels scramble and return to readable text.
- Ten "{QUICK}" blocks.
