# Threadline Craft

- **URL:** https://threadlinecraft.example
- **Gallery:** Gallery
- **Type:** Marketplace landing page (AI training data, code, RL tasksets)
- **Author:** agot
- **Source:** DPS/prompt-library (14-threadlinecraft)

---

Rebuild the Threadline Craft homepage (https://threadlinecraft.example) exactly as audited above. Do not add sections, pages or features that are not in the audit. Do not invent hex codes, font names, prices or copy — use only what is written here.

**COLOURS:** Black design (Gallery lists Black as the site's colour; the live CSS did not render in the audit session, so build the intended dark design: black background, white text, with the asset cards on a dark panel). No hex codes were published — use a near-black background and white text.

**TYPOGRAPHY:** A clean sans-serif for headings and body (Gallery lists "neutral grotesque sans" as the typeface). Small sans-serif labels.

**LAYOUT — build it section by section, in this order, with this exact copy:**
1. **Nav:** "Product", "Buy data", "Estimator", "Blog", "Sign in", "Start selling".
2. **Hero:** "Monetize your data supply" (once — the audit capture showed it duplicated, which was a rendering fault, not a design choice). Subcopy: "Threadline Craft matches valuable data, code, technical expertise with AI companies that need high-quality training and evaluation supply." Buttons: "Start selling" and "Buy data".
3. **"Buy"** — "Buy data and expertise directly from vendors, at transparent prices." Button "Buy data".
4. **Asset listings (10 cards, each tagged "In demand" and "In stock"):** "Agentic coding & SWE RL taskset" — "$220,000" — "$110,000"; "The CodeBench Verified dataset" — "$110,000" — "$55,000"; "Private high-value coding datasets" — "$2,000,000" — "$1,000,000"; "Agentic software engineering RL taskset" — "$400,000" — "$200,000"; "The CodeGym RL Taskset" — "$240,000" — "$120,000"; "Agentic Desk-world software RL taskset" — "$240,000" — "$120,000"; "Private expert-coded datasets" — "$400,000" — "$200,000"; "Agentic shell-bench RL taskset" — "$240,000" — "$120,000"; "Private CodeBench taskset" — "$5,000,000" — "$2,500,000"; "RL taskset for SWE agent trajectories" — "$3,000,000" — "$1,500,000". (Robustness fix from the audit: label the two figures on each card — e.g. "List" and "Sale" — because the live capture left them unexplained. Keep both figures exactly as written.)
5. **"How it works":** "1 Apply and list — Apply to become a seller, or share your data with us.", "2 Get paid — Threadline Craft matches your assets with the right AI labs. Payments go out through our secure system.", "3 Track your earnings — Track your listing, matches, and payouts in real time." Buttons "Start selling" and "Buy data".
6. **"Sell"** — "Sell codebases, tasksets with their RL environments, and raw data." Button "Start selling".
7. **"The new gold rush":** "The world's leading AI labs are hungry for data — and they're paying top dollar. Threadline Craft connects you directly to them." Button "Start selling".
8. **Testimonials:** "Threadline Craft helped me sell my coding datasets for $2M. The process was smooth and the payouts were fast." — Arlo, Data Scientist; "I sold my RL taskset for $500K. Threadline Craft's team was incredibly helpful throughout the process." — Sena, ML Engineer; "Threadline Craft is the best platform for selling AI training data. I've made over $1M in sales." — Jonah, AI Researcher.
9. **FAQ (7 questions, collapsed):** "How do I sell my data?", "What types of data can I sell?", "How much can I earn?", "How do I get paid?", "Is my data secure?", "What are the fees?", "How do I buy data?"
10. **Footer:** "Product" (Buy data, Estimator, Blog), "Company" (About, Contact, Careers), "Legal" (Privacy Policy, Terms of Service), socials X, LinkedIn, GitHub. "© 2026 Threadline Craft. All rights reserved."

**VISUAL:** Dark, Halden Labs-style marketplace; the asset price cards are the visual centre — large dollar figures, "In demand" and "In stock" tags. Keep the layout clean and tabular, not decorative.

**ANIMATIONS & INTERACTIONS (required):** FAQ accordion expand/collapse. Asset cards hover to highlight. No motion was verified live, so keep motion minimal and functional. Robustness fix: the CSS and hero images must load reliably — do not reproduce the unstyled state from the audit.

**RESPONSIVE:** Asset grid reflows to one column on mobile; nav collapses. (Mobile layout was not verified live, so keep it simple and standard.)

Do not add any section, page, feature, colour, font, price or copy beyond what is written above.
