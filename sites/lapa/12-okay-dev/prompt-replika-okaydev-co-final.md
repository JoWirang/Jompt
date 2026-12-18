# Elena Vance Press — Community / Social Site for Web Developers (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. You rebuild Elena Vance Press (elenavancepress.example), a fictional community, gallery and directory for creative web developers, designers and studios, exactly 1:1, without adding, changing or "improving" anything.

## Goal
Build a self-contained replica: Homepage (`index.html`) plus Pricing and Directory views. English copy verbatim. For learning and design reference only.

## Rules
- Copy text verbatim, including all-caps text. Do not fix spelling.
- Do not change numbers, prices or dates: "10,000+ members", "$9/monthly", "$249 one-time", "$18/month" stay exactly so.
- Add nothing: no extra sections, pages, buttons, forms, popups, cookie banner, newsletter, badges or tickers beyond this spec.
- Testimonials are clickable tabs (not an auto carousel, not all quotes at once). The FAQ is a collapsed accordion.
- Keep the multi-page architecture. Keep the stats row directly under the hero and "© 2026 Elena Vance Press®. All rights reserved." in the footer.
- The display face is heavy; do not push it to a weight that breaks words.
- Only the verified scroll motion exists (tilted perspective gallery grid, purple section text fade-in) plus the bottom marquee scrolling left. Add no other scroll animation.
- Replace all photos with gradient mockups of the same composition.
- Unknown details: choose the closest version, never invent; list them under What Does Not Exist.

---

# Replica Specification

## §1 Identity
Elena Vance Press — elenavancepress.example — community / social site and directory. Categories: Community, Social Media, Creative. Colours: green, purple, black. Typefaces: a heavy display sans, a geometric sans and a mono (generic stacks). Description: "A friendly space where creative web developers, designers and studios post work, connect with peers, get feedback and grow their careers." Colours (estimates): bright lime #C9F24B background with a faint grid, black text, black buttons with white text, white secondary buttons, white pill nav, yellow #FFD400 and black logo, white cards, a purple section. Large rounded radius on pills, buttons and cards.

## §2 Header
One white rounded pill with the yellow-black logo "Elena Vance Press®". Links SOCIAL, GALLERY, DIRECTORY, ARTICLES, JOBS, PRICING, SIGN UP, LOGIN fade in within about 5 seconds of load.

## §3 Hero and stats
"Elena Vance Press®" / "YOUR NEXT DEV FRIEND IS ONE POST AWAY." / "A friendly space where creative web developers, designers and studios post work, connect with peers, get feedback and grow their careers." Buttons: black "Join Elena Vance Press →" and white "Browse the gallery ↗". Hero tiles (a portrait, "AV", "✿", "DICE", "W.I.P.") stay still at rest. Stats row: "10,000+ members", "5,000+ companies", "2,000+ jobs", "500+ articles", with "View directory →" and "Post a job →".

## §4 "WHAT'S NEW?" and "FROM THE COMMUNITY"
Four cards: "Founder of Elena Vance Press shares his insights on the future of web design — New member spotlight" / "From beginner to pro: How to build a portfolio that gets you hired" / "What's new in web design this week — Fresh new resources" / "Elena Vance Press is now on YouTube — Watch our latest video on how to get started with Sitebuilder".
Quote: "A great website is one that serves its purpose. It should be easy to use, fast, and beautiful. It's not just about the design, it's about the experience." — Milo, Founder of Elena Vance Press, with "Read more →".

## §5 "MAKE IT YOURS", "SEE WHAT'S HAPPENING", "TALK TO US"
- "Create your own profile, showcase your work, and connect with other developers." — "Create your profile →" — video placeholder panel.
- "Stay up to date with the latest trends, resources, and jobs in the web design community." — "Browse the gallery →" — video placeholder panel.
- Purple section "A social feed that doesn't manipulate you." with text fading in on scroll; tilted perspective gallery grid with a dark fade at the bottom edge.
- "Have a question? Want to collaborate? We'd love to hear from you." — "Get in touch →". No form.

## §6 "PRICING"
"Choose the plan that's right for you."
- Free "$0" — "For individuals just getting started." — Create a profile, Post work, Join the community, Access to resources — "Join for free".
- PRO "$9/monthly" — "For professionals who want to stand out." — Everything in Free, Featured profile, Unlimited posts, Priority support, Access to exclusive content — "Go PRO".
- Lifetime "$249 one-time" — "For those who want to invest in their career." — Everything in PRO, Lifetime access, No monthly fees, Exclusive badge — "Get Lifetime".
- "Looking for a plan for your team or studio? Business plans start at $18/month." — "Contact us".

## §7 "WHAT PEOPLE SAY" and "FAQ"
Five testimonial tabs. Tab 1: "Elena Vance Press has been a game-changer for my career. I've connected with so many talented developers and designers, and I've learned so much from the community." — Sena, Web Developer. Tab 2: "I've been a member of Elena Vance Press for over a year now, and I can't imagine my career without it. The community is so supportive and helpful, and I've learned so much from the members." — Jonah, Web Designer. Tabs 3–5 not captured.
FAQ, six collapsed questions (answers not captured): "What is Elena Vance Press?", "How do I join Elena Vance Press?", "Is Elena Vance Press free?", "What kind of content can I post on Elena Vance Press?", "How do I get featured on Elena Vance Press?", "How do I contact Elena Vance Press?"

## §8 Footer and marquee
Bottom marquee scrolling left: "DEVELOPERS ✿ STUDIOS ✿ AGENCIES ✿ DESIGNERS ✿ DEVELOPERS ✿ …". Footer: Navigate (Home, Social, Gallery, Directory, Articles, Jobs, Pricing) / Socials (X, Instagram, LinkedIn, YouTube, Discord) / Contact (hello@elenavancepress.example, Discord, X, Instagram) / Legal (Privacy Policy, Terms of Service) / "© 2026 Elena Vance Press®. All rights reserved."
Pricing view: header + "PRICING" + "Choose the plan that's right for you." + four plans + footer. Directory view: header + "Directory" + stats + listing area + footer.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Testimonial tabs | click | Swaps the visible quote |
| 2 | FAQ accordion | click | Opens an answer; all start collapsed |
| 3 | Nav links fade in | load | Within ~5 s, logo shown first |
| 4 | Bottom marquee | continuous | Scrolls left |
| 5 | Hero tiles | rest | Still; no preloader |
| 6 | Tilted gallery grid | scroll | Perspective tiles, dark bottom fade |
| 7 | Purple section text | scroll | Fades in on entering view |
| 8 | Hover "CREATE A PROFILE" | hover | No visible change |
| 9 | "VIEW GALLERY" | click | Navigates instantly |

## Responsive
Screen size was not recorded; tablet/mobile unverified. Stack cards and pricing to one column under 800px.

## What Does Not Exist
No form on the homepage, no popups, modal or cookie banner, no open FAQ answers, no testimonial quotes for tabs 3–5, no language switcher, no dark/light toggle. Not captured: hero image, card photos, video contents, Directory filters, sort or pagination.

## Build
HTML + CSS + JS, self-contained, no external requests. Gradient stand-ins for photos and video. Login and sign-up are inert links. Respect prefers-reduced-motion.

## Verify
Compare side by side, page by page. Report: No. | Page | Section | Source | Replica | Fix needed | Priority (Critical/High/Medium/Low), ordered from wrong architecture, to missing elements, to paraphrased copy, to small details. State honest limits: gated content, live data as snapshot, photos as placeholders, mobile unverified.
