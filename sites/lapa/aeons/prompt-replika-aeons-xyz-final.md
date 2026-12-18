# Bramble Labs 771 — Onchain Digital Artifact Collection (1:1 Replica Prompt)

## Role
You are a senior creative front-end developer who rebuilds dark, technical NFT/onchain sites exactly: black page, condensed display caps, typewriter body caps, dotted grid lines, live counters and a particle orb.

## Goal
Build a 1:1 replica of the Bramble Labs 771 homepage (fictional, https://bramblelabs771.example), a collection of celestial, ephemeral onchain artifacts. One `index.html`. "VIEW COLLECTION" leads to an external marketplace, which is not built.

## Rules
- Copy text verbatim, all caps as listed.
- Keep the lifespan contradiction: the Lifecycle section and the Collide section show different numbers for stages 4–6. Do not reconcile them.
- Keep "© 2049" as written.
- Colours and fonts are described in words: black background, white and pale-grey text, thin dotted grid lines; condensed display caps for the big word, small typewriter-style monospace caps for body and nav. Generic font stacks only.
- No cookie banner, no modal, no video, no fade/slide reveals.
- Stage images are labelled placeholder blocks. The orb is a canvas particle cloud plus a glowing sphere. No external resources.

---

# Replica Specification

## §1 Identity
Bramble Labs 771 — onchain digital artifact collection. English, dark only. Observed on desktop, 29 Nov 2026.

## §2 Layout
Sticky top nav of seven cells separated by thin dotted lines; full-screen hero; sticky stats bar at the bottom for the whole page; sections in order: Lifecycle → Collide → Immortalize → Dynamic fee → Journey → Footer.

## §3 Top nav (sticky)
"COLLIDE", "IMMORTALIZE", "SIMULATE", "Bramble Labs 771", "OBSERVE", "COLLECT ↗", "CONNECT". Hover: cell background turns dark grey, text brightens (instant).

## §4 Hero
Orb: pale white glowing sphere wrapped in a slowly swirling cloud of purple, blue, cyan and magenta particles; around 150 faint white background particles drift slowly. Big word "Bramble Labs 771". Intro: "Bramble Labs 771 ARE A COLLECTION OF CELESTIAL, EPHEMERAL ARTIFACTS THAT EMBODY THE FRAGILITY OF LIFE AND THE INEVITABILITY OF DEATH." Button "VIEW COLLECTION".

## §5 Stats bar (sticky bottom)
"SINGULARITY" "01Y:02M:24D:14H AGO" · "NEXT EPOCH" "10H:50M:01S" (counts down every second) · "MINTED" "16,584" · "ALIVE" "1,716" · "BURNED" "14,868" · "IMMORTAL" "1,714".

## §6 Lifecycle
"EVERY RELIC HAS A FINITE AMOUNT OF LIFE, BEING PERMANENTLY DESTROYED WHEN REACHING THE END OF ITS LIFECYCLE, UNLESS COLLIDED WITH OTHER TOKENS TO MERGE & INCREASE LIFESPANS."
Six stages, each with an image placeholder: "STAGE 1: NEBULA" "LIFESPAN: 4D"; "STAGE 2: PLASMA" "LIFESPAN: 16D"; "STAGE 3: GAMMA" "LIFESPAN: 64D"; "STAGE 4: SOLSTICE" "LIFESPAN: 256D"; "STAGE 5: NEUTRA" "LIFESPAN: 1,024D"; "STAGE 6: ZENITH" "LIFESPAN: 2,048D".

## §7 Collide
"BY COLLIDING TOGETHER, Bramble Labs 771 CAN MERGE TO EXTEND LIFESPANS & UPGRADE THEIR VISUAL METADATA THROUGH SIX STAGES OF LIFE." Figures: "STAGE 4" "400D LIFESPAN"; "STAGE 5" "1800D LIFESPAN"; "STAGE 6" "2200D LIFESPAN".

## §8 Immortalize
"AT ANY POINT IN ITS LIFECYCLE, A RELIC CAN BE IMMORTALIZED, FREEZING ITS METADATA IN SPACE & TIME INDEFINITELY." Comparison: "STAGE: 4" "LIFESPAN: 256D" "STATE: MUTABLE" versus "STAGE: 4" "LIFESPAN: ∞" "STATE: IMMORTAL".

## §9 Dynamic fee
"IMMORTALIZING A RELIC REQUIRES A DYNAMIC FEE - SCALING ITS ABILITY TO IMMORTALIZE WITH ITS STAGE & LIFESPAN." / "THE HIGHER THE LIFESPAN & QUANTITY OF IMMORTAL Bramble Labs 771 THAT ALREADY EXIST, THE MORE IT WILL COST TO IMMORTALIZE." / "IMMORTALIZATION FEE = BASE FEE [0.001E] X STAGE MULTIPLIER X SCARCITY MULTIPLIER".

## §10 Journey
"THE JOURNEY IS SIMPLE: COLLIDE, UPGRADE, SURVIVE, IMMORTALIZE, AND REFLECT ON THE DANCE BETWEEN IMPERMANENCE & ETERNITY, ONCHAIN."

## §11 Footer
Nav repeated (seven cells) and "© 2049".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load / idle | Hero orb particles | Continuous slow swirl; positions differ in every frame | Verified | continuous |
| 2 | Load / idle | "NEXT EPOCH" | Counts down every second | Verified | 1 s tick |
| 3 | Hover | Nav cell | Background dark grey, text brightens, instant | Not verified | instant |
| 4 | Hover | "VIEW COLLECTION" | Not tested | Not verified | — |
| 5 | Scroll | Sections | Appear with no visible fade or slide | Not verified | — |
| 6 | Scroll | Top nav and stats bar | Stay fixed | Not verified | — |

## Responsive
Desktop only observed. Under 800px the nav scrolls sideways and the stats bar wraps to two rows (assumption).

## What Does Not Exist
Cookie banner, modal, video, internal marketplace page, forms, search, language switcher, light mode.

## Build
One `index.html`, inline CSS/JS. Canvas particle orb with `requestAnimationFrame`; countdown in JS. `prefers-reduced-motion` freezes the particles (draw one frame) but keeps the countdown.

## Verify
- Both sets of lifespan numbers are present and different.
- Countdown ticks every second; orb keeps moving.
- Nav and stats bar stay fixed; "© 2049" present; no external requests.
