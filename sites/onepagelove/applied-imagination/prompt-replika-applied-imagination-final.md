# OrbitDesk 79 — Long-form Scroll Essay (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds scroll-driven editorial essays exactly as observed, with word-by-word reading reveals and a descending elevation counter.

## Goal
Build a 1:1 replica of "OrbitDesk 79", a long-form essay by Pell Santos for the fictional AI consultancy General Orbit Consulting (orbitdesk79.example), plus its Privacy Policy page as a second view. One self-contained `index.html`, inline CSS and JS, no external assets, no `<video>` or `<audio>`.

## Rules
- Copy essay text verbatim; lines that were cut off in capture stay cut off.
- Colours (described): pale blue sky with white clouds in the hero, then cream, sandy yellow and a mountain landscape as you scroll; essay text pale blurred grey turning crisp black. The Privacy page uses orange, cream and pale yellow with an orange top banner and orange pill button.
- Type: generic serif for the large essay headings and body, generic monospace for small labels (elevation, dates, section numbers). No named fonts.
- Images are drawn shapes, clouds and dotted textures only (CSS/SVG placeholders).
- No cookie banner on the essay; the cookie banner exists only on the Privacy view.
- Respect `prefers-reduced-motion` (show all words black, no blur, static background).

---

# Replica Specification

## §1 Identity
Essay hero heading shown as two large lines "OrbitDesk 79" with a wavy underline shape. "The breakthrough starts when we stop asking AI to work like us and start reimagining the work itself" / "AN ESSAY BY PELL SANTOS" / "AUGUST 2026" / "12 MIN READ" / "SCROLL" bottom right / "ELEVATION 30,000 FT" bottom left. Sky background with a small plane.

## §2 Opening essay
"I'm sitting on a Skyline Air flight, 30,000 feet in the sky, when I realize everything I'm doing right now with AI is incredibly stupid." followed by the opening paragraphs, then "People are not unlocking the true value of AI." / "They're burning themselves out with it."

## §3 Cost of misusing AI
Two illustrated labels: "WASTING DOLLARS" (parachuting suitcase spilling gold coins) and "WORKING HARDER" (burning trash can). "They're building a bunch of pilots that don't turn into anything."

## §4 From artificial intelligence to OrbitDesk 79
"Artificial Intelligence becomes OrbitDesk 79." / "I was sitting at my desk just last week..." Chart: "QUESTION ASKING" vs "READING" and "WRITING" (age 2 – 18, 0% – 100%) — "Question asking peaks at four, then falls away through childhood as reading and writing climb."

## §5 The future of work
"The future of work is changing." "Illustrative next-token probabilities" bars animating from 0% to "CHANGING 45%", "HUMAN 31%", "ALREADY 17%", "WEIRD 7%". "THE MOST LIKELY ANSWER IS RARELY THE MOST IMAGINATIVE ONE." Then "Companies are building entire teams around OrbitDesk 79 AI" / "But they're applying the wrong kind of AI." / "We're not thinking in systems." / "We're not thinking creatively." / "We're not thinking imaginatively."

## §6 02 / THE EXERCISE
"Design thinking is the right answer with the wrong name". Two paper cards: "GROUP 1" — "Draw a refrigerator" with buttons "Crumple the Group 1 sheet of paper" and "Pick up and draw with the fountain pen"; "GROUP 2" — "Stop food from decomposing" with "Crumple the Group 2 sheet of paper" and "Pick up the scissors and cut a sheet of paper". "And then I wait." / "And then I see it."

## §7 03 / BEHAVIOR CHANGE
"MAYA. A designer's framework for innovation." "I stole this idea from Raymond Lorne, the famous American designer." "MAYA:" / "Most advanced yet acceptable" / "Push people forward without losing them." Slider "Move between too familiar and too radical" from "Too familiar" to "Too radical", resting at 50.

## §8 Applying imagination
"300 people. One multibillion-dollar company. One very simple realization." "I would say, "An agent is just a text file. And a skill file is just a set of instructions."" … "The problem isn't laziness." / "The real problem is a lack of OrbitDesk 79 ." … "Human nature isn't changing. Technology is."

## §9 Contact and footer
"Looking to apply more OrbitDesk 79 in your company?" / "If this way of thinking resonates, I'd love to hear from you." Form fields "EMAIL", "MESSAGE optional", button "SEND IT" (non-functional). "PELL SANTOS" / "Follow along on Letterpost" / "More on OrbitDesk 79, AI, and putting creativity to work inside your business." / "SUBSCRIBE". "DESIGN BY THE HALFTONE", "© 2026 OrbitDesk 79 GENERAL ORBIT CONSULTING", "PRIVACY POLICY".

## §10 Second view — Privacy Policy
Tab title "Privacy Policy | General Orbit Consulting". Orange top banner "Get your personalized AI roadmap Learn More" with "X". Nav "OrbitDesk 79", "Services", "Process", "Why Us", "Case Studies", orange pill "Book a Call". "Privacy Policy" / "Effective Date: August 24, 2026" and sections "Information We Collect", "How We Use Your Information" ("We do not sell your personal information."), "Legal Bases for Processing (GDPR Compliance)", "Sharing Your Information", "Data Retention", "Your Rights", "Cookies and Tracking", "Security", "Updates to This Policy", "Contact Us" (General Orbit Consulting LLC, 12 Example Lane, Harbourton 00000, Northmere, hello@orbitdesk79.example). CTA "Meet us on a discovery call." Footer "SERVICES" ("AI Training & Fluency", "AI Workflow Assessment", "AI Adoption", "AI Mechanic"), "COMPANY" ("Process", "Why Us", "Case Studies", "Contact Us", "Careers"), "Brand Design & Development by Studio Lumen". Cookie banner: "By clicking "Accept", you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts. View our Privacy Policy for more information." with "Preferences", "Reject", "Accept".

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
|---|---|---|---|---|
| 1 | Hero fades in from near-white (sky, clouds, title) | load | Verified | not recorded |
| 2 | Essay words turn from blurred pale grey to crisp black as reached | scroll | Verified | not recorded |
| 3 | Background sky → cream → sand → mountains; clouds drift | scroll | Verified | not recorded |
| 4 | Fixed "ELEVATION" counter steps 30,000 → 28,600 → 24,500 → 23,200 → 12,200 → 6,800 → 0 FT | scroll | Verified | 0.42s lock per step |
| 5 | Future-of-work bars grow from 0% to final values | in view | Verified | not recorded |
| 6–7 | Group 1 crumple / draw buttons | click | Not observed (no visible change) | — |
| 8 | MAYA slider drag cue | idle | Not observed | 2.6s infinite nudge |
| 9–12 | Hovers, Group 2 buttons, form success, Privacy page motion | various | Not observed | form success 0.62s |

## Responsive
Only desktop was observed; keep the essay column fluid and hide the elevation label under 700px.

## What Does Not Exist
No video, no loader, no cookie banner on the essay view, no working form submission.

## Build
One `index.html`; JS drives the word reveal, background stages, elevation steps, bar growth and the Privacy view switch.

## Verify
- Elevation counter hits each listed value in order while scrolling.
- Bars end at 45 / 31 / 17 / 7%.
- Privacy view opens from "PRIVACY POLICY" and changes the tab title.
- No external requests, no `<video>`.
