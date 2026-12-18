# Arjun Mehta North — Debut EP Microsite (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds artist release pages: dark ground, huge uppercase type, numbered facts, a calm track list and one hot accent.

## Goal
Build the one-page site for the debut EP of "Arjun Mehta North", a fictional Northmerian electronic artist. One `index.html`. English copy verbatim.

## Rules
- The hero, intro, two facts, sections A and B and the footer credits are recorded copy. Everything after section B is a reconstruction and must be labelled so.
- Keep the spelling "Prismals Bells".
- No audio files and no autoplay: the player only shows a playing state.
- Do not invent streaming URLs or track durations.
- The two hero images are labelled image placeholders. Colours are described, not published; generic sans; no external requests.

---

# Replica Specification

## §1 Hero
A giant wordmark "Arjun Mehta North", a stairs image placeholder as the ascent visual, and the mark "● Arjun Mehta North". Very dark near-black green-brown ground, white type, warm red-orange accent.

## §2 Intro
"Northmerian electronic artist Arjun Mehta North, the creative alter ego of Niko Verhaal, has emerged as one of Europe's most exciting next-generation acts. His sound is a high-energy fusion of trance, techno and rave, rooted in the hip-hop he grew up with and elevated by a signature element that fans instantly recognize: the "bells." What began as a sonic motif has evolved into a defining symbol of his artistry, shaping some of his biggest live moments."

## §3 Facts
1 "The track 'HEYHEY' was the first breakthrough track, produced during covid." with a "Spotify" link.
2 "Arjun Mehta North did his first AV show on the freedom stage of Morrowfield 2026." with a "Watch" link.

## §4 Section A
"A: How one track started it." — 1 "Arjun Mehta North's rise accelerated with his breakout club anthem "Heyhey," a track that set the tone for the hybrid, emotionally-charged rave identity he would continue perfecting. Follow-up singles like "Prismals Bells" and the explosive "310kg" amplified his momentum; the latter became a true cult phenomenon, earning millions of streams and cementing the "bells" as an essential part of his sonic DNA."

## §5 Section B
"B: An international following" — 2 "His catalogue has grown into a global streaming presence, including "Pull It Round," released on Valmarin's iconic Signal From Orbit label. On stage, Arjun Mehta North has established himself across Europe's most respected festivals and clubs, performing at Daybreak, Timefold, Morrowfield, VRS, Dune, Sigil, Interlock, Slope, BKV, Static, Nest, Oakline, AVO and Basement Room. His global footprint continues to expand through strong worldwide touring, with yearly runs across Europe, Australia, North America and South America that have earned him a devoted international following."

## §6 The EP (reconstruction)
Rows "01 Arjun Mehta North", "02 Loops", "03 Pine Trail", "04 Mirrorlight". Statement: "With the release of this EP, I want to express my own Arjun Mehta North. I want to show that I'm entering a new era and ascending into a new version of myself as an artist." Framing: "a new chapter in Arjun Mehta North's career and the culmination of a journey he has spent the past 14 years working towards".
Track notes: title track "Built on hard dance energy and driving bass, with UK garage-inspired percussion and hi-hats underneath a robotic vocal"; Pine Trail "borrows bird sounds from the woodland surrounding his Northmerian studio"; Loops "a track he wrote and sang himself"; Mirrorlight "traces the period when his girlfriend moved in and the idea of two people finding each other".

## §7 Label, links and footer
"Released on Arjun Mehta North's own label Soft Static" / "Soft Static works as a label and as a party". Named placeholder links "Spotify", "Apple Music", "YouTube". Dark foot bar: "Site Credits" opens in place to "Design, Teo Marsh" and "Development, Lars Brink", plus a note that the later sections are a reconstruction.

## §8A Motion Table
All motion is a rebuild choice; none was observed.
| # | Motion | Trigger |
|---|---|---|
| 1 | Content rises gently, upward only | scroll |
| 2 | Hero word scales slightly | load |
| 3 | Row highlight and progress line | hover, play |
| 4 | Credits open in place | click |

With `prefers-reduced-motion`: no rising or scaling.

## Responsive
Not verified. Under 700px stack the facts and keep the wordmark inside the screen.

## What Does Not Exist
Autoplay, forms, store, ticket links, icon-only links.

## Build
One `index.html`, inline CSS and JS, keyboard-operable play buttons with text labels.

## Verify
- Recorded copy is exact; reconstruction sections are labelled.
- No audio element, no external requests.
