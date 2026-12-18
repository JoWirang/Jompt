# Threadline West — AI Product Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds calm, pastel, serif-led AI product pages exactly as observed, without adding or "improving" anything.

## Goal
Build a 1:1 replica of the Threadline West product page (threadlinewest.example), a fictional AI-native system that unifies search, files and tools. One self-contained `index.html`, inline CSS and JS, no external assets, no `<video>` or audio.

## Rules
- Copy text verbatim, including the truncated ribbon label "Universal …" (do not complete it) and the spacing difference "Secure cloud/isolated sandbox" (ribbon) vs "Secure cloud / isolated sandbox" (card).
- Palette only: #F4F3EF, #C4C2BC, #A5A39C, #C6C2AB, #5B584F, #79775D, #79776E, #E3DECB, #AAA68E, #95A180.
- Large headlines in a soft book serif; UI and labels in a plain sans; ribbon labels in mono. Generic font stacks only.
- The meadow photo and the 3D ribbon are CSS gradients and inline SVG. "Sound on/off" is a visual toggle only.
- Do not invent card body copy or plan details that were not recorded.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Threadline West — a product sub-page of a larger AI site. Gallery tags: Pastel Colors, Background Image, Animation, Big Footer, 3D, Big Type in Footer, Serif. Light theme, English only.

## §2 Header
Wordmark "Threadline West". Menu: "Search" / "Discover" / "Vesper" / "Threadline West" / "Enterprise" / "Pricing". Search box "Ask anything". Right: "Log in", button "Try Pro".

## §3 Hero
Large pale field with a regenerating visual; text "BUILDING..."; control "Sound on/off" at bottom right. Headline "Meet the first AI-native Threadline West." No CTA button in the hero.

## §4 Threadline West unifies
Title "Threadline West unifies". "Threadline West is built on a fundamentally new architecture designed for people — with the full context of your life and the best models to work alongside you." A spiralling white ribbon over a flower meadow rotates with scroll, with mono labels: "Search-native intelligence" / "Scheduling and automation" / "Persistent memory" / "Tool execution" / "Authenticated integrations" / "Secure cloud/isolated sandbox" / "Rich media generation" / "Document creation" / "Universal …".

## §5 All your apps, one system.
"Threadline West brings everything together — search, files, and tools — into one unified, living system." Markers: "One OS" / "One memory" / "One assistant".

## §6 Feature cards
"There's never been a Threadline West like this." Eight card titles: "Search-native intelligence", "Scheduling and automation", "Persistent memory", "Tool execution", "Authenticated integrations", "Secure cloud / isolated sandbox", "Rich media generation", "Document creation". Body copy not recorded.

## §7 Built for the way you work.
"A new kind of Threadline West, designed for people." Specs: "Vesper" / "Threadline West Pro" / "Threadline West Max" (details not recorded). "Available to Pro and Max subscribers".

## §7B CTA
"Ready to meet your Threadline West?" Buttons "Get started" / "Learn more".

## §7C Footer (big type)
Giant word "Threadline West". Columns Company (Careers, Brand Guidelines, Supply Store, Privacy, Terms), Product (Search, Threadline West, Teammates, Vesper, API, Deep Research), Resources (Blog, Resource Hub, Guides, Customers, Academy, Workshops, Docs, Help center, Research blog, Security, Trust center), Legal. "© 2025 Threadline West AI, Inc."

## §7D Cookie dialog (bottom right, present in source)
"We use cookies to improve your experience. By continuing to use this site, you agree to our use of cookies." Buttons "Got it" / "Decline optional"; both dismiss it.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Hero visual regenerates | load, loop | Pale field slowly builds; "BUILDING..." pulses | Verified |
| 2 | Ribbon rotation | scroll | Ribbon spirals and labels drift with scroll progress | Verified |
| 3 | Sound toggle | click | Label flips on/off (no audio) | Verified (visual) |
| 4 | Cookie dialog | click | Either button hides it | Not clicked in source |

## Responsive
Desktop observed. Under 900px the menu collapses to wordmark plus "Try Pro", cards become one column, footer type scales with `vw`.

## What Does Not Exist
No hero CTA, no video or audio element, no invented card copy, no dark toggle, no language picker, no loader.

## Build
One `index.html`; JS for the scroll-linked ribbon, the sound label and the cookie dialog.

## Verify
- Pastel palette only; truncated "Universal …" kept.
- Ribbon responds to scroll; cookie dialog dismisses.
- No external requests.
