# PROMPT 06 — Stackline Lab (SaaS / Email API)
# Source: Godly — Listed in Godly feed, filter style dark, crawl 17 Jan 2026; detail page could not be opened 22 Nov 2026; Godly now redirects to Recent (recent.design)
# Live: https://stacklinelab.example
# Godly: https://stacklinelab.example
# Type: SaaS / Email API. Developer-first transactional and marketing email platform; built with Next.js, hosted on Vercel; open-source react-email component library. No gallery score published.
# Note: no hex codes or font names are published by Stackline Lab itself — colours and type are described, never invented. Hex values and font names below are reported by independent design-system extractions that measured the live DOM (Emblematic, Fudge, Open Design, Nov 2026), not stated on Stackline Lab's own pages; they are labelled as such wherever used.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

### 1. VISUAL DESIGN AUDIT
- **Colours (described):** A pure-black, gallery-like dark canvas. Near-white text, warm-grey secondary text, and hairline icy blue-tinted borders give every container a cold, crystalline edge. Colour is used sparingly: one mint-green accent for actions and status, plus small low-opacity atmospheric glows (orange, blue, green, red, yellow) at the top of selected sections. Email mockups appear as compact white cards inset into the black canvas, like print insets in a magazine.
- **Colours (reported from live-DOM measurement, not vendor-published):** canvas `#000000`; primary text `#f0f0f0` / `#fcfdff`; muted text `#a1a4a5`; surface `#18191c`; elevated surface `#212629`; mint accent `#22ff99` (also reported as `#11ff99`); accent orange `#ff801f` / `#ff5900`; accent blue `#3b9eff`; accent yellow `#ffc53d`; accent red `#ff2047`; border tint reported as `rgba(214, 235, 253, 0.19)` / `#d6ebfd30`.
- **Typography (reported from live-DOM measurement, not vendor-published):** Domaine Display (Klim serif) for hero headlines at very large sizes (reported ~76–96px, weight 400, tight line-height ~1.0, negative tracking); ABC Favorit (Dinamo) for section headings and marketing prose; Inter for body and UI text (body ~16–18px, line-height 1.5); Commit Mono / Geist Mono for code. The serif-led display type against technical monospace code is the site's signature contrast.
- **Visual character:** Editorial luxury meets developer tooling — a magazine-cover serif headline on a void-black stage, with code windows and email mockups as the only "product photography". Calm, generous pacing; restrained, confident, slightly literary. No gradients painted across full bands; depth comes from translucent white borders and soft glows only.

### 2. UI/UX AUDIT
- **Navigation:** Top navigation bar (text fetch did not expose the full nav labels, so exact menu items are not verified — see honesty note). Primary conversion path is sign-up / start-sending, with an "Explore Enterprise" link and a "Send with Next.js" link visible in the fetched text.
- **User flow:** Hero value proposition → social proof ("Companies of all sizes trust Stackline Lab…") → integration/code section → feature grid (Test mode, Modular webhooks, editor, contacts, analytics, React email) → deliverability section → testimonial (Guillermo Rauch, CEO at Vercel) → feature checklist ("Everything in your control") → closing CTA "Email reimagined. Available today."
- **Honest note:** The audit is based on a text fetch of the live homepage on 22 Nov 2026 (crawled 09:57 UTC). Interactive elements (WebGL hero, video, hover states, mobile menu, exact nav labels, footer links) did not render in the text fetch and were not verified. No live browser was used.

