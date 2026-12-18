# Rule & Space Systems — Global Digital Recruitment Agency (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold, friendly agency sites with huge tight sans headlines, pastel pill buttons, rounded cards and a case-study carousel.

## Goal
Build a 1:1 replica of the Rule & Space Systems home page (fictional, https://rulespacesystems.example): a global digital recruitment agency based in London. One `index.html`, home page only. English copy verbatim where quoted; summarised copy stays summarised.

## Rules
- Palette (visual estimates): charcoal #1A1A1C (hero, footer), white #FFFFFF, pale blue-grey #E9EDF2 (sections), lilac #B7A6E8 ("HIRE TALENT", accent), mint #BFE8CF ("FIND A JOB"), peach #F6D9C4 (closing gradient), grey #6B7280 (secondary text). Terminal tokens: text #1b1b1f, purple #9787fa, mint #89f0ca, card #f0f1f8.
- Type: very large, bold, tightly tracked sans-serif headings (H1 about 122px on wide desktop); small capital eyebrows; regular body. Generic font stacks. Rounded cards (10px), pill buttons (30px radius).
- The source shows a cookie dialog bottom left on every page ("We value your privacy …", "CUSTOMISE", "REJECT ALL", "ACCEPT ALL"); build it; buttons close it.
- The carousel is manual (Previous / Next); no autoplay, no count-up, no loader, no video. Photos are labelled CSS placeholders. No external resources.

---

# Replica Specification

## §1 Identity
Rule & Space Systems, global digital recruitment agency (London). English. Desktop 1919×998 observed.

## §2 Header
Logo (stacked circles + "Rule & Space Systems") top left; lilac pill "HIRE TALENT", mint pill "FIND A JOB"; top right a white pill "MENU" with hamburger, a user icon with caret, a globe icon with "EN" and caret.

## §3 Hero
Charcoal background with a mosaic grid of portrait photo placeholders. Eyebrow "THE BEST BUSINESSES ARE BUILT BY THE BEST PEOPLE". H1 "We build remarkable teams", sub-line "Globally Connected. Personally Focused." Intro: Rule & Space Systems helps ambitious technology, consumer, media and agency businesses build remarkable teams.

## §4 Case Studies / Featured Customer Stories
Light background, horizontal carousel with "Previous" and "Next":
- Ledbury House — 84 hires made, 5:1 interviews to placement (Permanent Hires).
- Oakhurst Agency — 280 hires made, 2.5:1 interviews to placement (Contract & Freelance, Creative Agencies).
- Sunvale Ads — 40 hires made, 5:1 interviews to placement (Permanent Hires, Ad Technology, Media Owners).
- Fintide Home — 87 hires made, 1.9:1 1sts to placement (Contract & Freelance, Consumer).
- Vervel — 2 hires made, 100% fill rate (Executive Search, Ad Technology).
- OMNIA Group UK — 750+ hires made globally, 1.79:1 CVs sent to first interview (Permanent Hires, Media Agencies).

## §5 Globally Connected
"GLOBALLY CONNECTED. PERSONALLY FOCUSED." Summary: the team is based around the world and invites visitors to meet at an office, an event or a nearby coffee shop. Link "CONTACT US".

## §6 Our Services
"Our Services". Summary: over two decades, thousands of A-players placed, from C-suite and C-minus-one to freelancers and emerging leaders. Items: "Rule & Space Systems Executive", "Permanent Hires", "Contract & Freelance", "Statement of Work".

## §7 Founder
Eyebrow "AN EVER EVOLVING DIGITAL LANDSCAPE", heading "The way businesses recruit talent is changing". Summary: success depends on people as industries and technology evolve; hiring exceptional talent starts in the boardroom. Attribution "ED HALLOWAY, CEO & FOUNDER". Stats: "94%" — "Of employees say they would stay longer with an organisation that invests in their learning and growth."; "x2" — "Companies that invest in employee development are twice as likely to meet their business goals."; "10%+" — "Increase in productivity is typically achieved when teams receive consistent, high-quality training."

## §8 Ready to roll
Gradient panel lilac → mint/peach: "READY TO ROLL?" / "Discover digital talent or plan your next move", black pill "HIRE TALENT", mint pill "FIND A JOB".

## §9 Footer
Black. "BROWSE": Upload A Vacancy, About Us, Meet The Team, Case Studies, Insights, Contact. "SOCIAL": LinkedIn, Instagram. "LET'S TALK": UK: 020 0000 0101, hello@rulespacesystems.example, US: 555 010 0199, hello@rulespacesystems.example. "© 2026 Rule & Space Systems", "Web Design by Kilnworks", Privacy Policy, Terms & Conditions, Diversity & Inclusion.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Scroll | Sections | Fade up on entering viewport | Verified | 800 ms cubic-bezier(0.165, 0.84, 0.44, 1) transform + 800 ms ease opacity |
| 2 | Click Previous / Next | Case carousel | Slides one card | Not verified | not recorded |
| 3 | Click | MENU / user / language dropdowns | Open panel | Not verified | 400 ms ease |
| 4 | Load | Loader, hero video, autoplay, count-up | None | Does not exist | — |

## Responsive
Only desktop observed. H1 steps down to ~102px under 1280px and ~62px under 670px; grids collapse to one column under 1000px.

## What Does Not Exist
No prices or fees, no loader, no video, no carousel autoplay, no count-up, no award badge.

## Build
Single self-contained `index.html`, inline CSS/JS, CSS placeholders for photos, manual carousel, IntersectionObserver fade-up, `prefers-reduced-motion` honoured.

## Verify
Quoted copy verbatim; no external requests; carousel buttons move the track; cookie dialog closes.
