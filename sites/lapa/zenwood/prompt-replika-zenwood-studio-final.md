# Note & Type House — Web Design Studio Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds polished one-person studio sites: a sky gradient that shifts on scroll, a floating white pill menu, big bold sans headlines and rounded white cards.

## Goal
Build a 1:1 replica of Note & Type House (https://notetypehouse.example), a web design studio for startups and founders. One `index.html`: the homepage plus a Work view (`#/work`) opened from the "Work" menu item.

## Rules
- Copy text verbatim, including truncations: "Remix Lab" and "Do you use" stay cut off.
- Pricing is ONLY: "Landing page" (Popular, from $3,000), "Full website" (from $6,000), "One week trial" ($1,000). Do not build "Starter/Growth/Scale", "$5,000", "$8,000" or "Simple pricing".
- Verified motion: the page background shifts with scroll position (blue → purple/pink → orange → cream). No twinkling stars, no card rotation, no hover animation ("Pricing" gets an instant underline; "Book a call" has no hover change).
- No cookie banner, popup, loader, audio or video. The "Let's chat" form is inert. FAQ answers were never opened: list questions only.
- Photos and site screenshots become neutral placeholders. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Note & Type House — web design and development studio for startups and founders. Title "Note & Type House". Observed desktop 1919×998.
- Palette: light blue top, scroll-linked sky gradient (blue, purple, pink, orange, cream `#e9ded8` / `#ede6de` / `#f7f2eb`); near-black `#1b1c1c`; link blue `#09f`; white rounded cards; grey small text; green dot on the badge.
- Type: grotesk sans for everything; H1 centred, line-height 105%. Pill radius 1000px. Breakpoints 810 / 1200px.

## §2 Header
- Top left "hello@notetypehouse.example"; top right logo "Note & Type House" with a small tree icon; centred floating white pill: "Home", "Work", "Pricing", "Contact" + black button "Book a call".

## §3 Hero
- Badge "Accepting projects for Q4" (green dot).
- H1 "Design that wins sales in a sea of lazy AI slop" ("wins sales" italic).
- "Website design and development for startups and founders, live in 2 weeks" + "Book a call".
- Static stack of work cards showing "regent block", "STRIDE X NORTHFIELD - WHERE IT ALL KICKS OFF", "Remix Lab", "View my work".

## §4 Why Note & Type House
- "Taste first" / "I have an eye for it and a taste level to match"
- "No middlemen" / "You'll work directly with me, from kickoff to launch. Nothing gets lost in translation"
- "Built to sell" / "Design that looks premium and turns visitors into customers"
- "Easy to manage" / "Clean builds your team can actually update without a developer"

## §5 Behind the scenes
- Heading plus scattered polaroid photo placeholders (paragraph not legible — omit).

## §6 How I work
- "01" "A call" / "Quick intro call. We talk through your business, your goals and what needs to happen next."
- "02" "Plan & design" / "I map out the site, then design it in Sketchwell, so you can see it before it's built."
- "03" "Build & test" / "I build the design into a fast, reliable website and test it until it's ready to launch."
- "04" "Launch & support" / "The site goes live, and I'll make sure everything runs smoothly afterwards."

## §7 Pricing — "Simple, upfront and no surprises"
- "Landing page" · "Popular" · "Starting at" "$3,000" · "Comet or Canvasly" / "Responsive design" / "CMS integration" / "Live in 2 weeks" · blue "Book a call".
- "Full website" · "Starting at" "$6,000" · "Everything in landing page" / "Priced per unique page" / "Scales as you grow" · "Book a call".
- "One week trial" · "$1,000" · "Direction + New hero section" / "Credited to your project" / "See how we work together" / "No lock-in" · "Book a trial".

## §8 Get a free audit / Let's chat
- Card "Get a free audit": "send me your site and I'll record a 2 min Clipnote on exactly what I'd change to convert more visitors".
- "Let's chat" — "Tell me about your project, or book a call in one click." + "Book a call"; form fields "Your name", "Email", "Tell me about your project", button "Send" (inert).

## §9 FAQ
"Do you use" (cut off) · "How much does a website cost?" · "How long does it take?" · "Comet or Canvasly: which should we choose?" · "Can my team update the site after launch?" · "Can you redesign or migrate our current site?" · "What about SEO and AI search?" · "How does a project work?" · "Who will I be working with?"

## §10 Closing and footer
- "Blending in is expensive. Let's make you stand out!" + "Book a call"; "Send an email" / "Follow me on Chirp".
- Footer "© Note & Type House Studio 2026".

## §11 Work view
- "Go back" and "Visit site"; full-width placeholders labelled as screenshots of client sites ("Coldest Picks", "Regent Block"); scrolling swaps the project image. Page title "Featured work" lives only in page data.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Background gradient shifts blue → purple/pink → orange | Scroll position | Verified | scroll-linked, not recorded |
| 2 | "Book a call" hover | Hover | No visible change | — |
| 3 | "Pricing" underline | Hover | Instant state change | — |
| 4 | Hero card stack | — | No motion | — |
Outside §8A: form input focus 150ms `cubic-bezier(.44,0,.56,1)`.

## Responsive
Only desktop observed. Below 810px: cards stack to one column, pill menu shrinks, H1 scales with clamp.

## What Does Not Exist
No twinkling stars, cookie banner, popup, loader, FAQ answers, Behind-the-scenes paragraph, or wrong pricing tiers.

## Build
One self-contained `index.html`, inline CSS/JS, no external assets; hash route `#/work`.

## Verify
Gradient changes while scrolling; three correct price cards; 9 FAQ questions without answers; Work view reachable and "Go back" returns.