### 3. LAYOUT & STRUCTURE AUDIT
Section by section, top to bottom, from the live homepage text fetch (22 Nov 2026):
1. **Hero:** "Email for developers" — "The best way to reach humans instead of spam folders. Deliver transactional and marketing emails at scale." Sub-line: "Companies of all sizes trust Stackline Lab to deliver their most important emails." CTA: "Explore Enterprise".
2. **Integrate:** "A simple, elegant interface so you can start sending emails in minutes. It fits right into your code with SDKs for your favorite programming languages."
3. **First-class developer experience:** "We are a team of engineers who love building tools for other engineers. Our goal is to create the email platform we've always wished we had — one that *just works*."
4. **Test mode:** "Simulate events and experiment with our API without the risk of accidentally sending real emails to real people." — "Learn more".
5. **Modular webhooks:** "Receive real-time notifications directly to your server. Every time an email is delivered, opened, bounces, or a link is clicked." — "Learn more".
6. **Write using a delightful editor:** "A modern editor that makes it easy for anyone to write, format, and send emails. Visually build your email and change the design by adding custom styles." Mockup labels: "Styles, Test, Send, From hello@stacklinelab.example, To Newsletter, Subject Weekly Newsletter".
7. **Go beyond editing:** "Group and control your contacts in a simple and intuitive way. Straightforward analytics and reporting tools that will help you send better emails."
8. **Contact management:** "Import your list in minutes, regardless the size of your audience. Get full visibility of each contact and their personal attributes." — "Learn more".
9. **Broadcast analytics:** "Unlock powerful insights and understand exactly how your audience is interacting with your broadcast emails." — "Learn more".
10. **Develop emails using React:** "Create beautiful templates without having to deal with <table> layouts and HTML. Powered by react-email, our open source component library."
11. **Reach humans, not spam folders** — eight deliverability features: "Proactive blocklist tracking", "Faster time to inbox" ("Send emails from the region closest to your users. Reduce delivery latency with North American, South American, European, and Asian regions."), "Build confidence with BIMI", "Managed dedicated IPs", "Dynamic suppression list", "IP and domain monitoring", "Verify DNS records", "Battle-tested infrastructure", "Prevent spoofing with DMARC".
12. **Testimonial:** "Stackline Lab is transforming email for developers. Simple interface, easy integrations, handy templates. What else could we ask for." — Guillermo Rauch, CEO at Vercel. Link: "Send with Next.js".
13. **Everything in your control:** "All the features you need to manage your email sending, troubleshoot with detailed logs, and protect your domain reputation – without the friction."
14. **Beyond expectations:** "Stackline Lab is driving remarkable developer experiences that enable success stories, empower businesses, and fuel growth across industries and individuals."
15. **Closing CTA:** "Email reimagined. Available today."
- **Pricing (from the live pricing page, stacklinelab.example verified via search 22 Nov 2026):** "Start for free and scale as you grow." Free $0/mo — 3,000 emails/mo, 100 emails a day, 3 domains, 3 inboxes. Pro $20/mo — 50,000 emails/mo, extra emails $0.90/1,000. Scale $90/mo — 100,000 emails/mo. Enterprise — custom, "Performance at any scale".

### 4. COMPONENT AUDIT
- **Buttons:** Pill-shaped (reported radius 9999px), transparent backgrounds with hairline borders; primary actions in near-white on black. Consistent across sections.
- **Code windows:** Dark code-window shells with hairline traffic-light dots, monospace type — the hero-adjacent "product shot".
- **Email mockup cards:** Compact white cards (Styles / Test / Send, From/To/Subject fields) inset into the black canvas.
- **Feature cards / list rows:** Deliverability features as a uniform list with bold lead-ins and one-line descriptions; consistent spacing and muted secondary text.
- **Links:** Repeated "Learn more" text links under feature blocks; consistent treatment.
- **Testimonial block:** Large quote with Vercel logo and named attribution (Guillermo Rauch, CEO at Vercel).
- **Consistency:** Very high — one dark register throughout, one border treatment, one button shape, one type hierarchy. No light sections anywhere on the homepage.

### 5. RESPONSIVE DESIGN AUDIT
- not verified. Only a single desktop text fetch was available on 22 Nov 2026; no mobile or tablet viewport was checked, and no live browser was used.

### 6. DESIGN QUALITY & PROFESSIONALISM
- Exceptional. The serif-display-on-black direction is distinctive among developer tools and is executed with discipline: nothing on the page fights the headline. Copy is short, confident, and developer-literate ("one that *just works*"). Social proof is a single strong quote rather than a logo wall. The site feels premium without feeling decorated.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- **Performance:** Built with Next.js on Vercel; the text fetch returned a compact page, but WebGL hero graphics and video (reported by third-party directories) are likely the heaviest assets — not measured in this audit.
- **Accessibility:** Near-white text on pure black gives very high contrast. Risk points not verified in a text fetch: the muted grey body text (`#a1a4a5` range) at small sizes may sit close to WCAG AA limits on pure black; code samples and the white email mockups need focus-visible states and keyboard access that could not be checked here. No accessibility statement was verified on the homepage.

