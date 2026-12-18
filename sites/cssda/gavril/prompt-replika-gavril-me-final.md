# RelayFlow Group — AI Project-Management SaaS Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds calm, rounded SaaS landing pages 1:1: a white pill navigation, a cream page with green gradients, white rounded feature cards and a dark-green footer ribbon.

## Goal
Rebuild RelayFlow Group (https://relayflowgroup.example), an AI project manager for agencies that reads email, WhatsApp and Telegram, turns messages into tasks and keeps clients updated, as one `index.html` holding the homepage plus the Blog as a second view.

## Rules
1. Copy text verbatim. Keep both "Frequently asked questions" headings (the heading appears twice on the source). Keep "76%" as static text, no count-up.
2. FAQ answers were not captured: build the five questions as collapsible items with no invented answer text.
3. Add nothing: no cookie banner, no loader, no pricing, no testimonials, no extra sections.
4. Measured colours: cream #f6f4ee, paper #fffefb, ink #12301c, moss #4d6352, leaf #2e9e44, leaf-deep #0e6b33, leaf-dark #0a4b25, forest #0b3a1f, mint #e7f2e2 / #d3e9cc, gold #e9a63c, clay #d0703c.
5. Fonts: generic rounded grotesque sans stack only; bold headings and numbers, regular body.
6. Radii: pills 999px, cards 10–26px. Container max-width 1380px. H1 clamp(40px,4.7vw,66px), line-height 1.02.
7. Nav is position absolute (18px from the top), not sticky. Nav link hover: mint pill background, 150ms. Buttons: transform/filter 150ms, gradient #3aad52 → #0e6b33. FAQ "+" rotates in 200ms. The logo's eyes follow the pointer (transform 120ms ease-out).
8. Links other than "Blog" and the logo are inert.

---

# Replica Specification

## §1 Identity
RelayFlow Group — "Project management without the babysitting". Built by Maple Byte SRL. No login and no form submission were attempted.

## §2 Pill navigation
White centred pill: logo "RelayFlow Group" (with small eyes), "Product", "Integrations", "Blog", "Contact", dark-green pill button "Open dashboard".

## §3 Hero
H1 "Project management without the babysitting". Text: "RelayFlow Group reads your emails, WhatsApp and Telegram, turns them into clear tasks, and keeps clients updated — so nothing slips, no one chases, and your agency runs calmly." Buttons "Join waitlist" and "See how it works ↓". Green gradient at the top of the page.

## §4 Admin card
Huge "76%" figure. "76% of your week is admin, and it's not even your job." / "Meetings, updates, chasing clients, retyping the same thing in four tools: the work around the work quietly eats your agency. RelayFlow Group takes it on, so your team can do the work that actually matters."

## §5 Scope creep card
"Scope creep isn't a surprise. It's a slow leak." / "Scope creep doesn't start with a big ask. It starts with a small 'while you're at it'. RelayFlow Group tracks every request against scope and flags it before the budget bleeds."

## §6 Channels card
"Your clients message on WhatsApp, Telegram and email. RelayFlow Group listens everywhere, files it, and answers instantly — no more 'did you see my message?'"

## §7 Business signals card
"Clients ghost. Payments slip. Retainers quietly expire. RelayFlow Group watches the signals, nudges before it's late, and keeps the business side of your agency calm."

## §8 Status card
"No more Sunday-evening status panic." / "Your clients want to know what's going on, but they don't want a meeting. RelayFlow Group sends calm, clear updates as work happens — no chasing, no formatting, no 'can you send me a quick status?'"

## §9 How it works
"How it works":
- "1. Connect" — "Connect Gmail, WhatsApp, Telegram and Slack. RelayFlow Group quietly listens — no new tool for your team to learn, no migration."
- "2. Set the rules" — "Tell RelayFlow Group your approval rules once — 'anything over £500', 'changes to scope', 'anything to a client before 9am'. It follows them exactly, every time."
- "3. Run it" — "Tasks, updates, follow-ups and reports happen automatically. You review, approve, and spend your time doing the work, not reporting it."

## §10 CTA
"Want to see it on your projects?" — "Join waitlist" / "or talk to us".

## §11 FAQ
"Frequently asked questions" (first heading, no items), then "Frequently asked questions" again with: "Is my data safe?", "What if RelayFlow Group gets something wrong?", "What tools does RelayFlow Group connect to?", "Does RelayFlow Group replace my project manager?", "When is RelayFlow Group available?".

## §12 Footer
Dark-green ribbon, white text. "RelayFlow Group" / "Built by Maple Byte SRL" / "hello@relayflowgroup.example". Column "Product": "How it works", "Integrations", "Blog", "Dashboard". Column "Company": "Privacy policy", "Terms & conditions", "Contact". Bottom: "© 2026 Maple Byte SRL. All rights reserved." / "RelayFlow Group watches, you build 🌿".

## §13 Blog view
"THE RelayFlow Group BLOG" / "Notes from the watchtower". Six posts, each with date, title, excerpt and "Read post →":
1. "2026-11-17" — "The Murmurly ruling and the AI note taker in your client calls" — "In August 2026 a US federal judge let wiretap claims against Murmurly go ahead. For agencies bringing an AI note taker into client calls, the questions are consent, who the bot works for, and what happens to the transcript."
2. "2026-11-05" — "A maintenance retainer is a monthly budget, not a vibe" — "Retainers fail quietly: the hours run out mid-month and nobody says so until the invoice. Count them per calendar month, spread over the days the work happened, and decide in advance what happens when they run over."
3. "2026-10-27" — "70% of projects run over budget. Your estimates should be allowed to say "I don't know."" — "Average overrun is 27%, and only about 30% of software projects fully hit time, budget and quality. The fix isn't better guessing — it's a forecast that refuses to answer when it can't."
4. "2026-10-24" — "43% of client churn happens in the first 90 days" — "Churn isn't a renewal-date event. It starts as a silence in week three — and there are four signals that catch it while the account is still saveable."
5. "2026-10-22" — "75% of professionals use an AI note-taker. Most still leave the meeting undone." — "Transcription became a commodity this year — 75% adoption, four hours a week saved. The gap that's left isn't capture, it's what happens to the six things you agreed to."
6. "2026-10-20" — "89% of AI agent pilots never ship. The 11% have something in common." — "Halvorsen Research expects over 40% of agentic AI projects to be cancelled by 2027, and most pilots never reach production. The failures are enterprise-shaped — which is oddly good news for agencies."

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Hero and sections appear | Load / scroll | unverified (static in captures) | not recorded |
| 2 | Nav link hover mint pill | Hover | unverified, CSS candidate | background/color 150ms |
| 3 | Hero button hover | Hover | unverified, CSS candidate | transform/filter 150ms |
| 4 | Sticky nav | Scroll | unverified — CSS says absolute | — |
| 5 | "76%" figure | Load | static, no count-up | — |
| 6 | Logo eyes follow pointer | Pointer move | from CSS/JS | transform 120ms ease-out |

## Responsive
Only desktop observed. Under 860px: cards and steps stack, the pill nav hides text links except "Blog".

## What Does Not Exist
Cookie banner, loader, pricing, testimonials, sign-up form, count-up animation, FAQ answer text.

## Build
One `index.html`, inline CSS and JS. "Blog" and the logo toggle between the home and blog views. `details`/`summary` FAQ. Pointer-following eyes via `requestAnimationFrame`. `prefers-reduced-motion` disables all transitions.

## Verify
Two FAQ headings; five questions without answers; "76%" static; six blog posts with exact dates; footer "RelayFlow Group watches, you build 🌿"; no external requests.
