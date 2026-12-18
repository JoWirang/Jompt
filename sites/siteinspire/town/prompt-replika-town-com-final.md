# OrbitDesk 37 — AI Work Assistant SaaS Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds friendly B2B SaaS landing pages: white canvas, large thin serif display type, small sans labels, pastel pixel-art mascots and black accent bands.

## Goal
Build a 1:1 replica of the OrbitDesk 37 homepage (orbitdesk37.example), a fictional AI work assistant where every team member gets their own assistant called an "Orbie", plus a Pricing view (hash route `#pricing`). One self-contained `index.html`. English copy verbatim.

## Rules
- Copy text verbatim, including "hello@orbitdesk37.example" and "$108M".
- The Orbie name cycles every 5 seconds (5000 ms, measured): Sunny → Cliff → Flip → Bud → Sunny; highlight colour changes with each Orbie (pink, pale orange, and other pastels); the ask box text changes with it.
- The hero video (a giant hand placing a tiny house on a pastel city; player read "0:04 / 0:30") is built as a labelled illustrated panel; no video tag.
- Integrations and Routines sections were scrolled past but not legible: do not build them; their nav links stay.
- Colours and fonts described in words only: white background, black text, pink / pale orange / pastel illustration, black Security and credit bands. Display: large thin serif; labels/body: small plain sans.
- No cookie banner, no loader. The source painted slowly; the replica renders immediately.

---

# Replica Specification

## §1 Identity
OrbitDesk 37 — "The unusually helpful AI work assistant." Each team member gets an Orbie that works across inbox, calendar, chat and apps.

## §2 Announcement bar and header
Black bar: "OrbitDesk 37 raises $108M to help your team operate at the speed of AI." "Read more →". Sticky header: logo "OrbitDesk 37"; nav "Features", "Solutions", "Routines", "Integrations", "Pricing"; "Sign in", "Sign up".

## §3 Hero
Split headline "Learns how" / "you work," / "then gets" / "to work."; sub "The unusually helpful AI work assistant."; "Meet your Orbie" with rotating names "SUNNY", "CLIFF", "FLIP", "BUD". Ask box pairs: "Ask Sunny anything" / "Renegotiate Driftcloud contract renewal"; "Ask Cliff anything" / "Summarize the Q3 board deck for Friday"; "Ask Flip anything" / "Draft follow-ups from yesterday's demos"; "Ask Bud anything" / "Prepare analytics review for 2pm meeting".

## §4 Hero illustration and intro
Illustrated panel (hand, tiny house, pastel city) labelled "0:04 / 0:30". Then: "Your work is spread across inboxes, calendars, chats, and apps."; "Your Orbie works in all of them, learning your people, projects, and voice, and gets the work done with you."; "Nothing you connect trains a model, by default. SOC2 Type 2 compliant."

## §5 Helpful from hello
"Wiki"; "Helpful from hello"; "Your Orbie does the work your way from the very first ask. And the longer you work together, the more they take on."; tabs "Business Owner", "Recruiting", "Sales"; menu "Overview", "Recent updates", "Goals", "Projects", "Profile", "People".

## §6 OrbitDesk 37 Teams
"OrbitDesk 37 Teams"; "Collaborative with your team, and each other"; "Everyone gets their own Orbie, not one bot shared by the whole channel. Each one knows their person's work, so together they fill in gaps and keep things moving."; mock app "Rivex Corp." with "Overview", "Members", "Team Routines", "Skills", "Integrations", "Settings"; "11 members"; "Team routines" "6": "Celebration Announcement", "Travel Logger", "Weekly Financial Summary", "Meeting Notes Digest", "Weekly Client Summary", "Contact Research Dossier"; "Team integrations" "8"; "Wisp".

## §7 Security band (black)
"No model training", "Encrypted in transit and at rest", "SOC 2 Type 2".

## §8 Closing CTA and footer
"Meet your [rotating Orbie] today."; "hello@orbitdesk37.example"; "Sign up for OrbitDesk 37". Footer columns: "Features" "Solutions" "Routines" "Integrations" "Pricing"; "Product" "Docs" "Learn" "Updates"; "Trust" "Trust and Security"; "Company" "Careers" "Stories" "Press" "X (Twitter)" "LinkedIn". Bottom: "© orbitdesk37.example, Inc. All rights reserved." "English" "Terms of Service" "Privacy Policy" "Cookie Policy". Giant outlined wordmark "OrbitDesk 37". Black credit band: "And a thank you to the Orbies" "who make it possible."

## §9 Pricing view
"Plans and pricing"; "Free to start, more when you’re ready."; "Not sure which plan? Get a recommendation in 30 seconds"; toggles "Individuals" / "Businesses and Teams", "Pay Monthly" / "Pay Annually Save 20%"; "For individuals". Plans: Free — "Discover what OrbitDesk 37 can do for you." "$0 forever" "No credit card required" "Start free"; Starter — "Put a few tasks on autopilot." "$15 /month" "Billed monthly" "Try Starter"; Pro — "Make OrbitDesk 37 part of your daily routine." "$49 /month" "Per user, billed annually" "Try Pro"; Power — "Let OrbitDesk 37 run more of your day for you." "$99 /month" "Per user, billed annually" "Get started"; Power Plus — "Scale OrbitDesk 37 across everything you do." "$199 /month" "Per user, billed annually" "Get started".

## §8A Motion Table
| No | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Hero illustration | Looping animated illustration | verified | not recorded ("0:30" is the player label, not a measurement) |
| 2 | Interval | Orbie name + ask box | Cycles Sunny → Cliff → Flip → Bud, highlight colour changes | verified | 5s (5000 ms) |
| 3 | Hover | "Sign up", "Meet your Orbie" | No visible change | not observed | not recorded |
| 4 | Scroll | Header | Sticky only, not motion | not observed | not recorded |

## Responsive
Only desktop observed. Under 800px: single column, nav collapses, pricing cards stack.

## What Does Not Exist
No Integrations or Routines section content, no cookie banner, no loader, no testimonials.

## Build
One `index.html`, inline CSS/JS, SVG/CSS illustration, generic fonts, hash route for Pricing, reduced-motion stops the rotation.

## Verify
Rotation every 5000 ms; five pricing plans with exact prices; no external URLs; no video tag.
