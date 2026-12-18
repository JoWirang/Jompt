# Clearway West — Ocean Awareness Campaign One-Pager (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, cinematic single-page campaign sites: a black preloader, giant condensed all-caps display type, numbered chapters, coral and blue fish silhouettes floating over deep-blue glows, and a closing headline wider than the viewport.

## Goal
Build a 1:1 replica of Clearway West, a fictional non-commercial one-page campaign about human damage to the ocean. One `index.html`. English copy verbatim. The nav items are in-page anchors, not separate pages; "Garbage" scrolls to chapter 01.

## Rules
- Copy every quoted string verbatim, including the run-together words exactly as on the source: "100,000MARINE", "tons ofplastic", "into theocean", "thelives", "ordiscarded", "DISCHARGED INTOTHE", "TOXIC CONDITIONSFOR", "BEONTHE", "DOSOMETHING". Do not fix the spacing.
- The paragraph "Every year, approximately 8 million tons ofplastic are thrown into theocean, equivalent todumping ga…" stays truncated; do not complete it.
- Preloader: a black screen "FEEL THE CARE FOR THE OCEAN" with fish and coral, hidden automatically after 2.5s (terminal-measured timeout used as the build stand-in).
- Fish silhouettes are built static (drift timing per element unproven). Sections are built in their final, fully visible state.
- The header is not fixed. No cookie banner, no modal, no Privacy Policy link, no forms.
- Colours: black #000, coral #ff8562 / #fa876b, blue #2015ff, red #f00, white. Display sizes 120px / 96px / 65px; small text 8–18px. Fonts: a geometric sans for display and a neutral grotesque for body; generic stacks only. Container max-width 1200px.
- A vertical "S. Honors" badge sits on the right edge.

---

# Replica Specification

## §1 Identity
- Site name "Clearway West"; dark ocean campaign; English.

## §2 Preloader
- Black screen with "FEEL THE CARE FOR THE OCEAN", fish and coral; gives way to the hero.

## §3 Header / nav
- One row, not fixed: "Garbage", "Species Tragedy", "Toxic Waters", "Coral Reefs", "Rescue" (anchors to chapters 01–05).

## §4 Hero and intro
- Giant title "Clearway West" with a red/coral whale and fish silhouettes.
- "IT IS CRUCIAL THAT WE TAKE IMMEDIATE ACTION TO PROTECT OUR OCEAN" / "for the well-being of future generations".

## §5 01 Big dump
- "01 Big dump", "OCEAN TURNS INTO A DUMP", "MORE THAN 1 MILLION SEABIRDS AND 100,000MARINE MAMMALS DIE DUE TO PLASTIC POLLUTION" (a seagull placeholder partly overlaps it), "HUMAN WASTE ENGULFS WATER SPACES", "Every year, approximately 8 million tons ofplastic are thrown into theocean, equivalent todumping ga…", "Each plastic bottle, thrown on the shore ordiscarded from a ship, threatens thelives of marine animals."

## §6 02 Species Tragedy
- "02 Species Tragedy", "HOW SPECIES LOSS THREATENS OCEAN LIFE", "EVERY YEAR, MORE AND MORE MARINE SPECIES DISAPPEAR. OVER THE PAST 50 YEARS, ABOUT 90% OF LARGE FISH SUCH AS TUNA, SWORDFISH, AND WHALES HAVE BEEN DESTROYED DUE TO OVERFISHING", "Moreover, over 80% of all marine plants and animals live in coastal areas, which are excessively exploited by humans, leading to the disappearance of their habitats and to their extinction."

## §7 03 Toxic Waters
- "03 Toxic Waters", "POISONED", "THINK ABOUT", "EACH YEAR, ABOUT 13 MILLION TONS OF PLASTIC AND CHEMICAL WASTE ARE DISCHARGED INTOTHE OCEAN CREATING TOXIC CONDITIONSFOR MARINE ORGANISMS, MARINE ANIMALS AND HUMANS WHO EAT SEAFOOD".

## §8 04 Lost treasures
- "04 Lost treasures", "DESTRUCTION OF CORAL REEFS", "OVER THE PAST 30 YEARS, ABOUT 50% OF ALL CORAL REEFS HAVE ALREADY BEEN DESTROYED OR SEVERELY DAMAGED", "EVERY YEAR WE LOSE ABOUT 1% OF THE REMAINING REEFS", "Coral reefs are one of the richest and most diverse ecosystems on Earth, but they are on the brink of extinction."

## §9 05 Action for rescue
- "05 Action for rescue", "TOGETHER WE CAN SAVE THE OCEAN", "01 PARTICIPATION IN VOLUNTEER PROGRAMS", "02 REDUCE PLASTIC CONSUMPTION", "03 WASTE SEPARATION".

## §10 Closing and footer
- Giant "OUR ACTIONS CAN DETERMINE THE FUTURE OF OUR PLANET", wider than the viewport and clipped at both edges; "NEXT TIME YOU'LL BEONTHE OCEAN, DOSOMETHING WITH CARE FOR IT".
- Footer: "DESIGNED WITH A LOT OF LOVE FOR THE OCEAN", "MIRA VALENKO", "The site was developed for non-commercial purposes by web designer and scuba diver", "Made on a site builder".

## §8A Motion Table
| # | Trigger | Element | Duration | Easing | Status |
|---|---|---|---|---|---|
| 1 | Auto | Fish silhouettes drift | not recorded (built static) | not recorded | Unverified |
| 2 | Load | Preloader hides | not recorded (2.5s stand-in) | n/a | Unverified |
| 3 | Scroll | Chapter reveal and giant closing text | not recorded (terminal 0.7s cubic-bezier(.22,.65,.2,1)) | not used | Unverified |
| 4 | Hover | Nav "Garbage", "Rescue" | no visible effect (terminal opacity .2s/.5s) | n/a | Unverified |

## Responsive
- Only desktop was checked. Breakpoints in CSS: 480px, 640px, 959px, 1024px; scale display type down fluidly on small screens.

## What Does Not Exist
- No fixed header, cookie banner, modal, Privacy Policy link, forms, video or separate pages.

## Build
- One self-contained `index.html`, inline CSS and JS, inline SVG fish/whale/coral, prefers-reduced-motion skips the preloader; no external requests.

## Verify
- Preloader hides after 2.5s; nav anchors scroll to each chapter; run-together words remain; the closing line is clipped at both edges.
