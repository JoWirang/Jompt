# Framehouse Digital — Immersive Program Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer specialised in immersive, storytelling web experiences. You rebuild the Framehouse Digital landing page (framehousedigital.example) 1:1 from the specification below — copy, darkness, typography, gate and section transitions — without inventing content.

## Goal
One self-contained page for a year-long co-creation program ("A Shared Year of Co-Creation & Presence"): a black intro gate with a filmstrip of five stills and an "Enter" pill, followed by five "rooms" (#room1–#room5) navigated by scroll or a bottom dot nav, and a small footer. All hex values are visual estimates.

## Rules
- Copy all text verbatim, including the German line "Die Welt braucht deine einzigartige Gabe." (it is site copy, keep it).
- Room content beyond the titles was never recorded: show titles only, do not invent body copy.
- Video panels did not play live ("Unable to play media."): build them as still gradient stand-ins — two verified looks plus three black/pending panels.
- No cookie banner, no forms, no audio controls, no language switcher, no extra CTAs.
- Serif headings are large and light; labels are tiny, wide-tracked uppercase sans. Do not make them heavy.
- Do not "improve" the design; when unsure, stay minimal and dark.

---

# Replica Specification

## §1 Identity
Framehouse Digital — framehousedigital.example — company profile / landing page for a one-year co-creation program. Gallery award: Website of the Day, 9 Nov 2026; final score 8.25 (UI 8.41, UX 8.10, innovation 8.24, 16 votes). Category: Immersive. Tags: Animated, Immersive, Storytelling. Gallery "About": "Framehouse Digital is an immersive experience featuring 3D animations, designed & developed in-house using [truncated]". English content, single page.

## §2 Palette and Type
- Background near-black ~#000000–#0A0A0A; primary text white ~#FFFFFF; supporting grey ~#8A8A8A.
- Still 1: moss-green field ~#5A6B3F–#7A8B4F with a small glowing pale-green centre ~#C8E6A0.
- Still 2: concentric beige/black spiral ~#C8B89A / ~#111111 with a pink centre ~#E8A0B0.
- Intended mood (gallery capture only): living moss wall with translucent glowing flower shapes.
- Labels: tiny light uppercase sans, wide tracking. Headings: large light elegant serif. Supporting lines: small grey sans. No font names published.

## §3 Header and Gate
- Header: "Framehouse Digital" left; small menu control right.
- Gate fades in over several seconds: label "A SHARED YEAR OF CO-CREATION & PRESENCE", filmstrip of five stills, a thin wavy white line with dots travelling across, heading "Step into the field", sub "Move forward. Discover what unfolds.", pill "Enter" bottom centre, prompt "SCROLL".
- Intro copy in order: "THE FUTURE IS HUMAN." / "The world needs your unique gift." / "Die Welt braucht deine einzigartige Gabe." / "A place to meet the next level of yourself." / "Click to explore" / "Step into the field" / "Move forward. Discover what unfolds." / "The future is human."

## §4 After Enter (pilot observation)
The filmstrip fades out; section one fades in with "THE FUTURE IS HUMAN." top centre, scattered tag pills on black ("Program", "Change", "SPÜRSINN", "Beginning"), and a bottom nav "FUTURE • • • • • HUMAN" + "Click to explore". Hovering a pill fills its dot white and brightens its text from grey to white (no scale).

## §5 Rooms
Titles only: #room1 "The Future Is Human", #room2 "The Multidimensional Human", #room3 "The Collective Field", #room4 "The Path & The Sanctuary", #room5 "The Circle & The Encounter". Transition: old heading blurs/fades to black, new heading fades in sharp (~6 s observed; use a shorter, calm fade). Active dot lights up; dot hover shows a tooltip with the room name (e.g. "Multidimensionality").

## §6 Footer
"Imprint", "Privacy Policy", "Begin a conversation" (contact). Legal pages are not built.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Gate fade-in | load | Faint logotype first, then gate elements fade in | Verified |
| 2 | Wavy line dots | continuous | Dots travel along a thin wavy line (subtle) | Partly observed |
| 3 | Enter transition | click | Filmstrip fades out, room one fades in | Verified (pilot) |
| 4 | Room transition | scroll / dot click | Blur-out, sharp fade-in, active dot lit, tooltip on hover | Verified (pilot) |
| 5 | Pill hover | hover | Dot fills white, text brightens | Verified |
| 6 | Video / 3D field, pill drift | — | Never rendered live — do not animate | Unobserved |

## Responsive
Viewport not recorded. Keep content centred; on small screens the filmstrip becomes a horizontal scroll strip and headings scale with clamp().

## What Does Not Exist
No forms, popup, cookie banner, prices, cart, login, audio controls, maps, feeds, language switcher, dark/light toggle, pagination or back-to-top. No inner pages, no 3D, no room body copy.

## Build
Single `index.html`, inline CSS/JS, generic serif/sans stacks, CSS-gradient stills (no `<video>`), `prefers-reduced-motion` removes fades and the travelling dots.

## Verify
Strings present: "Framehouse Digital", "THE FUTURE IS HUMAN.", "The world needs your unique gift.", "Die Welt braucht deine einzigartige Gabe.", "A place to meet the next level of yourself.", "Click to explore", "Step into the field", "Move forward. Discover what unfolds.", "The future is human.", "Enter", "SCROLL", all five room titles; no external requests.
