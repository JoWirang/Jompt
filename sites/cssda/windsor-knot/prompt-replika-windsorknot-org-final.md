# Civic Press Collective — Short Film Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds period-styled film promotion sites: burl-wood backgrounds, gold serif type, typewriter headlines and aged-paper panels.

## Goal
Build a 1:1 replica of the Civic Press Collective site, a fictional award-winning short film about a royal abdication scandal in the fictional kingdom of Rendmark. One `index.html` with two views: the home page and "The Story" (hash route `#/story`). English copy verbatim.

## Rules
- Copy text verbatim, including the original slips: "that abdication", "is still married her second husband", "Aldwins has proposed", "His first act was as King was". Do not fix them.
- Truncated texts keep their ellipsis: "King Aldwin VIII abdica…", "I, Aldwin the Eighth...". Do not complete them.
- No hero H1 tag was found; the headline "Secret Letters... / A Royal / Scandal" is the visual title.
- Photos (oval portrait, newspaper, statue trophy, film stills) are drawn as labelled CSS/SVG placeholders.
- No loader, no cookie banner, no scroll animation. Only hover states (instant, no measured duration).
- No hex values were observed in the browser; terminal inspection gave accent gold #FFDF00, white #FFFFFF, black #000000, grey #54595F. Fonts: generic serif / typewriter-style monospace stacks only.
- Desktop only was observed; stack to one column under 768px.

---

# Replica Specification

## §1 Identity
Civic Press Collective — "A Civic Press Collective Film". Full-page brown burl-wood texture background (CSS gradients). Gold/yellow serif for logo, headings and links; white typewriter-style serif for headline and story text.

## §2 Header
Left: royal crest emblem + "Civic Press Collective" (gold serif) with "A Civic Press Collective Film" (white) beneath. Right nav, white serif: "The Story", "The Facts", "The Movie ⌄", "Background ⌄".
- Hover: text turns gold with a gold underline.
- "The Movie ⌄" hover opens a grey dropdown (white serif items, thin white dividers): "Cast & Crew", "Technical", "Awards", "Movie Trailer", "Watch Movie".
- "Background ⌄" dropdown contents were not observed — build the trigger only.

## §3 Hero
"An Award-Winning Short Film" (gold serif). Left: gold-framed oval portrait of two men in suits, one holding a paper, overlay "Civic Press Collective / A Civic Press Collective Film". Right: large white typewriter headline "Secret Letters..." / "A Royal" / "Scandal". Below: gold underlined links "»The Story", "»The Facts", "»The Movie", "»Background".

## §4 Divider + emblems
White horizontal bar with a pointed notch in the centre; below it a rounded dark panel holding two round gold emblems at its lower edge.

## §5 Awards panel
Rounded panel with gold border and two round gold badges:
- "WEB DESIGN AWARDS / SITE OF THE DAY / 2026" — beside it "Awarded by Web Design Awards / Site of the Day / webdesignawards.example".
- "WEB DESIGN AWARDS / NOMINEE / 2026" — beside it "Featured on Web Design Awards / webdesignawards.example".

## §6 Story panel
Dark translucent panel, centred white serif:
"An intriguing short film by award-winning filmmaker Civic Press Collective. Civic Press Collective speculates on the secret conversations in the days leading up to that abdication of King Aldwin VIII of Rendmark. The romantic story of the King who abdicated for love has become tarnished by the release of secret papers that reveal the obsessive and tawdry side of their relationship -- and of the lovers' disturbing sympathies for the dictator Adolph Krenn."
Gold button "The Story >>" (black serif on gold, underlined) — opens The Story view.

## §7 Memorabilia
Gold statue trophy; newspaper photo with "World" / "Capital City" / "King Aldwin VIII abdica…" / "December 11, 1936" / "INSTRUMENT OF ABDICATION" / "I, Aldwin the Eighth..."; gold laurel with "THE INDIE SCREEN FEST / AWARD WINNER / 2012" (white serif).

## §8 Footer
Wood-grain ribbon with diamond-pattern borders top and bottom, gold serif: "Larkspur Films" / "PO Box 1042 - Fernhollow, EX 00000" / "(555) 010-4422" (left/centre) and "Copyright © 2026 Larkspur Films| Powered by Civic Press Collective" (right).

## §9 The Story view
H1 "The Story" (large gold serif, centred); nav item "The Story" active (gold, underlined).
- Left aged-paper panel, black typewriter serif:
  "The year is 1936, and Rendmark is in turmoil. The Prince of Rendmark, long known for his love for gambling and his many mistresses, has ascended the throne as King Aldwin VIII. His first act was as King was to appear with a married woman, Odessa Marlowe. Mrs. Marlowe, an American divorcee from Port Avalis, is still married her second husband, businessman Ernest Aldrich Marlowe."
  "The royal scandal escalated to a crisis when the new King announced his intent to marry Mrs. Marlowe — before she had even filed for divorce from her husband. The members of Parliament, outraged by such an unsuitable choice for a royal consort, have informed Aldwin that if he attempts to marry Odessa and name her queen, the entire government will resign en masse. Aldwins has proposed a compromise: a "morganatic" marriage in which Odessa will not be Queen. The option has been rejected by Parliament."
- Right: film still of a man in a suit with a red-blue striped tie; caption "H. Alder Coyle as King Aldwin VIII".
- Black ornamental flourish; gold art-deco divider; film still captioned "Civic Press Collective as Prime Minister Harlan Voss".
- Second paper panel: "Prime Minister HARLAN VOSS and Home Secretary SIR Civic Press Collective MARLOWE arrive unannounced at the King's country estate, Fort Belcrest, to discuss the situation. Aldwin is dismissive; his compromise has been rejected, he will move ahead with the marriage — even if it provokes a constitutional crisis."
- Another gold divider; same footer.

## §8A Motion Table
| # | Trigger | Element | Effect | Status | Duration |
|---|---|---|---|---|---|
| 1 | hover | nav "The Story" | gold colour + gold underline | not verified | not recorded (instant) |
| 2 | hover | nav "The Movie ⌄" | gold + underline, grey dropdown appears | not verified | not recorded (no slide/fade) |
Terminal-only candidates (not observed): page-builder entrances slideInLeft, fadeInDown (800ms delay), zoomIn (1600ms delay), 1.25s; push hover .3s linear. Do not build them.

## Responsive
Only desktop observed. Below 768px: header wraps, hero and story view stack to one column, badges stack.

## What Does Not Exist
"Background ⌄" dropdown contents; The Facts page; the pages behind the Movie dropdown items; the panel after the second divider on The Story; cookie banner; loader; real photos.

## Build
Single self-contained `index.html`, inline CSS and JS only, no external resources, hash router for `#/story`, generic font stacks, `prefers-reduced-motion` respected.

## Verify
Both views render; nav hover and dropdown work; all copy above present verbatim; no external URLs.
