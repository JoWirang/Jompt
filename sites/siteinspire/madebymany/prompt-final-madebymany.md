# Beacon Labs 40 — Digital Product Consultancy Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds bold, typographic consultancy sites with uppercase navigation, black statement sections and measured motion tokens.

## Goal
Build a 1:1 replica of Beacon Labs 40 (beaconlabs40.example), a fictional digital product consultancy. One `index.html` with hash views: home (title "Beacon Labs 40 - Stop talking about it. Start making it."), `#/pricing` (404), `#/about`, `#/thinking` (the /blog request redirects here), `#/contact`, `#/careers` (redirects to About). English copy verbatim.

## Rules
- Copy text verbatim; summarised section copy stays summarised as below. Testimonials show names only, no quote text.
- Mostly white with black sections ("MAKE SOMETHING PEOPLE WANT." and events). Uppercase nav with a filled "ABOUT" pill. Sans for UI, a display serif accent allowed. Generic font stacks only.
- All media are placeholders: the hero video is a labelled panel "Unable to play media." (no `<video>`), project and event images are blank grey/black rectangles.
- A fixed cookie banner exists on the source (bottom, never dismissed in observation): build it, dismissible for the session.
- Motion tokens (measured): hero word rise .9s cubic-bezier(.16,1,.3,1); build 1.2s cubic-bezier(.22,.6,.36,1); quote dwell 8s linear; fast .12s / base .2s / slow .32s cubic-bezier(.2,0,0,1); reveal .56s (desktop) / .8s (mobile) cubic-bezier(.16,1,.3,1). Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
"Beacon Labs 40", digital product consultancy of strategists, designers and engineers, London office.

## §2 Header
Logo "Beacon Labs 40"; nav "CLIENTS", "WHAT WE DO", "THINKING", "EVENTS", "ABOUT" (filled pill), "CONTACT".

## §3 Hero
H1 "Stop talking about it. Start making it." (letters rise into place on load). Intro: Beacon Labs 40 is a digital product consultancy of strategists, designers and engineers that turns ambitious ideas into real products people love. Video panel "Unable to play media."

## §4 What we do
"WHAT WE DO": bring a vague idea, a bold ambition or an undefined problem; they make it real, then make it work, with a small focused team and a relentless focus on value. Items: "RESEARCH & STRATEGY" (strategy from live tests, not slide decks, proved with real people and real data); "EXPERIENCE DESIGN" (products that work for people — intuitive, accessible and genuinely useful); "TECHNOLOGY & AI" (AI as the newest member of the delivery team, paired with human judgement); "DELIVERY & LAUNCH" (design, product and engineering together to build at speed and keep iterating after launch).

## §5 Statement (black)
"MAKE SOMETHING PEOPLE WANT."

## §6 Work
"HERE'S SOME WE MADE EARLIER" — six cards: GEF — Global Economic Forum — "Polyverse" — 2025 — "A skills-based model for AI-driven education."; Riviera Lions — 2025 — "Designing a new festival and ticketing platform"; Grocera — "Zoomcart" — 2024 — "Rapid grocery delivery in 20 minutes or less."; Skyfinder — 2022 — "Saving travellers hours of search."; Pollo's — 2023 — "A new digital home for the world's most loved chicken."; Albion Airways — 2025 — "A new generation of online check-in."

## §7 People
"THESE ARE THE PEOPLE": "130 global organisations", "110+ products taken to market", "15 industries".

## §8 Testimonials
"WHAT DO YOU THINK OF WHAT WE DO?" — five rotating names (8s dwell): Jon Mareda, Wil Hatton, Lora Jennings, Marc Reeve, Dan Waller.

## §9 Events (black)
"WHAT'S COMING UP": "Maverick Talks" and "AI in Focus" (2026/2027, London and New York); blank black image panel.

## §10 Closing
"LET'S START MAKING" + "GET IN TOUCH". "JOIN OUR NEWSLETTER" — "Keep up to date with our latest work, talks and thinking", field "Your email address", button "Join the newsletter", "By signing up you agree to our privacy policy. Unsubscribe any time." "FOLLOW US": LinkedIn, Instagram.

## §11 Footer and cookie banner
"©2026 BEACON LABS 40 HOLDINGS LTD." "ALL RIGHTS RESERVED", "ED&I POLICY", "PRIVACY POLICY", "COOKIE SETTINGS", "Secure Basics certified". No email, address or phone. Banner: "We use analytics and session recording to see what people read here and where the site gets in the way. Nothing that follows you elsewhere. Cookie & privacy policy." "DECLINE" / "ACCEPT".

## §12 Sub-views
- 404: "Oh no, this page is missing." / "It looks like you've taken a wrong turn. Don't worry, it happens to the best of us." / "BACK TO HOME"; blue bar-chart illustration with a falling piece and a small figure (inline SVG), lower left.
- About / Careers: "19 years in the making" / "We set Beacon Labs 40 up in 2007 to prove a simple idea: making beats talking endlessly about strategy." Two-row strip of 12 photo placeholders.
- Thinking: "Thinking" / "Essays, opinions and updates from Beacon Labs 40. On strategy, design, technology and AI — and the craft of making things." Featured: "How 'vibe coding' and AI make it faster to prototype and test new product ideas" — Jamie Brasher — 26 Nov 2026 — tag "AI".
- Contact: "Talk to us"; four portrait placeholders; hello@beaconlabs40.example — Unit 1A, 10 Example Road, London EC0 0AA (London office). No phone.

## §8A Motion Table
| # | Motion | Duration | Easing |
|---|---|---|---|
| 1 | H1 letters assemble | .9s | cubic-bezier(.16,1,.3,1) |
| 2 | Build | 1.2s | cubic-bezier(.22,.6,.36,1) |
| 3 | Testimonial dwell | 8s | linear |
| 4 | Fast / base / slow transitions | .12s / .2s / .32s | cubic-bezier(.2,0,0,1) |
| 5 | Reveal | .56s desktop / .8s mobile, stagger 90ms | cubic-bezier(.16,1,.3,1) |
| 6 | Spring snap | .317s | spring linear() |

## Responsive
Breakpoints 40/48/64/80rem; grids collapse to one column below 48rem; reveal slows to .8s.

## What Does Not Exist
Prices, playing video, testimonial quote text, phone numbers, footer address.

## Build
One `index.html`, inline CSS/JS, hash routing, placeholders, session-dismissable cookie banner.

## Verify
Home section order as above; six views reachable; no media tags or external requests.
