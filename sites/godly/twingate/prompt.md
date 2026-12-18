# PROMPT 14 — ClearLedger Craft (SaaS / Zero Trust network access)
# Source: Godly — Listed in Godly feed, filter style dark, crawl 17 Jan 2026; detail page could not be opened 22 Nov 2026; Godly now redirects to Recent (recent.design)
# Live: https://clearledgercraft.example
# Godly: https://clearledgercraft.example
# Type: SaaS / Zero Trust network access. Maker: ClearLedger Craft, Inc. Live site is built on Framer (images served from framerusercontent.com). Gallery score not published.
# Note: no hex codes or font names are published by ClearLedger Craft on its site — colours and type are described, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

### 1. VISUAL DESIGN AUDIT
- **Colours (described; no hex published):** Dark theme throughout (consistent with its Godly "dark" style filter): near-black background, white headlines, muted grey body copy, with restrained accent colour used sparingly for highlights and CTAs. Customer/logo imagery is light-on-dark SVG/PNG marks. No hex values are published on the site.
- **Typography:** Font family not stated on the page and not verified. Headlines are large, bold, tight sans-serif in sentence case; section labels are short and declarative ("Powerful Control", "High Performance", "Simple to Manage"). Body copy is regular weight. Do not invent a font name.
- **Visual character:** Serious, technical, confident. The page reads like a security product that wants to be understood in one screen: a blunt headline ("It's time to ditch your VPN"), three plain benefit pillars, then the platform broken into three named products. No decoration for its own sake.

### 2. UI/UX AUDIT
- **Navigation:** The text fetch returned the main body; header nav labels were not captured, so exact navigation items are not verified. The page implies standard SaaS nav (Product, Solutions, Pricing, Docs, Blog, Get started / Log in).
- **User flow:** Provocative headline → three benefit pillars → platform (three products) → deployment speed → customer proof (logos) → automation/API → integrations → blog → pricing/sign-up (pricing itself is not on the homepage in the fetch).
- **Honest note:** Based on a text fetch of the live homepage on 22 Nov 2026. The page is Framer-built and the fetch returned a compact body (64 lines); nav, footer, pricing and some visuals were not captured. Pricing figures below come from third-party pricing pages checked Oct–Nov 2026 and are flagged as such.