### 8. COMPETITIVE DESIGN ANALYSIS
- Against SendGrid, Mailgun, Postmark and Amazon SES, Stackline Lab's site is the most editorial and the least "dashboard-screenshot" of the category: competitors lead with product UI or pricing tables, Stackline Lab leads with typography and a single idea (email that reaches humans). The trade-off is that a first-time visitor sees less of the actual dashboard than on competitor pages; the code-first framing compensates by speaking directly to the developer buyer.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **Location: Hero — no visible primary sign-up CTA in the fetched text.** Impact: the first screen's only captured CTA is "Explore Enterprise", which routes the majority (self-serve developers) away from the fastest path. Priority: High. Recommendation: keep a prominent "Start sending" / "Get started" button beside the Enterprise link in the hero.
2. **Location: Deliverability section — truncated link text in the live fetch** (e.g. "added to a such as those offered by with removal requests generated by Stackline Lab"). Impact: suggests inline links/images whose labels are lost in some render paths; in the worst case real visitors see broken sentence flow. Priority: Medium. Recommendation: audit the section's inline-link markup so sentences read complete without their links.
3. **Location: Pricing — plan prices are not on the homepage.** Impact: developers comparing tools must click through to /pricing; the homepage sells on emotion but hides the $0 entry point. Priority: Low. Recommendation: add a one-line "Free up to 3,000 emails/mo" anchor under the hero CTA.
4. **Location: Feature sections — repeated "Learn more" links with no destination context.** Impact: screen-reader users hear the same link text many times; SEO value is diluted. Priority: Medium. Recommendation: give each link an accessible label naming its destination ("Learn more about Test mode").
5. **Location: Visual — near-total reliance on a single dark register.** Impact: long page can feel monotonous on scroll; white email mockups are the only light relief. Priority: Low. Recommendation: keep the dark register but vary section rhythm with one light "proof" band (e.g. the testimonial) — only if it does not break the brand.
6. **Location: Social proof — single testimonial, no logo strip in fetched text.** Impact: "Companies of all sizes trust Stackline Lab" is asserted without visible logos in the fetched content. Priority: Low. Recommendation: verify the logo strip renders; if it is image-only, add alt text and a text fallback.

