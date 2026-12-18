# Aperture Journal Works — Custom Producer Tags Marketplace (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who builds loud, editorial music-service landing pages with enormous condensed type, pill stickers and audio track lists.

## Goal
Build a 1:1 replica of the Aperture Journal Works site (fictional, https://aperturejournalworks.example): a service that records custom producer tags, DJ drops and voice-overs. One `index.html`, one page. English copy verbatim.

## Rules
- Copy text verbatim. Do not add sections, tracks, vocalists, FAQ answers or copy.
- Colour and type in words only: pale pink-cream background, black text and black cards, hot-pink pills, "DROP IT" button and price text, scattered artist photography, small blue/green/yellow/red/orange accents in the track list. Enormous heavy condensed all-caps display type, small uppercase labels, plain sans body, a handwritten script for some annotations. Generic font stacks only.
- Photos are labelled CSS placeholders; play buttons only toggle a visible playing state (no audio). No `<video>` or `<audio>`, no external resources.
- Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Aperture Journal Works, producer tags & DJ drops since 2017. OnePageLove gallery. No hex codes published.

## §2 Header
Wordmark "Aperture Journal Works"; nav "Aperture Journal Works", "THE DROP", "HEAR IT", "FAQ", "START"; pink pill "DROP IT — (START) $35+".

## §3 Hero
"We are Aperture Journal Works. (PRODUCER TAGS & DJ DROPS — EST. 2017 —)" / giant "Aperture Journal Works" with scattered artist photographs and pink pills "BE HEARD", "TAGS", "DROPS", "VOICE OVERS", "GET HEARD", "CUSTOM", "ON BRAND", "START NOW"; pink "DROP IT — (START)".

## §4 Intro
"What if your beat had a voice as distinctive as your sound?" / "We make custom producer tags, DJ drops, and voice overs that turn a beat into a brand. Pick a voice. Drop your lines. Get a studio-quality tag back fast. No subscriptions. No guesswork. Just your sound, tagged."

## §5 Track list
32 sample rows, each with a labelled play button that shows a playing state, a colour accent and tags.

## §6 Stats (count-up, settling on verified values)
"95% of mainstream trap producers use a voice tag"; "2/3 of hip-hop listeners remember the tag before the beat."; "Since 2017"; "4.8/5 — Verified reviews".

## §7 Vocalists
Nine vocalist cards with photo placeholders; LUNA's photograph did not render in the capture, so her card shows a placeholder.

## §8 Hear it. Believe it.
"Every tag is recorded by a real voice actor and mixed by a real engineer. No AI voices. No stock sounds. Just your words, delivered with attitude."

## §9 Steps (bento grid)
"STEP 1 — Pick your voice", "STEP 2 — Drop your lines", "STEP 3 — Get your tag", "STEP 4 — Tag your beats".

## §10 Drop your tag
"Drop your Aperture Journal Works tag." — "You know what a tag is. Now get one that sounds like you."

## §11 Editorial
"THE BEST WAY TO GET YOUR BEAT HEARD." — "Most producers spend years building a sound. Then they let a random tag ruin it. A custom tag is the difference between a beat that gets skipped and a beat that gets remembered." "Earworm, by design." — "A great tag is a hook. It sticks in your head and stays there. That's why the best producers in the game all have one." "Beyond the beat." — "Your tag is your brand. It tells listeners who you are before the first note drops. It's the first thing they hear and the last thing they remember."

## §12 FAQ (keyboard accessible, answers not recorded)
"How does it work?", "What do I get?", "How long does it take?", "Can I use my tag anywhere?", "What if I don't like it?", "Do you offer refunds?"

## §13 Final CTA
"DROP YOUR Aperture Journal Works TAG." / "Your beat deserves a voice." with "DROP IT — (START) $35+" and "START NOW".

## §14 Footer
"Aperture Journal Works" / "© 2026 Aperture Journal Works. All rights reserved." / "Privacy Policy" / "Terms of Service" / "Contact" / "Instagram" / "TikTok" / "YouTube" / "Twitter".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Stats count-up | Scroll into view | Numbers count to 95%, 2/3, 4.8/5 | Verified |
| 2 | Editorial unfold | Scroll | Sections unfold | Verified |
| 3 | Play state | Click | Button shows playing | Verified |

## Responsive
Giant headline scales without clipping; one row per track; vocalist grid 2–3 across.

## What Does Not Exist
No invented FAQ answers, track names, vocalist names (besides LUNA) or extra sections.

## Build
One self-contained `index.html`, inline CSS and JS, generic font stacks, no audio elements.

## Verify
Counts settle on exact values; play toggles; FAQ rows focusable; copy verbatim.
