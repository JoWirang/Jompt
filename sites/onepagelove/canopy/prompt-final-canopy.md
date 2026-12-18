# Northbound 31 — AI Blog Writer SaaS Landing (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, editorial SaaS landing pages: pale mint gradient, serif headlines, green pill buttons and clean pricing cards.

## Goal
Build a 1:1 replica of the Northbound 31 homepage (northbound31.example), an AI content strategy and SEO service for SiteCanvas blogs. One `index.html`.

## Rules
- Write copy from this spec. Long copy is summarised; verbatim quotes only for short strings (headlines, buttons, prices, names, stats).
- No testimonials. "Rowan Ellery" appears only as the builder credit, not a testimonial.
- One H1 per page. No cookie banner. Footer has no email, address or phone.
- Prices keep the "$" sign; no standalone currency codes.
- Fonts: a book serif (headings), a grotesk sans (body), a code mono, as generic stacks. H1 54px, H2 36px, H3 24px; radius 6px.
- Colours: mint gradient #eef8f0 → #f4faf3 → white; text #14201a; muted #4d5a52; green #1d7a4c (hover #14603c); lines #d8e6dc.
- No video, iframe or external images.

---

# Replica Specification

## §1 Identity
Northbound 31 plans, writes, grades and styles SEO blog posts for SiteCanvas sites so they get found by search engines and AI answers.

## §2 Top banner
"BLACK FRIDAY" + "30% off your first year of Northbound 31, through December 1." + "See plans →".

## §3 Nav
Green-dot logo "Northbound 31"; "Pricing", "FAQ", "EN", "Sign in"; green button "Start free". Nav drops in on load (navDrop 0.9s).

## §4 Hero
H1 "Your SiteCanvas blog, writing itself." with a fade-in (1.4s ease-out). White example-post card: "Why your photography website is invisible on search engines", topic pills "Plumber" / "Photographer", source pills "Search AI Overview" / "ChatAssist".

## §5 The new search
"The new search is here. Are you in it?" — summary: people now find businesses through AI answers as well as classic search; posts must be built to be cited.

## §6 How it works
"Here's how Northbound 31 works." Three steps: "Tell Northbound 31 about your business", "Northbound 31 plans your content", "Northbound 31 writes your content".

## §7 Writing
"Great writing is only half the job." Cards: "Northbound 31 grades every post, like search engines would"; "Northbound 31 styles every post to your brand".

## §8 Proof
"Proof, not promises." with "The proof in one post." (example post and its results, summarised).

## §9 Why Northbound 31
"Why Northbound 31, not just another AI writer?" — comparison with generic AI writers, freelancers and agencies (summarised); builder credit Rowan Ellery.

## §10 Pricing
"Pricing that grows with you." Toggle "Monthly" / "Annual", "Save 30% with annual billing", each plan "30% OFF":
- Solo "$19" (struck "$29") "/mo" — "2 posts / month"
- Studio "$59" (struck "$89") "/mo" — "8 posts / month" — "MOST POPULAR"
- Agency "$139" (struck "$199") "/mo" — "25 posts / month"
"Cancel anytime • No credit card required".

## §11 FAQ and final CTA
"Frequently asked questions." then "START TODAY" / "Automate your influence."

## §12 Footer
"© 2026 Northbound 31" + "Articles", "Contact", "Terms", "Privacy", "Refunds", "Back to top".

## §13 Other pages (not built in this file)
/pricing, /about, /blog, /careers: 404 "Page not found." with "Back to home" and "Write your first post for free". /contact: H1 "Get in touch.", replies usually within 1 business day, form Name / Email / Topic ("General question") / Message ("What's on your mind?") + "Send message".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Nav drop (navDrop) | 0.9s | cubic-bezier(0.16,1,0.3,1) | verified |
| 2 | Hero fade | 1.4s | ease-out | verified |
| 3 | Hero rise | 0.9s | cubic-bezier(.16,1,.3,1) | verified |
| 4 | Hero card (proto) | 1.1s | cubic-bezier(.16,1,.3,1) | verified |
| 5 | Hero pulse | 1.15s | ease-out | verified |
| 6 | Hero wave (delay 360ms) | 1.65s | ease-out | verified |
| 7 | AI pulse | 720ms | ease-in-out infinite | verified |
| 8 | Spin | 1s | linear infinite | verified |
| 9 | Sheet/modal in | 0.4s | cubic-bezier(0.22,1,0.36,1) | verified |
| 10 | Default transition | 0.15s | ease | verified |

## Responsive
Breakpoints 640 / 768 / 1024 / 1280px; pricing and step grids stack to one column on mobile. Source has 11 reduced-motion rules.

## What Does Not Exist
No testimonials, cookie banner, video, contact details in footer.

## Build
One self-contained `index.html` with inline CSS/JS, generic font stacks, CSS placeholders, `prefers-reduced-motion` support, no external resources.

## Verify
- One H1; banner, nav, hero card, steps, pricing with exact prices, FAQ, CTA, footer in order.
- Monthly/Annual toggle is visual only; prices stay as listed.
- No `<video>`, `<audio>`, `<iframe>`, external fonts or http(s) resources.
