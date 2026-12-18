# ClearLedger Studio — Developer-tools SaaS landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. Rebuild the ClearLedger Studio home page and pricing page (clearledgerstudio.example) so they match the source 1:1 in layout, copy, colours, demos and behaviour, without adding or "improving" anything.

## Goal
SaaS landing page for a cloud VM service: "A private computer for your agents". Categories: AI, Software, Development Tools, Technology, SaaS, Illustration. Colours: black/grey/blue. Hex values are visual estimates.

## Rules
- Copy text verbatim, including prices and counters.
- Do not invent FAQ answers, tab contents or comparison-table cells that were not recorded.
- Signature type pairing: a high-contrast display serif + monospace body (generic stacks).
- Add nothing: no preloader, no cookie banner, no dark mode, no video.
- Demos auto-play once when scrolled into view and are keyboard-operable.

---

# Replica Specification

## §1 Identity
ClearLedger Studio — clearledgerstudio.example. Flat multi-page site: Home, Pricing, Blog, Docs, Uses, About, Security, Terms, Privacy. Header: Product, Pricing, Blog, Docs, Uses, Log in, button "Start Building". Slim fixed left sidebar: Home, Pricing, Blog, Deploy, About, Source, Terms, Privacy. English only, light theme.

## §2 Palette
Paper-textured off-white #F4F1EA; teal-blue hero panel #2F6B7A; cream headline #F2EAD8; olive/khaki pricing panel #8A7D4F; grey-beige pricing cards #E8E4D8; black button #111111; text #1A1A1A; grayscale engraved wave illustration. Small radii, minimal shadows, notebook-binding motif (white dots + vertical rule) on panel edges.

## §3 Hero
Teal panel with dotted binding edge. Huge cream serif headline "A Private Computer for Your Agents." Monospace subhead. Black button "Try free with ChatAssist" and copy button "ssh clearledgerstudio.example" (shows "Copied"). Below: grayscale engraved ocean-wave illustration.

## §4 Demo sections
- "It's Just a Computer": one-shot count-up on entering view — "2 OF 50 VMS", "0.8 of 2 vCPU" grows to "7 OF 50 VMS", "1.6 of 2 vCPU in use", "3.2 of 4 GiB"; VM rows "kilo-kiwi", "leviathan-gateau", "alekhine-anchor", "+ 4 more". Buttons "Play again" (resets to "1 OF 50 VMS", "0.3 vCPU") and "+ New VM"; counter "0 OF 50 VMS · $15 / MO"; tabs SHARING / SECRETS / DISK; radio Private / Public. SHARING shows "You → clearledgerstudio.example → kilo-kiwi"; SECRETS shows kilo-kiwi → "LLM gateway" → "Model provider" ("holds no key", "key added", "integration llm (default)").
- "It's Just an API".
- "It's Just a Browser": "Play again", "0 OF 1 MESSAGES · FREE".
- "It's Just a Desktop".

## §5 Ownership
"It's Yours. Truly." table: "Run your own agents" / "6 CPU" / "512 GB of disk" / "16 GB of RAM" / "$15 / MO". Then "BYOK", a large comparison table, "The Only Computer That Stays Yours", "It's Yours. Truly. $15 / MONTH".

## §6 FAQ accordion
"What's a ledgerVM?", "How is this different from a cloud VM?", "What can I build with it?", "Which plans does clearledgerstudio.example offer?", "Do you offer an SLA?", "Is my computer private?", "How fast does it get set up?".

## §7 Footer
"Friends Don't Make Agents Use BigCloud." Links About, Security, Terms of Use, Privacy Policy.

## §8 Pricing page
Olive panel with giant cream serif "Pricing" and binding. Cards: Personal $15/mo, "7-day free trial", segmented 2/4/8/16 vCPUs = $15/$35/$75/$155, ✳ bullets. Work $75 struck → "$37.50/mo for first 3 months", Hourly/Monthly toggle, pool slider 2–512, "+$0.105/hour/pool". Enterprise "Custom", "VPC on BigCloud/SkyCompute, dedicated support". Show the computed total prominently.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Load | load | usable at once, no preloader | Verified |
| 2 | Idle | none | nothing moves | Verified |
| 3 | VM count-up | scroll into view | one-shot count-up ≤ 5 s | Verified |
| 4 | Play again | click | instant reset then replay | Verified |
| 5 | Tab switch | click | diagram swaps instantly | Verified |
| 6 | + New VM | click | counter increments | Verified |
| 7 | vCPU segmented | click | price updates live | Verified |
| 8 | Hourly/Monthly + slider | input | price updates live | Verified |
| 9 | FAQ | click | opens/closes answer | Verified |

## Responsive
On mobile the sidebar becomes a top bar with a menu button; panels stack full-width; tables scroll horizontally.

## What Does Not Exist
No video, audio, map, 3D or social embeds, no dark mode, no preloader, no cookie banner.

## Build
One HTML file with inline CSS/JS; the home page and a pricing section reachable from the sidebar. Engraved waves as inline SVG.

## Verify
- Headline, counters, prices and FAQ questions appear verbatim.
- Demos, tabs, radio, copy button, segmented control, toggle and slider all work by keyboard.
