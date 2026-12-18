# Stackline Nine — WebGL Design Tool Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds dark, card-based product pages for creative tools exactly as observed, without adding or "improving" anything.

## Goal
Build a 1:1 replica of the Stackline Nine homepage (stacklinenine.example), a fictional no-code studio for designing and shipping interactive WebGL scenes. One self-contained `index.html`, inline CSS and JS, no external assets, no `<video>`, no WebGL libraries.

## Rules
- Copy text verbatim; keep the layer, template and pricing lists in the recorded order.
- Dark by default (#000000 page, white text, grey #8A8A8A secondary) with a white centred header pill and a theme toggle "Switch to light".
- Scene thumbnails use the published scene palette: #C94B5A, #8B3736, #B8543A, #97402B, #CF5243, #A73347, #94274E, #F2757A, #D43E72, #756CA6, drawn as CSS gradients or SVG. The purple "Export" button is #756CA6.
- One neutral grotesque sans plus mono for UI numbers. Generic font stacks only.
- Do not invent card descriptions, case studies, testimonials or FAQ answers; show placeholders.
- No brand logo row (names were not recorded). Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Stackline Nine — design studio for animated/interactive WebGL graphics. Gallery tags: Black & White, Animation, Cards. Dark default with light toggle. English only.

## §2 Header (white pill, centred)
Logo "Stackline Nine". Menu: "Pricing", "Templates", "Community", "Help Center", "Log in", black button "Try for free". Moon icon toggle "Switch to light".

## §3 Hero (black)
"Design something attention-worthy." / "Craft interactive graphics that ship." / "Stackline Nine is the fastest way to design and ship interactive WebGL scenes — no code, no plugins, no headaches." Buttons "Try for free" and "Browse templates"; "No credit card required". A draggable animated canvas stands in for the WebGL scene.

## §4 Editor preview
Left "Layers": "Ribbon", "Film Grain", "3D Colonnade Corridor", "Image", "Background", "Persistent Glitch", "Spa Glass", "Grassy Sphere", "Rocket Part". Centre canvas and "Stackline Nine Agent" panel with prompts "Make it pop", "Add a 3D element", "Change the background". Right panel: "Artboard W1440 H900", "Breakpoints Desktop 1440px / Tablet 768px / Mobile 390px", purple "Export", "Share", "HD", "66%".

## §5 Templates
"Templates" grid: "Ribbon", "Film Grain", "3D Colonnade Corridor", "Spa Glass", "Grassy Sphere", "Rocket Part", "Persistent Glitch".

## §6 Features
"Features" — "No code. No plugins. Just drag, drop, and ship." Cards: "Drag & drop", "Real-time preview", "Export anywhere", "3D scenes", "Animations", "Templates".

## §7 How it works, case study, testimonials, CTA
"How it works": 1 "Pick a template." / 2 "Make it yours." / 3 "Ship it." Case study: "How we built the Stackline Nine homepage". Testimonials title "Loved by designers." CTA "Design something attention-worthy." + "Try for free".

## §7B Pricing (sub-page, summarised on home)
Toggle "Monthly" / "Yearly SAVE 30%". Free — "$0/mo" — "For trying out Stackline Nine." — "8 publishes with Stackline Nine logo", "250 MCP changes/mo", "50 Agent credits trial", "720p", "30fps", "No commercial license". Legend — "$14/mo billed yearly $168" — "For professionals shipping real work." — "Unlimited publishes without logo", "Unlimited MCP changes", "200 Agent credits/mo", "1080p+", "60fps+", "Commercial license", "JSON export", "30MB 3D model upload", "Video scenes up to 15MB", "Production mode CDN", "Folders, versioning & backups"; button "Start free trial". FAQ questions: "What is Stackline Nine?" / "Can I use it for commercial projects?" / "What is MCP?" / "Can I cancel anytime?" (answers not recorded).

## §7C Footer (black)
Resources: Getting Started, Changelog, Embed, Events, Performance, Templates. Company: About, CodeHub, X/Twitter, YouTube, Terms, Privacy. Support: Chatroom, Documentation, FAQs, Hire an expert. "© 2025 Stackline Nine".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Heavy first paint | load | Page black for several seconds before content (do not build a loader) | Verified |
| 2 | Hero scene | drag, continuous | Flowing ribbon reacts to pointer | Verified |
| 3 | Theme toggle | click | Switches dark/light | Verified |
| 4 | Pricing toggle | click | Monthly/Yearly label swap; monthly Legend price not recorded | Verified |
| 5 | Scroll reveal | scroll | Not captured | Not observed |

## Responsive
Desktop observed. Under 900px the editor preview stacks panels and grids drop to two then one column.

## What Does Not Exist
No logo row, no loader, no cookie banner, no video tag, no invented descriptions or answers, no search, cart or language switch.

## Build
One `index.html`; JS for the pointer-reactive scene, theme toggle and pricing toggle.

## Verify
- Dark default with working light toggle; purple only on "Export".
- Lists in recorded order; pricing figures exact.
- No external requests.
