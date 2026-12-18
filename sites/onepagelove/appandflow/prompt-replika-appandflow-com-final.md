# ArcadeNine 15 — React Native Engineering Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds bright, single-column studio sites exactly as observed, keeping unverified motion static.

## Goal
Build a 1:1 replica of the ArcadeNine 15 homepage (arcadenine15.example), a fictional Montréal agentic and design engineering house specialising in React Native and Expo. One self-contained `index.html`, inline CSS and JS, no external assets, no `<video>` or `<audio>`. The external blog is not built.

## Rules
- Copy text verbatim, keeping cut-off lines cut off.
- Colours (described): near-white grey background, black text, blue accent for links and the selected nav pill, yellow-lime dials and red needles/button on the mixer.
- Type: bold, rounded, tight headings; small plain grey body and small capital labels. Generic font stacks only.
- No motion was verified: the mixer dials and the round badge are static; the app icon row is a static row; hover states are instant (blue outline on "Let's talk", blue arrow beside a hovered work row).
- No loader, no cookie banner, never show the hidden "Copied!" text.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
ArcadeNine 15 — "Savoir-faire, at Machine Speed." One page; a fixed moon (theme) toggle sits bottom right.

## §2 Header
Small black logo mark, "< Blog/ >", pill "Let's talk".

## §3 Hero
Large grey 3D mixer panel (CSS) with four dials labelled "Product", "Consulting", "React Native", "EXPO", markings "MIN" / "MAX" and a red button; round black badge with an atom mark. "Savoir-faire, at Machine Speed." / "Montréal agentic and design engineering house." / "We partner with the world's leading brands to build and maintain their flagship apps." / "Book a discovery call" / "hello@arcadenine15.example".

## §4 Client logos
"Expo", "Dialoga", "LOOP", "FINO".

## §5 Services
"SERVICES" / "Greenfield, brownfield, we do it all." / "Whether you are building a new application or need support on an existing one, we are here to help."
- "Product" — "Build the best app, from scratch" / "WHAT IT IS": "Design engineering oriented." "The perfect foundation for a company going mobile." "Battle tested workflow powering apps for the world's best companies." / "WHY US": "Our apps are used by millions of people across the globe." "We are recommended by Expo."
- "Consulting" — "Extend your team, upgrade your app" / "WHAT IT IS": "Enterprise-oriented workflow." "SDK building and maintenance." "Expo, React Native upgrades." "Custom native modules." "Brownfield work." / "WHY US": "React Native Core Contributors." "10 years of React Native specialization."

## §6 Our stance on AI
"OUR STANCE ON AI" / "We use Agentic AI technology to help us write better code, faster. It is the perfect co-pilot, pairing with our taste and expertise. While it helps us produce the code, we take full ownership of whatever we ship. We have not outsourced our work to machines, nor our judgment. Careful review and skillful training of both teammates and agents is, for us, an integral part of the path forward in the AI era."

## §7 Floating nav pill
Sticky pill "Services", "Memo", "Expertise", "Recent Work", "About"; the active section is highlighted blue (instant swap).

## §8 Memo
"Memo" / "YEAR 2025" / "Small Screen," / "Big Moments." / "Our tenth year was a big one! New RN architecture, Edge to Edge mandatory on Android, Liquid Glass," (cut at the card edge).

## §9 Expertise
"EXPERTISE" / "Build like the best". App icon row: "NGL", "Burger Crown", "Chorus", "Pizza Hearth", "TicketNest", "Gadget Depot". "The world's top brands — including the National Gridiron League, Pizza Hearth and Macrosoft — use React Native" (cut). "FULL-STACK && CUSTOM" pills: "React Native", "Expo", "Native Modules", "Brownfield Integrations", "TypeScript", "Objective-C", "Swift", "Java", "Kotlin", "EAS", "AWS", "In-App Purchases", "Apple Wallet", "Google Wallet", "AR", "Web3", "Subscriptions", "Custom SDK's", "Local First". "Need something special?" / "We're always up for something new."

## §10 Open source
"OPEN SOURCE" / "The tech we use is great because it is open source." / "We give back as much as we can by open sourcing our tools." Rows: "chore: release 5.1.0", "fix(flick): fix flick with useLayoutEffect", "fix(web): add proxy url for web support", "added iOS camera specs", "Update README.md". "VIEW OUR CONTRIBUTIONS", "Github".

## §11 Recent work
"Recent Work" / "10 YEARS, 35+ APPS": "Expo — Recommending us since 2016", "Dialoga — Acquired by Brightwater Mutual", "Fino — Backed by Redwood Partners", "LOOP — Coffee meets Culture", "Tallow Messenger — Built on Orbitnet", "Prism — The most fun crypto wallet", "Gatherly — 30m attendees brought together".

## §12 About and footer
"About" / "HQ -> MTL, CANADA" / "UTC - 4" / "It all started with a blog in the early days of iOS development. We started publishing regular how-to articles about development on Apple devices. A few new clients later, ArcadeNine 15 was officially founded in 2015 in Montreal. Later that year, A large tech company open-sourced React Native, and we went all-in, evolving into the React Native engineering studio we are today." Footer: "General" / "hello@arcadenine15.example", "New Business" / "hello@arcadenine15.example", "EN" / "FR", social icons.

## §8A Motion Table
| # | Trigger | Element | Observed | Status |
|---|---|---|---|---|
| 1 | Auto | Mixer dials | still for 5 s, same angles across loads | Static |
| 2 | Auto | Round badge | no rotation | Static |
| 3 | Scroll/auto | App icon row | different icons at different scroll positions | Not verified (code: 30 s linear marquee) — build static |
| 4 | Hover | Mixer | no tilt | Static |
| 5 | Hover | "Let's talk" | blue outline | instant |
| 6 | Hover | "Product" card | no visible change | Static |
| 7 | Hover | Work row | blue arrow appears | instant |
| 8 | Scroll | Nav pill + moon toggle | active pill changes per section | instant |

## Responsive
Only desktop was observed; stack the service cards below 768px.

## What Does Not Exist
No loader, video, clock, mouse-follow, cookie banner or modal. Blog is external and not built.

## Build
One `index.html`; JS only for the active nav pill (IntersectionObserver) and the theme toggle.

## Verify
- Sections in order: header, hero, logos, services, AI stance, memo, expertise, open source, recent work, about, footer.
- Dials and badge are static; no "Copied!" text anywhere.
- No external requests, no `<video>`.
