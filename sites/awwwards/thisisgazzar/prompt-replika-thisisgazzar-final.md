# Klara Holm Lab — Creative Developer Portfolio (1:1 Replica Prompt)

## Role
You are a senior creative front-end developer who builds cinematic, scroll-pinned portfolio experiences on a near-black stage with restrained typography.

## Goal
Build a 1:1 replica of the Klara Holm Lab homepage (`https://klaraholmlab.example`), the fictional portfolio of a designer and creative developer ("ENGINEERING / CREATIVE DEVELOPMENT"). The homepage is not a stack of sections but one full-viewport pinned scroll sequence with a thin progress bar from 00 to 100. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`/`<audio>`, no sound).

## Rules
- Colours (visual estimates): near-black `#050505` background, warm off-white `#E4E1D9` primary text, mid grey `#8C8C85` secondary text, metallic silver `#C0C0C0` for the 3D sculptures (torus, C-shape), white `#FFFFFF` "Let's talk" pill.
- Type: one clean geometric sans (generic stack): huge uppercase headlines, smaller sentence-case body, small tracked uppercase labels. H1 size clamp(30px, 3.65vw, 108px).
- Photos and 3D are replaced by labelled CSS/SVG panels (portrait = abstract black-and-white profile with cap and round sunglasses; silver torus as a radial-gradient ring).
- Scrolling is heavily damped: several screens of scroll advance only a few points. No prices, cookie dialog, autoplay carousel, video or sound.
- Respect `prefers-reduced-motion` (show stages statically).

---

# Replica Specification

## §1 Identity
Name "Klara Holm Lab". Subpages in the source: /en/vision ("Vision | Klara Holm Lab"), /en/contact ("Contact | Klara Holm Lab"); /pricing, /blog, /careers show a custom 404 "OUT OF FRAME" ("This isn't part of the picture. Let's find the way back." + "BACK TO HOME").

## §2 Entry gate
Black screen with an abstract off-white mark, "INITIALIZING THE EXPERIENCE" and a counter running to 100 (pulse 1s alternate). Then: "3D unavailable. Please use the introduction below.", "READY WHEN YOU ARE", "Choose how to enter:", "QUIET — Enter quietly", "SOUND — Enter with sound", "Reduce motion", "Skip to introduction". Choosing an option fades the gate out. Sound stays off.

## §3 Persistent header
Top-left logo mark with "ENGINEERING / CREATIVE DEVELOPMENT", a small centre mark, "Switch to Arabic" ("ع"), "Enable sound" control (off), white pill "Let's talk", and "MENU" top-right. Menu overlay (dark, full-screen): "01 VISION", "02 PROJECTS", "03 SERVICES", "04 CONTACT", "The thinking behind the work", "LANGUAGE عربي", "SOUND TURN ON", "DIRECT CONTACT hello@klaraholmlab.example", "COPY", "ELSEWHERE Prolink", "LOCAL TIME VALDORA 00:39", "ENGINEERING / CREATIVE DEVELOPMENT", "©2026". Transitions 0.2–0.4s cubic-bezier(.65,0,.25,1).

## §4 Sequence stages (progress 00 → 100)
- 00 Hero: large black-and-white portrait (man in profile, backwards cap, round sunglasses) filling the right, dissolving in with a pixel/mosaic effect. Bottom-right: "Klara Holm Lab" big, with "Building digital products from the systems behind them to the interactions people experience." Bottom-left: pause control and "A shift in perspective".
- 05: "SHIFT THE FRAME / SEE BEYOND / LOOK AGAIN." with small "Finding perspective..." centred.
- 08: "04/04 The details change everything."
- 10: extreme close-up of the sunglasses, "03/04 A whole new perspective."
- 12: close-up of one lens, "LOOK CLOSER" bottom-left, "The details change everything." blurred behind. ("01/04 Look a little deeper." and "02/04 A small shift." exist only in page data.)
- 27: "CLARITY" over a large metallic torus, subtext "Reduce the noise. / Keep what matters." (light sweep 4.8s linear).
- 47 Projects: line-art aeroplane with trailing lines on the left, "02 DEFI / BLOCKCHAIN" above, and big dark-grey "Trellis Finance" overflowing the right edge. Only project 02 exists; do not invent 01 or 03.
- 68: "CLARITY, BY DESIGN." with two overlapping thin outline rectangles; "When everything has its place, / the whole becomes easier to understand."
- 79: "FLEXIBILITY / WITHIN STRUCTURE" with thin wavy lines across the screen; "BUILT TO HOLD DIFFERENT PERSPECTIVES. / Without losing what connects them."
- 89–92: "Space for what comes next." with one thin wavy line.

## §5 Footer (100)
"Space for what comes next.", "DIRECT CONTACT hello@klaraholmlab.example", "A conversation can be the next beginning.", "CONTINUE EXPLORING VISION PROJECTS SERVICES CONTACT", "VALDORA / LOCAL TIME" with a live clock, giant wordmark "HOLM", "Prolink" bottom-left, "© 2026 Klara Holm Lab" bottom-right.

## §6 Subpages (reference)
Vision: silver C-shape sculpture, "I START WITH / A DIFFERENT / POINT OF VIEW.", "If it works but feels wrong, / it isn't finished.", "FOLLOW THE THOUGHT", "01 / STEP BACK — FIRST, THE WHOLE SYSTEM.", "02 / LOOK CLOSER — THEN I GET PICKY ABOUT THE DETAILS." (the word DETAILS stretches on scroll). Contact: "WHAT ARE YOU BUILDING?", "A CONVERSATION STARTS HERE", "An early thought. A difficult question. Something ready for its next chapter.", "OR WRITE DIRECTLY hello@klaraholmlab.example", "PUT IT INTO WORDS", fields "01 What should I call you?", "02 Where can I reach you?", "03 Tell me what's on your mind.".

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Loader counter to 100, fade | Load | not recorded | Verified |
| 2 | Entry gate fade | Choice | not recorded | Verified |
| 3 | Portrait pixel/mosaic dissolve | Enter | not recorded | Verified |
| 4 | Pinned scroll sequence 00–100 with progress bar | Scroll | scroll-driven | Verified |
| 5 | Headline stretch (Vision) | Scroll | scroll-driven | Verified |
| 6 | 404 digits fade grey → off-white | Load | not recorded | Verified |
| 7 | Subpage fade in from black | Load | not recorded | Verified |
| 8 | Live local clock | Time | per minute | Verified |
| 9 | Chapter light sweep | Active stage | 4.8s linear infinite | Measured in CSS |
| 10 | Video, autoplay carousel, sound | — | — | Do not exist |

## Responsive
Only desktop 1919×998 observed. Breakpoints 1100/900/700/400: single column, smaller headlines, portrait behind text.

## What Does Not Exist
No prices, cookie dialog, video, sound, autoplay carousel, projects 01/03, or submitted forms.

## Build
One `index.html`, inline CSS/JS, CSS/SVG imagery, generic fonts, no external URLs.

## Verify
Gate → hero, damped pinned sequence with 00–100 bar, stage copy exact, live clock, menu overlay opens and closes, reduced motion shows static stages.
