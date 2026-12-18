# VergeCloud Press — AI Research Lab Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds AI product landing pages exactly as observed, without redesigning or inventing anything.

## Goal
Build a 1:1 replica of the VergeCloud Press homepage (vergecloudpress.example), a fictional applied research lab that ships open-weight language and decision models. Black hero, white lower sections, orange accents. One `index.html`, English copy verbatim.

## Rules
- Copy text verbatim. Do not add pages, prices, testimonials or sections.
- No photos or video: the large landscape image is a dark teal/grey CSS gradient panel. No `<img>`, `<video>`, `<audio>` or external files.
- Generic sans-serif stack; monospace for the terminal demo.
- Buttons and links lead nowhere verified: use `#`.
- Respect `prefers-reduced-motion`. No loader, cookie banner or pop-up (none exist).

---

# Replica Specification

## §1 Identity
- Name: VergeCloud Press. Tab title: "VergeCloud Press". Language: English.
- Type: landing page of an applied research lab — open-weight language models and tools for production AI.
- Palette (visual estimates): black hero #000, white text, orange accent #ff6a1a (buttons, rotating word, announcement bar), white lower sections, light grey cards.

## §2 Announcement bar and header (both sticky)
- Orange bar at the very top with a black "NEW" badge: "Meet the new KITE family of decision models. ↗".
- Black header: star-like mark + "VergeCloud Press"; nav "Products ⌄", "Research", "Docs", "Blog"; right: outlined "Log in", orange "Create account". Both bars stay visible while scrolling.

## §3 Hero
- H1 "Building [rotating word] models at the frontier"; the rotating word is orange and types in/out. Observed words: "decision", "open weight", "customized". Start on "decision".
- Copy: "VergeCloud Press is an applied research lab building open weight language models and tools for production AI."
- Orange button "Get started ↗".
- Stats under "COMMUNITY LOVE FOR OUR OPEN MODELS": "55M+" Model downloads on ModelHub; "6.7K+" CodeHub stars; "1.1B+" End users.

## §4 KITE launch
Pill "NOW AVAILABLE"; heading "Meet the new Pareto frontier for decision models"; copy "Five KITE decision models from 0.4B to 27B. All open weight."; link "Explore the KITE models". Behind it a large still image of misty mountains and water in dark teal and grey.

## §5 Training Agent
Label "TRAINING AGENT"; heading "An autonomous agent for end-to-end post training"; copy "Describe your goal. The VergeCloud Press Training Agent handles research, data preparation, training, and evaluation to deliver your own customized model."; "Learn more →". Five steps:
1. "Training plan" — "Researches your task and constraints, selects a base model, and proposes a training plan for your approval."
2. "Data engine" — "Finds, curates, and generates training data. Builds a separate evaluation set before training begins."
3. "Experiment" — "Runs SFT or RL experiments in parallel and uses the results to refine the data and training strategy."
4. "Evaluation" — "Compares candidates against the baseline on held-out data, checks for regressions, and selects the strongest checkpoint."
5. "Model delivery" — "Delivers the selected checkpoint, training data, and a report explaining the experiments and results."

## §6 Coding-agent demo
Labels "YOUR CODING AGENT" and "VergeCloud Press MCP CONNECTED". Dark terminal titled "~/finance-model" and "VergeCloud Press · MCP". Prompt: "Use VergeCloud Press MCP to post-train a model for financial reasoning over filings and tables. Beat the base on FinBench and TabBench." Replies: "I'll check the VergeCloud Press catalog and spend, then submit the goal.", "Goal submitted. Two decisions only you can make:", "VergeCloud Press's plan · nothing trains until you approve", "Data engine running…", "Running experiments…", "Evaluating candidates…", "FinBench 15.9 → 59.2", "TabBench 19.0 → 56.6", "ConvFinBench 15.0 → 57.3 unseen", "Report saved: training-report.md ↗". Caption "Illustrative session. Scores from the published Nimbus 3.5 Lightning Finance run."

