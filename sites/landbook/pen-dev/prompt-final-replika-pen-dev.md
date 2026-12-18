# PulseGrid Systems — Agentic Design Canvas SaaS Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds polished product sites for design tools: a light grey canvas, a chrome nib mark, a big app mock-up, a draggable "Goodies" playground and a dense feature grid.

## Goal
Build a 1:1 replica of PulseGrid Systems (https://pulsegridsystems.example), a fictional agentic design canvas for "Corvid and ChatLoom". One `index.html` with hash views: Home (`#/`), Pricing (`#/pricing`), Careers (`#/careers`) and one shared 404 view used for `#/about`, `#/blog` and `#/contact`. English copy verbatim.

## Rules
- Copy text verbatim; do not change numbers or dates. Do not add sections, pages, buttons, forms, pop-ups, cookie banners or newsletters.
- Videos, moving images, WebGL and 3D canvases become labelled panels with light CSS motion — never `<video>`.
- Do not write three-letter currency codes; prices use "$".
- Tokens (measured): page `#f2f2f2` (visual read `#F5F5F5`), text `#141414` / `#242424`, borders `#00000014` / `#0000001a`, primary button bg `#242424` with text `#f4f4f4`, accents `#5749f4`, `#315fe3`, `#22d3ee`, orange `#ff8400`.
- Type: a neutral grotesque sans for UI and headings, a display cut of the same family for the H1, a monospace for code. H1 32px / 36px, letter-spacing -0.64px, centred; first line black, second line ("for building bold ideas.") grey. Generic stacks only.
- Radii: mostly 50%, then 12px, 8px, 4px. Breakpoint max-width 767px; min-width 40/48/64/80/96rem.
- Hero entrance: 0.5s cubic-bezier(.19,1,.22,1) with a stagger variable (H1 0.07s, prompt 0.14s); fade 0.3s; default transitions 150ms; general 0.15–0.25s cubic-bezier(.19,1,.22,1).
- The hero placeholder types and is cut at the field edge; never write the full example sentence.
- `prefers-reduced-motion: reduce` disables all motion.

---

# Replica Specification

## §1 Identity
- Name: PulseGrid Systems. URL: https://pulsegridsystems.example. Language: English. Light mode.
- Type: SaaS / web app — agentic design canvas ("Corvid and ChatLoom Design Canvas").
- Site map: `/` loads; `/pricing` loads (annual prices, toggle "Annual Save 20%" selected); `/careers` loads (one role); `/about`, `/blog`, `/contact` share one 404 page.

## §2 Header (home is special)
- At scroll 0 on Home: no announcement bar, no full nav — only a hamburger "Open menu" and a dark-mode switch top-right, and the silver chrome nib logo centred above the headline.
- After scrolling about one viewport: a black announcement bar "PulseGrid is now PulseGrid Systems" with a "×" on the right, and below it a white nav: logo "PulseGrid Systems" left; "Downloads", "Pricing", "Docs" centre; X and Discord icons, "Sign in", black pill "Download" right; dark-mode switch far right. Both then stick to the top until the footer.
- On `/pricing` and `/careers` the bar and nav are visible at scroll 0 and stick.

## §3 Home — Hero
- Chrome nib (labelled "Spin the PulseGrid Systems nib" / "Animated chrome nib").
- H1 "PulseGrid Systems is an agentic canvas for building bold ideas." (second line grey).
- Prompt field labelled "Describe your design or enter a website URL" (required), button "Create" (disabled). Typing placeholder, cut at the edge: first load "Ask PulseGrid Systems to design a w", after reload "Ask PulseGrid Systems to design a website for a co".
- Black pill "Download", then link "Try web version for free".
- Large app mock-up ("Website story"): title "meet.draft — Auto-saved", traffic-light dots, "Goodies" and "Share" top-right, left toolbar, right properties panel: "Frame", "Create Component", "Context", "Alignment", "Position" X 320 / Y 140 / R 0°, "Layout", "Dimensions" W 800 / H 600, "Fill Width", "Fill Height", "Clip Content" (checked), "Appearance", "Fill" #FFFFFF, "Stroke", "Effects", "Code" / "HTML + Utility CSS", "Export" 1x / PNG. Boards: "Landing page", "Mobile", "Showcase", "Wide hero". Agent prompt chips: "Add a pink glow to the landing", "Lift the mobile off the canvas", "Make the wide hero mono", "Glow the showcase frame". Agent field "Design anything...". Coloured agent cursors: "Echo · Corvid Verse 5", "Flare · Twinstar 3 Pro", "Onyx · Loom 5.6 Sol"; also listed "Drift · Corvid Grand 5", "Nova · Kaito K3".
- Tabs "Choose a story": "Website" (selected), "Mobile App", "Socials & Marketing" (not clicked; content unverified).

## §4 Never start from scratch
H2 "Never start from scratch." — "Try importing any website or app as editable layers", a text field with the same text, button "Import" (disabled), video panel "PulseGrid Systems import demo" with "Play the video with sound".

## §5 Goodies playground
H2 "Made in PulseGrid Systems, yours to take." Region "Goodies playground — drag or use arrow keys to explore". Tiles in order: "Tennis sign-up screen", "Cycling navigation with a live distance counter", "Animated ferrofluid orb", "Travel website hero", "Voice assistant with a live transcript", "Play the PulseGrid Systems shaders video with sound", "Fashion app interface", "Tokyo clock with a sweeping second hand", "Glass typography experiment", "Sleep app waitlist page", "Air purifier with a live air quality gauge", "Animated iridescent shock wave", "Animated glass app icon", "Platform departure board with a live counter", "Heroes website hero", "Live surface roughness measurement", "An architectural model building layer by layer", "Trail tracking sign-in design", "Fasting log and activity dashboard", "Blue butterfly".

## §6 Models
H2 "Design with Corvid, ChatLoom and any other model." Providers: "Corvid", "Loom Labs", "Gryph", "Qiro", "Twinstar", "Kaito", "Deepline", "Minimo". Text: "Use with ChatLoom or Corvid subscription, add API keys or connect via MCP, WebMCP or CLI." / "Design with agents directly on the canvas." / "Refine manually or fire up agents." Sub-features: "Vibe Shaders." — "Create stunning visual effects with shaders."; "AI Pen." — "Draw icons and illustrations with agents."; "Design via MCP in addition to the on-canvas agent. Connect Corvid Code, Loom Coder, Hermit, Zerograv, Caret IDE or any ag…" (cut as shown); "You can also design headlessly with PulseGrid Systems CLI."

## §7 All features
Eyebrow "All features", H2 "The design features you expect.", sub "Feel like at home." Cards (title — text):
"Buttery smooth performance" — "Thousands of layers stay smooth as you pan, zoom, and edit powered by a custom WebGL pipeline." (gauge "120 FPS"); "Pen tool" — "Draw paths, edit curves, and paste SVG code straight into your designs with ease."; "Shaders" — "Visual effects powered by real-time shaders gradients and textures at your fingertips."; "Framekit import" — "Import .fig files with layouts, styles and images. Or just copy/paste from Framekit directly."; "Built-in browser" — "Open any page inside the app and import it straight onto the canvas."; "Browser extension" — "Copy any webpage in your browser. Paste to the canvas as editable layers."; "HTML import" — "Import any webpage as editable layers via built-in browser."; "Components" — "Create reusable symbols with overrides and combine them in complex layouts."; "Gradients" — "Edit linear, radial, angular and mesh gradients right on the canvas."; "Variables" — "Name your colors, spacing and type once and reuse them everywhere."; "HTML export" — "Directly export any frame as HTML and CSS/Utility CSS in 1-click."; "UI Libraries" — "Share component sets across files and keep every project in sync."; "Component Slots" — "Reserve space inside a component for content each instance fills in."; "Familiar shortcuts" — "The shortcuts you know from Framekit and Drafty work the same way here."; "Scale" — "Resize a group, its text, strokes, radii and effects all scale along with it."; "Measurements" — "Hover to read exact distances between any two layers on the canvas."; "Flex layout" — "Fill container, hug content, position absolutely, align to edges."; "Effects" — "Background blur, drop shadow and layer blur, stacked in any order."; "Export 1x, 2x, 3x…" — "Export any frame as PDF, PNG, JPEG or WEBP at the exact size you need."; "Built-in design skills" — "Elevate your work with built-in industry standard design skills."; "Snapping" — "Layers snap to edges, centers and equal spacing while you drag them."; "Pixel grid" — "Design your icons and logos precisely. Snap to pixels and half-pixels when drawing."; "Layers panel" — "Reorder, hide, group, rename, and select any layer with full control."; "Slides and Presentation mode" — "Build great looking slidedecks, organize them in Slides view, and present like a pro."; "Share by link" — "Send a link and anyone can open the latest version in their browser."; "Open design format .pgrid" — "It's just a JSON file that allows agents to work with it natively. Schema fully opened." + link "See docs"; "Masking" — "Use any shape as a mask for the layers below it."; "Vectorize image" — "Turn any bitmap into editable vector paths."; "Remove background" — "Lift the subject out of any image as a layer."; "Image crop" — "Crop and reframe images right on the canvas."; last card "This list goes on and on and on…".

## §8 Performance
H2 "Killer performance. 10000 photos, 10GB of content, 60fps, no problem." with video panel "Incredible performance: 10000 photos, 10GB of content, 60fps".

## §9 Final CTA
Nib, H2 "Start building your ideas today.", text "Design with agents, refine every detail on canvas, and ship it back to code.", button "Download PulseGrid Systems".

## §10 Footer (home, pricing, careers)
Huge "PulseGrid Systems" wordmark across the footer. Left "Built different." / "Designed to ship."; right link "Backed by Northfield Sprint". Logo. Links: "Changelog", "FAQ", "Compare", "Follow us on X", "Join Discord", "PulseGrid Systems on OpenExt", "Add to Caret IDE", "Add to CodePad", "Sub-processors", "Privacy policy", "Terms of use", "EULA". "© 2026 PulseGrid Labs Inc." No email, phone or postal address anywhere.

## §11 Pricing view (annual)
Toggle "Monthly" / "Annual Save 20%" (Annual selected; monthly prices unverified and not built).
- Free — "For exploring PulseGrid Systems and personal work" — "$0" — "Download for free". Usage: "Unlimited" MCP tool calls while designing; "25" Image and SVG generations / month. Includes: "5 days / month designing with an agent for free", "Limited usage of hosted AI models", "Connect your own agent subscription or API key", "Full editor, local .pgrid files", "Components, variables, themes, scripts, shaders", "Imports and exports incl. HTML/code", "CLI and headless editor", "1 agent at a time", "Stockfield images", "Sharing, snapshots, versions, comments, download", "Personal and shared workspaces", "Personal developer keys".
- Pro (dark card) — "For people shipping every day" — "$16" "/ user / month" — "Get Pro". "Unlimited" MCP tool calls; "350" generations / month. "Everything in Free, with": "Design with agents every day", "Included credits for hosted AI models", "Build and prototype faster with up to 3 agents working in parallel", "Organization developer keys for CLI and CI/CD", "Member and role management", "Centralized billing", "Usage tracking".
- Ultra — "For product teams collaborating" — "$48" "/ user / month" — "Get Ultra". "Unlimited" MCP tool calls; "750" generations / month. "Everything in Pro, with": "Extended usage with more credits for hosted AI models", "Explore more ideas at the same time with up to 6 agents working in parallel", "One shared pool of usage for your whole team", "Team workspaces with member roles".
- Enterprise — "Reach out to us to learn about our enterprise offering." / "Unlimited MCP tool calls" / "Custom pricing" — "Contact us".
- "Frequently asked questions", 8 collapsed items (answers unverified, shown as a note): "What counts as a day designing with an agent?", "Can I use Corvid Code, Loom Coder, Caret IDE, or another agent?", "What are hosted AI models?", "How do model credits work?", "What does running agents in parallel mean?", "Can I add users to Pro?", "What does Ultra add?", "What is the difference between Ultra and Enterprise?".

## §12 Careers view
Tab title "Careers – PulseGrid Systems". H1 "Careers at PulseGrid Systems". Sub "Help build the canvas where design, code, and AI agents work together." Video panel "PulseGrid Systems import demo" (still of five coffee-app screens, play control, "0:00"). H2 "What we're building": "PulseGrid Systems is a design editor for building software with AI. Work with agents on a canvas, refine the details by hand, and turn designs into code. Design files live alongside your code, so design becomes part of how you build and ship." / "We're bringing that experience to the desktop, the browser, your editor, and the command line. There's a lot to connect: a fast canvas, thoughtful interactions, reliable agent tools, and the services that make it all work." H2 "Open roles": "Generalist Engineer" — "Remote (PT to CET timezones only) or San Francisco, California". No salary. Same footer.

## §13 404 view (/about, /blog, /contact)
White page, only the logo top-left (no bar, nav or footer). Compass icon in a rounded box. H1 "Page not found". Text "We looked everywhere, but this page seems to have wandered off the canvas. Let's get you back on track." Black pill "Take Me Home" (home icon) and white pill "Go Back" (left arrow). No "404" digits anywhere. Tab title "PulseGrid Systems – Design on canvas. Land in code."

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Home header appears after ~1 viewport of scroll | Scroll | At 0 only hamburger + dark switch; then bar + full nav | not timed | Verified |
| 2 | Bar + nav stick after appearing | Scroll | Stay on top until the footer | not timed | Verified |
| 3 | Hero placeholder typing | Auto | Different cut text on first load and after reload | caret blink 1s ease-in-out, delay 0.5s, infinite; typing driven by script | Verified |
| 4 | Chrome nib float | Auto | Animated nib; motion not measured | nib-float 6s ease-in-out infinite alternate | Not verified |
| 5 | "Animated …" playground tiles | Auto | Motion not measured | build/halo 0.65s, grow 0.2s, pulse 0.85s, settle/wipe/roll 1.1s, reading 3s, sweep 60s, cubic-bezier(.16,1,.3,1) | Not verified |
| 6 | Import demo / shaders / performance videos | Play | Not played | performance video autoplay muted loop; import demo muted loop | Not verified |
| 7 | Loader / spinner | Load | None | — | Does not exist |
| 8 | Cookie dialog / consent pop-up | Load | None | — | Does not exist |

## Responsive
Desktop 1919×998 observed. Below 767px: single-column cards, playground scrolls horizontally, nav collapses to the hamburger.

## What Does Not Exist
Standalone about/blog/contact pages, cookie dialog, loader, email/phone/postal details, monthly prices, the digits "404" on the 404 view.

## Build
One self-contained `index.html`, inline CSS and JS, hash routing, scroll-revealed sticky header on Home, typing placeholder, draggable/arrow-key playground strip, CSS panels for all video and 3D, generic font stacks.

## Verify
- Home at scroll 0 shows no nav; after one viewport the bar and nav appear and stick.
- Pricing shows only annual prices ($0 / $16 / $48 / Custom pricing) and 8 collapsed FAQ items.
- `#/about`, `#/blog`, `#/contact` show the same 404 without the digits "404"; no `<video>`, no external requests.

## Open Questions
Monthly prices, FAQ answers, the other two story tabs, video content, off-screen playground tiles, the hamburger menu, link targets, dark mode, the full placeholder sentence, and whether the header is sticky or fixed.
