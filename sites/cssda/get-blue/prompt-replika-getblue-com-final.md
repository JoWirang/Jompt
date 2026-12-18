# MetricFlow Lab — Adaptive Health & Longevity SaaS (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds dark, cinematic health-tech sites 1:1: a black hero with faint vertical grid lines and giant white type, scroll-pinned product mockups, a dotted step timeline and an interactive comparison table.

## Goal
Rebuild MetricFlow Lab (https://metricflowlab.example), a physician-developed AI platform that turns body data into daily actions, as one `index.html` holding the homepage plus the About page as a second view. Tab titles: "MetricFlow Lab | Adaptive Health and Longevity Platform" and "About - MetricFlow Lab".

## Rules
1. Copy text verbatim; do not fix typos or change capitals or punctuation.
2. Keep numbers exactly: "2:13 PM", "18%", "3g", "27 Minute", "11AM – 11:28AM", "10 Minutes", "3–5g", "14%", "63", "STEP 01"–"STEP 05", "01 / 03"–"03 / 03", "$1.8 billion", "31 years", "© 2026".
3. Do not complete cut-off content: the onboarding line "Your autonomic system isn't fully..." stays cut; the Lab Testing Platforms column shows only five values; the onboarding card and calendar are partial.
4. Add nothing: no prices, no pop-ups, no age gate, no extra pages. The cookie banner exists: bottom-left with only a Close X (no Accept button); once closed it becomes a small round cookie icon at the bottom right ("Cookie Preferences").
5. Colours: black page, white headlines, grey secondary text, a muted blue-grey accent ("Start Today" pill), faint vertical grid lines. Measured frequent values: #161616, #ffffff, #363636, #e5e5e5, #000000. Status icons: blue check circle and half-filled circle.
6. Fonts: generic stacks only — a neutral tight grotesque for headlines and body, a geometric mono for small labels. Do not make weights heavier than medium.
7. Photos are CSS-gradient placeholders (silhouetted runner against an orange sunrise in the hero, motion-blur sport photos in The Process, smiling man on a video call, three black-and-white founder portraits, a bar chart and a rock climber on About). No video tag: the hero video becomes an animated gradient.
8. Motion (durations not recorded on the source): hero headline fades in on load; chat bubbles and process steps slide in on scroll with the photo changing per step; the sticky header becomes a solid rounded black bar on scroll; comparison radio highlights the chosen column. Breakpoint 768px. Radii 2–3px except pills.

---

# Replica Specification

## §1 Identity
MetricFlow Lab — adaptive health and longevity platform. "Login" was not clicked; no forms were filled.

## §2 Header (sticky)
Top left: DNA-helix-like logo mark and "MetricFlow Lab". Centre: "The Process", "The Difference" with a small "+" below. Right: "Login", blue pill "Start Today", "Menu +". On scroll the header becomes a solid rounded black bar.

## §3 Hero
Black ground, faint vertical grid lines. Giant white "Clarity today" on the left and "Longevity tomorrow" indented to the right. Right-hand text: "MetricFlow Lab decodes your body's data into clear daily actions. Powered by physician-developed, evidence-based intelligence." Small round logo button at the bottom centre. Background: silhouetted runner against an orange sunrise over rocky ground.

## §4 Responsive AI
"Responsive AI that turns your data into clear, personalized daily guidance." Chat bubble: "Flow Coach 2:13 PM / Your 7-day deep sleep average is down 18%. Try 3g glycine before bed shown to improve sleep onset and slow-wave sleep quality."

## §5 Pinned feature rows
1. "Your always-on advisor decodes your data in real-time."
2. "Creates a custom, daily action plan." Mockup: "Based on your recovery, a 27 Minute Run fits today. Shall I add it to your schedule?" / pill "Yes, let's do it" / "Done! Keep it easy for the first 10 Minutes. I'll monitor it and guide you based on your body response." / schedule cards "+ Midday 11AM – 11:28AM / 27 Minute Run TO DO" and "Daily Meditation TO DO".
3. "Shows how daily actions shape your long-term health."
Mockup text for rows 1 and 3 was not recorded; do not invent it.

## §6 Onboarding card
"To personalize your plan": "Nature Practices", "Heat Exposure", "Cold Exposure", "Meditation Practices", "Breathwork Practice"; "Uploading your results"; "Your data is being processed to personalize your guidance"; "Connect your health data / Sync your wearables, upload your lab results, log your supplement stack"; "Generating & scheduling intentions..."; "Glycine intake (3–5g)"; "27 Minute Run Zone 2"; "Yes, please add them."; "Your data is now fully integrated. Deep sleep is 14% below target. Your autonomic system isn't fully...". Calendar days 1–15 and 26–31 marked "Open" or "Blocked"; metric "63" with "%".

## §7 Intro paragraph
Grey text: "Longevity is measurable, trainable, and optimizable. MetricFlow Lab's proprietary, physician-developed AI engine integrates your data in real time. It delivers clear, personalized daily guidance and access to world renowned performance optimization experts - allowing you to live better for longer."

## §8 The Process
Dotted vertical timeline "STEP 01"–"STEP 05" on the right, split-screen motion-blur photo that changes per step.
- STEP 01 "ESTABLISH" — "Your quantified baseline" — "Your quantified baseline — Start by mapping your full baseline. Complete a detailed virtual intake covering your history, goals, and lifestyle, then connect your wearables, labs, and supplements into one unified view."
- STEP 02 "PRESCRIBE" — "A protocol rooted in evidence" — "A protocol rooted in evidence — Receive a protocol built on evidence and tailored to you. Physician-developed recommendations are grounded in current research and calibrated to your data—so every decision is precise, relevant, and actionable."
- STEP 03 "EXECUTE" — "Built around your life" — "Built around your life — Put your plan into motion with a rhythm that fits your life. Habits are automatically built into your schedule. Timing, dosing, and frequency are tailored to your goals and capacity for sustainable progress."
- STEP 04 "MEASURE" — "See what's moving the needle" — "See what's moving the needle — Map your habits to your biomarkers with precision and see the impact of every action. Continue with the actions that deliver results and quickly remove what doesn't."
- STEP 05 "REFINE" — "A protocol that evolves with you" — "A protocol that evolves with you — Continuously refine your protocol as your life evolves. Your plan automatically recalibrates to changes in your biology and environment—adapting to travel, stress, and seasonality so you stay on track without starting over."
Coaching card under each step: "Schedule monthly coaching sessions with world-renowned performance optimization experts." REFINE bubble: "Done. Your recalibrated routine is set for today. Ready to go deeper? Work with a coach to sharpen your approach."

## §9 The MetricFlow Lab Difference
Radios "Concierge Medicine" (selected), "Wearable Devices", "Lab Testing Platforms", "AI Health Assistants". The MetricFlow Lab column is labelled "A NEW STANDARD". Rows (MetricFlow Lab | Concierge Medicine | Wearable Devices | Lab Testing Platforms | AI Health Assistants):
- "Coaching sessions" / "World-renowned performance experts": "Monthly" | "Primary model" | "No human coach" | "Add-on consults" | "No human coach"
- "Any wearable connected" / "Real-time, device-agnostic": "Any device" | "Inconsistent review" | "Their device only" | "Partial coverage" | "Manual entry only, no native sync"
- "Lab results & supplement stack" / "Upload via PDF, photo, screenshot": "Seamless upload" | "Physician-ordered labs" | "Partial coverage" | "Supplement suggestions" | "No continuity across uploads"
- "Precise daily habits" / "Dose, timing, frequency": "A habit is not just what you do. It's how much, when & how often" | "Visit cadence" | "Activity and sleep targets" | "Point in time" | "Generic unless user builds and maintains their own setup"
- "Plan recalibrates daily" / "Proactive, not reactive": "Daily check-in with Flow" | "Visit-based" | "Adjusts targets only" | "Point in time" | "Reactive only"
- "Map habits to biomarkers" / "See what's working, cut what's not": "See what's working, cut what's not" | "At visits" | "Composite score" | (not observed) | "User prompted"

## §10 CTA
"Build your roadmap to your best future." / arrow button "Click to book a Personalized Consultation" / newsletter email field and "Sign up for our newsletter".

## §11 Footer
Black with thin grid lines; logo mark; nav "Home", "About Us", "Insights", "FAQs", "Contact", "Press"; large white "Live better for longer"; bottom bar "Terms of Use", "Privacy Policy", "Cookie Policy" | "X", "Instagram", "LinkedIn" | "© 2026 MetricFlow Lab LLC. All rights reserved."

## §12 Cookie banner
Bottom left: "We use cookies and similar technologies to enhance your experience..." with link "Cookie Policy" and only a Close X. Collapsed state: round cookie icon bottom right, "Cookie Preferences".

## §13 About view
H1 "Built by physicians connecting science, performance, and technology". Founders (black-and-white portraits, each with "Read more"):
- "Pell Warrick, M.D." — "CEO and Co-Founder" — "Pell Warrick, M.D., is co-founder and CEO of MetricFlow Lab. A physician, technologist and performance scientist with more than 20 years in professional sports, the military and university athletics, he founded Stridewell Labs, acquired by Ringform, whose technology was adopted by more than 100 professional sports teams, military organizations and universities worldwide. His experience building adaptive systems that unify data, behavior and outcomes defines MetricFlow Lab's technical core and product vision. He is an avid surfer."
- "Corwin Calder, M.D., Ph.D." — "Co-Founder" — "Corwin Calder, M.D., Ph.D., FACS, FSSO, is a co-founder of MetricFlow Lab. A Eastbrook-trained practicing cancer surgeon and researcher, he is recognized internationally for advancing modern approaches to recovery, digital health and the science of wellbeing. As an endowed professor of medicine and innovation, he leads work using artificial intelligence for clinical prognostication, and his research spans surgical innovation, translational research and patient-centered cancer care."
- "Reid Callister" — "Co-Founder" — "Reid Callister is a co-founder of MetricFlow Lab. A telecom executive, private equity investor and operator with a track record of building and scaling high-growth companies, he co-founded Basalt Telecommunications and, as its longtime chief operating officer, helped grow it into a $1.8 billion market leader. As a principal at Northpine Equity Partners, he invests in disruptive technologies across telecom, AI and emerging markets, including Cartloop, Skyrill and Trailtrak. He has not missed a workout in 31 years."
Story: "We lived the same frustration. Medicine offered partial answers. Data offered metrics. Performance science offered optimization. But none of it connected to the simple question people face every morning: What should I actually do today?" / "So we built the tool we wished existed."
Values: "Time" 01 / 03 — "MetricFlow Lab turns time spent on health into time earned for life. Connecting intentions to actions and actions to outcomes removes the false tradeoff between healthspan and enjoyment. This helps people live better today and invest in their future selves." | "Agency" 02 / 03 — "Health is a choice lived daily. MetricFlow Lab empowers individuals to own their decisions. Every recommendation is rooted in clinical evidence and adapts to each person's habits and variability, making progress tangible." | "Clarity" 03 / 03 — "The MetricFlow Lab platform helps you make sense of your unique patterns. Our solution shows what's shifting, what's steady, and which habits are worth keeping to improve your health."
Images: bar chart ("Exercise showing daily exercise minutes with highest on Saturday and lowest on Monday") and rock climber. "Discover our insights designed to help you take action." with button "Discover Insights". Then the same CTA and footer.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Hero headline and background fade in | Load | verified | not recorded |
| 2 | Chat bubble slides in (pinned) | Scroll | verified | not recorded |
| 3 | Process steps slide in, photo changes per step | Scroll | verified | not recorded |
| 4 | Comparison column highlight | Radio click | verified | not recorded |
| 5 | Header becomes rounded black bar | Scroll | verified | not recorded |
| 6 | Hero video playback | Load | unverified | not recorded |
| 7 | Lower comparison rows | Scroll | unverified | not recorded |
| 8 | Onboarding card and calendar | Scroll | unverified (partial) | not recorded |

## Responsive
Only desktop observed. Under 768px: hero lines stack left-aligned, the process photo sits above the steps, the comparison table scrolls horizontally.

## What Does Not Exist
Prices, pop-ups, age gate, purchase flow, login flow, completed onboarding text, sixth Lab Testing Platforms value.

## Build
One `index.html`, inline CSS and JS. "About Us" and the logo switch views. Radios swap the compared column. IntersectionObserver drives step activation and reveals, with a 1.4s fallback. `prefers-reduced-motion` disables motion.

## Verify
Hero split headline; Flow Coach bubble; five steps; comparison radios change the second column; cut-off texts kept; cookie banner with only X; About view with three founders and three values; no external requests.
