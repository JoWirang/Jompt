# Kern & Measure Studio — MVP Studio Scrapbook Landing Page (1:1 Replica Prompt)

## Role
Rebuild the Kern & Measure Studio homepage (recorded as https://kernmeasurestudio.example, observed live 29 Nov 2026 on desktop: two loads, full scroll, two hover rounds, the Blog page and a final reload) as a faithful, self-contained replica. Text comes only from screenshots.

## Goal
One `index.html`: a light-grey textured page whose hero is a dense scrapbook collage of tilted interface screenshots bleeding off the viewport edges, a pill nav and a centred headline; below it a narrow centred column with integrations, steps, work, testimonials, pricing, FAQ, founder note and a one-line footer. Include a `#blog` view for the Blog page top.

## Rules
- Copy text verbatim; leave text cut off at the viewport edge cut off.
- Inline CSS and JS only; no video, audio, iframes, external images, fonts, scripts or network requests. Collage items and work screenshots are CSS / HTML placeholders.
- Generic grotesque sans-serif and monospace stacks only.
- FAQ answers were not visible: show questions with `+` only (no answers).
- No cookie banner, no loader, no forms submitted.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Kern & Measure Studio — an MVP-building studio. English. Terminal colour tokens: `#151c23` (dark text), `#2f3a46`, `#637283`, `#99a5b2`, `#ced3da`, `#16a34a` (success green), `#dc2626`, `#f59e0b`, `#FACC14` (yellow), translucent greys `rgba(11,15,19,.035–.5)`, blue `rgba(59,130,246,.5)`. Radii from .25rem to 2.25rem plus pills. Headings 2.5rem.

## §2 Hero collage (full screen, items tilted, overlapping and cropped by the edges)
- Top left file tree: `public / assets / fonts / sans.woff2 / mono.woff2 / img / robots.txt / sitemap.xml / types / .gitignore / app.config.js / package.json / styles.config.ts`
- Top centre terminal: `remote: Resolving deltas: 100% (2/2), completed with 2 local objects. To https://kernmeasurestudio.example dfcaf81..76bc70f main -> main` (cut off)
- Top right payment list: `$9.00 USD Succeeded` with a green pill, torn paper edge and a white cable.
- Bottom left: QWERTY keyboard row + task table `Search tasks / Category / Team / ID / Task / AB325281 Marketing Strategy for the new product launch, includi… / AC247836 Support ★ Write a new FAQ, user guides, troublesho… / AB624725 Development Implement new features and functionalit…`
- Bottom right calendar `May 2024 Mo Tu We Th Fr Sa Su 29 30 1 2 3…` and email panel `Opal Reyes / Inbox / Drafts / Sent / Junk / Trash / Newsletters / Promos` + `Create an account / Get access to all features of the free plan. / Glide / Linkwork / OR CONTINUE WITH / Email / …@kernmeasurestudio.example`
- Small round down-arrow button at bottom centre (smooth-scrolls to 51 px).

## §3 Nav and headline
Pill nav `Home Blog Glossary Tools` (Home in a white pill; hovering Tools gives a light-grey pill, 75 ms ease-out). Headline: `Kern & Measure Studio turns your idea into the MVP. Fast, affordable, and stress-free.` — `Kern & Measure Studio` as a hand-drawn style wordmark, the rest bold dark sans. Below: `Book a call` (underlined, black `Sched` tag) and `or see pricing` (underlined, price-tag icon `$3,999`).

## §4 Sticky pill
After scrolling past 50 px a dark `Book a call` pill with a chat-bubble icon slides down and stays pinned at top centre over the content.

## §5 Integrations and How
Dashed box: `Integrated with payment gateways, authentication systems, databases, and email marketing platforms.`
`How?` — `1. Book a free 30-minute call: We'll discuss your idea, goals, and timeline.` / `2. Get a detailed estimate: You'll receive a written estimate with the project details.` / `3. Start building your product: We take it from there and send you weekly progress updates.`

## §6 Work and testimonials
`Here's what we've built lately.` — stack of tilted screenshots under a black `Watch works` pill.
`And what clients say.` — card: `Mira Lessing, MailPicker` / `Corin was a huge help in building our embedding tool for software discounts. He made sense of our half-formed ideas, turning them into something that actually worked.` Short ones: `Andrew — Corin understood exactly what I was looking for and delivered beyond expectations.` / `John K. — Our startup needed a quick MVP, and Kern & Measure Studio delivered fast. Their communication and process made everything seamless.` / `Matthew — They took my rough idea and turned it into a fully working product in weeks. Highly recommended!`

## §7 Pricing
`Pricing` / `MVP starts at $3,999/m.`
- Monthly `$3,999/m` — `Flexible plan, pay only when we work on your product. Pause or cancel anytime.` — `Weekly updates / 60 hours allocation / Unlimited requests / Post-launch support`
- `Single project` `$9,999+` — `Fixed deliverables, clear milestones, and a defined scope.` — `Fixed deliverables / Fixed milestones / 1–2 months to complete / All in monthly`

## §8 FAQ, founder, footer
`Questions? Check these.` — each with `+`: `Can my idea be implemented as an MVP?`; `What type of products do you make?`; `How long will it take?`; `Can you implement my design?`; `I don't have a design. What to do?`; `What if I don't need a landing page or blog?`; `Can I request changes once you start working?`; `What do I need to provide to you?`; `How do you hand it off to me?`; `Can you help me with further development?`; `What tech stack do you use?`; `Do you offer refunds?`
Text-editor window `about_the_founder.txt`: `Hello, I'm Corin. I went from being a 9-5 developer to launching my own products. The first two were quite successful, generating both income and happy users. Amazing feeling. / Seeing others having great ideas but can't bring them to life, motivated me to start Kern & Measure Studio. / You have an idea, we have coding skills. We build MVPs with just the right features for smooth performance and user love.`
`Ready to kick-start your product? Let's talk.` (`Let's talk` underlined). The same collage items reappear near the footer with different rotations and positions. Footer: `Kern & Measure Studio © 2026.` / `Tools Blog Glossary`.

## §9 Blog page (top view)
Clean light-grey page, rounded dashed-box logo `Ref.`, heading `Practical guides for building and growing apps`, white rounded rows ending with `>` and cut-off titles: `Top 5 AI music generators to turn your ideas into so…`; `How I automate ASO with AI: Keyword research to A…`; `How to check if your SaaS idea is worth building in…`; `How to validate your startup idea in 7 days (witho…`.

## §8A Motion Table

| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Scroll | Dark `Book a call` pill | Appears and stays pinned at top centre | Not observed in motion | not recorded (code: 600 ms + 150 ms delay, cubic-bezier(.4,0,.2,1)) |
| 2 | Scroll / load | Collage items | Same items reappear near footer with different rotation | Not observed in motion | not recorded (code: 600 ms ease-out) |
| 3 | Hover | Nav `Tools` | Light-grey pill background | Not observed in motion | not recorded (code: 75 ms ease-out) |
| 4 | Hover | `Book a call` / `see pricing` | No visible change | Not observed | not recorded (code: scale 1.05 in 100 ms / underline) |

Other code-only values: FAQ expand 300 ms ease-out; `spin` 1 s linear infinite; dialog overlay 200 ms.

## Responsive
Only desktop was checked. Breakpoints in CSS: 340, 640, 768, 1024, 1025, 1280 px. On narrow screens shrink and thin out the collage and keep the centred column readable.

## What Does Not Exist
No loader, video, slideshow, clock, mouse-follow or cookie banner; no visible FAQ answers; no blog article bodies.

## Build
Single `index.html`: absolutely positioned tilted collage cards in the hero, sticky pill driven by `scrollY > 50`, centred column sections, a second collage band before the footer, and a `#blog` hash view.

## Verify
Copy matches verbatim (including cut-offs); sticky pill appears after scrolling; no external requests; reduced motion removes the slide transitions.