### 10. IMPROVEMENT RECOMMENDATIONS
- Add a self-serve hero CTA next to "Explore Enterprise".
- Give every "Learn more" link a descriptive accessible name.
- Surface the free tier ("3,000 emails/mo, $0") on the homepage, not only on /pricing.
- Check muted-grey body text contrast at 14px and below against WCAG AA.
- Verify the logo strip and WebGL hero degrade gracefully when images/WebGL are disabled.
- Keep the serif display type — it is the brand's most defensible asset — and do not dilute it with additional accent colours.

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** A disciplined, editorial dark developer landing page. One idea, one canvas, one type system, executed with unusual restraint.
- **B. Visual:** Pure-black canvas, near-white serif display type, icy hairline borders, mint accent used sparingly, low-opacity colour glows. Distinctive and premium.
- **C. UI/UX:** Clear funnel (hero → integrate → features → deliverability → proof → CTA) but the hero's captured CTA skews enterprise and the nav could not be fully verified.
- **D. Layout:** Fifteen sections in a calm single-column rhythm; copy is short and exact; the deliverability list is the densest block.
- **E. Components:** Pill buttons, code windows, white email mockups, uniform feature rows — highly consistent.
- **F. Responsive:** not verified.
- **G. Issues:** Hero CTA imbalance (High); repeated non-descriptive links and truncated inline-link sentences (Medium); pricing absent from homepage, single-testimonial proof (Low).
- **H. Roadmap:** 1) Fix hero CTA. 2) Fix link labels and deliverability copy. 3) Add free-tier anchor. 4) Contrast audit on muted text. 5) Verify logo strip and WebGL fallback.
- **I. Design system:** Tokens (reported, not vendor-published): black canvas, near-white ink, warm-grey muted text, icy blue-tinted hairline borders, mint accent, five low-opacity glow accents, pill radius, Domaine Display / ABC Favorit / Inter / Commit Mono type stack.
- **J. Final recommendation:** Rebuild faithfully — the design's value is its restraint. Do not "improve" it by adding colour, light sections, or extra components.
- **Scores (1–10, auditor's own):** Visual Quality 9, UI Consistency 9, UX Quality 7, Typography 10, Layout 8, Accessibility 7, Responsive Design not verified, Overall Professionalism 9.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Stackline Lab" website exactly as described below.

COLOURS: A pure-black canvas (described, no hex published by the vendor; independent live-DOM measurements report `#000000` for the background and `#f0f0f0` / `#fcfdff` for primary text — use those reported values). Near-white primary text, warm-grey muted secondary text (reported `#a1a4a5`), dark grey surfaces for cards and panels (reported `#18191c` and `#212629`). Hairline borders with a faint icy blue tint (reported `rgba(214, 235, 253, 0.19)`). One mint-green accent for primary actions and status (reported `#22ff99`). Small low-opacity atmospheric glows in orange, blue, green, red and yellow at the top of selected sections only (reported `#ff801f`, `#3b9eff`, `#11ff99`, `#ff2047`, `#ffc53d`). Email mockups are compact WHITE cards inset into the black canvas. No full-band gradients, no light sections.

TYPOGRAPHY: Serif-led display type. Hero headlines in a large elegant serif display face (reported: Domaine Display, ~76–96px, weight 400, line-height ~1.0, tight negative tracking) — if that exact face is unavailable, use a high-contrast editorial serif (e.g. Playfair Display) at the same scale and weight; never use a generic sans for the hero. Section headings and marketing prose in a clean geometric sans (reported: ABC Favorit; fallback Inter, ~24–56px, weight 500, tight tracking). Body and UI text in Inter (~16–18px, line-height 1.5). Code in a monospace face (reported: Commit Mono / Geist Mono; fallback JetBrains Mono / IBM Plex Mono, ~13–14px).

LAYOUT (top → bottom):
1. Top navigation bar, dark and minimal, with the Stackline Lab wordmark left and sign-up / sign-in actions right (exact nav labels were not verified in the text fetch — keep the bar sparse: Product, Docs, Pricing, Sign in, Get started).
2. Hero, centred, very large serif headline: "Email for developers". Subhead: "The best way to reach humans instead of spam folders. Deliver transactional and marketing emails at scale." Supporting line: "Companies of all sizes trust Stackline Lab to deliver their most important emails." Buttons: primary "Get started" (robustness fix — the fetched hero only showed "Explore Enterprise"; include BOTH, with Get started first) and secondary "Explore Enterprise". Below, a dark code window showing a short send-email code sample.
3. "Integrate" — heading plus copy: "A simple, elegant interface so you can start sending emails in minutes. It fits right into your code with SDKs for your favorite programming languages."
4. "First-class developer experience" — "We are a team of engineers who love building tools for other engineers. Our goal is to create the email platform we've always wished we had — one that *just works*."
5. Two-column feature rows, each with a short heading, one-to-two-sentence copy and a "Learn more" link: "Test mode" ("Simulate events and experiment with our API without the risk of accidentally sending real emails to real people."); "Modular webhooks" ("Receive real-time notifications directly to your server. Every time an email is delivered, opened, bounces, or a link is clicked.")
6. "Write using a delightful editor" — "A modern editor that makes it easy for anyone to write, format, and send emails. Visually build your email and change the design by adding custom styles." Include the white email-composer mockup card labelled "Styles, Test, Send" with fields "From hello@stacklinelab.example", "To Newsletter", "Subject Weekly Newsletter".
7. "Go beyond editing" — "Group and control your contacts in a simple and intuitive way. Straightforward analytics and reporting tools that will help you send better emails."
8. "Contact management" — "Import your list in minutes, regardless the size of your audience. Get full visibility of each contact and their personal attributes." — "Learn more".
9. "Broadcast analytics" — "Unlock powerful insights and understand exactly how your audience is interacting with your broadcast emails." — "Learn more".
10. "Develop emails using React" — "Create beautiful templates without having to deal with <table> layouts and HTML. Powered by react-email, our open source component library."
11. "Reach humans, not spam folders" — an eight-item deliverability list, each with a bold lead-in and one sentence: "Proactive blocklist tracking"; "Faster time to inbox" ("Send emails from the region closest to your users. Reduce delivery latency with North American, South American, European, and Asian regions."); "Build confidence with BIMI"; "Managed dedicated IPs"; "Dynamic suppression list"; "IP and domain monitoring"; "Verify DNS records"; "Battle-tested infrastructure"; "Prevent spoofing with DMARC".
12. Testimonial block, large serif quote: "Stackline Lab is transforming email for developers. Simple interface, easy integrations, handy templates. What else could we ask for." — Guillermo Rauch, CEO at Vercel. Link: "Send with Next.js".
13. "Everything in your control" — "All the features you need to manage your email sending, troubleshoot with detailed logs, and protect your domain reputation – without the friction."
14. "Beyond expectations" — "Stackline Lab is driving remarkable developer experiences that enable success stories, empower businesses, and fuel growth across industries and individuals."
15. Closing CTA, large serif: "Email reimagined. Available today." with a Get started button.
16. Footer, black, minimal, with product/docs/company link columns and "© 2026 Stackline Lab".
17. Pricing note (from the live pricing page, for the pricing section if included): "Start for free and scale as you grow." Free $0/mo — 3,000 emails/mo, 100 emails a day, 3 domains, 3 inboxes. Pro $20/mo — 50,000 emails/mo, extra emails $0.90/1,000. Scale $90/mo — 100,000 emails/mo. Enterprise — custom, "Performance at any scale".

ANIMATIONS & INTERACTIONS (required): Subtle fade-and-rise on scroll for each section (no bouncy easing); soft low-opacity colour glows that drift very slowly at section tops; code window with a typed-line effect on load; pill buttons with a gentle brightness lift on hover; hairline borders that brighten slightly on card hover; smooth anchor scrolling. No carousels, no autoplay video, no parallax hero.

ROBUSTNESS (required, a fix from the audit): The hero MUST include a prominent self-serve "Get started" button next to "Explore Enterprise" (the live hero's captured CTA skewed enterprise-only). Every "Learn more" link MUST carry a descriptive accessible name naming its destination (e.g. aria-label "Learn more about Test mode"). The free tier ("Free — $0/mo, 3,000 emails/mo") MUST appear as a one-line anchor under the hero CTA. Muted grey body text MUST meet WCAG AA contrast on black (lighten it if needed).

RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
