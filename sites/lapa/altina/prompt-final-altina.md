# Beacon Labs Two — AI Hearing Eyewear Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds editorial product landing pages exactly: warm cream page, dark brown ink, italic serif display headline, quiet sans body, pill buttons and large still-photo panels.

## Goal
Build a static replica of the Beacon Labs Two site (fictional, https://beaconlabstwo.example), AI hearing eyewear "Made for conversation." One `index.html` with views: Home (7 sections + footer), About (real page, no H1) and four identical site-builder 404 views (Pricing, Blog, Contact, Careers). Copy only what was recorded.

## Rules
- Copy text verbatim. No prices and no currency anywhere.
- No `<img>`, no `<video>`: the six source videos are built as labelled still-photo panels.
- Do not invent testimonials or any text.
- Header is NOT sticky. No loader, no cookie dialog.
- Waitlist forms are presentational only (no submission).
- Palette: ink #322813, background #faf5f0, line #e2e1dc, peach #e9d3c3, brown #695732. Generic font stacks: italic serif display, sans body.
- Exactly one H1 per view; the About view has none ("Style removes stigma." is plain display text).

---

# Replica Specification

## §1 Identity
Beacon Labs Two — "AI Hearing Eyewear Made for Conversation". English, light theme. Meta description: "Beacon Labs Two is building AI-powered hearing eyewear designed to help people stay engaged in conversation, even in noisy environments. Join the waitlist." Observed 28 Nov 2026.

## §2 Header
Logo "Beacon Labs Two" centred; pill "About" top right. Not sticky. About view header: centred logo only.

## §3 Hero
H1 "Made for conversation." (word-by-word fade, opacity 0.3s ease-out). "AI hearing enhancement inside the world's finest frames. Pre-production devices now in active testing. Join the waitlist to be first." Button "Join the Waitlist" (bottom centre), link "Scroll to explore" (bottom left), button "Next section" (bottom right). Still photo of people talking as a labelled panel.

## §4 The Difference
Eyebrow "The Beacon Labs Two Difference"; heading "Hearing that keeps up with life". "Beacon Labs Two looks like the world's finest frames — but it listens like nothing else." / "Only Beacon Labs Two combines open-ear sound with real-time AI in premium eyewear." Cards: "Open-ear sound", "Real-time AI", "All-day comfort", "Invisible tech". Pill "Learn more".

## §5 A new way to listen
H3 "Your voice. Their voice. Every word."; "Your personal sound studio, on the go"; "An intelligent hearing engine that tunes in real time, so conversations stay clear wherever you are." Modes: "Live conversation", "Focus mode", "Crowd mode", "Live translation", "Audio companion", "Noise cancelling", "Personalized EQ". Lines: "Hear one voice clearly, even in a crowded room."; "Follow every word, no matter the language."; "Listen to music and calls, privately."; "Your hearing, tuned to you."

## §6 Scenarios
"For the places your hearing aid is not made for" — "In the café, in the boardroom, at a dinner party. No more nodding along and guessing. No more asking people to repeat themselves." Cards with still panels: "Restaurant" — "Dinner with friends, without the strain."; "Airport" — "Cut through the chaos at the gate."; "Work" — "Meetings, without missing a word."

## §7 How it works
"Real time AI audio in seconds"; H3 "How it works"; "Beacon Labs Two hears the world the way you do, instantly." Steps: "I Speak freely — Beacon Labs Two hears every voice around you."; "II AI listens — On-device AI separates speech from noise, in real time."; "III You hear — Clear, natural sound reaches your ears in milliseconds." Buttons: "Join Waitlist", "Open Ear Sound", "Real-Time AI Audio", "Noise Cancellation".

## §8 Meticulous design
H3 "The frames"; "Premium frames, invisible technology"; "Designed to be worn, not noticed." / "Designed by eyewear experts, with sound engineers and audiologists." Features: "Hand-finished acetate frames", "Invisible tech", "All-day comfort", "All-day battery", "Open ear, no seal".

## §9 Waitlist
"Hearing that keeps up with life" / "Join the waitlist"; "Be first to experience Beacon Labs Two. We're shipping to waitlist members first." Email field "Email address", button "Join the waitlist", note "Join 5,000+ people on the waitlist".

## §10 Footer
Large logo "Beacon Labs Two"; MENU (Home, About), SOCIALS (Instagram, X, LinkedIn), CONTACT US AT (hello@beaconlabstwo.example), FOR MEDIA INQUIRES [sic] (hello@beaconlabstwo.example); "Terms of Service · Privacy Notice · Consumer Health Notice"; second email field + waitlist button; large eyewear still panel; back-to-top arrow. No copyright line.

## §11 About
No H1. Display text "Style removes stigma."; sub-heading "We bring hearing, sight, and style together in one pair of glasses."; paragraph "Beacon Labs Two was founded on a simple belief: hearing should be effortless, stylish, and available to everyone."; button "Join the Waitlist"; H2 "Our Design Philosophy". Top content only.

## §12 404 views
Pricing, Blog, Contact, Careers: plain white page, small builder mark, H1 "Page not found", "This page doesn’t exist or has moved.", link "Back to home". No header or footer.

## §8A Motion Table
| No | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero H1 word reveal | opacity 0.3s | ease-out | verified |
| 2 | Media videos | not recorded (built as stills) | not recorded | unverified |
| 3 | Header | not sticky | — | verified |
| 4 | Hero "Join the Waitlist" width | 0.45s, delay 0.08s | cubic-bezier(0.16, 1, 0.3, 1) | verified |
| 5 | Pill buttons background/color/border | 220ms | ease | verified |
| 6 | Floating panel / tooltip | opacity 0.2s, transform 0.25s | ease | verified |
| 7 | Section reveal | not recorded | not recorded | not verified |
| 8 | Loader | none | — | none |
| 9 | Cookie dialog | never shown | — | none |
| 10 | Pending logo/icon images | shown later | not recorded | verified |

## Responsive
Breakpoints: ≥1440px, 1024–1439.98px, 810–1023.98px, ≤809.98px. Container max-width 1440px. H1 110px / 72px / 44px. Grids collapse to one column on phones.

## What Does Not Exist
Prices, currency, testimonials, loader, cookie dialog, sticky header, visible video, copyright line, About footer.

## Build
One self-contained `index.html`, inline CSS/JS, hash-routed views, CSS gradient photo panels, generic font stacks, `prefers-reduced-motion` disables reveals.

## Verify
Every string above appears verbatim; one H1 per view (none on About); no external requests; no `<img>`/`<video>`.
