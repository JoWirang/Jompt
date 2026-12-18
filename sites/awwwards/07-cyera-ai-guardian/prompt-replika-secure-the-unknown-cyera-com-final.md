# Northstack Plus — Game-Like Security Microsite (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds story-driven interactive microsites: pinned stage journeys, small canvas or SVG minigames and calm white cards.

## Goal
Build a 1:1 replica of "Northstack Plus | Northstack Plus", a fictional one-page journey about securing AI through three worlds: Discover, Govern, Protect. One `index.html`. English copy verbatim.

## Rules
- Copy text exactly, including the typo "let's" and the two texts that stop without an ending ("…Northstack Plus ensures your" and "…corporate or personal accounts").
- Stages are one-way: scrolling back never returns to an earlier stage.
- Header only: no footer, side dots, modal, cookie banner, audio or score counters.
- "Visit our website", "Request asset", "Sign up for a demo" and "← Discover another planet" have no destination. "Request a demo" opens https://northstackplus.example in a new tab.
- Do not draw scene art. Every 3D scene is a labelled image placeholder saying what belongs there. Game pieces are simple interface shapes.
- Only #441363 and #6D2D93 are known hex values; describe other colours by name. Generic fonts; no external requests.

---

# Replica Specification

## §1 Identity
Northstack Plus — https://northstackplus.example. By Parallel Orchard. SOTD 11 November 2026, 7.52/10; DEV 7.84/10 (do not show scores on the page).

## §2 Header (every stage)
Left "Northstack Plus AI Warden" with a small ring mark, rounded lowercase feel. Right "Visit our website" and a white pill "Request a demo".

## §3 Loader
Solid violet, wordmark, floating shards, "Loading", a thin progress line; cuts to the hero without fade.

## §4 Hero
"AI is uncharted territory." then "Know Your Data. Control Your AI. Northstack Plus." fade in, with a black pill "Begin Your Mission →", "Skip" bottom-right, thin progress line. Scene placeholder: violet-to-lilac sky, dark faceted terrain, green boulder, bobbing glass pod.

## §5 Cinematic intro (auto, 5 steps; "Skip" advances exactly one)
"AI is uncharted territory." / "AI is uncharted territory. No one has a map. No one has explored its edges. But every company has to cross it." / "AI is uncharted territory. Your Mission" / "Secure your organization's AI future." / "With AI Warden you can confidently navigate every part of this journey."

## §6 Worlds carousel (scroll, loops; only "Explore" leaves)
"Three worlds await" / "Select a world" / "Swipe to explore the worlds", three dots (done = check).
1. "World 1 of 3" — Discover — "How can I know AI's footprint?" — "AI security starts with visibility"
2. "World 2 of 3" — Govern — "Should AI access this data?" — "How to secure AI without slowing down adoption"
3. "World 3 of 3" — Protect — "Can AI be stopped from accessing sensitive data?" — "Blocking AI threats in real-time"

## §7 World card, title zoom, exploration
Card per world with "Explore":
- "What AI is deployed in my environment?" — "AI security begins with this fundamental question. Learn how AI Warden provides visibility into what AI you have and the data it's accessing." Labels "Data Leakage", "Shadow AI", "Rogue Agents".
- "Should AI access this data?" — "If your AI is deployed with flat permissions, your data is at risk. AI Warden is the platform to scale AI securely." Labels "Data Overreach", "Weak Access Controls", "Agent Abuse".
- "Can you block dangerous AI actions?" — "AI adoption is accelerating and security teams are struggling to keep pace. With AI Warden, you enforce the right guardrails to ensure your data stays safe." Labels "Leaking Data in Public AI", "AI Specific Attacks", "Identify Blind Spots".
Then a giant translucent world name; one scroll lands in exploration: "Find the data particle" / "Move your mouse to look around." Mouse pans the view; the stage is locked until a glowing object is clicked.

