# Index Weekly North — Product Design Tool Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds playful SaaS landing pages exactly, keeping typos and truncated lines verbatim.

## Goal
Build a 1:1 replica of the Index Weekly North homepage — a fictional tool that helps teams wireframe and plan mobile apps before they open Framekit — plus its Pricing view, in ONE self-contained `index.html` (inline CSS and JS, no external assets). Language: English.

## Rules
1. Copy text verbatim. Keep the site typo "Sign up fo free →" ("fo", not "for"). Keep the two lines cut off at the screenshot edge exactly as captured.
2. Generic font stacks only: a rounded heavy sans for headlines, plain sans for body.
3. No motion was verified (0 of 4). Build everything static; no scroll reveals, no hover animation.
4. No cookie banner, no audio or video. Small photos and the app mock-up are CSS shapes and gradients.
5. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Brand "Index Weekly North" (indexweeklynorth.example). Design tool for teams designing mobile apps. No login gate, no cookie banner.
- Palette: white page; large dark rounded headline; feature panels in bright yellow, one in blue, one in pink; small dark pill buttons with white text; colourful app mock-up; a green arrow and a yellow scribble in the hero headline.

## §2 Header
Logo "Index Weekly North" left; nav "Features" / "Value" / "Pricing" / "Reviews"; right "Log in" and dark pill "Sign up →".

## §3 Hero
- Headline broken into fragments with small images between them, in this order: "Tool that helps" / "teams design" / "mobile apps and" / "create a" / "human-centered product experience".
- Buttons "Sign up fo free →" and "Try demo project".
- Wide app mock-up below, partly legible: "Dave" / "Welcome!" / "Start your free trial" / "Unlimited access" / "Join today" / "Try for free".

## §4 Feature 1
"1 Reinvent mobile screen wireframing before you start working in Framekit" / "Make it work" / "Why? We all know the problem of endless design edits. We made it possible to manage low poly wireframes."

## §5 Feature 2
"2 Visually plan a mobile app journey from onboarding to checkout; and everything in between" / "With an infinite canvas to get the whole picture on how to onboard, activate, entertain, and engage".

## §6 Feature 3
"How?" / "3" / "Ready-made templates for rapid iterating" / "Expand the templates and combine them until you get exactly where your mobile strategy is leading yo" / "Mix".

## §7 Feature 4
"Communicate, collaborate, discuss, and coordinate work. For remotes." / "Everything you and your team need in one place: create, collaborate, and celebrate. Built for a mode" / "Friends" / "4" / "A design-focused approach for planning, reviewing, and creative predesigning" / "We came up with the way to solve the Blank Page Problem and speed up the UI design process." / "Focus".

## §8 Feature 5 and Unlimited features
- "5" / "Welcome to our sandbox, where you can try the product before sign up" / "Try it!".
- "Unlimited features": "Endless wireframes", "11 block categories", "100+ types of blocks", "Flow groups", "Templates", "Flow Library" ("soon").

## §9 Feature 6
"6" / "All features are available on all subscription plans!" / "Because we really want your feedback to make Index Weekly North more valuable with your experience in mind." / "Why?" / "Compare Features →".

## §10 Join the early birds and footer
- "Join the early birds" / "Be the first to try — and get something special!" / "Have you seen this?" / "Give me a sec".
- Comment bubbles: "Yeah, it's interesting" / "Looks nice!" / "I wanna try too".
- Footer: "Made remotely with love —" / "hello@indexweeklynorth.example" / "All rights reserved"; links "Features" / "Value" / "Sign up to Index Weekly North" / "Blog" / "Pricing" / "Reviews".

## §11 Second view — Pricing
Opened from "Pricing" in header or footer: heading "Pricing"; plans "Free" $0, "Pro" $12, "Business" $30, "Enterprise" $48; toggle label "Pay annually (save 20%)". Nothing else is built.

## §8A Motion Table
| No. | Trigger | Element | Status | Duration |
|---|---|---|---|---|
| 1 | Hover | "Features" nav link | Not observed (no visible change) | not recorded |
| 2 | Hover | "Try demo project" | Not observed | not recorded |
| 3 | Scroll | Feature sections 1–6 | Not observed (viewport change only) | not recorded |
| 4 | Load | Hero headline and mock-up | Not observed | not recorded |

## Responsive
Desktop only was checked. Build: fragments and panels stack under 800px.

## What Does Not Exist
No animations, no cookie banner, no sign-in, no forms, no pricing details beyond §11.

## Build
One `index.html`; a small script swaps the homepage and Pricing views.

## Verify
Typo "fo" kept; truncated lines unchanged; Pricing view reachable; no external requests.
