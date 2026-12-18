# VantageGrid Prime — Developer Documentation Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds quiet, single-column developer docs exactly, including their live demos.

## Goal
Build a 1:1 replica of the VantageGrid Prime overview page — fictional docs for a toolbar that turns UI annotations into structured context for AI coding agents — as ONE self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`, no `<img>`). Language: English.

## Rules
- Copy text verbatim. Do not add pages, prices, stats or testimonials.
- Layout is a LEFT SIDEBAR plus one article column — there is no top header bar, no announcement bar, no loader, no cookie dialog.
- Generic font stacks only (sans for text, monospace for code).
- The download count is a live counter; never show it as a fixed statistic — tick it upward with small random increments.
- Verified motions: live counter, hero demo frame change (pin 3 hides, annotation box appears), "Animation pause demo" bar (1.4s ease-in-out infinite alternate, measured). Demo cursor moves use 0.35s cubic-bezier(0.4,0,0.2,1) (measured).
- Respect `prefers-reduced-motion` (stop the bar and the demo loop).

---

# Replica Specification

## §1 Identity
- Brand "VantageGrid Prime" (vantagegridprime.example), tab title "VantageGrid Prime". Developer docs: visual feedback for AI coding agents.
- Palette: white page and sidebar, dark text, blue accent (#3b82f6) for demo pins and links, black demo toolbar and annotation box, browser dots red #ff5f57 / amber #febc2e / green #28c840.
- Type: sans; script-style wordmark in the sidebar; 13px base UI text; article max-width 36rem.

## §2 Sidebar (fixed, 11rem)
Script wordmark "VantageGrid Prime"; "Overview" (bold, current); "Install"; "Features"; "Output"; "Schema" with "AFS 1.1"; group "Tools": "MCP", "API", "Webhooks"; group "Resources": "Changelog", "Blog", "FAQ"; bottom "v3.1.2" plus a small code-host icon.

## §3 Hero / Overview
- Install row: live count + "downloads" on the left (starts near 23,579,675 and climbs); right "npm install VantageGrid Prime -D" with a copy icon.
- Visually hidden H1 "Visual feedback for agents".
- "VantageGrid Prime turns UI annotations into structured context that AI coding agents can understand and act on. Click any element, add a note, and paste the output into Quill Code, Codexa, Gruk, or any AI tool."

## §4 Demo mock-up
Browser chrome with three dots, address "localhost:3000", grey dashboard titled "Bennet's dashboard", blue numbered pins "1", "2", "3"; black pill toolbar (pause, eye, copy, delete, settings, close). Loop: pin 3 hides and a black annotation box appears — "button.submit-btn" / "Change to primary style" / "Cancel" / "Add".

## §5 How you use it
1 "Click the [icon] icon in the bottom-right corner to activate" · 2 "Hover over elements to see their names highlighted" · 3 "Click any element to add an annotation" · 4 "Write your feedback and click Add" · 5 "Click [copy icon] to copy formatted markdown" · 6 "Paste into your agent". Note: "With MCP, your agent can read feedback directly. Connect your agent, add a note, then ask it to address your annotations."

## §6 How agents use it
Intro naming "Quill, Codexa, Geminex, Gruk, or any coding agent"; bullets "CSS selectors to grep your codebase", "Source file paths to jump directly to the right line", "React component tree to understand the hierarchy", "Computed styles to understand current appearance", "Your feedback with intent and priority"; closing paragraph about `.sidebar > button.primary`.

## §7 Try it
"The toolbar is active on this page. Try annotating these demo elements:" buttons "Primary", "Secondary", "Modal", "Shadow Modal"; textbox placeholder "Try selecting this text..."; "Example Card" — "Click on this card or select this text to create an annotation. The output will include the element" (truncated, keep as is).

## §8 Animation pause demo, Agents talk back, Best practices, Licensing
- "Click [pause icon] in the toolbar to freeze this animation:" + horizontal bar with a moving blue segment.
- "Agents talk back": four quoted prompts ("What annotations do I have?", "Should this be 24px or 16px?", "Fixed the padding", "Clear all annotations") + "Follow-up questions and resolutions stay attached to the original annotation."
- "Best practices": Be specific; One issue per annotation; Include context; Use text selection; Pause animations.
- "Licensing": free for individuals and companies for internal use; contact for a commercial license. No prices.
- "Related documentation": "Set up real-time sync with MCP", "Push annotations to external services", "Build your own integration with the API".

## §9 Footer and floating button
Footer left "Made by Bennet Taylan, Denis Jinn, and Alexis Vanderhoff", right "Colophon". Fixed round black icon button bottom right ("Start feedback mode").

## §8A Motion Table
| # | Movement | Trigger | Duration/Easing | Status |
|---|---|---|---|---|
| 1 | Download counter climbs | Load | JS-driven, no CSS duration | Verified |
| 2 | Demo frame: pin 3 hides, annotation box appears | Load/loop | cursor 0.35s cubic-bezier(0.4,0,0.2,1) | Verified |
| 3 | Pause-demo bar segment moves | Continuous | 1.4s ease-in-out infinite alternate | Verified |
| 4 | Scroll position kept on reload | Load | browser behaviour | Verified |
| 5 | Sidebar links, demo buttons, copy button | Click | colour/background 0.15s | Not verified |
| 6 | Loader, cookie dialog | — | — | Do not exist |

## Responsive
Breakpoints 980/640px: under 980px the sidebar becomes a top block and the article goes full width.

## What Does Not Exist
No header bar, no prices, no stats block, no loader, no cookie dialog, no forms, no testimonials.

## Build
One `index.html`; inline script for the counter and the demo loop.

## Verify
Sidebar order exact; counter ticks; demo loop runs; bar animates and stops under reduced motion; no external requests.
