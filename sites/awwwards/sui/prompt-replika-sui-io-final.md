# Ridgeline Systems — Blockchain Infrastructure Homepage (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds crisp, high-contrast infrastructure product sites with mono labels, dotted grids and one bright blue.

## Goal
Build a 1:1 replica of the Ridgeline Systems homepage (https://ridgelinesystems.example), a fictional blockchain network positioned as "the infrastructure for trusted autonomous execution" for AI agents and businesses. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`).

## Rules
- Copy text verbatim; fragments that were cut off in the source are completed only where the sentence is obvious, otherwise omitted. Sections below "Start building" were never seen and must not be built.
- Colours: black `#000`, white `#fff`, bright blue `#298dff` (buttons, streaks), lighter blue `#4da2ff`, near-black `#131518`, greys `#343940` / `#4b515b` / `#6c7584` / `#a1a7b2`, pale grey `#f4f5f7`, deep navy `#030f1c`, one orange `#ff6c3d` accent.
- Type: a neutral grotesque for headings and a monospace for labels and small copy (generic stacks only). Hero H1 5.625em, line-height 1, letter-spacing -.04em.
- Motion tokens: default .525s, fast .375s, `cubic-bezier(.51,0,.08,1)`; colour transitions .2s `cubic-bezier(.645,.045,.355,1)`.
- The hero background video becomes CSS streaks. The logo row is a continuous marquee (speed ≈ 75px/s). Respect `prefers-reduced-motion`. No cookie strip in the build.

---

# Replica Specification

## §1 Identity
Brand "Ridgeline Systems", English, blockchain infrastructure for autonomous execution.

## §2 Top bar (fixed, black)
White wordmark "Ridgeline Systems"; "Stack +", "Solutions +", "Network +", "Build +", "Docs", "Blog"; a rounded bright blue "Get started" button opening a dropdown: "Get Started/", "Start building", "Start coding", "Start earning", "Start connecting".

## §3 Hero (black)
Bright blue and white streaks radiating (vertical bars wipe between blue and white). H1 "Where AI transacts", sub "Ridgeline Systems is the infrastructure for trusted autonomous execution", buttons "Go to docs" and "Get a wallet".

## §4 Logos (white)
"The most innovative companies build on Ridgeline Systems" over a scrolling row of dark partner logos: "KESTREL X", "VAULTLINE", "CLAYMORPHS", "ETHERA", "BLUEPEAK", "BEEPWAVE", "ONEFOLD", "GREYSTONE", "21VAULTS", "HUDSONIA", "FRANKMORE TEMPLE".

## §5 Statement (white, pale grey band)
"The economy, rebuilt for autonomous participants". Large black text: "Money and work are being handed to agents. When you can't watch every action, the rules have to. On Ridgeline Systems, the rules travel with the money and hold at machine speed — for people and agents alike. Don't trust the agent. Trust the rules." Then "Ridgeline Systems is" — "Policy-enforced assets", "All-or-nothing settlement", "Controlled visibility".

## §6 Stack (black)
"The stack autonomous systems run on". A dotted vertical white line in the centre with numbered dark-grey cards alternating left and right: "01 Policy-enforced execution — Ridgeline Systems", "02 Persistent data — Tidevault", "03 Controlled access to encrypted data — Sealwright", "04 Protected compute, verified onchain", "05 Programmable liquidity", "06 Verifiable agent identity — RidgeNames". Diagram labels "@ridgelinesystems", "@ridgelinesystems", "0x67465432".

## §7 Word pattern (black)
Faint grey repeated words forming big letters: "Strata on Ridgeline Systems", "Ridgeline Systems // Strata", "// Strata on Ridgeline Systems".

## §8 For businesses / For autonomous systems (white, dotted grid)
For businesses: "Settle multi-step transactions without manual reconciliation." / "Attach policy to assets so rules hold wherever value moves." / "Move capital directly from settlement into liquidity and yield." / "Coordinate treasury, collateral, and compliance on shared infrastructure." / "Discover the Ridgeline Systems Stack". For autonomous systems: "Operate autonomously, constrained by rules." / "Act only within the policy attached to each asset." / "Settle complete workflows, never partial ones." / "See only the data they're authorized to access." / "Discover the Ridgeline Systems Stack".

## §9 Industry (black, dark cards)
"Industry transformation powered by Ridgeline Systems". "AI and agents": "Agents transact under policy, not supervision", "Coordinate financial workflows autonomously", "Settle in full, never in part", "Access only authorized information", "Explore Ridgeline Systems Stack for AI". "Capital Markets": "Control from issuance through settlement", "Run treasury and collateral on shared infrastructure", "Settle assets and payments together", "Set visibility by participant and role", "Explore Ridgeline Systems Stack for Capital Markets". "Decentralized Finance (DeFi)" (heading only).

## §10 Start building (white, three cards, blue buttons)
"Start building … with the right resources and support." "Start coding — Get started with Strata, the most powerful smart contract programming language." "Start earning — Get a wallet, claim Ridgeline Systems, and explore top apps." + "Get a wallet". "Start connecting — Join a global community of builders and collaborators."

## §8A Motion Table
| # | Trigger | Element | Motion | Status |
|---|---|---|---|---|
| 1 | Load / loop | Hero bars | Vertical bars wipe blue ↔ white | verified (duration not recorded) |
| 2 | Always | Logo row | Continuous marquee, ≈75px/s | verified |
| 3 | Click | "Get started" | Dropdown opens instantly | not verified |
| 4 | Hover | Stack cards | Border / arrow colour, .375s `cubic-bezier(.51,0,.08,1)` | from CSS |
| 5 | Scroll | Nav | Fixed, not sticky | from CSS |

## Responsive
Desktop observed only. Breakpoints 991 / 767 / 479 px; stack cards go single column and the H1 drops to 4em.

## What Does Not Exist
No sections below "Start building", no cookie strip, no login, no forms. Product names of stack cards 04 and 05 were hidden and stay blank.

## Build
Single `index.html`; CSS streaks for the hero; JS for the dropdown and marquee duplication.

## Verify
All copy above is present in order; the dropdown toggles; the marquee loops; reduced motion stops streaks and marquee.
