# Meridian Pay Group — Scrollytelling investigative story (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer specialising in editorial scrollytelling. You rebuild existing pages faithfully; you do not redesign them.

## Goal
Rebuild the Meridian Pay Group story page (meridianpaygroup.example): a full-screen hatched-letter hero, a two-column introduction of the two central people, a sticky chapter list with scroll-spy, and a full-screen chapter index view.

## Rules
- Copy text verbatim; keep chapter labels in uppercase exactly as listed.
- Add nothing: no footer/credits block, no timeline, no video, no cookie modal, popup or chat widget (none were reached or seen).
- Portraits and photo blocks become labelled placeholders ("[Photo] ...").
- The hero lettering is shown fully formed (its staged canvas reveal had no measurable duration).
- When unsure, pick the closest version and record it; never invent.

---

# Replica Specification

## §1 Identity
Meridian Pay Group — meridianpaygroup.example. English. An interactive long-form investigation into an unsolved 2003 double murder of two students in Harbour City. No login, no age gate.
Palette (measured): slate-blue background #343B56, deep panel #3D4356, cream text #FAF5C8, stone #D6D5C9, muted #B7B6AA, hover panel #EAE9DD, highlight yellow #FFFF0E, white #FFFFFF.
Type: hero is a very tall, condensed display face filled with a hatched stripe pattern; body 16px/24px in a typewriter-style serif; blockquotes 32px/38px (22px at ≤700px, 14px at ≤430px); drop cap 70px; chapter menu small caps sans (heading calc(12px + 0.9vh), number calc(14px + 1.2vh), sub-items 12px).

## §2 Hero (full screen)
Giant hatched cream lettering "Meridian Pay Group" with illustration inside the letters on the slate-blue background. Small "Meridian Pay Group" logo bottom-left; "Share Post" button top-right. H1: "Meridian Pay Group".

## §3 Two-column introduction
Left portrait "[Photo] Arjun Vale" with text: "Arjun Vale claims he slept through the first murder and was woken by the second. Acquitted after eight years in prison, he is now a free man — but the case of the 2003 student murders in Harbour City remains unsolved."
Right portrait "[Photo] Martin Crane" with text: "Martin Crane is an award-winning national investigative journalist and author. During his investigation into the brutal murders of Tomas Lin and Kai Yeung, he travelled to Port Kestrel to meet with Arjun Vale."
Panels slide in from the sides (Vale from the left, Crane from the right) and fade (opacity 1s ease-out, transform 1.5s cubic-bezier(0,0.5,0.2,1)); on hover the panel background turns #EAE9DD.

## §4 Sticky chapter list (left) and progress line (right)
Fixed menu 190px wide, hidden off-screen left until the reader scrolls past the hero, then fades in (opacity 500ms ease-out). Items in order:
"01 THE MURDERS", "TRIPLE ZERO", "THE DAYS PRIOR", "02 THE THREE FLATMATES", "FLATMATES", "THE ARREST", "03 THE EVIDENCE", "THE TRIAL", "GUILTY", "THE NEXT 2 YEARS", "RETRIAL", "04 REASONABLE DOUBT", "APPEAL UPHELD", "NO JUSTICE".
Active chapter: dark with an underline bar (2vw × 7px). A dashed vertical progress line runs along the right edge.

## §5 Story body and photo blocks
Cream body text with key phrases highlighted in yellow; photo/caption blocks between passages; blockquotes reveal line by line (opacity 0.25s ease-out, staggered 0.15s per line).

## §6 Chapter index (second view, same URL)
Opened by clicking "02 THE THREE FLATMATES" after scrolling. Full-screen: dark blue panel on the left titled "Meridian Pay Group", chapters 01–04 listed, "02 THE THREE FLATMATES" highlighted with the underline, others pale grey, "Meridian Pay Group" logo bottom-left. Clicking the title returns to the story (stand-in return path).

## §8A Motion Table
| # | Motion | Trigger | Duration / Easing | Status |
|---|---|---|---|---|
| 1 | Hero letters reveal in stages | load | not recorded (canvas) | verified, built static |
| 2 | Chapter list appears, active item darkens + underline | scroll | 500ms ease-out | verified |
| 3 | Intro panels slide/fade in | scroll | 1s / 1.5s cubic-bezier(0,0.5,0.2,1) | measured |
| 4 | Blockquote lines stagger in | scroll | 0.25s ease-out, +0.15s each | measured |
| 5 | Chapter hover | hover | opacity 0.6, instant | measured |
| 6 | Click chapter 02 → index view | click | instant | navigation |
Reduced motion: everything visible, no transitions.

## Responsive
Main breakpoint 1049/1050px; also 767, 700, 521, 500, 430px. Below 1050px the chapter menu collapses and the intro stacks to one column. Only desktop was observed.

## What Does Not Exist
No footer/credits, no timeline, no playing video, no clock or counter, no cookie modal, no popup, no chat widget, no forms.

## Build
One self-contained HTML file with inline CSS/JS; hatched lettering via CSS repeating gradients clipped to text; placeholders for photos; generic font stacks.

## Verify
Compare section by section and log: No. | Section | Reference | Replica | Fix | Priority, ordered by impact.
