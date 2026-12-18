# SynthDrive Systems — Waitlist landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (visual hierarchy, interaction design, responsive layout, accessibility). You rebuild existing pages faithfully; you do not redesign them.

## Goal
Rebuild the SynthDrive Systems page (https://synthdrivesystems.example) so it matches the observed source 1:1: copy, numbers, colours, layout, components, motion and behaviour. SynthDrive Systems is a waitlist landing page for a voice-based "fitness tracker for your mind" app for Mac and iPhone. All hex values below are visual estimates; none were read from a stylesheet.

## Rules
- Copy text verbatim. Do not paraphrase, shorten, re-case or re-punctuate. Keep "Join 24,000+ people" exactly.
- Do not fix typos, numbers or dates.
- Add nothing: no extra sections, buttons, forms, popups, cookie banner, newsletter, badges, eyebrow labels, marquee or decorative arrows.
- Keep the interaction models: FAQ is an accordion; Features is a horizontally scrolling carousel (no arrows/dots); the email capture pill floats while scrolling.
- Keep the architecture: Home + About + Science are three pages.
- The hero blur-to-sharp reveal must end in sharp, readable text.
- Copyrighted video is replaced by a device mockup with a play button (motion stand-in), never real footage.
- Where copy was not captured, show a bracketed placeholder such as "[Section body not captured verbatim]". Never invent copy.

---

# Replica Specification

## §1 Identity
SynthDrive Systems — https://synthdrivesystems.example — company profile / waitlist landing page for a voice-based mind tracker (Mac + iPhone). Gallery listing: published 21 Nov 2026 by Quaev Studio; React stack; display typeface "Display Serif A" (an elegant serif); style Illustrative, Minimal. Light background.

## §2 Site map
Homepage + About (/about) + Science (/science). No login or paywall. In-page links: "More on our science", "A mirror for your mind". Footer: Privacy Policy (URL not captured). Hero video "SynthDrive Systems, in use" with Sound and Pause controls. English only, no theme toggle.

## §3 Palette (visual estimates)
Ivory background #f7f4ec; near-black ink #1c1c1a; sage section #a8b8a0; soft sage #c3cfba; pale purple card #e3dcf2; pale green card #dfe8d8; soft grey panels #eceae4; tiny red logo #c0392b.

## §4 Typography
Display: elegant serif for "Know your mind." and section titles; one small italic serif word in the hero (exact word not captured). Body font and weights not captured — use a neutral sans, do not guess. Pill buttons/inputs, softly rounded cards, thin botanical line art.

## §5 Header
Left: "SynthDrive Systems" wordmark with a small green leaf/dot. Right: "The Science", "Features", "FAQ", "Join waitlist" (pill). Sticky. A sticky waitlist pill shows a tiny red SynthDrive Systems logo with a soundwave.

## §6 Hero
Pill: "Coming soon to iPhone". Giant serif headline: "Know your mind." Subhead: "Make your best days your everyday with the world's first non-wearable fitness tracker" (rest truncated in the notes — do not complete it). Floating email capture pill: email field + "Join waitlist"; line "Join 24,000+ people".

## §7 Video section (sage green)
Title: "An audio diary that helps you understand yourself". Small serif leaf label "SynthDrive Systems". Large mockup "SynthDrive Systems, in use" with play button, Sound and Pause controls (stand-in only).

## §8 Content sections
- "Hear your mind" — monochrome phone/device mockups; body not captured.
- Science (grey-green): "Your voice tells the story of your mind" with black-and-white botanical illustrations; body not captured.
- Features carousel (9 cards, horizontal scroll): "Daily voice check-ins", "Smart voice diary", "Personalized insights"; six other titles not captured.
- "Voice prints" (pale purple and green cards): "What is my voice print?", "How it changes over time", "What it looks like in SynthDrive Systems".
- Section lines observed live: "Some days you feel off but don't know why", "Your voice carries the answer", "SynthDrive Systems helps you see and strengthen your mind", "Insights are calibrated to you", "Not another wearable", "Your voice is yours. You control what SynthDrive Systems listens to and decide what it keeps."
- FAQ accordion. Captured: "What is SynthDrive Systems?" → "SynthDrive Systems is a fitness tracker for your mind. It lives on your Mac or iPhone and uses your voice as a signal…" + "SynthDrive Systems is not a medical device. It does not diagnose, treat, or screen for any condition, and it isn't a substitute for a clinician." Also "Is SynthDrive Systems always on?". Other topics: privacy, listening, data, waitlist, launch (questions not verbatim).
- Final CTA: "Get early access to SynthDrive Systems".
- Footer: Privacy Policy link; other footer text not captured.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Hero blur-to-sharp reveal | load | Hero text starts blurred, resolves sharp | not verified live |
| 2 | Email bar floats and sticks | scroll | Email + "Join waitlist" bar sticks at top over the video | verified |
| 3 | Features horizontal scroll | scroll | Cards shift sideways, no arrows/dots | not verified live |
| 4 | FAQ accordion | click | Opens one answer, others stay closed | verified |
| 5 | Hero video autoplay (muted) | load | Plays after a moment (stand-in motion) | verified |
| 6 | Video grows inset → full-bleed | scroll | Rounded inset panel expands | verified |
| 7 | Sections fade/slide in | scroll | Gentle reveal | verified |
| 8 | "Back to top" appears | scroll | Shown after scrolling | verified |
| 9 | No preloader | load | Page shows immediately | verified |

## Responsive
Observed viewport not recorded; tablet/mobile layouts unverified. Use a single narrow centred column that stacks naturally.

## What Does Not Exist
No parallax or marquee observed, no other forms, no prices, no popups, modals or cookie banner, no pagination, no language switcher or theme toggle, no maps, 3D or third-party embeds.

## Build
One self-contained HTML file per page (inline CSS/JS). About and Science reuse header/footer with placeholders only. Respect prefers-reduced-motion.

## Verify
Compare replica and source side by side, section by section. Log differences as: No. | Page | Section | Source | Replica | Fix | Priority (Critical/High/Medium/Low), ordered by damage: architecture/typography/interaction first, then missing or invented elements, then paraphrased copy, then small spacing details.
