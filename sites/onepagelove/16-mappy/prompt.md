# ChronoBox 87 — Mind-Map App Slide Presentation Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who builds presentation-style landing pages: full-screen colour slides, a persistent rounded sidebar, tilted cards and a small live editor demo.

## Goal
Build a 1:1 replica of the ChronoBox 87 landing page (fictional, https://chronobox87.example): a one-time-purchase mind-mapping app for macOS made by a student, Kiro. One `index.html`, a slide presentation navigated from a sidebar. English copy verbatim.

## Rules
- Copy text verbatim. Do not add slides, feature cards, FAQ answers or copy. The page opens at the founder slide (no separate hero). The Why slide has only its headline.
- Colour and type in words only: each slide is a full-screen colour — orange (founder), mustard yellow (Why), coral red (Features), salmon pink (Try it), blue (Pay once), golden yellow (FAQ) — with white or black text, a white rounded sidebar, white tilted cards, a colourful mind map (blue, yellow, orange, pink nodes). Enormous heavy tight sans headlines, small plain sans links and body, a typewriter-style line. Generic font stacks only.
- No `<video>`, no external resources. The FAQ answers were recorded elsewhere and are not reproduced: show the seven tilted cards as labelled placeholders.
- Keyboard-accessible slide navigation. Support `prefers-reduced-motion` (typewriter shows the full line).

---

# Replica Specification

## §1 Identity
ChronoBox 87, mind-mapping app for visual learners on macOS. OnePageLove gallery. "#658CFF" is a colour-picker label inside the demo, not a palette code.

## §2 Sidebar (persistent, top left)
Logo "ChronoBox 87"; links "Who made this?", "Think in connections", "Features", "Try it", "Pay once", "Questions", "Privacy & terms"; black "Get ChronoBox 87". Collapses to a compact control on mobile.

## §3 Founder slide (#founder, orange)
Typewriter "I built" (mid-type) and "A map's a living thing, and every idea deserves a proper home." Founder photo card (placeholder) with "Hi, I'm Kiro — a student who got tired of linear notes. So I built ChronoBox 87, a mind-mapping app that thinks the way I do."

## §4 Think in connections (#why, mustard yellow)
Giant white headline "Lectures are linear. Understanding isn't."

## §5 Features (#features, coral red)
"The features I obsessed over." / "Made by Kiro for visual learners." Five tilted white cards revealed by scrolling: "Keyboard friendly — Everything works from the keyboard. Tab through nodes, jump between branches, and never touch the mouse."; "A full page in every node — Every node opens into a full page for notes, checklists, and long-form writing."; "Equations & code — Write LaTeX equations and code blocks that actually look good."; "Images & links attached — Drop in images, links, and files — they live right where you need them."; "Folders for the chaos — Organise maps into folders, so the mess stays manageable."

## §6 Try it (#try, salmon pink)
"Go on, make a mess." / "This is a tiny slice of the real editor — the desktop app is the full thing." White dotted canvas: "Study plan" (blue, selected) branching to "Lectures" (yellow), "Revision" (orange), "Exam" (pink); "Auto layout" button; colour picker panel "#658CFF", "Size 16".

## §7 Pay once (#pricing, blue)
"Nobody likes subscriptions." Price card: "US$20 — One-time purchase", "No subscription. No hidden fees. Just ChronoBox 87, forever." / "Built for macOS" / "Every feature included" / "Your maps stay yours"; "Get ChronoBox 87" and "Download on the Mac App Store".

## §8 Questions (#faq, golden yellow)
"Things you might be wondering." Seven tilted white answer cards (content not reproduced here).

## §9 Footer (bottom of FAQ slide)
"Made by Kiro for visual learners." "Popular guides": Mind mapping on a Mac, Mind maps for studying, Long notes in mind maps, No-subscription mind mapping, MapNote alternatives, BranchPad alternatives. "Legal and contact": Guides, Email me, Support, Privacy policy, Terms of use.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Pill transition | Sidebar click | Slide fades, giant coloured pill with the next name expands to fill the screen | Verified |
| 2 | Typewriter | Load | "I built" types out | Verified |
| 3 | Tilted cards reveal | Scroll within slide | One by one | Verified |
| 4 | ArrowDown on Why | Key | Nothing | Verified |

## Responsive
Sidebar collapses to a compact menu button; cards stack; the editor demo stays usable.

## What Does Not Exist
No hero slide, no Why body copy, no invented FAQ answers or extra features.

## Build
One self-contained `index.html`, inline CSS and JS, generic font stacks.

## Verify
Sidebar links switch slides with the pill transition; typewriter runs (full text under reduced motion); demo nodes are selectable and Auto layout rearranges them.
