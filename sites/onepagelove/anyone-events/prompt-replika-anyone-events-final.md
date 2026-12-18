# Module Nine Press — Creative Meetup Event Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds dark, editorial event landing pages exactly as observed.

## Goal
Build a 1:1 replica of the "Module Nine Press - Reflection" event homepage (moduleninepress.example), a fictional evening meetup for local creatives. One self-contained `index.html`, inline CSS and JS, no external assets, no `<video>` or `<audio>`. The external ticketing page is documentation only and is not built.

## Rules
- Copy text verbatim, including the event date, venue and capitals.
- Colours (described, no hex published): black page, white text, small grey body copy, bright blue pill buttons ("Get Tickets", "Join our Huddle"), a white partners section with black logos, a black footer with a large blue-and-black ring graphic, black-and-white photo strip.
- Type: elegant white serif headings (one huge), small grey sans body. Generic font stacks only; weights not guessed.
- No motion was verified: build the page static, with only gentle reveal fallbacks that never hide content. No loader, no cookie banner.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
"Module Nine Press - Reflection" (tab title). Event No. 002, 14 October 2024, Foundry Hall Harbourside.

## §2 Header
Nav "ABOUT", "SPEAKERS 3", "PARTNERS", "COMMUNITY"; "moduleninepress.example"; "14TH OCTOBER 2024"; "FOUNDRY HALL HARBOURSIDE – 5:30PM"; blue pill "Get Tickets".

## §3 Hero
Huge white serif headline "Bringing together makers, creators and visionaries" (lines reveal behind a horizontal mask on scroll).

## §4 Intro
"Reflection is the latest instalment of Module Nine Press, a Module Nine Press designed to bring together local creatives for an evening of fun, inspiration, and connection." / "Through feature talks, engaging activities, and networking opportunities, you will have the chance to connect, learn, and share with like-minded individuals in a vibrant and supportive environment." / "Get Tickets".

## §5 Speakers
"Our Speakers". "Dev Barrow" — "● CREATIVE PHOTOGRAPHER"; "Jules Coleman" — "FOUNDER OF OTHERPATH DIGITAL"; "Max Vane" — "TYPE DESIGNER & ANIMATOR" — "Your friendly neighbourhood type designer and animator! Max specialises in 2D type animation and is mainly known for his pioneering style exploring illustrative kinetic typography. His work infuses letterforms with character and has been applied to animated GIFs, stickers, music videos & motion identities for clients/broadcast globally." A large speaker portrait (CSS placeholder) overlaps the rows as they scroll.

## §6 What is
"WHAT IS Module Nine Press" / "Launched in 2016, Module Nine Press was founded with the goal of uniting creatively minded people, regardless of experience or background, to help them meet, share, and grow." / "After a hiatus, Module Nine Press Events returns in 2024 with a renewed mission to nurture creative partnerships, share knowledge, and inspire fresh ways of working." / "We believe that creativity flourishes when people come together, exchange ideas, and collaborate. Our events are more than just networking opportunities—they're a chance to ignite new ideas and be part of something special."

## §7 Why attend
"WHY ATTEND Module Nine Press" with four points: "Hear from local experts and learn from the best as they share their insights and tips for tackling the challenges in the industry today." / "Meet new people and connect with other creatives in your area, whether their potential partnerships, collaborations, or friendships." / "Take part in conversations that will spark your creativity and help you think differently about the challenges in the industry." / "Join the conversation about where our creative community is heading and how we can shape it together."

## §8 Photo strip and giant band
A black-and-white photo strip across the page (CSS placeholders), then a giant repeating band "Bringing together makers, creators and visionaries".

## §9 Partners (white)
"PARTNERS" / "Proudly supported by our creative partners from across the globe" / "Become a Partner" / logos "Siteloom", "FOUNDRY", "FERNLEY".

## §10 Footer (black)
"Join our community" / "Join our huddle channel to stay connected with us, take part in our discussions, and be the first to know about upcoming events." / "Join our Huddle" / "PARTNER OPPORTUNITIES↗" / "WEBSITE TERMS↗" / "COPYRIGHT Module Nine Press EVENTS 2024" / "PROUDLY INDEPENDENT AND SELF FUNDED SINCE 2017" / "CRAFTED BY MERIDIAN&CO." / "moduleninepress.example". Large blue-and-black ring graphic beside the heading.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Black first frame then content | load | Not verified |
| 2 | Hero line mask reveal | scroll | Not verified — build static |
| 3 | Sections reveal; portrait overlaps speaker rows | scroll | Not verified |
| 4 | Hover "Get Tickets" | hover | No visible change |
| 5 | Hover "Join our Huddle" | hover | No visible change |
| 6 | Photo strip carousel | auto | Not verified (source code: 3000 ms delay, 1000 ms transition) |
| 7 | Giant band marquee | auto | Not verified (source code: 120 s loop) |

## Responsive
Only desktop was observed; stack speakers and partner logos below 768px.

## What Does Not Exist
No loader, no cookie banner, no form, no login. The ticketing page is not built.

## Build
One `index.html`; optional slow marquee on the giant band, disabled under reduced motion.

## Verify
- Order: header, hero, intro, speakers, what is, why attend, photo strip, giant band, partners, footer.
- Copy and date/venue are verbatim; blue pills on black.
- No external requests, no `<video>` or `<audio>`.
