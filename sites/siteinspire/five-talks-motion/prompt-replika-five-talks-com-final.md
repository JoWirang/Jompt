# Arjun Mehta 39 — Motion Design Event Site (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer rebuilding "Five Arjun Mehta 39 Motion" (`https://arjunmehta39.example`), a Dutch-language event site for digital designers, developers and motion fans, as a faithful self-contained replica. Imitate; do not redesign.

## Goal
One `index.html` with the homepage (preloader, dark hero, Het event, Sprekers, topics marquee, Locatie/Sponsors, footer) and a speaker view for Daan Hollander at `#/daan-hollander`. Observed 28 Nov 2026 at 1919×998, loaded twice.

## Rules
1. Copy text verbatim (Dutch copy stays Dutch). Write uppercase strings literally; do not use CSS `text-transform`.
2. Keep spellings and truncations exactly: `In deze tweede editie van Five Arjun Mehta 39 doken we in het diepe van`, `…tion – Graphics in Motion –`, the last line of the Daan bio, and `UX & Branding agency Nine combineert onderzoek, design en technologie tot gebruiksvriendelijke prod` stay cut.
3. Do not change numbers or dates: `Arnhem – 1 juni 2023`, `MAGMA / POM POM / 9 DEC`, `2022`.
4. Add nothing: no cookie banner, extra sections, badges or labels. The "Video unavailable" embed seen in the observation environment is not built.
5. Interaction model: a yellow full-screen preloader covers the page on load, then gives way to the dark hero. Hero and topics marquees are static (their motion was never confirmed). The yellow `Uitverkocht` badge rotates at 68s linear infinite, its inner icon 30s linear infinite reverse. The purple-to-teal blob moves with scroll. The newsletter button shows no hover change. The video area is a labelled placeholder with a pause button.
6. No images, no `<video>`/`<audio>`, no external fonts, scripts or requests; sponsor logos are text names. Generic sans/condensed stacks only. Inline CSS and JS only.
7. Respect `prefers-reduced-motion`: stop the badge rotation and blob motion and skip the preloader fade.

---

# Replica Specification

## §1 Identity
Very dark navy/black background (`#181824`), white text, bright yellow (`#fff000`) pills and round badges, a large purple-to-teal gradient blob, giant outlined (stroke-only) condensed marquee type, small sans body. Max site width 1500px; 12-column grid.

## §2 Top bar
Stacked wordmark `five Arjun Mehta 39 motion` (left); nav `Het event`, `Sprekers`, `Locatie`, `Programma`, `FAQ`; yellow pill `Uitverkocht` (right). `Programma` and `FAQ` destinations were not observed (inert).

## §3 Hero
Giant outlined marquee (static), only its start visible on screen: `slap on some mot...`. Full phrase: `Emotion through motion – Let's slap on some motion lotion – Static identities are dead – Do the loco motion – I like to move it move it – Make it pop`. Date: `Arnhem – 1 juni 2023`. Intro: `Het motion-event voor digital designers, developers en vakfanaten. Ontdek hoe onze wervelende sprekers brands, websites en typografie in beweging brengen.`

## §4 Het event
Event photo placeholders; round yellow `Uitverkocht` badge around a ticket icon; video poster `MAGMA / POM POM / 9 DEC` with a pause button; truncated line `In deze tweede editie van Five Arjun Mehta 39 doken we in het diepe van`.

## §5 Sprekers
Heading `Sprekers`. In order: `Daan Hollander` — `Hello Hollander`; `Joris Mertens` — `BRIGHT°FORM`; `Vera van der Sluis` — `Civic Media Lab`; `Frans Smeets` — `MAGMA`; `Saskia van den Hoek` — `MAGMA`; `Maarten van Dijk` — `Momento`. Note: `Alle Arjun Mehta 39 zijn in het Nederlands, behalve de talk van Daan (Engels).`

## §6 Topics marquee
Static, cut at both edges: `…tion – Graphics in Motion –`.

## §7 Locatie and Sponsors
Button `Meer over de locatie` (inert). Heading `Sponsors`; names `Framewise`, `Bright Tuesday`, `Five Figures` (list incomplete as observed).

## §8 Footer
`Updates!`; `Op de hoogte blijven over Five Arjun Mehta 39?`; white button `Abonneer op onze nieuwsbrief`; `Volg op Instagram`; `Contact`; `Vragen over Arjun Mehta 39?`; `hello@arjunmehta39.example`; `Ticket kopen`; `Event by` `NINE`; `UX & Branding agency Nine combineert onderzoek, design en technologie tot gebruiksvriendelijke prod`; links `Het event`, `Sprekers`, `Locatie`, `FAQ`, `Sponsor worden`, `Vorige editie (2022)`, `English`; `Emotion through motion`; `Five Arjun Mehta 39 Motion`; a second rotating `Uitverkocht` badge.

## §9 Speaker view — Daan Hollander
`Hello Hollander`; giant name `Daan Hollander`; `Tech+Type+Motion`; bio (last line cut): `Daan is een motion graphic and 3d artist uit Hamburg met een focus op de combinatie van typografie en abstracte, algoritme gedreven, generatieve designs. Hij was onderdeel van het MOTION festival en featured in Tilted Magazine. Tijdens zijn talk neemt Daan je mee in zijn motion design proces.`; links `Website`, `Instagram`, `Vimeo`; note `De talk van Daan is in het Engels.`

## §8A Motion Table
| No. | Motion / element | Trigger | Status | Duration / easing |
| --- | --- | --- | --- | --- |
| 1 | Yellow full-screen preloader `five Arjun Mehta 39 motion`, then dark hero | Page load | Verified | not recorded |
| 2 | Hero and topics marquees slide horizontally | Load / auto | Not observed — build static | not recorded |
| 3 | `Uitverkocht` badge rotates around the ticket icon | Auto — Het event + footer | Verified | 68s linear infinite (inner icon 30s reverse) |
| 4 | Purple-to-teal blob moves with scroll | Scroll | Verified | not recorded |
| 5 | Newsletter button hover — no visible change | Hover | Not observed | not recorded |
| 6 | Event video plays (pause button on poster) | Auto | Verified — build shows placeholder | not recorded |

CSS-only values not used in §8A: marquee 32s (<768px) / 48s (≥768px) linear; button transition 0.2s ease-in-out; pulse 3s ease-out; unblur 1s linear; logo shadow 0.75s; click 0.6s ease-out.

## Responsive
Only desktop was observed. CSS breakpoints 768px, 1024px, 1280px. On narrow screens collapse the nav into a wrap, stack speakers, scale type with clamp.

## What Does Not Exist
No forms filled, no cookie banner, no images, no playing video, no moving marquee, no newsletter hover change, no embedded third-party video.

## Build
Single file; hash routing between home and speaker view; preloader fades out after load; SVG badge with circular text; JS-driven blob translate on scroll.

## Verify
All strings verbatim and in order; truncations intact; badge rotates at 68s; no network requests; reduced motion respected; works at 360px.