## §8 Briefing cards
- Discover / Rogue Agents: title "Rogue Agents" — "76% of leaders say autonomous agents are the hardest to secure. Northstack Plus lets you monitor agent actions and apply the right guardrails at every data interaction." "Begin", "Skip Game".
- Govern / Agent Abuse: title "Identify Blind Spots" — "AI is introducing new identities - agents, machines, delegated users, etc - that is breaking traditional protocols. Northstack Plus ties every data access event to the right identity regardless if it's human or AI." "Begin", and "Skip Game" as plain text.
- Govern / Data Overreach: "2 out of 3 of organizations report that AI tools pull more data than is required. Northstack Plus ensures your"
- Protect / Identify Blind Spots: title "Agent Abuse" — "AI agents running without guardrails can escalate a small misconfiguration into a major security incident. Northstack Plus enforces guardrails that understand data sensitivity, observe behavior in context, and intervene precisely when risk emerges." "Begin", "Skip Game".
- Protect / AI Specific Attacks (Close only): "Organizations are scrambling to defend against a new category of attacks that target AI models, workflows, and infrastructure. Northstack Plus detects AI prompts and actions to block malicious behavior related to your data."
- Protect / Leaking Data in Public AI (Close only): "Shadow AI is widespread and the barrier to access is low. AI Warden identifies AI tools used in the browser, maps each to user identities, and reveals connected corporate or personal accounts"
- Other locations were not observed: show "[Briefing not observed]".

## §9 Challenges
- Compass: "Stop at the right moment." / "Tap to stop" / "Skip". Needle rotates; stopping inside a purple arc scores one of 3 rounds, otherwise "Failed" and reset.
- Constellation: "Draw constellation" / "Connect the white stars to secure the green data inside." / "Skip". Drag star to star along the dashed outline as one continuous path; 3 rounds.
- Defense: "Move the shield to defend the crystal" / "Keep defending" / "Skip". A green arc follows the mouse angle; rocks fly in; a hit cracks the crystal, shows "Failed" and restarts. Do not invent a success screen.

## §10 Completion and end cards
Govern only: "Governance Complete" — "AI security must keep up with innovation. AI Warden helps you scale." Then three cards per world and the pill "Explore other terrains":
- Discover: "One Platform to Discover All AI" — "AI Warden doesn't just find AI. It combines the deep data context of DSPM with purpose-built controls of AI-SPM so you secure your AI future with confidence." / quote "As we roll out AI, Data Intelligence is a foundational item for us to make sure to have the proper processes and policies to effectively govern the AI. Prior to Northstack Plus we didn't have the ability to manage this. … It's huge!" — Devon Ashby, Sr. Director/CISO at Motorline / "Further Reading" — "Want a framework and best practices for laying a foundation for AI security? Download the "AI Security Field Guide" e-book." "Request asset".
- Govern: "Approve AI Confidently" — "Ensure safe AI adoption by connecting tools with data, identities, across every AI touchpoint, all in one platform." / "The speed and scale of AI-driven threats are threatening to outpace traditional security approaches. Northstack Plus is providing the clarity and control needed to protect data in real-time. Their unprecedented growth is no surprise—businesses can't afford to be blind to their data risks anymore." — Hal Brenner, CISO at TeleNova / "Further Reading" — "Want to learn more about AI Warden? Download the "Safe AI Starts with Safe Data" whitepaper, which discusses why Northstack Plus is uniquely suited to secure this next technology era."
- Protect: "Real Time Blocking" — "AI security that prevents attacks from taking place, powered by an AI-brain that let's you focus on what matters most." / "Implementing the Northstack Plus data governance solution has significantly improved our visibility and control over sensitive data, helping us address compliance gaps, reduce data sprawl, and enforce consistent security policies across the organization." — Owen Marsh, CISO at Harbor Ledger Systems / "Further Reading" — "Want to learn more about AI specific security risks? Read our report "When AI Security Risks Become Reality" to learn about the most common attack paths."
After all three worlds the pill reads "Mission complete!".

## §11 Finale
"Mission complete!" / "Ready to see it live?" / black pill "Sign up for a demo" / white pill "← Discover another planet", over a placeholder of the pod drifting in dark space.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Loader line then hard cut | load | verified |
| 2 | Sequential hero text, gentle bob | load, idle | verified |
| 3 | Five-step intro | click | verified |
| 4 | Looping carousel | scroll | verified |
| 5 | Fly-through zoom into cards and title | click | verified |
| 6 | Mouse-look pan | mouse | verified |
| 7 | Briefing card slides up | click | verified |
| 8 | Three minigames | click, drag, mouse | verified |
| 9 | Constellation round 3, Defense success | — | unverified |

With `prefers-reduced-motion`: no bobbing or zoom; the intro waits for "Skip".

## Responsive
Only desktop was verified. On narrow screens stack the end cards and keep all controls on screen.

## What Does Not Exist
Footer, audio, forms, popups, cookie banner, login, prices, pagination, search, language or theme toggle.

## Build
One `index.html` with a stage state machine, SVG/canvas minigames and placeholder scenes.

## Verify
- Loader to finale is reachable; each challenge has "Skip"; the pill changes after three worlds.
- No external requests.
