# VoxelForge Lab — Mobile App Screen: Group Profile (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds single mobile app screens pixel-faithfully as static HTML.

## Goal
Rebuild ONE captured phone screen of the fictional meditation app VoxelForge Lab: the profile page of a teacher/creator ("Group Profile"), with a Follow button, follower count, short bio and a "More with" list of sessions. Only this one screen — no full app, no public homepage.

## Rules
- Copy every visible string verbatim; keep numbers exactly ("9:41", "4821", "20 min", "25 min", "10 min").
- The bio was recorded only as a summary, not verbatim; show it as a summary paragraph.
- Photos (portrait, list thumbnails) are copyrighted: draw them as CSS gradient panels.
- No loader, no cookie banner, no pop-up, no video, no animation on the screen (static capture).
- Colours are visual estimates; fonts are the system sans.

---

# Replica Specification

## §1 Identity
- App: VoxelForge Lab (fictional), phone app, English. Screen: Group Profile. One portrait phone frame (390px wide, rounded) centred on a white page.
- Palette (estimates): screen background warm pale beige #EFE9DC; main text and Follow button near-black #1A1A1A; secondary text grey-green #8A938A; list thumbnails dark #2A2E33.
- Type: one sans family; bold uppercase for name and section heading; regular grey for secondary text.

## §2 Status bar
"9:41" at left; signal, Wi-Fi and battery at right; black Dynamic Island pill centred at the top.

## §3 Header
Back arrow at left, "..." at right. No title.

## §4 Profile block
- Name "RAFE CALDER" (bold, uppercase), handle "@voxelforgelab", location "LA".
- Circular portrait photo at the right (gradient placeholder).
- Black pill button "Follow" with a "+".
- "FOLLOWERS" label with the value "4821".

## §5 Bio (summary)
Introduces Rafe as co-founder of VoxelForge Lab, who uses mindfulness and meditation to help people pause and live a calmer, more meaningful life, and notes a background as an author, ambassador and founder of a meditation studio.

## §6 "More with" section
- Section header "MORE WITH RAFE" with "SEE ALL →" at the right.
- Three rows, each with a dark square thumbnail at left, an outline heart and "..." at right:
  - "Let Go" — "20 min · Rafe C."
  - "Dream Machine" — "25 min · Rafe C."
  - "Snooze" — "10 min · Rafe C."
- No bottom tab bar; the screen ends after "Snooze" with the home indicator bar.

## §8A Motion Table
| # | Element | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Follow button | Tap | Not tested | not recorded | Not verified |
| 2 | SEE ALL, list rows, heart, "..." | Tap | Not tested | not recorded | Not verified |
| 3 | Entrance of profile and list | Load | Static final state, no entrance | none | Absent |
| 4 | Loader, pop-up, modal, video, marquee, carousel | Load | None present | none | Absent |

## Responsive
Single phone frame; below 420px the frame fills the viewport edge to edge without the bezel.

## What Does Not Exist
No tab bar, no prices or money, no video, no loader, no cookie banner, no website header/footer, no gallery chrome inside the build.

## Build
One self-contained `index.html`: inline CSS, no external fonts, images or scripts; system sans stack; images as CSS gradients; `prefers-reduced-motion` respected.

## Verify
Check every string above appears once and in order; "4821" and the three durations match; no tab bar; home indicator present.
