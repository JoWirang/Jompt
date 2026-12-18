# Studio Vesper Group — Personal Portfolio, Product Engineer (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds narrow, text-led personal portfolios exactly as observed, without adding, changing or "improving" anything.

## Goal
Build a 1:1 replica of the single-page portfolio of Studio Vesper Group, a fictional product engineer (studiovespergroup.example). One self-contained `index.html` with inline CSS and JS, no external assets, no `<video>` or `<audio>`.

## Rules
- Copy text verbatim: no paraphrasing, no case or punctuation changes, no typo "fixes". Keep "2025–now", "33% and 81%", "5K+ signups, a 2K-member chat-app community, and $20K+ worth of tickets sold".
- Add nothing: no nav menu, no footer, no hero H1 or marketing subhead, no visible "Experience" heading, no CTA button, no mute toggle, no cookie banner, no newsletter, no loader.
- All Experience entries are shown at once (no accordion). "See the personal side" is a view switch, not an outbound link.
- Colours are visual estimates: background `#ffffff`, text `#111111`, secondary `#666666`, thin pink collage lines `#f2a0b8`, link hover pink/red `#e5484d`. Monochrome in the default view.
- One neutral sans-serif stack (generic stack only); weights 400 body, 600 headings. Narrow left-aligned column of about 620px.
- Photos are copyrighted and replaced with neutral CSS placeholder frames. Do not invent sounds.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Studio Vesper Group — personal portfolio of a Product Engineer. One page, English only, light theme with no toggle. Static text plus photos; no video, audio, maps, 3D or embeds.

## §2 View switch
Button near the top: "See the personal side". Clicking it swaps the whole page from the résumé to a memory board; "Back to work" restores the résumé exactly as before.

## §3 Intro — name and role
A small stack of three tilted photos plus a cartoon avatar appears above the name shortly after load. Name "Studio Vesper Group", role "Product Engineer". No hero headline.

## §4 Intro — bio
"Desi boy at heart. My first brush with scale was growing sugarcane; then somehow I ended up building software for millions of businesses at Payrail. Turns out scale transfers. These days, I lead Bastionbank's frontend team in India, building AI-native banking systems for the world. I also build Resello on the side, where fake tickets can't be listed."

## §5 Intro — principle line
"I care about how a thing feels more than how it's supposed to be built. *Whatever feels right to the eye* is what ships." (italic clause as transcribed). Between the intro and the experience list, a wide, wavy, heavily blurred multicolour ribbon (blue, pink, orange) follows the pointer.

## §6 Experience (reverse chronological, role title as heading, then "Company · dates", then one paragraph)
1. Founder — Resello (2025–now): "Resello started after I saw how difficult it was to trust someone selling a ticket online. We're building a safer way to resell tickets. Sellers prove ownership using a ZK proof, buyers pay through the platform, and payouts are released after the event. It's live on web, iOS, and Android, with 5K+ signups, a 2K-member chat-app community, and $20K+ worth of tickets sold."
2. Senior Software Engineer — Bastionbank (2025–now): "I lead the frontend payments team at an AI-native banking platform, building account and payment experiences for banks across global markets. My work spans shared systems, web, and mobile products."
3. Senior Frontend Engineer — Payrail (2021–2025): "Joined straight out of college as the youngest full-time engineer and stayed four years, across Capital, Payments and Platform. Built most of Capital's product surface and redesigned onboarding; signup and login conversion rose 33% and 81%. Led frontend for the Merchant Dashboard, including bringing Tapwise's offline payments into a product that had only ever been built for online. In my final role there, I was part of the Dashboard Platform team, improving CI, developer experience, and the shared foundations behind a better merchant experience."
4. Founding Frontend Engineer — Careline Co (2020–2021): "As the founding frontend engineer, I built the first product surfaces for a healthcare platform serving Australian hospitals: onboarding, authentication, scheduling, and claims. Working from zero meant shaping the frontend foundations as closely as the features themselves."
Company names are links (href="#"); hovering "Resello" turns it from black to pink/red.

## §7 Contact line
"if you like writing emails: hello@studiovespergroup.example" (mailto) and "Follow me on [X]" (href="#").

## §8 Memory board (personal side)
Seven tilted photos scattered around a central drop zone, joined by thin wavy pink lines on a subtle grid: "maple park", "a place called home", "our metro", "my first apartment", "the art of doing nothing", "lakeport to dunmore", "the 3am maggi". Drop zone text "drop a memory here — see what it sounds like". Dragging a photo onto it enlarges it to the centre as a "Memory photo player" with a "1/7" badge and a "Return this photo to the board" button; the drop-zone text hides. Button "Back to work" returns to the résumé.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Résumé ↔ board swap | click | instant swap, no morph observed |
| 2 | Photo stack load-in | load / first pointer move | three tilted photos + avatar appear above the name |
| 3 | Blur ribbon | pointer move | shape and wave follow the pointer |
| 4 | Link hover | hover | "Resello" black → pink/red |
| 5 | Drag to player | drag + drop | photo follows pointer, then grows to centre |
| 6 | Return / Back to work | click | closes player, restores layout |
Durations and easings were not measured; pick natural values. Not built: scroll fade-ins, hover drift, self-drawing lines, per-photo audio (all unverified).

## Responsive
Observed on desktop only. Keep the single column fluid; on small screens let the memory board become a scrollable stack.

## What Does Not Exist
No nav, footer, copyright line, hero H1, CTA, forms, search, popups, cookie banner, newsletter, video/audio players, language switch, dark-mode toggle, testimonials or sub-pages.

## Build
One `index.html`, inline CSS and JS: view switch, pointer-following blurred ribbon, drag-and-drop memory player, reduced-motion fallbacks.

## Verify
- Text matches verbatim; four roles in order with dates.
- "See the personal side" swaps to the board and "Back to work" restores it.
- Dragging a photo to the drop zone opens the player with "1/7" and the return button.
- No nav, no footer, no external requests, no `<video>` or `<audio>`.
