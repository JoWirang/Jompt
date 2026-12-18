# Ridgeline Craft — Nonprofit Social Science Consultancy (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds warm, colourful nonprofit consultancy sites with bold grotesque headings, a growing yellow circle, a pinned services block and accordions.

## Goal
Build a 1:1 replica of the Ridgeline Craft Institute homepage (fictional, https://ridgelinecraft.example), a 501c(3) nonprofit research, evaluation and capacity-building consultancy. One `index.html`, English copy verbatim.

## Rules
- Copy verbatim. The testimonial is summarised in the source spec; keep it short.
- Photos become labelled colour panels. No `<video>`, no external resources, generic font stacks (tight bold grotesque sans; small mono eyebrows).
- No loader, no cookie banner. The publications carousel does not auto-advance.
- Approximate palette: white #FFFFFF, cream #FAF6EF, navy #14264A, pale yellow #FDE68A, burnt orange #EA580C, sage #84A98C, sky #7DD3FC, pink #F9A8D4, olive #808000.

---

# Replica Specification

## §1 Identity
Ridgeline Craft Institute, nonprofit social science consultancy. English. Observed on desktop 1919×998.

## §2 Header (sticky, white)
Colourful asterisk logo with navy wordmark "Ridgeline Craft"; nav "What We Do", "Who We Are", "Publications & Resources", "Insights"; search icon; pill "Contact Us".

## §3 Hero
Eyebrow "Nonprofit Social Science Consultancy"; headline "Turning Data into Stories, Stories into Change" (fades/slides in on load); pill "Work With Us"; a large pale-yellow half circle rising from the bottom edge.

## §4 Intro and pillars
The half circle grows into a large circle as the intro scrolls in, with "We strengthen communities through research, evaluation, and capacity-building." Then "Data-Driven Insights. Meaningful Impact." and the link "About Ridgeline Craft". Four pillar cards with photo panels: "Nonprofit + Mission-Driven", "End-to-End Expertise", "People-Centered Methods", "Trusted by Mission-Driven Leaders".

## §5 Services (pinned)
Large orange block with a diagonal stripe pattern on the right and three accordion items "Rigorous Research" (open by default), "Evaluation", "Organizational Development". As you scroll the stripes change colour per service: orange, then blue, then green.

## §6 Our Areas of Focus
Eyebrow "OUR AREAS OF FOCUS"; heading "Ridgeline Craft partners with organizations across a wide range of sectors to address complex social challenges". Accordion: "Behavioral Health" (open), "Community Health", "Children & Families", "Economic Security", "Justice", each with a link "Our Approach to …".

## §7 Featured Projects
Eyebrow "FEATURED Ridgeline Craft PROJECTS", heading "Driving Impact", "View All". Six cards (EVALUATION): "Highplain Family Resource Centers Collective Evaluation", "Northmark State Opioid Response Evaluation", "Elevated Cedar City’s Community Resource Connection Hub Evaluation", "Larkin County Law Enforcement Assisted Diversion Evaluation", "Year Six Eastmark Peer Recovery Specialist Training Evaluation" (157 trainings, more than 1,200 participants), "Essential Elements for an Effective Pr…".

## §8 Featured Publications & Resources (carousel, 1 of 6)
Round prev/next arrows and six dots; about three and a half cards visible: "Family Justice Journal: ROI of a Rural Family Resource Center" (STUDY), "Alder County Youth Health & Well-Being Assessment Planning" (PLANNING, ASSESSMENT), "Summit Health and Dunmore County Community Health Needs Assessment", "Co-Response Evaluation Toolkit" (TOOLKIT), "Opioid Settlement Funds Planning & Prioritization Survey", "Trust-Based Philanthropy and Evaluation: A Conversation with Dana Marsh" (CONVERSATION).

## §9 Testimonial
Large navy quote, summarised: the evaluation and capacity building showed what worked and what didn't and helped the team become better stewards of funding by seeing results quarter by quarter. — Anna Wells, SOR Grant Coordinator (former), Eastmark Department of Behavioral Health.

## §10 Contact band, newsletter, footer
Cream band "Let’s make an impact together." with "Schedule a discovery session"; bordered cards "Interested in opportunities to join our brilliant team of experts?" ("Careers") and "Are you a consultant interested in partnering with us?" ("Contact Us"). Newsletter "Get our latest findings delivered to your inbox.", field "Work email*", navy "Subscribe" (disabled until an email is typed). Footer columns Services, Focus Areas, Learn, Innovations & Commitments, Connect. Bottom bar: large "Ridgeline Craft Institute", description "Ridgeline Craft Institute is a 501c(3) nonprofit social science consultancy that accelerates positive social change by supporting the public, nonprofit, and philanthropic sectors with integrated research, evaluation, and capacity-building services.", "P.O. Box 00000 Cedar City, ST 00000", "555-010-9422", "© 2025 Ridgeline Craft Institute. All rights reserved.", "Privacy Policy", "Terms & Conditions", "Evaluation Ethics", "Website by Jadeworks".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Hero headline | Fade/slide in | Verified | not measured; use 0.8 s |
| 2 | Scroll | Yellow circle | Half circle grows to full circle | Verified | scroll-linked |
| 3 | Scroll | Services | Stripe colour and active item change per service | Verified | scroll-linked, 0.4 s colour |
| 4 | Scroll into view | Sections | Fade/slide in | Verified | not measured; use 0.6 s |
| 5 | Auto | Publications carousel | No auto-advance | Does not exist | — |
| 6 | Hover | Links | Not tested | Not verified | 0.2–0.4 s |

## Responsive
Desktop only observed; stack grids below 900px.

## What Does Not Exist
Loader, cookie banner, video, carousel auto-advance.

## Build
One `index.html`, inline CSS and JS: scroll-driven circle and services, accordions, carousel arrows/dots, enable Subscribe on input. `prefers-reduced-motion` turns off fades and scroll animation.

## Verify
All copy matches; no `<video>`, no external requests.