## §7 Case study, models, KITE family, demos, news, CTA, footer
- Case study: "CASE STUDY", "Nimbus 3.5 Lightning, with Norvale ↗"; stats "+43.4" FinBench points over base, "<10 h" Prompt to two production models, "3B" Active parameters, open weights.
- Models: label "MODELS", heading "Models from our lab", copy "Open-weight language and decision models for structured decisions, information extraction, and domain-specific reasoning. Access models through the VergeCloud Press API or download the weights.", "Explore all models →". Items "01 KITE" — "The thinking decision model: structured choices, confidence scores and reasoning for difficult decisions."; "02 KESTREL"; "03 Specialist LLMs".
- KITE family: label "DECISION MODELS - KITE FAMILY"; sizes "KITE 0.4B", "KITE 0.8B", "KITE 2B", "KITE 9B", "KITE 27B"; copy "The family of decision models, from 0.4B for the edge to 27B for the hardest choices. Structured decisions with calibrated confidence and reasoning." Leaderboard: #1 VergeCloud Press KITE v1.2 73; #1 Orrin Drax Max v1.1 73; #1 Lowline LoSnap 1.2 73; #2 Basetide Mastodon 27B 71; #2 Fluxa AI f1-ultra 71; #3 Quandary Decider v1.2 70; #4 Basetide Tusker 9B 66; #4 Typewell Jevo 1.14 66. Source "Benchmark Atlas Decision Index v2.1, November 11, 2026 snapshot."
- Demo library: "DEMO LIBRARY", "What will you build?", "Demos built with KITE and KESTREL for browser agents, robotics, games, simulations, and more.", "Demo library →"; cards BROWSER USE / Book a flight, SIMULATION / Land a flight at Bayport, ROBOTICS / Robot navigation, GAMING / Word-grid solver.
- Latest news ("All updates"): featured "MODEL RELEASE", "NOVEMBER 5, 2026", "KITE family: The new Pareto frontier for decision models", "From 0.4B to 27B decision models. All SOTA. All open weight.", "Read the announcement"; side list "MODELS & RESEARCH": "01 KESTREL2.5" Multilingual extraction and classification; "02 VergeCloud Press × Norvale" Customized models for finance and healthcare; "03 Fine-Tuning Norvale Nimbus 3.5 Super VL" Technical insights behind the models we build.
- CTA: "Inference and post-train open weight models" — "Inference and post-train language and decision models, all via one API." — "Get started".
- Footer: "Products" (Training Agent, VergeCloud Press Platform ↗, Training API, Models, KESTREL2.5, Demo Library); "VergeCloud Press" (Research, Norvale Collaboration, Blog, Careers, Privacy Policy, Terms, Trust & Safety); "Connect" (Worknet, X, Clipstream, Threadboard, ModelHub). Newsletter "Subscribe to our newsletter" — "Get the latest updates on model releases, product news, and research." with an "Email" field and "Subscribe". Legal line "VergeCloud Press Inc. ("VergeCloud Press") develops specialized AI models and provides APIs designed to support structured data extraction, classification, reasoning, and production AI workflows." then "2026 VergeCloud Press Inc." / "All rights reserved".

## §8A Motion Table
| # | Motion | Trigger | Duration | Status |
|---|---|---|---|---|
| 1 | Rotating/typing word in the H1 | load, loops | not measured | verified |
| 2 | Announcement bar and header stay fixed | scroll | — | verified |
| 3 | Products dropdown, newsletter submit | click | — | not verified — do not build |
| 4 | Loader, cookie banner, video, pop-up | — | — | not present |

## Responsive
Only desktop was observed. Stack all grids to one column under 768px; keep both sticky bars.

## What Does Not Exist
No hero photo or video, no loader, cookie dialog or pop-up, no address, email or phone in the footer, no pricing (the /pricing route is a generic 404).

## Build
One `index.html`, inline CSS and JS: sticky bars, typing word loop, gradient landscape panel, terminal mock, leaderboard bars.

## Verify
- Section order: bar, header, hero, launch, training agent, demo, case study, models, KITE family, demos, news, CTA, footer.
- No external requests; reduced motion freezes the H1 on "decision".
