# Stackline Systems — AI mental health platform landing page (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding a marketing landing page as a static, self-contained replica.

## Goal
Rebuild the B2B landing page of an AI mental health platform: hero, approach, partner platform, products, chat demo, testimonials, impact stats, news, CTA and disclaimer footer.

## Rules
- Copy every string verbatim and in order; text marked … was cut off in the capture and must stay cut.
- One self-contained index.html: inline CSS and JS only, no external fonts, images, scripts or requests.
- Product shots and photos become CSS gradient panels or inline SVG; no `<img>`, `<video>` or `<audio>`.
- System sans-serif stack only; the exact typeface was not recorded.
- No cookie banner, loader or pop-up.

---

# Replica Specification

## §1 Identity
- Brand: Stackline Systems (fictional stand-in).
- Page type: AI mental health platform landing page.
- Language: English.

## §2 Navigation
- Sticky top bar: "Our Tech", "For Healthcare", "For Insurers", "For Impact", "For Work", "Resources", "About Us", "Book Demo".

## §3 Mental health, redefined
- Heading: "Mental health, redefined".
- Text: "The world's first AI-powered mental health platform, helping people feel better — and helping systems deliver better care.".
- Buttons: "Book a demo".

## §4 We re-think how behavioral health works.
- Heading: "We re-think how behavioral health works.".
- Text: "Reaching people earlier, in moments when help is hardest to find.".
- Text: "Stackline Systems is there for people in the moments that matter — when they're awake at 2am, when they're feeling low, or when they're quietly looking for help.".

## §5 Cards
- Card "Proven tools that work": "Rooted in proven science, Stackline Systems uses AI to scale self-help and therapeutic support to millions — anytime, anywhere.".
- Card "Care that scales with you": "From individuals to entire populations, Stackline Systems meets people where they are with support that feels personal, not institutional.".

## §6 Maple Health is collaborative care, reimagined
- Heading: "Maple Health is collaborative care, reimagined".
- Text: "Maple Health is the first AI-powered collaborative care platform, embedding Stackline Systems's AI into the CoCM model to make quality care scalable and sustainable.".
- Text: "Stackline Systems AI — Our AI mental health platform, integrated with the world's most trusted health systems.".

## §7 Products that work the way your system does
- Heading: "Products that work the way your system does".
- Card "AI Self-Help": "Also known as Stackline Systems AI — The digital front door to mental health support".
- Card "Copilot": "Also known as Stackline Systems Copilot — AI-guided support that helps clinicians work smarter".

## §8 Always on, always there
- Eyebrow: "Why Stackline Systems?".
- Heading: "Always on, always there".
- Text: "No matter the time of day, Stackline Systems is ready to help: no appointments, no waiting, just instant access to care.".
- Visual: Chat panel (CSS panel) showing "Hi Leda! How are you doing?", "Tell me what happened, Leda.", "I'm really stressed", "Stress can leave us feeling tense and on the edge most of the times", "I would like to take a short assessment that would help us see how stress is affecting you.".

## §9 Backed by research, trusted by people
- Heading: "Backed by research, trusted by people".
- Quote "Stackline Systems has helped me a lot. It has helped me to understand my feelings and to manage my anxiety." — Sarah.
- Quote "Stackline Systems has helped me a lot. It has helped me to understand my feelings and to manage my anxiety." — Sarah.
- Quote "The app is so easy to use and I love that I can talk to someone whenever I need to." — Alex.
- Quote "Stackline Systems has been a great help for me. It has helped me to manage my stress and anxiety." — Priya.

## §10 Proven outcomes, not just promises
- Eyebrow: "The scale of our impact".
- Heading: "Proven outcomes, not just promises".
- "1,000,000+" — "Conversations every month".
- "12+ Million" — "downloads worldwide".
- "600,000+" — "Users active every month".
- "4.8" — "App store rating".
- "11+ Million" — "lives covered".
- "93%" — "Of users say Stackline Systems helps".

## §11 Latest news
- Heading: "Latest news".
- Card "Introducing 'Kins' — Built for teens".
- Card "Stackline Systems at a global economic summit: Advancing youth mental health".
- Card "Stackline Systems's new CEO on scaling mental health".

## §12 Everyday mental health, for everyone.
- Heading: "Everyday mental health, for everyone.".
- Text: "Start your journey with Stackline Systems today.".
- Buttons: "Book a demo".

## §13 Footer
- Text: "Disclaimer: Stackline Systems is not designed to assist with crises such as abuse, severe mental health conditions that may require immediate professional help, or situations involving thoughts of self-harm or suicide. In a crisis, please contact your nearest emergency services, hospital, or suicide prevention hotline immediately. Stackline Systems's AI is designed to provide support and self-help tools, but it is not a substitute for professional medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional for any mental health concerns.".
- Text: "You must be at least 18 years of age to use Stackline Systems. If you are between 13 and 18 years of age, please…".
- Text: "Copyright 2026 at Stackline Systems Ltd, All Rights Reserved.".
- Text: "hello@stacklinesystems.example".
- Column "Company": "Our Tech", "For Healthcare", "For Insurers", "For Impact", "For Work", "Resources", "About Us".

## §8A Motion Table

| # | Element | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Hover on Our Tech | Hover | no visible change observed | B |
| 2 | Section reveal | Scroll into view | stand-in fade and rise 0.6s ease | B |
| 3 | Button hover | Hover | stand-in lift 2px 0.2s ease | B |
| 4 | Video | Page load | none | X |
| 5 | Cookie banner | Page load | none built | X |

Status key: V = verified, B = not yet observed (build value is a stand-in), X = absent from the source.

## Responsive
- Desktop was observed; below 760px the nav collapses to logo and primary button and sections stack in one column (stand-in).

## What Does Not Exist
- No video.
- The age line stays cut.

## Build
- Single index.html: sticky nav, then the sections above in order, footer last.
- Section reveal on scroll is a stand-in (fade and rise, 0.6s ease) and is switched off under `prefers-reduced-motion: reduce`.

## Verify
- All strings appear verbatim and in order; cut strings stay cut.
- No external requests or media tags; no cookie banner.
- Layout holds at 1440px, 768px and 390px.