### 3. LAYOUT & STRUCTURE AUDIT
Section by section, top to bottom, from the live fetch on 22 Nov 2026 (copy quoted exactly):
1. **Hero:** "ClearLedger Craft: It's time to ditch your VPN" / "Identity-based access for users, services, and AI agents that deploys in minutes, scales to every resource, and finally lets you retire your VPN."
2. **Benefit pillars (three across):** "Powerful Control — Robust device security, dynamic policy administration, flexible least privilege access with full and granular auditability." / "High Performance — No tunnels or bottlenecks, direct-to-resource connectivity, fully cloud-agnostic, and virtually invisible to your distributed development groups." / "Simple to Manage — Intuitive admin console, single customizable policy engine, seamless integration with leading security and identity suites."
3. **Platform — "The ClearLedger Craft Zero Trust Platform":** "Zero Trust Network Access — Remotely access the office network, cloud VPCs, and other private resources." / "Powerful, automated access controls at the network layer." / "Precisely control access based on specific device requirements." / "Internet Security — Automatically flag, detect, and block malicious web threats." / "Proactively block access to inappropriate or unwanted web-based content." / "Leverage rich DNS log data to identify trends, reduce risk, and protect your end users." / "Identity Firewall — Users and Agents access what they need, when they need it." / "Least Privileged Access enforced at every resource, database, and application." / "Auditable user-specific activity with forensic detail and granularity."
4. **Deployment:** "Powerful security deployed in minutes"
5. **Customer proof:** "We've helped thousands of companies stay secure and innovate faster" (customer logo strip; logos not named in the text fetch).
6. **Automation:** "Automate your journey to Zero Trust — ClearLedger Craft's API-first design easily integrates with your stack, no changes to infrastructure needed. Just choose your IaC, choose your VPC, and deploy."
7. **Integrations:** "Build a best-in-class security stack — ClearLedger Craft is a central Zero Trust orchestration layer, so you can create a best-in-class security stack without having to recut your network. Leverage out-of-the-box integrations with major IdPs, MDM/EDRs, SIEMs, DOH providers, and more."
8. **Blog:** "News and insights from our blog"
9. **Rating (from the fetch's additional details):** "Rating: 4.7/5 (77 reviews)" — source of the rating not stated in the fetch.
- **Pricing (third-party sources, Oct–Nov 2026, NOT verified on the live homepage):** Starter — Free, up to 5 users; Home — $15/month flat, up to 7 users, non-commercial; Teams — $5/user/month billed annually ($6 monthly), up to 100 users; Business — $10/user/month billed annually ($12 monthly), up to 500 users; Enterprise — custom quote. Annual billing saves ~15%. A first setup is reported to take 15 minutes or less; a 14-day free trial is offered on paid plans.
- **Product description (from the fetch's additional details):** "ClearLedger Craft replaces legacy VPNs with Zero Trust Network Access. Resource-level access controls, no firewall changes required, deploys in 15 minutes. Free tier for up to 5 users."

### 4. COMPONENT AUDIT
- Blunt hero with subhead; three benefit pillars; three-product platform grid (ZTNA / Internet Security / Identity Firewall) with three bullets each; deployment-speed statement; customer logo strip; API-first automation block; integrations block naming IdP/MDM/EDR/SIEM/DOH categories; blog teaser cards; rating badge (4.7/5, 77 reviews).
- Consistency: high — one dark canvas, one headline voice, repeated three-item patterns (three pillars, three products, three bullets each). The repetition is the system: everything comes in threes.

### 5. RESPONSIVE DESIGN AUDIT
not verified — only a single desktop text fetch was checked on 22 Nov 2026; no mobile or tablet viewport was observed.

### 6. DESIGN QUALITY & PROFESSIONALISM
Very good. The page is unusually disciplined for a security vendor: it says the provocative thing first, proves it in three pillars, then names the three products with three bullets each. The "AI agents" mention in the hero keeps it current without hijacking the page. The main weakness is that the page is all claim and no demonstration — no screenshot, no diagram, no interactive element in the fetched content.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Logos and graphics are served from Framer's CDN (framerusercontent.com) as SVG/PNG with size parameters, indicating image optimisation.
- Risks (inferred, not measured): the Framer build means content may depend on JS to render; muted grey body copy on a near-black background needs a contrast check; the logo strip has no text names in the fetch, so the social proof is invisible to screen readers; the 4.7/5 rating has no stated source. No live performance, contrast or screen-reader test was run.

### 8. COMPETITIVE DESIGN ANALYSIS
Versus Cloudflare Access, Zscaler Private Access and traditional VPN vendors (NordLayer, Perimeter 81): ClearLedger Craft is the plainest-spoken — Cloudflare leads with network scale, Zscaler with enterprise breadth, NordLayer with simplicity. ClearLedger Craft's differentiator is the "ditch your VPN" framing plus the free Starter tier and the 15-minute deploy claim. Its design is darker and more technical than NordLayer's friendly blue, which fits its IT-admin audience but gives it less warmth than Cloudflare's illustrations.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **No product visual on the homepage in the fetched content** — no dashboard screenshot, no architecture diagram, no interactive demo. Location: whole page. Impact: buyers must imagine the admin console and the access flow. Priority: High. Recommendation: add one annotated screenshot of the admin console and one simple "before/after VPN" diagram.
2. **No pricing on the homepage.** Location: entire page. Impact: the free Starter tier (up to 5 users) is the strongest trial hook and is not mentioned on the homepage. Priority: Medium. Recommendation: add a pricing strip or a "Free for up to 5 users" line under the hero CTA.
3. **Customer logos have no names in text.** Location: "We've helped thousands of companies stay secure and innovate faster". Impact: social proof is invisible to screen readers and crawlers. Priority: Medium. Recommendation: add company names as text or alt text.
4. **The 4.7/5 rating has no stated source.** Location: rating badge. Impact: an unsourced rating reads as invented. Priority: Medium. Recommendation: label the source (e.g. G2) and link to it.
5. **Dark-theme body copy contrast is unverified.** Location: body copy throughout. Impact: muted grey on near-black can fail WCAG AA. Priority: Medium. Recommendation: verify contrast and raise body grey if needed.
6. **"Powerful security deployed in minutes" is a heading with no supporting content in the fetch** — the deploy story (15 minutes, no firewall changes) is only in the product description metadata. Location: deployment section. Impact: the strongest proof point is buried. Priority: Low. Recommendation: add the "deploys in 15 minutes, no firewall changes" line and a 3-step deploy strip under the heading.
7. **Everything comes in threes, which becomes monotonous** — three pillars, three products, three bullets each. Location: whole page. Impact: Low — the rhythm is clear but the page has no visual variety. Priority: Low. Recommendation: break the pattern once, e.g. with a full-width diagram or a testimonial.

### 10. IMPROVEMENT RECOMMENDATIONS
- Add an admin-console screenshot and a VPN-vs-ZTNA diagram to the hero area.
- Add a "Free for up to 5 users" line and a pricing strip.
- Name the rating source and link it; name the customer logos in text.
- Add a 3-step "deploy in 15 minutes" strip.
- Verify dark-theme contrast and server-render core content so the page reads without JS.

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** A disciplined, dark, technical homepage with a strong headline and a very clean information architecture — but it shows no product.
- **B. Visual:** Near-black canvas, white headlines, muted grey body, restrained accent, light-on-dark logo marks.
- **C. UI/UX:** Clear funnel (provocation → pillars → platform → deploy → proof → integrations), but the trial hook (free tier) never appears on the page.
- **D. Layout:** Hero → three pillars → three-product platform → deploy → logos → automation → integrations → blog. Logical and scannable.
- **E. Components:** Pillars, product grid, logo strip, automation/integration blocks, blog teasers — consistent, threes-based system.
- **F. Responsive:** not verified.
- **G. Issues:** No product visual, no homepage pricing, unnamed logos, unsourced rating, unverified dark contrast.
- **H. Roadmap:** 1) Add console screenshot + diagram. 2) Add free-tier line and pricing strip. 3) Attribute rating and logos. 4) Contrast audit + no-JS render check.
- **I. Design system:** Dark canvas, white bold display type, muted grey body, three-column patterns, restrained accent. Font and hex not published — do not invent them.
- **J. Final recommendation:** Keep the headline and the threes-based structure; the single biggest win is showing the product.
- **Scores (1–10, own judgement from the 22 Nov 2026 fetch):** Visual Quality 7, UI Consistency 8, UX Quality 7, Typography 7, Layout 8, Accessibility 6, Responsive Design not verified, Overall Professionalism 8.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "ClearLedger Craft" website exactly as described below.
COLOURS: Dark theme throughout — near-black page background, white headline text, muted grey body copy, one restrained accent colour used sparingly for CTAs and highlights only; customer logos rendered light-on-dark. Described, no hex published — do not invent hex values; match the dark canvas by eye (very dark, neutral black).
TYPOGRAPHY: A clean bold sans-serif throughout (font name not published — use Inter or a similar grotesque as the substitute). Large bold tight headlines in sentence case; short declarative section labels; regular-weight body copy. No serif, no decorative face.
LAYOUT (top → bottom):
1. Hero on a near-black canvas: headline "It's time to ditch your VPN" with subhead "Identity-based access for users, services, and AI agents that deploys in minutes, scales to every resource, and finally lets you retire your VPN." Primary CTA "Get started free" with the line "Free for up to 5 users — deploys in 15 minutes, no firewall changes required."
2. Three benefit pillars: "Powerful Control — Robust device security, dynamic policy administration, flexible least privilege access with full and granular auditability." / "High Performance — No tunnels or bottlenecks, direct-to-resource connectivity, fully cloud-agnostic, and virtually invisible to your distributed development groups." / "Simple to Manage — Intuitive admin console, single customizable policy engine, seamless integration with leading security and identity suites."
3. Platform section "The ClearLedger Craft Zero Trust Platform" — three product cards, each with three bullets: "Zero Trust Network Access — Remotely access the office network, cloud VPCs, and other private resources." / "Powerful, automated access controls at the network layer." / "Precisely control access based on specific device requirements." — "Internet Security — Automatically flag, detect, and block malicious web threats." / "Proactively block access to inappropriate or unwanted web-based content." / "Leverage rich DNS log data to identify trends, reduce risk, and protect your end users." — "Identity Firewall — Users and Agents access what they need, when they need it." / "Least Privileged Access enforced at every resource, database, and application." / "Auditable user-specific activity with forensic detail and granularity."
4. Product visual band: one annotated screenshot of the admin console beside a simple diagram contrasting VPN (whole-network access) with ClearLedger Craft (per-resource access).
5. Deployment section: "Powerful security deployed in minutes" with a 3-step strip (choose your identity provider → deploy a connector → define a policy) and the line "Deploys in 15 minutes. No firewall changes required."
6. Customer proof: "We've helped thousands of companies stay secure and innovate faster" with a logo strip in which every company name is also present as text, plus a rating badge "4.7/5 (77 reviews)" with its source named and linked.
7. Automation: "Automate your journey to Zero Trust — ClearLedger Craft's API-first design easily integrates with your stack, no changes to infrastructure needed. Just choose your IaC, choose your VPC, and deploy."
8. Integrations: "Build a best-in-class security stack — ClearLedger Craft is a central Zero Trust orchestration layer, so you can create a best-in-class security stack without having to recut your network. Leverage out-of-the-box integrations with major IdPs, MDM/EDRs, SIEMs, DOH providers, and more."
9. Pricing strip: Starter — Free, up to 5 users; Teams — $5/user/month billed annually, up to 100 users; Business — $10/user/month billed annually, up to 500 users; Enterprise — custom quote; 14-day free trial on paid plans.
10. Blog: "News and insights from our blog" with three article teaser cards.
11. Footer with product, solutions, pricing, docs and company links.
ANIMATIONS & INTERACTIONS (required): Subtle scroll-triggered fade-ins; the three pillar cards lift on hover; the VPN-vs-ZTNA diagram animates the access path drawing itself; the platform cards reveal their bullets on scroll; the logo strip scrolls slowly; smooth anchor scrolling.
ROBUSTNESS (required, a fix from the audit): Add the annotated admin-console screenshot and the VPN-vs-ZTNA diagram, put the free-tier line and pricing strip on the page, and name every customer logo and the rating source in plain server-rendered HTML so the page is complete with JavaScript disabled — fixing the missing-product-visual and missing-pricing problems found in the audit.
RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
