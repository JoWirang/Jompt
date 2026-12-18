# Vectora Plus — Climate Tech Venture Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, confident venture-studio sites: a black page, bold rounded white headlines, a slowly morphing blue-violet 3D form and white pill buttons.

## Goal
Build a 1:1 replica of Vectora Plus (fictional climate-tech venture studio, vectoraplus.example) as one `index.html` with two hash views: home (default) and Companies (`#/companies`). English copy verbatim.

## Rules
- Copy text verbatim, including "©2026Vectora" with no space. Do not complete unseen text: "Stealth" has a name only; the second community quote has no speaker.
- Black page, bold white headings, pale grey body text, a blue-to-violet flowing form in the hero, white pill buttons with dark text, a very large faint dark-grey newsletter placeholder. Generic sans stacks only; nav in small capitals (write capitals literally).
- Verified motion: the hero form morphs and drifts continuously and slowly (stand-in 12 s loop; real value not recorded); section headings and text fade from dim to full brightness on entering the viewport (stand-in 500 ms). Nav hover shows no visible change.
- The founder video is a neutral still-frame box with a play area; no `<video>`.
- The "NEW VENTURES!" pop-up from the source is NOT built. No loader, no cookie banner. Links are dead except the Companies route.

---

# Replica Specification

## §1 Identity
Title "Vectora Plus - Climate Tech Venture Studio". English. Desktop observed.

## §2 Header (sticky)
Logo "Vectora Plus" left; "ABOUT", "COMPANIES", "HOW IT WORKS", "OPPORTUNITIES", "CAREERS", "COMMUNITY"; white pill "APPLY →" right.

## §3 Hero
"We partner with scientists, engineers and operators to build companies that slash emissions, remove carbon, and cool the planet." Large blue-violet 3D form on the right.

## §4 Founder story
"Vectora Plus brings the right advice, at the right moment, to help you navigate the road to your first customers." Still frame with play area; captions "Adrian, Radiant’s co-founder, on his journey with Vectora Plus", "Hear Adrian’s full story", "Radiant (Company) — A new way to recycle textile waste."

## §5 Portfolio and about
"Our portfolio companies" — "A snapshot of the companies we’re building together — a mix of radical ideas, applied science and relentless founders." "What is Vectora Plus?" — "We partner with scientists, engineers and operators to turn breakthrough ideas into the climate companies of the next decade."

## §6 How it works
"Over 12 months, you’ll work alongside our scientists, operators and investors to de-risk and validate your idea — with dedicated venture funding and a first salary." Steps: "Join the program — A six-week sprint to explore the most promising climate opportunities and validate your idea."; "Build your venture — Over 12 months, work alongside our scientists, operators and investors to de-risk and validate your idea."; "Raise your seed round — Receive funding and a first salary to build your company — up to €500k in pre-seed."; "Launch & scale — You run the company, with our team of experts around you, as you raise your next round and beyond."

## §7 Community and why
"Our community" — "We are freaked out by climate change. We built Vectora Plus to do something about it." — "Adrian — Radiant’s co-founder" — "Vectora Plus is an amazing partner. They bring the right people, the right science and the right funding at the right time. That’s what made Radiant possible." Second quote begins "Vectora Plus is not just an investor. They’re builders, like us. They roll up their sleeves and get into" (cut). "Why Vectora Plus?": "Focus — We back a small number of ventures, so you get real time with our team."; "Science — We turn scientific breakthroughs into companies that matter."; "Funding — We invest at the earliest stage, before anyone else will."; "Network — We connect you with the people who can help you build, hire and sell."

## §8 CTA, newsletter, footer
"Ready to Work on the Biggest Problem of all Time?" — "We are freaked out about climate change — but we are optimists. With the right people, building the right solutions, we can get to net zero in time. Reshape entire industries. And cool the planet." — "This decade is the inflection point. What are you waiting for?" — "APPLY NOW →". Newsletter "SIGN UP TO OUR NEWSLETTER:", placeholder "hello@vectoraplus.example", arrow "Submit", checkbox "I accept the privacy & terms" *. Footer: "About", "Companies", "How It Works", "Opportunities", "Community"; "Support", "FAQ’s", "Careers", "Contact Us"; "Connect", "HANGAR 9, 5 Quay Lane, 10200 Valmarin, Northmere"; "Privacy & Terms", "©2026Vectora", "Made by", "Numbra"; two unlabelled social icons.

## §9 Companies view
Large empty black area, then: "Aerolume — We engineer bacteria to turn CO₂ and renewable energy into e-fuels and proteins." (ENERGY INDUSTRY, SEED); "Vela Hydrogen — A green hydrogen technology company." (ENERGY INDUSTRY, SEED); "Recover Metals — Turning industrial waste into high-value metals." (ENERGY INDUSTRY, SEED); "Stealth". Then a large violet-blue CTA block (same copy as §8) and the newsletter/footer. No animation on this view.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration/Easing |
|---|---|---|---|---|
| 1 | Hero 3D form morphs and drifts slowly | automatic | verified | not recorded (12 s stand-in) |
| 2 | Section text fades dim → bright | scroll into view | verified | not recorded (500 ms stand-in) |
| 3 | Nav / APPLY hover | hover | no visible change | — |
| 4 | Founder video | — | not played | — |

## Responsive
Desktop only observed. Under 800px nav collapses to logo + APPLY, steps and points stack.

## What Does Not Exist
"NEW VENTURES!" pop-up (not built), loader, cookie banner, video playback, working forms.

## Build
One `index.html`, inline CSS/JS, hash routing, SVG/CSS gradient blob with keyframe morph, IntersectionObserver fade, `prefers-reduced-motion` disables both.

## Verify
Hero sentence verbatim; four steps; "©2026Vectora"; no `<video>`, no external requests.
